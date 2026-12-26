// Voice clips and their word timings (seconds within each file).
// A clip covers consecutive beats; its words must match the script text.
// Beats not covered by a clip are silent, with estimated caption timing.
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
];
