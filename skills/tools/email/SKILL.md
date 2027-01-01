---
name: email
description: HTML email layout and look, built on live text and tables, linted against the client limits table, rendered at two widths, with the images made by FigCraft. Use when the piece is an HTML email.
---

# Email

The layout and look of one HTML email. Follow the `design` method first: its precedence list, its bans and its checks. This folder holds the client limits (`LIMITS.md`), the references for the craft (`REFERENCES.md`), the look of a selling email (`LOOK.md`) and the registers (`REGISTERS.md`): the look of each category of email, read from real ones.

Words come from `words.md`, written by the writer against the slot ids of the layout, and the plain-text part comes from it too. This skill writes none of the words.

## Output

The files, not the order they are made in:

- `comp.figcraft` and `comp.png`: the whole-page comp, 600 px wide, made by `figcraft-cli` (below).
- `research.md`, beside the brief, from the research step of the `design` method.
- `email.html`, with live text, a real link button and alt text on every image, built after the comp.
- The image assets as PNG files, made by `figcraft-cli` and named in the email.
- A render of the HTML at 640 px and at 375 px wide, and a render at the comp's width to set beside it.
- `words.md`, the writer's file, which the layout takes its words from.

## The comp

- **The email starts as a whole-page comp in FigCraft, 600 px wide.** It is built as HTML with live text only afterwards.
- **The owner sees the comp before the HTML is built.** This is a gate: the HTML is not started until the owner has seen the comp.
- **When the owner is away, it depends on the look.** The work goes on when the look is known: the owner has signed off an email for this brand before and this one keeps its look, or the piece is a sample for no client. The stage stays unsigned, and the hand-over opens with the comp and the words `comp not approved`. The work stops at the comp when a client's email has a new look, or the owner asked to see it first. When it is not clear which, it stops. Everything up to the comp is finished either way, so one yes is enough to go on.
- **A selling email is shown twice.** First the top part alone, at both widths: the bar, the hook, the product and the offer. The rest of the page is built after the owner says yes to it, so a wrong look costs one part and not a page. Then the whole comp, at the gate above.
- **The comp's type, sizes and button are the spec for the HTML.** The built HTML uses a 600 px container, which passes the 640 px limit of the lint, with live text and a real button, and its render is set beside the comp at the same width.
- **The lint and the tells check run on the HTML, never on the comp.** A comp is looked at by eye, and its colour pairs are checked one by one with `check.mjs contrast` and `--min`.
- **A tells run that exits 3 on a comp is reported as `not run`, never as a pass.** A check that could not run is never a pass.
- **Pictures are used at the size they were supplied.** A picture is not enlarged past the size that P6 of the research recorded as its ceiling. `--scale 2` doubles the pixels and does not sharpen a small source.

```
timeout 60 figcraft-cli run /project/email/comp-steps.json --out /project/email/comp.figcraft --no-system-fonts --automation-read-root /project --automation-write-root /project/email
timeout 20 figcraft-cli export /project/email/comp.figcraft -o /project/email/comp.png --format png --node comp --no-system-fonts --automation-read-root /project --automation-write-root /project/email
```

Make the comp frame 600 px wide and name it `comp`. Read the PNG before the owner is shown it.

## Before you build

- **No `DESIGN.md`, no email.** When the project has none, the identity is made first, by `brand`, from the client's past pieces where they exist. Say so and stop. The one exception is a small job whose proposal carries a token plan, as the `design` method sets out.
- Read the `DESIGN.md` and the project's own rules if there are any, and write the brief file for the piece. Cite at least three rows of `REFERENCES.md`, only rows marked `opened`.
- Start from the register of the email's category in `REGISTERS.md`, and add what the piece's own research shows. The register is a starting point and not a template: the brief names the register used and what the piece departs from. If the category has no register, write one first from the research and mark it as new.
- Take every colour as an inline hex value from the token file. The email never relies on a mode, and a client may invert colours on its own.
- Lay the email out in tables and keep every container at 640 px or narrower (rows CE2 and CE1).

## Locked parts

The parts every email of the client repeats (top bar, logo, button, sign-off, footer, background grid, decorations) are components in section 4 of the `DESIGN.md`, each with the past piece it was taken from. An email copies them and never redraws or restyles them: only the words of a part change, such as a button's label.

- Mark each copied part in the HTML with `data-part="<name>"`, the component's name.
- The words inside a marked part are the brand's, not the writer's, and the words check does not read them.
- A decoration is placed beside the content it belongs to, never over text. Look at it again after any row moves.

## A selling email

The writer's table of parts, agreed with the owner, is the order of the page. **Read `LOOK.md` in this folder before drawing:** it holds the three layouts to try, the first phone screen, where the eye goes, rhythm, type and colour for the shop, the button, and the last look.

- **A shop and not a poster.** The brand's name at the top, a short opening, and the first button within the first phone screen.
- **The product is the picture.** The client's own photographs, cut out and shown large, with the name, the price and a button near.
- **Depth comes from light.** A soft light behind the product, one or two pieces in front and behind, the nearest one out of focus, and a shadow under each.
- **One move belongs to this product alone** and crosses the edge between two parts. Made from the photograph itself, it is `peterhans`'s work and comes back as a file.
- **The offer's device is made of the idea,** such as a coupon with a bitten corner. The code on it stays live text in the HTML.
- **The last part returns to the first:** the same character or product, in the light of the ending.
- On a phone, products stand two across or in rows, and a button is at least 44 px high.

## One email or a set

When the ask is a campaign or a flow, read `SETS.md` first. The plan of the whole set is agreed in words before the first email is drawn.

## A moving picture

