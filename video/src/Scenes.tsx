import {interpolate, useCurrentFrame} from 'remotion';
import {Diagram, Fragment, PRIMER, Tag} from './Diagram';
import {at, FPS, Scene} from './timeline';
import {C} from './theme';

const ramp = (t: number, from: number, to: number, a = 0, b = 1) =>
  interpolate(t, [from, Math.max(to, from + 0.01)], [a, b], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

const A: Fragment = {right: 350, left: 130, replaced: 0, nick: 16};
const B: Fragment = {right: 560, left: 350, replaced: 0, nick: 16};
const C3: Fragment = {right: 780, left: 560, replaced: 0, nick: 16};

const Hook: React.FC<{t: number; scene: Scene}> = ({t, scene}) => {
  const smooth = ramp(t, 0, at(scene, 'smoothly') + 0.6);
  const pieces = ramp(t, at(scene, 'other'), at(scene, 'pieces') + 0.5) * 4;
  return (
    <g>
      <line x1={130} x2={950} y1={620} y2={620} stroke={C.old} strokeWidth={22} />
      <line x1={130} x2={130 + 820 * smooth} y1={680} y2={680} stroke={C.newDna} strokeWidth={30} />
      <line x1={130} x2={950} y1={900} y2={900} stroke={C.old} strokeWidth={22} />
      {[0, 1, 2, 3].map((i) => {
        const grow = Math.min(1, Math.max(0, pieces - i));
        const x = 130 + i * 210;
        return <line key={i} x1={x + 190 * (1 - grow)} x2={x + 190} y1={840} y2={840} stroke={C.newDna} strokeWidth={30} />;
      })}
      <text x={540} y={1085} textAnchor="middle" fontSize={150} fontWeight={800} fill={C.accent} opacity={ramp(t, at(scene, 'why') - 0.2, at(scene, 'why') + 0.1)}>WHY?</text>
    </g>
  );
};

const Rule: React.FC<{t: number; scene: Scene}> = ({t, scene}) => {
  const join = ramp(t, at(scene, 'adds'), at(scene, 'end') + 0.3);
  const xs = [200, 320, 440, 560];
  const x = 680 + 220 * (1 - join);
  const y = 820 - 230 * (1 - join);
  return (
    <g>
      <line x1={130} x2={950} y1={720} y2={720} stroke={C.old} strokeWidth={24} />
      <text x={92} y={736} textAnchor="middle" fontSize={48} fontWeight={800} fill={C.text}>3′</text>
      <text x={995} y={736} textAnchor="middle" fontSize={48} fontWeight={800} fill={C.text}>5′</text>
      <line x1={200} x2={560} y1={820} y2={820} stroke={C.newDna} strokeWidth={14} />
      {xs.map((cx) => <circle key={cx} cx={cx} cy={820} r={46} fill={C.newDna} />)}
      <line x1={560} x2={x} y1={820} y2={y} stroke={C.newDna} strokeWidth={14} opacity={join >= 1 ? 1 : 0} />
      <circle cx={x} cy={y} r={46} fill={join >= 1 ? C.newDna : C.accent} />
      <text x={92} y={836} textAnchor="middle" fontSize={48} fontWeight={800} fill={C.text}>5′</text>
      <text x={join >= 1 ? 775 : 655} y={836} textAnchor="middle" fontSize={48} fontWeight={800} fill={C.accent}>3′</text>
      <g opacity={ramp(t, at(scene, 'grows'), at(scene, 'grows') + 0.3)}>
        <path d={`M 200 960 L ${200 + 640 * ramp(t, at(scene, 'grows'), at(scene, 'grows') + 1.6)} 960`} stroke={C.accent} strokeWidth={16} />
        <path d={`M ${200 + 640 * ramp(t, at(scene, 'grows'), at(scene, 'grows') + 1.6)} 928 l 46 32 l -46 32 z`} fill={C.accent} />
        <text x={540} y={1060} textAnchor="middle" fontSize={76} fontWeight={800} fill={C.accent}>5′ → 3′</text>
      </g>
    </g>
  );
};

export const SceneArt: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const end = scene.frames / FPS;

  if (scene.id === 'hook') return <Hook t={t} scene={scene} />;
  if (scene.id === 'rule') return <Rule t={t} scene={scene} />;

  if (scene.id === 'fork') {
    const forkX = ramp(t, at(scene, 'helicase'), at(scene, 'helicase') + 2.2, 590, 670);
    return <Diagram forkX={forkX} helicase />;
  }

  if (scene.id === 'guess') {
    const start = scene.words[scene.words.length - 1].end;
    const left = Math.min(3, Math.max(0, start + 3 - t));
    return (
      <g>
        <Diagram forkX={670} />
        <g opacity={ramp(t, start - 0.2, start)}>
          <circle cx={360} cy={800} r={82} fill="none" stroke={C.dim} strokeWidth={14} />
          <circle cx={360} cy={800} r={82} fill="none" stroke={C.accent} strokeWidth={14}
            strokeDasharray={515} strokeDashoffset={515 * (1 - left / 3)} transform="rotate(-90 360 800)" />
          <text x={360} y={830} textAnchor="middle" fontSize={90} fontWeight={800} fill={C.accent}>{Math.max(1, Math.ceil(left))}</text>
        </g>
      </g>
    );
  }

  if (scene.id === 'leading') {
    const go = at(scene, 'follows') - 0.6;
    const forkX = ramp(t, go, end - 0.4, 670, 760);
    const leadEnd = ramp(t, at(scene, 'polymerase'), end - 0.4, 190, 640);
    return (
      <g>
        <Diagram forkX={forkX} helicase leadEnd={leadEnd} />
        <Tag x={Math.max(240, leadEnd - 40)} y={755} label="Pol III" color={C.enzyme} />
      </g>
    );
  }

  if (scene.id === 'lagging') {
    const primase = at(scene, 'primase');
    const build = at(scene, 'builds');
    const again = at(scene, 'again');
    const forkX = ramp(t, again - 0.2, again + 1, 670, 890);
    const bLeft = ramp(t, build, again - 0.3, B.right - PRIMER, B.left);
    const second = again + 1;
    const cLeft = ramp(t, second + 0.4, second + 2.2, C3.right - PRIMER, C3.left);
    const fragments: Fragment[] = [A];
    if (t >= primase) fragments.push({...B, left: bLeft});
    if (t >= second) fragments.push({...C3, left: cLeft});
    const onC = t >= second;
    return (
      <g>
        <Diagram forkX={forkX} leadEnd={forkX - 110} fragments={fragments} />
        {t >= primase && t < build ? <Tag x={530} y={838} label="Primase" color={C.rna} /> : null}
        {t >= second && t < second + 0.4 ? <Tag x={750} y={838} label="Primase" color={C.rna} /> : null}
        {t >= build && (t < again || (onC && t >= second + 0.4)) ? (
          <Tag x={onC ? cLeft + 30 : bLeft + 30} y={838} label="Pol III" color={C.enzyme} />
        ) : null}
        <text x={540} y={1080} textAnchor="middle" fontSize={58} fontWeight={800} fill={C.accent}
          opacity={ramp(t, at(scene, 'okazaki') - 0.2, at(scene, 'okazaki') + 0.2)}>Okazaki fragments</text>
      </g>
    );
  }

  const finished = [
    {...A, replaced: 0, nick: 16},
    {...B, replaced: 0, nick: 16},
    {...C3},
  ];

  if (scene.id === 'finish') {
    const swap = ramp(t, at(scene, 'swaps'), at(scene, 'DNA') + 0.8);
    const seal = at(scene, 'ligase');
    const nick = ramp(t, seal + 0.3, seal + 1.3, 16, 0);
    const done = finished.map((f, i) => (i < 2 ? {...f, replaced: swap, nick} : f));
    return (
      <g>
        <Diagram forkX={890} leadEnd={780} fragments={done} />
        {t < seal ? (
          <g>
            <Tag x={B.right - PRIMER * swap + 20} y={838} label="Pol I" color={C.accent} />
            <Tag x={A.right - PRIMER * swap + 20} y={838} label="Pol I" color={C.accent} />
          </g>
        ) : (
          <g>
            <Tag x={290} y={1030} label="Ligase" color={C.helicase} />
            <Tag x={520} y={1030} label="Ligase" color={C.helicase} />
          </g>
        )}
      </g>
    );
  }

  const blink = 0.35 + 0.65 * Math.abs(Math.sin(t * 4));
  return (
    <g>
      <Diagram forkX={890} leadEnd={780} blink={blink} fragments={finished.map((f, i) => (i < 2 ? {...f, replaced: 1} : f))} />
      <text x={540} y={1120} textAnchor="middle" fontSize={56} fontWeight={800} fill={C.accent}>Comment your answer ↓</text>
    </g>
  );
};
