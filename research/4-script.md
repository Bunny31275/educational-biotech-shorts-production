# Scripts for biotech science shorts

**Read first:** this session's network blocked opening `www.ncbi.nlm.nih.gov` and `openstax.org`. The checks below rest on web-search excerpts, not full pages. Before publishing, open sources S1-S3 once, or allow those hosts and re-check.

## 1. Reusable template

Planning pace: **135 words/min**. 130-150 is a rule of thumb for teaching narration ([glossary](https://insertchat.com/glossary/speaking-rate)), not a measured rate for your voice. Time the first take and adjust the speed setting (0.7-1.2 in [ElevenLabs](https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech)).

| 60 s beat | Time (s) | Words | | 30 s beat | Time (s) | Words |
|---|---|---|---|---|---|---|
| Hook: a puzzle | 0-6 | 13 | | Hook | 0-3.5 | 8 |
| Set the scene | 6-14.5 | 19 | | One key rule | 3.5-10 | 15 |
| One key rule | 14.5-23 | 19 | | Guess + 2 s silence | 10-14 | 4 |
| Guess + 3 s silence | 23-32 | 14 | | Reveal | 14-25.5 | 25 |
| Reveal, easy part | 32-37.5 | 12 | | End question | 25.5-30 | 8 |
| Reveal, hard part | 37.5-50 | 28 | | | | |
| Finish the story | 50-55 | 11 | | | | |
| End question | 55-60 | 8 | | | | |
| **Total** | **60** | **~124** (~690 characters) | | **Total** | **30** | **~60** (~350 characters) |

- One idea per video. One new thing on screen as it is spoken. Highlight it, remove decoration ([Brame](https://pmc.ncbi.nlm.nih.gov/articles/PMC5132380)).
- Show keywords, not whole sentences. Test full captions too, for muted viewers.
- Generate audio beat by beat. Add silences in editing. A retake then costs only one beat.
- **Budget:** both versions are about 1,050 characters, so about 9 topics per 10,000 with no retakes, about 6 with 50% retakes.
- Third-party guides say ElevenLabs' free plan excludes commercial use and requires attribution. [Check the terms](https://elevenlabs.io/pricing) if that is your account.

## 2. First video: why is one strand copied in pieces?

Organism: ***E. coli* (bacteria)**. Keep that label on screen.

**Drawing setup (9:16):** closed double helix on the right, two opened template strands to the left. Top template: **3′ left, 5′ right**. Bottom template: **5′ left, 3′ right**. The fork moves **right**. Grey = template, blue = new DNA, red = RNA primer. Arrowheads on new DNA mark the growing 3′ end. Footer: "Simplified, not to scale".

### 60-second version (124 words)

| Time (s) | Voiceover | Screen |
|---|---|---|
| 0-6 | One DNA strand is copied smoothly. The other is copied in pieces. Why? | Top: one long blue line draws. Bottom: short blue dashes. Big "WHY?" |
| 6-14.5 | This is a replication fork in E. coli. Helicase opens the DNA. The two strands run in opposite directions. | Labels as in setup. Helicase ring around the **bottom** strand at the junction, moving right. |
| 14.5-23 | DNA polymerase adds nucleotides only to a three prime end. So new DNA grows five prime to three prime. | Zoom: a nucleotide clicks onto a 3′ end. Arrow "5′ → 3′". |
| 23-32 | The fork is moving right. Which strand has a problem, top or bottom? Guess! | Both templates bare. "TOP or BOTTOM?" 3-2-1 ring during silence. |
| 32-37.5 | Top: Polymerase Three just follows the fork. That is the leading strand. | One red primer at far left. "Pol III" extends blue **rightward**, behind helicase. |
| 37.5-50 | Bottom runs the other way. So primase lays a short RNA primer, and Polymerase Three builds away from the fork. Again and again. These pieces are Okazaki fragments. | One older fragment already at far left. Primase places red primer near helicase; Pol III extends it **leftward** until it meets the older primer. Fork advances; repeat. Each red primer is at its fragment's **right** (5′) end. |
| 50-55 | Polymerase One swaps the RNA for DNA. Ligase seals the nicks. | "Pol I" on the newer (right) fragment's 3′ end moves **left**, turning the older primer blue. "Ligase" closes the remaining break. |
| 55-60 | If ligase stopped working, what would you see? | Unsealed breaks blink. "Comment your answer." |

### 30-second version (60 words)

| Time (s) | Voiceover | Screen |
|---|---|---|
| 0-3.5 | Why is one DNA strand copied in pieces? | Smooth line versus dashes. |
| 3.5-10 | DNA polymerase builds only five prime to three prime, but the strands run opposite ways. | Setup labels; helicase on bottom strand. |
| 10-14 | Which strand struggles? Guess! | Fork arrow pointing right; 2 s countdown. |
| 14-25.5 | Top is continuous: the leading strand. Bottom is made in Okazaki fragments, each started by an RNA primer. Primers are replaced, then ligase joins the pieces. | Top grows right. Bottom fragments grow left, newest nearest fork. Red turns blue, leftward; breaks close. |
| 25.5-30 | In E. coli, which enzyme replaces the primers? | "Pol ___ ?" |

## 3. Pause-and-guess and end question

- **Guess:** "Top or bottom?" Answer: bottom. Guessing before the answer helps learning in studies ([meta-analysis](https://link.springer.com/10.1007/s10648-023-09814-5)); not tested specifically on Reels.
- **60 s end question:** ligase failure. Pinned answer: Okazaki fragments stay unjoined.
- **30 s end question:** DNA polymerase I.

## 4. Fact check

| Claim or visual | Verdict (organism) | Source |
|---|---|---|
| New DNA grows 5′→3′; polymerase needs an existing 3′ end | Correct (both) | S1, S3 |
| Templates antiparallel; leading continuous toward fork, lagging in pieces away from it | Correct (both) | S1, S3 |
| Strand-end labels, rightward fork, left/right arrows | Consistent: my geometric deduction from the two rows above | S1 |
| Helicase opens DNA; ring on bottom (lagging) template | Correct for *E. coli* DnaB (5′→3′). Eukaryotic CMG goes 3′→5′ on the **leading** template | S4, S5 |
| Primase makes RNA primer; leading needs one at the start, each fragment needs its own | Correct. Eukaryotes: Pol α-primase makes RNA plus short DNA | S1, S2 |
| Pol III makes both strands | Correct in *E. coli*. Eukaryotes: mainly Pol ε leading, Pol δ lagging | S2, S6 |
| Pol I removes RNA and fills with DNA | Correct in *E. coli*. Eukaryotes: Pol δ with FEN1 (sometimes Dna2) | S2, S3, S7 |
| Ligase seals nicks; without it fragments stay unjoined | Correct (both); second part follows from the first | S2, S3 |
| Fragment size (not spoken) | About 1,000-2,000 nt in bacteria, 100-200 in eukaryotes | S1 |

**Simplifications:** clamp, SSB, topoisomerase and the lagging-strand loop are omitted. The two strands are really made at the same time; showing them in turn is for clarity. Bacteria have two forks per origin; one is shown. Primer length is left unnumbered because sources differ.

**Sources**

- S1 [Molecular Biology of the Cell](https://www.ncbi.nlm.nih.gov/books/NBK26850/)
- S2 [The Cell](https://www.ncbi.nlm.nih.gov/sites/books/NBK9940/)
- S3 [OpenStax Biology 2e, 14.4](https://openstax.org/books/biology-2e/pages/14-4-dna-replication-in-prokaryotes)
- S4 [Helicase review](https://pmc.ncbi.nlm.nih.gov/articles/PMC7164108/)
- S5 [CMG direction](https://pmc.ncbi.nlm.nih.gov/articles/PMC5381960/)
- S6 [Eukaryotic fork](https://pmc.ncbi.nlm.nih.gov/articles/PMC5597965/)
- S7 [Okazaki fragment metabolism](https://pmc.ncbi.nlm.nih.gov/articles/PMC3552508/)
