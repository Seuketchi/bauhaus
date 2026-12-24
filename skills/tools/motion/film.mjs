#!/usr/bin/env node
// Draws a timed web page, frame by frame, to numbered JPEGs. The page gives window.seek(t) and sets window.ready.
// node film.mjs page.html --out DIR (--seconds S [--fps 30] [--from N --to N] | --at 0.5,1.2) [--size 1920x1080] [--quality 96]
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { delimiter, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const USAGE = "usage: film.mjs <page.html> --out <dir> (--seconds <s> [--fps 30] [--from <n>] [--to <n>] | --at <t,t,…>) [--size 1920x1080] [--quality 96]";

export function options(argv) {
  const o = { fps: 30, size: "1920x1080", quality: 96 };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith("--")) { rest.push(argv[i]); continue; }
    const key = argv[i].slice(2);
    if (!["out", "seconds", "fps", "from", "to", "at", "size", "quality"].includes(key)) throw new Error(`unknown option --${key}\n${USAGE}`);
    const value = argv[++i];
    if (value === undefined) throw new Error(`--${key} needs a value\n${USAGE}`);
    o[key] = value;
  }
  if (rest.length !== 1 || !o.out) throw new Error(USAGE);
  const size = /^(\d+)x(\d+)$/.exec(o.size);
  if (!size || +size[1] < 1 || +size[2] < 1) throw new Error(`--size ${o.size}: write it as 1920x1080`);
  const number = (key) => { const n = Number(o[key]); if (!Number.isFinite(n) || n < 0) throw new Error(`--${key} ${o[key]}: not a number`); return n; };
  if ((o.seconds === undefined) === (o.at === undefined)) throw new Error(`give --seconds or --at, one of them\n${USAGE}`);
  const frames = o.at !== undefined
    ? o.at.split(",").map((t, i) => { const n = Number(t); if (t.trim() === "" || !Number.isFinite(n) || n < 0) throw new Error(`--at ${t}: not a time`); return { n: i, t: n }; })
    : frameList(number("seconds"), number("fps"), o.from === undefined ? 0 : number("from"), o.to === undefined ? undefined : number("to"));
  if (!frames.length) throw new Error("no frame to draw: check --seconds, --from and --to");
  return { page: rest[0], out: o.out, width: +size[1], height: +size[2], quality: number("quality"), frames };
}

// Frame n is the moment n / fps. --to is the first frame left out, so parts side by side neither overlap nor leave a gap.
export function frameList(seconds, fps, from = 0, to) {
  if (!(fps > 0)) throw new Error("--fps must be above 0");
  const end = Math.min(to ?? Infinity, Math.round(seconds * fps));
  return Array.from({ length: Math.max(0, end - from) }, (_, i) => ({ n: from + i, t: (from + i) / fps }));
}

function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  for (const name of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome-headless-shell"]) {
    for (const dir of (process.env.PATH ?? "").split(delimiter)) if (dir && existsSync(join(dir, name))) return join(dir, name);
  }
  const cache = join(homedir(), ".cache", "ms-playwright");
  if (existsSync(cache)) for (const d of readdirSync(cache).filter((x) => x.startsWith("chromium")).sort().reverse()) {
    for (const sub of readdirSync(join(cache, d))) for (const exe of ["chrome-headless-shell", "chrome"]) {
      const path = join(cache, d, sub, exe);
      if (existsSync(path)) return path;
    }
  }
  throw new Error("Chrome or Chromium is needed. Set CHROME to its path.");
}

const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function draw(o) {
  const page = resolve(o.page);
  if (!existsSync(page)) throw new Error(`${page}: no such file`);
  if (typeof WebSocket === "undefined") throw new Error("Node 22 or newer is needed.");
  mkdirSync(o.out, { recursive: true });
  const profile = mkdtempSync(join(tmpdir(), "film-"));
  const chrome = spawn(findChrome(), ["--headless", "--no-sandbox", "--hide-scrollbars", "--allow-file-access-from-files", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  try {
    const port = await new Promise((done, fail) => {
      let text = "";
      const timer = setTimeout(() => fail(new Error("Chrome did not start in 20 seconds")), 20000);
      chrome.on("error", fail);
      chrome.on("exit", (code) => fail(new Error(`Chrome ended with code ${code}`)));
      chrome.stderr.on("data", (d) => { text += d; const m = /ws:\/\/127\.0\.0\.1:(\d+)\//.exec(text); if (m) { clearTimeout(timer); done(m[1]); } });
    });
    const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    const socket = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((done, fail) => { socket.onopen = done; socket.onerror = () => fail(new Error("no connection to Chrome")); });
    let id = 0;
    const open = new Map();
    socket.onmessage = (e) => { const d = JSON.parse(e.data); open.get(d.id)?.(d); open.delete(d.id); };
    const send = (method, params = {}) => new Promise((done, fail) => { open.set(++id, (d) => (d.error ? fail(new Error(`${method}: ${d.error.message}`)) : done(d.result))); socket.send(JSON.stringify({ id, method, params })); });
    const run = async (expression) => {
      const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    await send("Emulation.setDeviceMetricsOverride", { width: o.width, height: o.height, deviceScaleFactor: 1, mobile: false });
    await send("Page.enable");
    await send("Page.navigate", { url: pathToFileURL(page).href });
    let ready = false;
    for (let i = 0; i < 120 && !ready; i++) { await wait(250); ready = await run("Boolean(window.ready) && typeof window.seek === 'function'"); }
    if (!ready) throw new Error("the page never set window.ready and window.seek (30 seconds)");
    for (const { n, t } of o.frames) {
      await run(`(async () => { await window.seek(${t}); })()`);
      const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: o.quality });
      writeFileSync(join(o.out, `${String(n).padStart(5, "0")}.jpg`), Buffer.from(shot.data, "base64"));
    }
    socket.close();
  } finally {
    chrome.removeAllListeners("exit");
    const gone = new Promise((done) => chrome.once("exit", done));
    if (chrome.exitCode === null && chrome.kill()) await Promise.race([gone, wait(3000)]);
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const o = options(process.argv.slice(2));
    await draw(o);
    console.log(`${o.frames.length} frames at ${o.width} by ${o.height} in ${o.out}`);
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
