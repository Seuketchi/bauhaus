---
name: poster
description: A printed poster: three ideas shown small and in place on a wall, then the chosen one finished as print files with bleed, crop marks and a note for the printer. One picture, one line, one thing to do. Use when the piece is a poster or a flyer that will be printed.
---

# Poster

A poster stops someone who was walking past, and then rewards them for coming close. Follow the `design` method first: its precedence list, its bans and its checks. The references for this craft are in `REFERENCES.md` in this folder, and the rules for driving the command-line apps are in the `design` tool's `ARTCRAFT.md`.

## Before you draw

- **Where it hangs** is asked first: a shop, a counter, a street, a corridor. It decides the size, the reading distance, the paper and what a person can do there. Ask too who prints it, in what sizes, and who must approve it.
- Start from the brief, or for a small job the proposal, and cite at least three rows of `REFERENCES.md`, only rows marked `opened`.
- Study six or more real posters for this kind of thing and place, from the **Posters** row of the places to look. For each: what stops the eye, how many words, how large the product is, what was left out, and how it was seen.
- **What only a poster can do** is where the idea starts: its size, its place on the wall, its paper, a part that can be torn off, a person walking towards it. An idea that works as well on a phone screen is not a poster yet.
- The words are the writer's, from `words.md`. A claim has its source there, and a line the law or a regulator asks for belongs to the owner.

## Three ideas

Show three that differ in idea and not in colour, side by side, small but near finished, each with a small view of it on a plain wall at true scale to a person's height. The owner picks one. Only that one is finished.

- **One picture, one line, one thing to do.** The line is one to five words, large enough for the far distance.
- **Two distances.** From three metres the picture and the line work alone. From thirty centimetres there is a second thing to find: a detail, a joke, what the picture is made of.
- Strong contrast is what is seen first (row PO4). One thing alone in an empty field stands out more than one among many (row PO4), so a page of equal boxes is not a poster.
- It catches the eye and it informs (row PO1): what is offered and what to do next are on it, and small.

## What can go wrong

- **A code that looks real.** A drawn code that does not scan lets people down: say so on the poster, test that a reader finds nothing in it, and leave a place for a real one. A real code is tested from the printed proof.
- **"Download now", a store badge, a phone number** only when the owner says each is true today.
- **Another company's name or mark** in the picture, such as on a packet: plain words in its place.
- **Things that hang or repeat** pass through one another in a made picture. Look at the whole picture at full size, piece by piece.

## Print

- **Sizes.** Each A size has the same shape, so A3 scales to A2 or A4 with nothing cut off (row PO3). The small print does not scale: at half the area 10 pt becomes 7 pt. An A4 gets its own layout, and nothing on any size is under 7 pt.
- **Bleed.** The background and every picture that meets the edge run past the trim line, so no bare edge shows after cutting (row PO2). Use 3 mm on all four sides unless the printer asks for another figure, and keep words well inside the trim.
- **Pictures** at 300 pixels per inch at the printed size. A larger poster seen from further away may go down to 150: say the figure for each size.
- **Tear-off tabs** are perforated along one line so they part cleanly (row PO5), and cut between. The cut and tear lines go in a separate file that is not printed. Leave room for a finger, and turn the words so they read once a tab is off. Uncoated paper, never laminated.
- **Colour.** The files are RGB. The CMYK that `figcraft-cli` writes was not checked against a press profile, so the printer converts with their own. Name the colours that will dull, bright green and blue first.
- **A proof on the real paper** comes before a run, always.

The frame is drawn in points, 842 by 1191 for A3:

```sh
timeout 60 figcraft-cli run /project/poster/poster.json --out /project/poster/poster.figcraft --no-system-fonts --automation-read-root /project/poster --automation-write-root /project/poster
timeout 120 figcraft-cli export /project/poster/poster.figcraft -o /project/poster/poster-A3.pdf --format pdf --bleed 3mm --crop-marks --no-system-fonts --automation-read-root /project/poster --automation-write-root /project/poster
timeout 20 pdfcraft-cli info /project/poster/poster-A3.pdf
```

A font that is not built into the app is laid out only when it is installed or the text is turned into outlines: open the PDF and look. The pictures come from the tool that suits them, and the hand-over says which: `composite` for joined photographs, a model or real light only where the idea needs it.

## Check

Open each PDF and look at it at full size, and once as a thumbnail. The trim size is exact, the bleed is on four sides, the marks are outside it, every letter is right, the logo is the owner's own file unchanged, and each text pair passes `node skills/tools/design/check.mjs contrast <fg> <bg> --min 4.5`.

## Hand over

First line: the piece and its state, for example `poster-A3.pdf, A2 and A4 made, 3 mm bleed, not printed, no proof seen`. Then:

- the print files by size, the cut lines, one picture to look at and one small enough for a chat;
- `README.txt` for the printer: sizes, bleed, paper, colour, what is cut, what must not be printed, and that a proof comes first;
- what drew what, the rows cited, what is weak, and what was not checked. A poster never seen on paper says so;
- who has still to approve it. The first line of `README.txt` says when someone has not.
