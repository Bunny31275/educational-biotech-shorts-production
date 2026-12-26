# Biotech explainer shorts: research summary

Short animated videos with a voiceover that make one hard biotech topic easy to picture, for BSc and MSc students. Researched on 26 December 2026. Details and sources are in [`research/`](research/).

## What each video should look like

- One idea only, 30 to 60 seconds, vertical (9:16).
- Movement and a short question in the first 3 seconds.
- Plain English. Keywords on screen, timed to the voice. Arrows and highlights, no decoration.
- A "pause and guess" moment before the answer.
- A recall question at the end.

Most of these rules come from research on longer lessons. A short video can introduce or refresh an idea, but it does not replace study.

## First videos

1. **Why one DNA strand is copied in pieces (Okazaki fragments).** The [script](research/4-script.md) is ready and the topic is very visual. The research found no study showing that students struggle with it.
2. **The lac repressor binds the operator, not the promoter.** This has the clearest evidence of confusion: 37.4% of students in one study chose the promoter.

Other well-supported topics: transcription does not convert DNA, breaking ATP bonds does not release energy, molecules keep moving at equilibrium, and ploidy versus sister chromatids. See [the full list of 30](research/1-topics.md). Most of the studies are of US or Canadian undergraduates, not Indian students.

## Tools

| Job | No tool fee | Paid option |
|---|---|---|
| Animation | Remotion (free for individuals), own drawings | Not needed |
| Voice | Kokoro (commercial use allowed, no Indian accent) | ElevenLabs Starter, about $6 a month, or Google Cloud TTS (Indian English, billing account required) |
| Captions | Made from the voice timings | Not needed |
| Music | None, or Pixabay | Not needed |

The free ElevenLabs and BioRender plans do not allow monetised use.

## Before publishing anything

1. Check every statement and drawing against a textbook. The script was checked only against search excerpts.
2. Label the AI voice when posting.
3. Use your own drawings, or assets whose licence allows your use.
4. Do not post templated videos in bulk. YouTube does not pay for mass-produced content.
5. Recheck the platform rules and tool prices on the official pages.

## Not confirmed

- Several official pages (Instagram, YouTube, ElevenLabs, BioRender, textbook sites) could not be opened during the research, so those points rest on search results.
- The research reports a higher YouTube monetisation threshold from 1 February 2027. Check it on YouTube's own help page.
- No ranking of hard topics by Indian biotech students was found.
- A starting rhythm of 3 posts a week is a suggestion, not a platform rule.

## Next step

The first video, on Okazaki fragments, is being made in [`video/`](video/).

- **Done:** the animation, captions and the voice for the first line.
- **To do:** the voice for the other lines, matching the scene timing to it, and a textbook check of the finished video.

The voice is made with ElevenLabs (elevenlabs.io) on the free plan, so this version is for practice only, not monetised use.

To render it, run these inside `video/`:

```bash
npm install
npm run render
```
