import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';
import {useEffect, useState} from 'react';
import {Audio} from '@remotion/media';
import {AbsoluteFill, continueRender, delayRender, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {SceneArt} from './Scenes';
import {FPS, Scene, SCENES} from './timeline';
import {C} from './theme';

const Captions: React.FC<{scene: Scene}> = ({scene}) => {
  const t = useCurrentFrame() / FPS;
  // Groups of up to five words, broken at sentence ends.
  const groups: Scene['words'][] = [[]];
  for (const word of scene.words) {
    const group = groups[groups.length - 1];
    group.push(word);
    if (group.length >= 5 || /[.?!]$/.test(word.text)) groups.push([]);
  }
  const shown = groups.filter((g) => g.length && g[0].start <= t + 0.1).pop();
  if (!shown) return null;
  return (
    <div style={{position: 'absolute', top: 1170, left: 80, right: 80, textAlign: 'center', fontSize: 52, fontWeight: 800, lineHeight: 1.3, color: C.text}}>
      {shown.map((word, i) => (
        <span key={i} style={{color: t >= word.start && t < word.end ? C.accent : C.text}}>{word.text} </span>
      ))}
    </div>
  );
};

const Legend: React.FC = () => (
  <div style={{position: 'absolute', top: 500, left: 80, right: 80, display: 'flex', justifyContent: 'center', gap: 40, fontSize: 30, fontWeight: 600, color: C.dim}}>
    {[['old DNA', C.old], ['new DNA', C.newDna], ['RNA primer', C.rna]].map(([label, color]) => (
      <span key={label} style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <span style={{width: 40, height: 14, borderRadius: 7, background: color}} />{label}
      </span>
    ))}
  </div>
);

export const Video: React.FC = () => {
  const [handle] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all([document.fonts.load('800 40px Inter'), document.fonts.load('600 40px Inter')]).then(() => continueRender(handle));
  }, [handle]);

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: 'Inter, sans-serif'}}>
      {SCENES.map((scene) => (
        <Sequence key={scene.id} from={scene.from} durationInFrames={scene.frames}>
          {scene.audio ? (
            <Audio
              src={staticFile(scene.audio.file)}
              trimBefore={Math.round(scene.audio.trimStart * FPS)}
              trimAfter={Math.round((scene.audio.trimStart + scene.audio.seconds) * FPS)}
            />
          ) : null}
          <div style={{position: 'absolute', top: 270, left: 0, right: 0, textAlign: 'center', fontSize: 30, fontWeight: 600, color: C.dim}}>
            <i>E. coli</i> (bacteria) · simplified, not to scale
          </div>
          <div style={{position: 'absolute', top: 340, left: 80, right: 80, textAlign: 'center', fontSize: 84, fontWeight: 800, color: C.text}}>
            {scene.headline}
          </div>
          {scene.id === 'rule' ? null : <Legend />}
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            <SceneArt scene={scene} />
          </svg>
          <Captions scene={scene} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
