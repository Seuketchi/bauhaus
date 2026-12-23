# composite

## What it does

`composite` joins several photographs into one picture in PhotoCraft, with no window. It hands back the layered file, a PNG, the steps that made them and a list of where every photograph came from.

The parts are photographs: none comes from an image generator. One light, softer far things and a shadow under each part make them read as one scene, and each of those rules rests on an opened row of `REFERENCES.md`.

Photographs from different places are first matched in light and colour in LightCraft, each on its own copy, and the join is graded as a whole at the end.

`composite.mjs` runs the steps. It refuses a path outside the picture's folder and never saves over a source.

## When to reach for it

- One picture is to be joined from more than one photograph.
- A product has to stand in a scene it was not photographed in.

Skip it for the exposure, colour or crop of a single photograph, which is `develop`, and for a drawn ground, which is `ground`.

## Common questions

**May it use a photograph found online?** Only from a source whose licence covers the use, with the page, the licence and the date written down.

**What about people?** Someone who can be recognised is used only when the owner says they agreed to it, and is not altered.

**Can the parts be moved later?** Yes. Each is a named layer in `picture.pcraft`.

**Why keep the steps?** The picture can be changed in one place and made again.

## It's working if

- `picture.pcraft`, `picture.png`, the steps and `SOURCES.md` exist, and the hand-over lists each.
- Every layer is named for what it is.
- Someone who has not read the brief can say what the picture shows.
