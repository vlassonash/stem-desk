# Stem Desk

A small remix surface built on the Eleven Music API. Generate a track from a prompt, split it into stems, and rebuild it on a mixing desk.

Everything it plays is model-generated, so the output is clear to use. That is the point of the sketch: a licensed-first model is the only one that can put remixing in a consumer's hands without a rights conversation first.

Demo: https://share.descript.com/view/MIgYB66S1Zv
Live: https://vlassonash.github.io/stem-desk

## Run it

It's one file. Open `index.html` in a browser, paste an API key, press **Generate and split**.

To host it: drop `index.html` in a GitHub repo, turn on Pages, done. No build step.

If the browser refuses the API call (cross-origin), run the proxy in the same folder and change **API base** in the page to `http://localhost:8787`:

```
node proxy.js
```

The key lives in the page for the length of the session only. It is never stored. Don't commit it.

## What it does

- `POST /v1/music` — composes from a text prompt
- `POST /v1/music/stem-separation` — returns a ZIP of stems
- Unzips in-browser, decodes each stem, and wires them into a Web Audio graph

Each stem gets a fader, a live meter, mute and solo. Master transport has play/pause/stop, a playback-speed control, and an export that renders the current mix down to a WAV.

You can also skip generation and split an existing file — useful for testing without burning credits.

## Notes from building it

**Where the time went.** Composition ran about [X] seconds for a
15-second track; stem separation was the slower half at roughly [Y].

**What surprised me.** Separation returns the full six-stem grid
regardless of what's in the source. A sparse instrumental gives you
two channels of music and four of silence. I also asked for no vocals
and got a vocals stem anyway — empty. Fine for an engineer, confusing
for anyone else.

**Where it got in the way.** The API key can't sit client-side, so a
real consumer version needs a server between the user and the model.
That changes the shape of the thing, and the economics: generation is
a flat $0.15/minute at every tier.

**Two things I'd fix first.**
1. Detect empty stems and hide them.
2. Give the user something to watch while separation runs.

**Where the time went.**

**What surprised me.**

**Where it got in the way.**
- Latency on stem separation:
- Stem quality (which parts split cleanly, which bled):
- Prompt rejection behaviour when styles get close to a real artist:

**What a label would ask about before this ships to consumers.**

**Two things I'd fix first.**
1.
2.
