import {C} from './theme';

const TOP = 640;
const BOTTOM = 960;
const MID = 800;
const NEW_TOP = 694;
const NEW_BOTTOM = 906;
const START = 130;
export const PRIMER = 60;

export type Fragment = {
  right: number; // 5' end (where its primer sits)
  left: number; // 3' end, moves left as DNA is added
  replaced: number; // 0..1 of the primer swapped for DNA
  nick: number; // width of the unsealed gap, 0 when sealed
};

type Props = {
  forkX: number;
  labels?: boolean;
  helicase?: boolean;
  leadEnd?: number | null;
  fragments?: Fragment[];
  blink?: number;
};

const Line: React.FC<{x1: number; x2: number; y: number; color: string}> = ({x1, x2, y, color}) =>
  x2 - x1 > 0.5 ? <line x1={x1} x2={x2} y1={y} y2={y} stroke={color} strokeWidth={22} /> : null;

/** Arrowhead marking a growing 3' end. dir 1 points right, -1 left. */
const Tip: React.FC<{x: number; y: number; dir: 1 | -1}> = ({x, y, dir}) => (
  <path d={`M ${x} ${y - 26} L ${x + 30 * dir} ${y} L ${x} ${y + 26} Z`} fill={C.newDna} />
);

const End: React.FC<{x: number; y: number; t: string}> = ({x, y, t}) => (
  <text x={x} y={y + 16} textAnchor="middle" fontSize={48} fontWeight={800} fill={C.text}>{t}</text>
);

export const Tag: React.FC<{x: number; y: number; label: string; color: string; opacity?: number}> = ({x, y, label, color, opacity = 1}) => {
  const width = label.length * 22 + 44;
  return (
    <g opacity={opacity}>
      <rect x={x - width / 2} y={y - 34} width={width} height={68} rx={34} fill={color} />
      <text x={x} y={y + 14} textAnchor="middle" fontSize={40} fontWeight={800} fill={C.bg}>{label}</text>
    </g>
  );
};

/** The fork moves right. Top template runs 3'->5', bottom 5'->3' (left to right). */
export const Diagram: React.FC<Props> = ({forkX, labels = true, helicase = false, leadEnd = null, fragments = [], blink = 1}) => {
  const flat = forkX - 100;
  const template = (y: number) => `M ${START} ${y} L ${flat} ${y} C ${flat + 55} ${y}, ${forkX - 55} ${MID}, ${forkX} ${MID}`;
  const wave = (sign: number) => {
    let d = `M ${forkX} ${MID}`;
    for (let x = forkX; x <= 985; x += 5) d += ` L ${x} ${MID + sign * 34 * Math.sin((x - forkX) / 26)}`;
    return d;
  };
  const rungs: number[] = [];
  for (let x = forkX + 40; x <= 975; x += 27) rungs.push(x);
  return (
    <g fill="none" strokeLinecap="butt">
      <path d={template(TOP)} stroke={C.old} strokeWidth={22} />
      <path d={template(BOTTOM)} stroke={C.old} strokeWidth={22} />
      {rungs.map((x) => (
        <line key={x} x1={x} x2={x} y1={MID - 34 * Math.sin((x - forkX) / 26)} y2={MID + 34 * Math.sin((x - forkX) / 26)} stroke={C.old} strokeWidth={6} />
      ))}
      <path d={wave(1)} stroke={C.old} strokeWidth={16} />
      <path d={wave(-1)} stroke={C.old} strokeWidth={16} />

      {labels ? (
        <g>
          <End x={92} y={TOP} t="3′" />
          <End x={92} y={BOTTOM} t="5′" />
          <End x={1018} y={MID - 48} t="5′" />
          <End x={1018} y={MID + 48} t="3′" />
        </g>
      ) : null}

      {leadEnd !== null && leadEnd > START ? (
        <g>
          <Line x1={START} x2={Math.min(leadEnd, START + PRIMER)} y={NEW_TOP} color={C.rna} />
          <Line x1={START + PRIMER} x2={leadEnd} y={NEW_TOP} color={C.newDna} />
          {leadEnd > START + PRIMER ? <Tip x={leadEnd} y={NEW_TOP} dir={1} /> : null}
        </g>
      ) : null}

      {fragments.map((f, i) => {
        const p0 = f.right - PRIMER;
        const swapped = f.right - PRIMER * f.replaced;
        // Once the older neighbour's primer is filled in, this 3' end has moved on to the nick.
        const extended = i > 0 && fragments[i - 1].replaced > 0;
        return (
          <g key={i}>
            <Line x1={f.left} x2={p0} y={NEW_BOTTOM} color={C.newDna} />
            <Line x1={p0} x2={swapped} y={NEW_BOTTOM} color={C.rna} />
            <Line x1={swapped} x2={f.right} y={NEW_BOTTOM} color={C.newDna} />
            {f.left < p0 && !extended ? <Tip x={f.left} y={NEW_BOTTOM} dir={-1} /> : null}
            {f.replaced >= 1 && f.nick > 0.5 ? (
              <g>
                <rect x={p0 - f.nick / 2} y={NEW_BOTTOM - 30} width={f.nick} height={60} fill={C.bg} />
                <circle cx={p0} cy={NEW_BOTTOM} r={46} stroke={C.accent} strokeWidth={7} opacity={blink} />
              </g>
            ) : null}
          </g>
        );
      })}

      {helicase ? (
        <g>
          <ellipse cx={forkX - 62} cy={MID + 110} rx={40} ry={62} stroke={C.helicase} strokeWidth={24} transform={`rotate(38 ${forkX - 62} ${MID + 110})`} />
          <Tag x={Math.min(forkX + 100, 880)} y={1020} label="Helicase" color={C.helicase} />
        </g>
      ) : null}
    </g>
  );
};
