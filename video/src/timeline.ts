import {BEATS, BeatId} from './script';
import {CLIPS, Word} from './voice';

export const FPS = 30;

export type Scene = {
  id: BeatId;
  headline: string;
  from: number; // frames
  frames: number;
  words: Word[]; // seconds from the start of the scene
  audio: null | {file: string; trimStart: number; seconds: number};
};

const tokens = (text: string) => text.split(/\s+/);
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const estimate = (text: string): Word[] => {
  let t = 0.2;
  return tokens(text).map((word) => {
    const length = 0.2 + word.length * 0.045;
    const out = {text: word, start: t, end: t + length};
    t = out.end + (/[.?!]$/.test(word) ? 0.3 : 0.03);
    return out;
  });
};

const used = new Map<string, number>(); // words already taken from each clip
let cursor = 0;

export const SCENES: Scene[] = BEATS.map((beat) => {
  const clip = CLIPS.find((c) => c.beats.includes(beat.id));
  let words = estimate(beat.text);
  let audio: Scene['audio'] = null;

  if (clip) {
    const count = tokens(beat.text).length;
    const offset = used.get(clip.file) ?? 0;
    const taken = clip.words.slice(offset, offset + count);
    used.set(clip.file, offset + count);
    const got = clean(taken.map((x) => x.text).join(''));
    if (got !== clean(beat.text)) {
      throw new Error(`Voice words do not match the script in beat "${beat.id}": ${got}`);
    }
    // Keep a little air around the lines without catching the neighbouring words.
    const before = offset > 0 ? clip.words[offset - 1].end : 0;
    const after = clip.words[offset + count]?.start ?? Infinity;
    const trimStart = Math.max(before, taken[0].start - 0.05);
    const trimEnd = Math.min(after, taken[count - 1].end + 0.2);
    words = taken.map((x) => ({text: x.text, start: x.start - trimStart, end: x.end - trimStart}));
    audio = {file: clip.file, trimStart, seconds: trimEnd - trimStart};
  }

  const spoken = words[words.length - 1].end;
  const seconds = Math.max(beat.min, spoken + beat.pause + 0.4);
  const scene = {id: beat.id, headline: beat.headline, from: cursor, frames: Math.round(seconds * FPS), words, audio};
  cursor += scene.frames;
  return scene;
});

export const TOTAL_FRAMES = cursor;

/** Start time (seconds) of the nth occurrence of a word in a scene. */
export const at = (scene: Scene, word: string, nth = 0): number => {
  const found = scene.words.filter((x) => clean(x.text) === clean(word))[nth];
  if (!found) throw new Error(`Word "${word}" is not in beat "${scene.id}"`);
  return found.start;
};
