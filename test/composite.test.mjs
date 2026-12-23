// The composite tool and the plan of a set of emails (CPS1, CPS2, E12, E13).
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { requests } from "../skills/tools/composite/composite.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (...p) => readFileSync(join(root, ...p), "utf8");

describe("composite.mjs: a step becomes requests to the headless session (CPS1)", () => {
  test("a command of the app is run with its settings", () => {
    assert.deepEqual(requests(["layer.setProps", { name: "Sky" }], "/p"), [{ method: "engine.execute", params: { command: "layer.setProps", params: { name: "Sky" } } }]);
  });
  test("a placed photograph becomes pixels, unless it is kept smart", () => {
    assert.equal(requests(["place", { path: "a.jpg" }], "/p").length, 2);
    assert.deepEqual(requests(["place", { path: "a.jpg", keepSmart: true }], "/p"), [{ method: "doc.place", params: { path: "/p/a.jpg" } }]);
  });
  test("a path outside the folder is refused", () => {
    assert.throws(() => requests(["place", { path: "../a.jpg" }], "/p"), /outside/);
    assert.throws(() => requests(["save", { path: "/etc/a.png" }], "/p"), /outside/);
    assert.throws(() => requests(["save", { path: "/pq/a.png" }], "/p"), /outside/);
  });
  test("a source is never saved over", () => {
    const sources = new Set();
    requests(["place", { path: "a.jpg" }], "/p", sources);
    assert.throws(() => requests(["save", { path: "a.jpg" }], "/p", sources), /is a source/);
    assert.doesNotThrow(() => requests(["save", { path: "b.png" }], "/p", sources));
  });
});

test("the composite skill: licensed sources recorded, no image generator, a person only on the owner's word (CPS2)", () => {
  const skill = read("skills/tools/composite/SKILL.md");
  assert.match(skill, /licence covers the use[^\n]*`SOURCES\.md`/);
  assert.match(skill, /no part comes from an image generator/);
  assert.match(skill, /recognised is used only when the owner says/);
});

test("a GIF: the first frame is the whole message and it stops within five seconds (E12)", () => {
  const skill = read("skills/tools/email/SKILL.md");
  assert.match(skill, /first frame is the whole message/i);
  assert.match(skill, /stops within five seconds/i);
  assert.match(skill, /pictures missing[^\n]*web font missing/i);
});

test("a campaign and a flow each have a plan, agreed before the first email is drawn (E13)", () => {
  const sets = read("skills/tools/email/SETS.md");
  for (const part of ["A campaign", "A flow", "Starts when", "Stops when", "Who is left out"]) assert.ok(sets.includes(part), part);
  assert.match(read("skills/tools/email/SKILL.md"), /campaign or a flow, read `SETS\.md` first/);
  for (const name of ["gropius", "ogilvy"]) assert.match(read("skills/characters", name, "SKILL.md"), /campaign or a flow of emails/);
});

test("a flow on a small job has a plan page and a words file, and an offer that outlives the last email (E13)", () => {
  assert.match(read("skills/tools/design/PROPOSAL.md"), /`plan\.md`[^\n]*`words\.md`/);
  assert.match(read("skills/tools/design/PROPOSAL.md"), /says `waiting`/);
  assert.match(read("skills/tools/design/SKILL.md"), /`email-set /);
  assert.match(read("skills/tools/email/SETS.md"), /offer outlives the last email/i);
});

test("the composite skill: photographs from more than one shoot are matched before the join (CPS5)", () => {
  const skill = read("skills/tools/composite/SKILL.md");
  const at = skill.indexOf("## Match the photographs first");
  assert.ok(at > 0 && at < skill.indexOf("## What the join rests on"), "the matching comes before the join");
  const part = skill.slice(at, skill.indexOf("## What the join rests on"));
  assert.match(part, /lightcraft-cli render/);
  assert.match(part, /white balance first/i);
  assert.match(part, /on its own copy/);
  assert.match(part, /develop\.controls/);
});
