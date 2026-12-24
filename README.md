# Bauhaus

A design package. It holds one method, the jobs that apply it, and characters who brief those jobs and hand work on. The method names the generic defaults a piece must not fall into, asks for a plan checked against the brief before anything is built, and puts the project's own rules above its own taste.

Status: the method, the brand, email, critique, screens, massing, plans, concept, shots, storyboard, motion, develop, composite, poster, ground and handoff jobs, and the lead, the graphic designer, the screen designer, the space designer, the shot and motion designer, the writer and the photographer are in.

## Install

```
claude plugin marketplace add Seuketchi/bauhaus
claude plugin install bauhaus@bauhaus
```

Calls are always namespaced, for example `/bauhaus:design`, because a bare name can clash with another package.

## Use it

Say what you want in a sentence or two, to the lead:

```
/bauhaus:gropius One marketing email for a made-up tea shop. Calm, few words.
```

The work stops where your answer is needed: at the ideas, at a first look, and at the whole piece. Nothing is drawn before you pick an idea. Add the pictures you like and say what you do not want; what you say is kept as taste notes on your own machine, in `~/.bauhaus/library/`.

The pictures and design files are made with the ArtCraft apps, run without a window, so their `-cli` commands have to be on `PATH`: `figcraft-cli` for layouts and `photocraft-cli` for joined photographs cover an email. Node is needed for the checks. Finished pages go to Figma with `/bauhaus:handoff`.

## The cast

The cast are real people, now dead, and their names are used as names only. Each role is described by craft. The designers are people of the school; the writer is a writer from outside the school, not only people of the school, and ADR 0002 records why.

| Person | Role |
| --- | --- |
| Walter Gropius | Lead. Frames the brief, hands work on, runs the craft pass. |
| Herbert Bayer | Graphic designer. Brand, logos, email, posters, diagrams. |
| Marcel Breuer | UI/UX designer. App and web screens, and finished pages handed to Figma and to a developer. |
| Ludwig Mies van der Rohe | Space designer. Form, plans, structure. |
| David Ogilvy | Writer. The idea, the story and the words. |
| László Moholy-Nagy | Shot and motion designer. Shots, storyboards, animated titles. |
| Walter Peterhans | Photographer. The still image and its development. |
| Josef Albers | Colour science, inside the method. Credited here and in the decision record. |

Each character file carries a short stance: what the craft puts first and what it refuses, in plain lines. It is not a voice, and ADR 0003 records the rows each line rests on.

More characters and jobs are later work, each after a source pass. The cast may grow.

## Layout

- [skills/characters](./skills/characters/README.md): the characters.
- [skills/tools](./skills/tools/README.md): the tools they call.
- [specs/design-package.md](./specs/design-package.md): the spec this package is built to.
- [docs/adr](./docs/adr): the decisions that bind the repo.

## Checks

`npm run check-skills` checks the listing rules, the docs pages, the links, the calls into other packages and `claude plugin validate`. `npm test` runs the tests of that check. CI runs both on every pull request.

`evals/` holds two cases per character that grade the finished piece and the way it was made. They are run by hand, never in CI, with and without the package, and need the ArtCraft apps on `PATH`:

```
claude plugin eval . --runs 1 --no-publish --allow-tools Write Edit Bash WebFetch WebSearch
```

Add `--case <name>` to run one, and `-j 3` to run three at once. Results go to `evals/results/`, which is not committed. A score is a finding, not a gate: read the grader verdicts.

Rules for working here are in [CLAUDE.md](./CLAUDE.md).
