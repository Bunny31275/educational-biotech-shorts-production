// The 60-second script. `min` is the planned scene length in seconds,
// `pause` is silence kept after the voice for the viewer to guess.
export const BEATS = [
  {id: 'hook', min: 6, pause: 0, headline: 'Why in pieces?',
    text: 'One DNA strand is copied smoothly. The other is copied in pieces. Why?'},
  {id: 'fork', min: 8.5, pause: 0, headline: 'The replication fork',
    text: 'This is a replication fork in E. coli. Helicase opens the DNA. The two strands run in opposite directions.'},
  {id: 'rule', min: 8.5, pause: 0, headline: 'The one rule',
    text: 'DNA polymerase adds nucleotides only to a three prime end. So new DNA grows five prime to three prime.'},
  {id: 'guess', min: 9, pause: 3, headline: 'Top or bottom?',
    text: 'The fork is moving right. Which strand has a problem, top or bottom? Guess!'},
  {id: 'leading', min: 5.5, pause: 0, headline: 'Leading strand',
    text: 'Top: Polymerase Three just follows the fork. That is the leading strand.'},
  {id: 'lagging', min: 12.5, pause: 0, headline: 'Lagging strand',
    text: 'Bottom runs the other way. So primase lays a short RNA primer, and Polymerase Three builds away from the fork. Again and again. These pieces are Okazaki fragments.'},
  {id: 'finish', min: 5, pause: 0, headline: 'Clean up and seal',
    text: 'Polymerase One swaps the RNA for DNA. Ligase seals the nicks.'},
  {id: 'question', min: 5, pause: 1.5, headline: 'Your turn',
    text: 'If ligase stopped working, what would you see?'},
] as const;

export type BeatId = (typeof BEATS)[number]['id'];