A GIF at the top is a picture like any other: the headline and the button stay live text beside it.

- **One change tells the idea:** a light moves, a leaf lifts, a window goes dark.
- **The first frame is the whole message.** Outlook for Windows 2007 to 2019 does not animate a GIF (row CE4).
- **It stops within five seconds,** repeats counted, since an email has no pause button (row W2). It rests on its best frame. Nothing flashes more than three times in a second (row W3).
- In the comp the GIF is placed as an image: FigCraft shows its first frame on the page and plays it when the frame is presented.
- Keep it under about 1 MB, a limit of our own: fewer frames, fewer colours, a still ground.

## The words

The page holds the lines of `words.md` and nothing else: no added title, label, badge, tag, link or kicker. A visual device carries no new words. The lines keep the order of `words.md`, so the first call to action stands where the writer put it, usually right under the headline. A line that does not fit goes back to the writer.

## Build and check

1. Make the comp and show it to the owner. Build the email only after that.
2. Build the email.
3. Run the lint first: `node skills/tools/design/check.mjs email email.html --limits skills/tools/email/LIMITS.md --words words.md`. It fails a line that is not in `words.md`, a line out of its order and a line of `words.md` left off the page. It also fails an image with no alt text, a call to action that is only an image, a body with no live text, a container wider than 640 px, a blocking row of `LIMITS.md` and any tell it can see. The checker is named by its path from the plugin root; give the email's files by path. For one email of a set add `--slots e1`, the prefix of its slots in the one `words.md`.
4. Check every colour pair with `node skills/tools/design/check.mjs contrast <fg> <bg> --min 4.5` for text, and `--min 3` for a button or other interface part (row W1). Without `--min` a failing pair still exits 0.
5. Render and look at the result, beside the comp. Then render it twice more: with the pictures missing, where the offer and the button must still read, and with the web font missing, where no line may break badly. Look at every part at full size.
6. When the email is one of a set, check the set: `node skills/tools/design/check.mjs email-set a.html b.html c.html`. It fails a locked part missing from one email, or one whose markup differs once its words are taken out. Then look at the renders side by side: the same parts at the same spacing, and the decorations in the same place against the content.

## Client limits

`LIMITS.md` lists the features a client cannot be relied on for. The rows move. Re-read each row against its caniemail page at write time, and put the date of that reading in the hand-over. A row whose support is `none` blocks the email. Any other level is a note.

## Dark mode

Gmail recolours an email on its own, and the sender's `prefers-color-scheme` does not reach it (row CE3). The email is therefore legible in its light default, and legibility must not depend on a dark scheme. A dark scheme may be offered as an enhancement. Images carry no background that fails on a dark client.

## Images

A photograph from outside the package, such as a persona shot made in an image generator, gets the photograph check in `critique` before it is placed. A product in a photograph is the client's own cutout laid on top, never a generated one: a generator garbles the label.

Make each image asset with `figcraft-cli run` and `render` to a PNG. `figcraft-cli export` to PNG ran at `--scale 1` and `--scale 2` (see `ARTCRAFT.md`); `--scale 2` doubles the pixels and does not sharpen a small source, so export at the size the image is placed.

```
timeout 60 figcraft-cli run /project/email/assets/hero-steps.json --out /project/email/assets/hero.figcraft --no-system-fonts --automation-read-root /project --automation-write-root /project/email/assets
timeout 20 figcraft-cli render /project/email/assets/hero.figcraft -o /project/email/assets/hero.png --no-system-fonts --automation-read-root /project --automation-write-root /project/email/assets
```

The rules for driving the command-line apps are in the `design` tool's `ARTCRAFT.md`.

## Render

Render the HTML in headless Chrome at both widths, under `timeout 60`, or in headless Firefox when Chrome is not installed. The call is `google-chrome --headless=new --screenshot`. The shot is cut at the window height, not at the end of the email, so the window is 10000 px tall: an email under that shows whole, with the blank page ground below its last row.

```
timeout 60 google-chrome --headless=new --no-sandbox --disable-gpu --user-data-dir=/tmp/email-chrome --screenshot=/project/email/render-640.png --window-size=640,10000 file:///project/email/email.html
timeout 60 google-chrome --headless=new --no-sandbox --disable-gpu --user-data-dir=/tmp/email-chrome --screenshot=/project/email/render-375.png --window-size=375,10000 file:///project/email/email.html
```

With no `google-chrome`, use Firefox. Its profile folder must exist before the call, and the screenshot path follows `--screenshot` after a space.

```
mkdir -p /tmp/email-firefox
timeout 60 firefox --headless --no-remote --profile /tmp/email-firefox --screenshot /project/email/render-640.png --window-size=640,10000 file:///project/email/email.html
timeout 60 firefox --headless --no-remote --profile /tmp/email-firefox --screenshot /project/email/render-375.png --window-size=375,10000 file:///project/email/email.html
```

Look at the bottom of each image. If the footer is not followed by blank ground, the email is taller than the window: raise the height and render again.

Then look at both images beside one real email of the same kind (row RG1).

## Hand over

State, in this order:

- The files made, the comp the owner saw, and the checks run with their result. A tells run that exited 3 on the comp is `not run`. The words check is `not run` when no `--words` file was given, and the set check is `not run` for an email that is not part of a set.
- **Not tested in Outlook for Windows.** Say "not tested in Outlook for Windows" until a real test exists. Which rendering engine Outlook for Windows uses today has no primary source, so say that and cite caniemail.
- The date `LIMITS.md` was re-read from caniemail.
- The rows of `REFERENCES.md` the brief cites.
- The slot ids of `words.md` that the layout uses, and any line sent back to the writer.
