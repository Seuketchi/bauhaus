---
name: composite
description: One picture joined from several photographs in PhotoCraft: cut-outs, light, shadows and layers the owner can move, with the steps that made it and the source of every photograph. Use when the picture is to be joined from more than one photograph.
---

# Composite

One picture joined from several photographs, from a command line. Follow the `design` method first: its precedence list, its bans and its checks. The references for this craft are in `REFERENCES.md` in this folder, and the rules for driving the command-line apps are in the `design` tool's `ARTCRAFT.md`.

The parts are photographs and the join is the work: no part comes from an image generator, and this job writes no words.

## Before you join

- **The idea says what the picture is.** The strongest composite makes one thing read as another, such as a loaf as a mountain. Say it in one line, from the brief's `Idea`, before a photograph is looked for.
- **The photographs.** The owner's own come first. Where the brief allows others, take them only from a source whose licence covers the use, and record page, licence and date for each in `SOURCES.md`. A free licence may say nothing about the people and the marks in a picture (row CX4).
- **People.** A person who can be recognised is used only when the owner says that person agreed to this use. Without that, choose a picture with nobody in it. A face, a body or what someone does is not altered.
- **Marks.** A photograph that shows another company's name is not used, or the name is taken off and the hand-over says so.
- Cite rows of `REFERENCES.md`. For this job the brief may state `Minimum: 3`.

## What to make

In the output directory, `/project/study` in the examples:

- `steps.mjs` or `steps.json`, the steps, which are the source: the picture is changed there and made again.
- `picture.pcraft`, the layers, each named for what it is, and `picture.png`.
- `src/`, copies of the photographs and the cut-outs, and `SOURCES.md`.

```sh
timeout 200 node ${CLAUDE_PLUGIN_ROOT}/skills/tools/composite/composite.mjs /project/study/steps.mjs
timeout 20 photocraft-cli commands layer.layerStyle.gradientOverlay
```

A step is `[command, settings]`. The second call prints what a command takes. A failed step stops the run and prints it too.

## The order

1. Measure each photograph: its size, where the subject sits and where it must land. `place` puts the centre of the file at `center`.
2. Start at twice the size shown, `depth: 16`.
3. Work from back to front: ground, light, far things, shadows, subjects, whatever stands before them, fades, grain.
4. Read the PNG as an image, then each part of it at full size. A small view hides a rough edge and shows bands that are not there.

## Match the photographs first

Photographs from different places differ in light and colour before anything is joined, and a grade over the whole does not hide it. So when the parts come from more than one shoot, bring them together in LightCraft, each on its own copy, before a cut-out is made:

1. Choose the leading photograph: the thing for sale, or the ground it stands on. The others move towards it.
2. Set white balance first (`wb.temp`, `wb.tint`), then exposure, then contrast, highlights and shadows, saturation last. Compare on something neutral that both show, such as white cloth, a plate or grey stone.
3. Take controls and values from `develop.controls`, since the app moves a value past its limits without an error.
4. Put the copies side by side and look. Then join them, and keep the final light grade over the whole in PhotoCraft.

```sh
timeout 60 env XDG_DATA_HOME=/project/study/xdg/data XDG_CONFIG_HOME=/project/study/xdg/config XDG_CACHE_HOME=/project/study/xdg/cache lightcraft-cli render /project/study/src/salmon.jpg -o /project/study/src/salmon-matched.jpg --set wb.temp=5600 --set light.exposure=0.3 --quality 95
```

White stays white, food and skin keep their own colour, and nothing is pushed until it glows. Parts from one shoot already agree: skip this. The values go in the hand-over.

## What the join rests on

- **One scene.** Every part takes the same light, from the same side, in the same colours (row CX1).
- **Distance.** A far part has less contrast, less colour and more of the sky's colour in it (row CX2).
- **Shadow.** Each thing that stands has a shadow: dark and narrow where it touches, softer further off (row CX3).
- **Look for how it moves, not what it is.** When no good photograph of the thing exists, find one that has its shape and its weight, turn it and recolour it: thin smoke upside down falls like tea in water, where thick ink reads as paint.
- **See-through things.** Glass, liquid and a leaf with light behind it darken what is behind them, so each is a layer in `Multiply`. A thing half in water sits behind the water line, and its upper part a little aside.
- **Standing in, not on.** Copy the ground, mask the copy to its near edge and lay it over the feet of the thing.
- **A thing that changes shape,** such as a cup that empties, is photographed or modelled in 3D once for each stage. Painting over one photograph reads as something else. A free photograph can be a render too: look for a texture that repeats, edges with no dust or wear, and light with no source, and tell the owner before the product rests on it.
- **A part made in 3D** is allowed when it is made well. A photograph comes first for the thing for sale, since it is true and quicker; a model is for a view, a cut or a change of shape that no photograph gives. It passes beside a real photograph of the same kind of thing: small faults in the surface, light that has a source, true edges, size and weight. One that looks like plastic makes the whole piece look false, and is dropped. Show the owner the product alone before the piece is built on it, and for a real shop check it against the shop's own thing. Say in the hand-over what is a model. Give it the light of the scene, put real photographs inside it, and fade its shadow before the picture's edge. Such renders are slow without a graphics card: list them first, try them small, render each once at full size, and set a time to stop.
- **A part prepared outside the app,** by a script, is handed over with its script beside `steps.mjs`.

## What was run

On photocraft-cli 0.24.6, 2026-12-22:

- `select.object` with a rectangle cut well against a plain contrasting ground, once followed by `select.modify.contract` of 2 and a small feather. `select.subject` took the ground with it. Pale on pale needed `select.lasso` with points read off a grid.
- One colour for all the parts came from a curves layer and `layer.newAdjustmentLayer.gradientMap`, both with `clipToPrevious`.
- `layer.layerStyle.gradientOverlay` from side to side lit a round product. `filter.render.relight` burnt its rim white.
- `edit.contentAwareFill` took lettering off a plain surface clean. `paint.remove` left marks.
- A selection stops at the canvas edge, so a fade to the edge is a gradient fill with `transparency`.
- A layer made from a selection uses it up. A leftover one becomes the next layer's mask: clear it with `select.deselect`.
- Smooth skies banded until a layer of fine grain was laid on top.

## Hand over

First line: the verdict with its command and result, for example `steps.mjs, 75 steps ok, picture.png read at full size`. Then the files by path, the source and licence of each photograph, any person, mark or other name in them, what was drawn and not photographed, the rows the brief cites, and what was not checked. A pass is not approval: louis rules on the rest, and `/bauhaus:critique` takes `picture.png`.
