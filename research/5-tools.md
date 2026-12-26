# Tools and licences for the science shorts channel

Checked: **26 December 2026**. Not legal advice. No media was generated, so voice and render quality are untested.

Tags: **[F]** file or page read directly. **[S]** web-search summary of the named page, not opened, so re-read it before relying on exact wording. **[U]** unconfirmed or my judgement.

## Recommendation

| Part | Zero cost | Low-cost upgrade |
|---|---|---|
| Animation | Remotion + own SVG drawings | Same |
| Voice | Kokoro (US/UK accent), or Google Cloud TTS free tier (Indian English) | ElevenLabs Starter |
| Captions | Built from script and voice timings | Same |
| Art | Own SVG, public-domain/CC0 art, CC BY with credit | Same |
| Music | None, or Pixabay | Same |
| **Per month** | **$0** | **$6** |

Claude usage is not included in either figure.

## Animation

| Tool | Licence / cost | Verdict |
|---|---|---|
| Remotion 4.0.551 | Free for individuals [F] | **Best**: captions, voice sync and 9:16 in one |
| Manim 0.22.1 | MIT [F] | Add for graphs, kinetics, maths; formulas need LaTeX (not installed) |
| HTML/SVG + Chrome + ffmpeg | No licence fee; Chrome and ffmpeg are installed [F] | Fallback; you write the timing yourself |
| Motion Canvas 3.17.2 | MIT; npm last modified Feb 2025 [F] | Skip |
| Canva | Free; Pro about ₹500/month [S] | Good for thumbnails; less repeatable |
| AI video generators | Runway free: 125 one-time credits, watermark [S] | Skip: labels and mechanisms may come out wrong [U] |

Remotion's licence [F]: "You are eligible to use Remotion for free if you are: an individual..." and may use it "non-commercially or commercially for the purpose of creating videos and images". It also warns that version 5.0 changes the licence slightly. https://www.remotion.dev/docs/license

## Voice

A 60-second script is roughly 900 characters [U].

| Option | Licence and limits | Indian English |
|---|---|---|
| **Kokoro-82M** | Apache 2.0; "We welcome the deployment of the model in real use cases" [F] | No. Best voice `af_heart` (grade A); Hindi voices grade C [F] |
| **Google Cloud TTS** | 1M characters/month free on Chirp 3: HD, then $30 per 1M; billing must be enabled [S] | **Yes**, 30 en-IN Chirp 3: HD voices [S] |
| Indic Parler-TTS | Apache 2.0 [S]; download appears gated; CPU speed untested [U] | Yes; recommended speakers Thoma, Mary [S] |
| Piper | Engine GPL-3.0-or-later [F] | No en-IN voice. Hindi: two are CC BY-NC-SA (non-commercial), one has a custom IIT-M licence [F] |
| Azure free tier | 0.5M characters; commercial use disputed [S][U] | Avoid until clarified |
| edge-tts | Unofficial route to Microsoft's voices [U] | Avoid |
| ElevenLabs Free | 10k credits; **no commercial licence**, credit required [S] | Test only |
| **ElevenLabs Starter** | $6/month, 30k credits, commercial licence [S] | Voice Library/Design; specific voices unchecked |

- ElevenLabs free output: the help centre asks for "elevenlabs.io" or "11.ai" in the title [S]. Paying later does not clearly license audio made while free [U]; regenerate it.
- Starter gives about 33 one-minute videos at 1 credit per character [U], fewer with retakes.
- Google's terms for commercial use of its audio were not checked.

Sources: https://huggingface.co/hexgrad/Kokoro-82M · https://huggingface.co/rhasspy/piper-voices · https://huggingface.co/ai4bharat/indic-parler-tts · https://cloud.google.com/text-to-speech/pricing · https://docs.cloud.google.com/text-to-speech/docs/list-voices-and-types · https://elevenlabs.io/pricing · https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform

## Captions

You already have the script, so no transcription is needed. Kokoro returns word start and end times for English (seen in its code) [F]; render them with `@remotion/captions` (MIT) [F]. For other voices, align with faster-whisper (MIT) or WhisperX (BSD-2) [F]. Check spellings of scientific terms.

## Illustrations

- **Own SVG drawn in code**: safest, consistent style.
- **NIH BioArt** https://bioart.niaid.nih.gov/terms : "free for any use, including educational, research, informational, and commercial purposes. Please review the license associated with the specific entry" [S]. Prefer Public Domain entries; some are NC or ND.
- **Servier Medical Art** https://smart.servier.com/terms-of-use/ : CC BY 4.0, commercial use allowed [S]. Credit: "Image(s) provided by Servier Medical Art (https://smart.servier.com), licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)."
- **Bioicons** https://bioicons.com : licence differs per icon (CC0, CC BY, CC BY-SA, MIT, BSD) [S]. Prefer CC0.
- **BioRender**: **avoid**. The free plan covers only social accounts that do not make personal profit; the help centre says you must have an Industry License if content earns from ads or sponsorships [S]. One academic-plan table appears to conflict [U]. Credit is "Created with BioRender.com". https://help.biorender.com/en/articles/6341666 · https://biorender.com/basic-license

## Music

- **Pixabay** https://pixabay.com/service/license-summary/ : free, no credit needed, no standalone redistribution. Some tracks are in Content ID and can still be claimed; keep the licence certificate or download link [S].
- **Meta Sound Collection** https://www.facebook.com/sound/collection/terms/ : commercial use allowed, but "You may not ... use the audio separately from the Meta Company Products" [S]. Not for the YouTube copy.
- **YouTube Audio Library**: treat as YouTube-only [U].
- **Canva audio**: popular songs are personal-use only; stock tracks cannot be used outside a Canva design [S]. https://www.canva.com/policies/content-license-agreement/

## Platform rules

- **Instagram/Meta**: requires self-disclosure of photorealistic video or "realistic-sounding audio" that was digitally created; unlabelled content can lose recommendations [S]. Switch the AI label on for AI voiceovers. https://transparency.meta.com/governance/tracking-impact/labeling-ai-content/
- **YouTube**: animation is generally exempt from disclosure [S]. https://support.google.com/youtube/answer/14328491
- YouTube monetisation rejects mass-produced "inauthentic content", including generic templated AI videos without original insight [S]. Vary each video and write your own explanations. https://support.google.com/youtube/answer/1311392

## Setup needed in this container [F]

- Remotion's browser host `remotion.media` is blocked; point Remotion at the installed Chrome with `--browser-executable=/usr/bin/google-chrome` (not test-rendered).
- Kokoro needs Python below 3.13 (container has 3.13): use a 3.12 environment, or try `kokoro-onnx`.
- Model-download hosts `cas-bridge.xethub.hf.co` and `cdn-lfs.huggingface.co` are blocked; allow them in network settings.
- Google or ElevenLabs APIs would also need network access and a key.

## Suggested first test

Make one 30-second video with Remotion. Compare the same script in Kokoro and a Google en-IN voice, and let a few students choose before paying for anything.
