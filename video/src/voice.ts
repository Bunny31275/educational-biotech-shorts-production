// Voice clips and their word timings (seconds within each file).
// A clip covers consecutive beats; its words must match the script text.
// Beats not covered by a clip are silent, with estimated caption timing.
// Voice: ElevenLabs (elevenlabs.io), free plan, not for monetised use.
export type Word = {text: string; start: number; end: number};
export type Clip = {file: string; beats: string[]; words: Word[]};

const w = (text: string, start: number, end: number): Word => ({text, start, end});

export const CLIPS: Clip[] = [
  {
    file: 'voice/line1.mp3',
    beats: ['hook'],
    words: [
      w('One', 0, 0.24), w('DNA', 0.32, 0.64), w('strand', 0.72, 1.12), w('is', 1.2, 1.28),
      w('copied', 1.36, 1.76), w('smoothly.', 1.84, 2.6), w('The', 2.8, 2.96), w('other', 3.04, 3.36),
      w('is', 3.44, 3.52), w('copied', 3.6, 3.92), w('in', 4, 4.08), w('pieces.', 4.16, 4.72),
      w('Why?', 5.04, 5.68),
    ],
  },
  {
    file: 'voice/lines2-8.mp3',
    beats: ['fork', 'rule', 'guess', 'leading', 'lagging', 'finish', 'question'],
    words: [
      w('This', 0, 0.21), w('is', 0.24, 0.36), w('a', 0.4, 0.48), w('replication', 0.56, 1.2), w('fork', 1.28, 1.6), w('in', 1.68, 1.76), w('E.', 1.84, 2), w('coli.', 2.16, 2.4), w('Helicase', 2.8, 3.36), w('opens', 3.44, 3.76), w('the', 3.84, 3.92), w('DNA.', 4, 4.72), w('The', 4.8, 4.88), w('two', 4.96, 5.04), w('strands', 5.12, 5.52), w('run', 5.6, 5.84), w('in', 5.96, 6.08), w('opposite', 6.16, 6.4), w('directions.', 6.48, 7.12),
      w('DNA', 7.52, 7.84), w('polymerase', 7.92, 8.48), w('adds', 8.56, 8.8), w('nucleotides', 8.88, 9.52), w('only', 9.68, 10), w('to', 10.08, 10.16), w('a', 10.24, 10.32), w('three', 10.4, 10.56), w('prime', 10.64, 10.88), w('end.', 10.96, 11.52), w('So', 11.6, 11.68), w('new', 11.76, 11.92), w('DNA', 12, 12.32), w('grows', 12.4, 12.72), w('five', 12.8, 13.04), w('prime', 13.12, 13.44), w('to', 13.52, 13.68), w('three', 13.8, 13.92), w('prime.', 14.04, 14.56),
      w('The', 14.6, 14.64), w('fork', 14.72, 15.04), w('is', 15.12, 15.2), w('moving', 15.28, 15.52), w('right.', 15.6, 16.16), w('Which', 16.4, 16.56), w('strand', 16.72, 16.88), w('has', 16.96, 17.04), w('a', 17.067, 17.093), w('problem,', 17.12, 17.76), w('top', 17.84, 18.08), w('or', 18.24, 18.32), w('bottom?', 18.4, 18.92), w('Guess!', 19.12, 19.8),
      w('Top:', 20.08, 20.6), w('Polymerase', 20.8, 21.28), w('Three', 21.36, 21.6), w('just', 21.76, 22), w('follows', 22.16, 22.48), w('the', 22.52, 22.56), w('fork.', 22.64, 23.12), w('That', 23.28, 23.52), w('is', 23.6, 23.68), w('the', 23.76, 23.8), w('leading', 23.84, 24.16), w('strand.', 24.24, 24.64),
      w('Bottom', 25.04, 25.44), w('runs', 25.52, 25.76), w('the', 25.8, 25.84), w('other', 26, 26.16), w('way.', 26.24, 26.72), w('So', 26.8, 26.88), w('primase', 26.96, 27.44), w('lays', 27.52, 27.68), w('a', 27.76, 27.84), w('short', 27.92, 28.16), w('RNA', 28.24, 28.56), w('primer,', 28.76, 29.12), w('and', 29.16, 29.2), w('Polymerase', 29.28, 29.84), w('Three', 29.92, 30.16), w('builds', 30.32, 30.64), w('away', 30.72, 30.96), w('from', 31.04, 31.2), w('the', 31.24, 31.28), w('fork.', 31.36, 31.84), w('Again', 32.04, 32.24), w('and', 32.4, 32.48), w('again.', 32.68, 33.12), w('These', 33.36, 33.52), w('pieces', 33.6, 34), w('are', 34.08, 34.24), w('Okazaki', 34.32, 34.8), w('fragments.', 34.88, 35.64),
      w('Polymerase', 35.84, 36.4), w('One', 36.48, 36.72), w('swaps', 36.8, 37.12), w('the', 37.2, 37.28), w('RNA', 37.36, 37.76), w('for', 37.84, 37.92), w('DNA.', 38, 38.48), w('Ligase', 38.8, 39.28), w('seals', 39.44, 39.76), w('the', 39.8, 39.84), w('nicks.', 39.92, 40.44),
      w('If', 40.64, 40.8), w('ligase', 40.92, 41.2), w('stopped', 41.36, 41.52), w('working,', 41.6, 42.16), w('what', 42.24, 42.32), w('would', 42.4, 42.48), w('you', 42.56, 42.64), w('see?', 42.76, 43.2),
    ],
  },
];
