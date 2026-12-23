// Joins photographs in PhotoCraft with no window: node composite.mjs <steps.mjs | steps.json>
// The steps file sits in the picture's folder and holds [command, settings] pairs, as JSON or as a default export. Paths are relative to that folder.
// Beside the app's own commands: ['new', {width, height, depth, background}]  ['open', {path}]  ['place', {path, scale, center, keepSmart}]  ['save', {path}]
// A failed step stops the run, exits 1 and prints the settings the command takes.
import { spawn, spawnSync } from "node:child_process";
import { createInterface } from "node:readline";
import { readFileSync } from "node:fs";
import { dirname, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const DOC = { new: "doc.new", open: "doc.open", place: "doc.place", save: "doc.save" };

// One step as requests to the app. A path outside the folder is refused, and a source is never written over.
export function requests([cmd, settings = {}], root, sources = new Set()) {
  if (typeof cmd !== "string") throw new Error("a step is [command, settings]");
  const { keepSmart, ...params } = settings;
  if (params.path !== undefined) {
    params.path = resolve(root, params.path);
    if (!params.path.startsWith(root + sep)) throw new Error(`${cmd}: ${params.path} is outside ${root}`);
    if (cmd === "save" && sources.has(params.path)) throw new Error(`save: ${params.path} is a source`);
    if (cmd === "open" || cmd === "place") sources.add(params.path);
  }
  if (!DOC[cmd]) return [{ method: "engine.execute", params: { command: cmd, params } }];
  const first = { method: DOC[cmd], params };
  return cmd === "place" && !keepSmart ? [first, { method: "engine.execute", params: { command: "layer.rasterize.smartObject", params: {} } }] : [first];
}

async function run(file) {
  const root = dirname(file), steps = file.endsWith(".json") ? JSON.parse(readFileSync(file, "utf8")) : (await import(pathToFileURL(file))).default;
  const app = spawn("photocraft-cli", ["serve", "--automation-read-root", root, "--automation-write-root", root], { stdio: ["pipe", "pipe", "inherit"] });
  const waiting = new Map();
  let id = 0;
  const stop = (code) => { app.removeAllListeners("exit"); app.kill(); process.exit(code); };
  app.on("error", (e) => { console.error(`photocraft-cli did not start: ${e.message}`); process.exit(1); });
  app.on("exit", () => { console.error("photocraft-cli stopped early"); process.exit(1); });
  createInterface({ input: app.stdout }).on("line", (line) => { try { const m = JSON.parse(line); waiting.get(m.id)?.(m); } catch { /* not an answer */ } });
  const ask = (request) => new Promise((done) => { waiting.set(++id, done); app.stdin.write(JSON.stringify({ id, ...request }) + "\n"); });
  const sources = new Set();
  let n = 0;
  for (const step of steps) {
    let answer;
    for (const request of requests(step, root, sources)) { answer = await ask(request); if (!answer.ok) break; }
    if (!answer.ok && step[0] === "select.deselect") continue; // nothing was selected
    if (!answer.ok) {
      console.error(`step ${n} ${step[0]} ${JSON.stringify(step[1] ?? {}).slice(0, 300)}\nFAILED ${JSON.stringify(answer.error).slice(0, 500)}`);
      if (step[0].includes(".")) console.error(spawnSync("photocraft-cli", ["commands", step[0]], { encoding: "utf8" }).stdout?.slice(0, 1500));
      stop(1);
    }
    if (step[0] === "save") console.log(`wrote ${resolve(root, step[1].path)}`);
    n++;
  }
  console.log(`${n} steps ok`);
  stop(0);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (!process.argv[2]) { console.error("usage: node composite.mjs <steps.mjs | steps.json>"); process.exit(2); }
  await run(resolve(process.argv[2])).catch((e) => { console.error(e.message); process.exit(1); });
}
