# A short product film

How a film of ten to thirty seconds for a product or an app is made, from the first question to the file. It rests on films made and shown to an owner on 2026-12-24, some loved and some refused, and not on an opened source about motion graphics. The rules in `SKILL.md` hold too.

## Before anything is drawn

- **Ask what kind of film it is.** "An advert" means it sells: a hook in the first two seconds, a voice or big words, the product as the hero, an offer or a call to act. A quiet brand film is something else. When the owner says advert, make the first kind.
- **Ask for two or three films the owner likes**, and look at them before the idea is written: what fills the frame, how long a shot lasts, how many words, where the words sit, whether anyone speaks. Say how each was seen: played, or as stills. A film studied only as stills proves nothing about its sound or its pace.
- **True words only.** A boast is an opinion ("the best band in the world"). A number, a speed, a price or "free" is a claim and needs a source the owner accepts. For a bank, a clinic or anything regulated, list each claim beside its source, leave the regulator's wording to the owner, and say that their approval comes before posting.
- **"More" means a new idea.** The same film in another shape is a version. Ask which one is wanted, and never offer a crop as a new film.

## The order

1. **Stills first.** Six to eight frames in order, at the film's real size, with the seconds under them. Wait for a yes.
2. **A moving preview.** The whole film, small and rough, with its sound. The owner approves the movement, the pace and the sound here. Wait for a yes.
3. **The full drawing.** Time ten frames first and tell the owner how long the rest will take. A drawing of more than ten minutes needs that yes.
4. **Check the finished file**: a frame at least every half second, each move frame by frame, the words sharp when they are read, the length, the loudness. Say plainly what could not be judged, such as how the music feels.

A change after step 3 is dear, and after step 1 it is cheap. That is the reason for the order.

## What reads as machine-made

Owners refused these, in their words "childish" and "feels like AI":

- pastel gradients with flat hills, toy-like 3D props and big flat arrows;
- a phone floating beside a slogan, shot after shot;
- a stock landscape with a serious line over it;
- a synthetic voice reading short solemn sentences;
- an exclamation mark on every line.

What was loved instead: the app's own parts lifted out and made huge, a button sitting inside the sentence, one shape turning into the next, few words, something new about every second; or one real object, such as a long paper receipt, followed by one camera, with a small joke told by its lines.

## Which tool draws it

| The film | Draw it with | Why |
| --- | --- | --- |
| App parts, type, cards, taps | a timed web page and `film.mjs`, below | 1,530 frames at 1920 by 1080 took about three minutes |
| Real-looking paper, light and shadow, 3D | EffectCraft, for the few seconds that need it | 630 frames took about two hours, 7 to 12 seconds each |
| Joining parts and sound | FilmCraft, or `ffmpeg` | FilmCraft 0.21.1 read numbered pictures as 29.97 frames a second: hand it movies, not pictures |

When the owner names an app, use it, or say before starting why not. Say in the hand-over what drew the film. Run a long drawing under a memory limit, in short stretches whose pictures are kept, so a restart loses little.

## The timed web page

One HTML page draws any moment of the film from a time in seconds, so every frame comes out the same each time:

- `window.seek = (t) => { … }` sets every position, size and opacity from `t` alone. No CSS animation, no timer, no random number.
- `window.ready = true` once the fonts and pictures have loaded.
- Fonts and pictures are files on the machine.

```sh
node ${CLAUDE_PLUGIN_ROOT}/skills/tools/motion/film.mjs /project/film/film.html --out /project/film/look --at 0.5,1.0,1.5
node ${CLAUDE_PLUGIN_ROOT}/skills/tools/motion/film.mjs /project/film/film.html --out /project/film/frames --seconds 25 --fps 60 --size 1920x1080
ffmpeg -framerate 60 -i /project/film/frames/%05d.jpg -i /project/film/sound.wav -c:v libx264 -crf 15 -pix_fmt yuv420p -c:a aac -shortest /project/film/film.mp4
```

The first call draws single moments, to look at. `--from` and `--to` take frame numbers, so a long film can be drawn in parts side by side. A vertical version is the page laid out again at 1080 by 1920, and not a crop.

## Sound

- Cuts, taps and landing words sit on the beat. Choose the tempo first and place the moves on it.
- Music is made for the film or carries a licence that covers the use, noted in `SOURCES.md`. No copy of a known tune and no copy of a real person's voice.
- About -14 LUFS with no clipping suits phones and the web. A measured level says nothing about charm: ask the owner to listen.

## The poster

The poster frame of `SKILL.md` is made here too, and it is the reduced-motion version.
