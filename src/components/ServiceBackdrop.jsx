import React from 'react';

/*
 * Line art behind each service card, drawn in a 320x240 box pinned to the
 * card's top right corner. `line` strokes draw themselves in once on arrival;
 * anything marked `svc-live` lights up while the card is hovered or focused.
 */
const line = { className: 'svc-line', pathLength: 1 };

const SHIELD = 'M0-70 58-48V4C58 44 30 66 0 80-30 66-58 44-58 4V-48Z';
const CODE_ROWS = [
  [96, 44, 70], [178, 44, 34],
  [114, 66, 46], [172, 66, 84],
  [132, 88, 96], [240, 88, 26],
  [132, 110, 54], [198, 110, 58],
  [114, 132, 88],
  [96, 154, 42],
];
const TRACES = [
  'M200 72H168L146 50H104', 'M200 92H132', 'M200 112H172L150 134H98',
  'M264 72H286L302 56', 'M264 112H284L304 132',
  'M218 60V34L236 16', 'M246 60V40L262 24', 'M218 124V152L198 172H160', 'M246 124V150L268 172',
];
const TRACE_ENDS = [[104, 50], [132, 92], [98, 134], [302, 56], [304, 132], [236, 16], [262, 24], [160, 172], [268, 172]];
const API_NODES = [[122, 44], [106, 116], [168, 172], [262, 166], [300, 96], [268, 30], [192, 24]];
const HUB = [214, 98];
/** Spokes start at the rim of the hub, not its centre. */
const spoke = ([x, y]) => {
  const k = 26 / Math.hypot(x - HUB[0], y - HUB[1]);
  return `M${(HUB[0] + (x - HUB[0]) * k).toFixed(1)} ${(HUB[1] + (y - HUB[1]) * k).toFixed(1)} ${x} ${y}`;
};
const DISKS = [44, 80, 116];

const ART = {
  'security-assessment': (
    <g transform="translate(228 100)">
      {[0.62, 1, 1.38].map((k) => (
        <path key={k} {...line} d={SHIELD} transform={`scale(${k})`} />
      ))}
      <path className="svc-line svc-live" pathLength={1} d="M-20 4-5 19 24-13" strokeWidth="5" />
    </g>
  ),
  'full-stack': (
    <>
      <path {...line} d="M74 62 40 99 74 136M286 62 320 99 286 136" strokeWidth="5" />
      {CODE_ROWS.map(([x, y, w], i) => (
        <path key={`${x}-${y}`} className={`svc-line${i % 3 ? '' : ' svc-live'}`} pathLength={1} d={`M${x} ${y}h${w}`} strokeWidth="6" />
      ))}
    </>
  ),
  'soc-monitoring': (
    <g transform="translate(228 98)">
      {[28, 58, 88, 118].map((r) => (
        <circle key={r} {...line} r={r} />
      ))}
      <path {...line} d="M-118 0H118M0-118V118" />
      <path className="svc-sweep" d="M0 0V-118A118 118 0 0 1 83.4-83.4Z" />
      {[[34, -42], [-52, -22], [-22, 60], [66, 30]].map(([x, y]) => (
        <circle key={x} className="svc-dot svc-live" cx={x} cy={y} r="4.5" />
      ))}
    </g>
  ),
  'dashboard-ui': (
    <>
      {[[104, 24, 196, 26], [104, 62, 52, 122], [168, 62, 132, 62], [168, 136, 60, 48], [240, 136, 60, 48]].map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} {...line} x={x} y={y} width={w} height={h} rx="7" />
      ))}
      <path className="svc-line svc-live" pathLength={1} d="M180 108 200 92 218 100 240 78 262 88 288 72" strokeWidth="3" />
      {[[180, 18], [194, 28], [208, 12]].map(([x, h]) => (
        <path key={x} className="svc-line svc-live" pathLength={1} d={`M${x} 174v-${h}`} strokeWidth="6" />
      ))}
      <path {...line} d="M118 82h24M118 98h16M118 114h22M254 152h32M254 166h20" strokeWidth="4" />
    </>
  ),
  'web-app-security': (
    <>
      {TRACES.map((d) => (
        <path key={d} {...line} d={d} />
      ))}
      {TRACE_ENDS.map(([x, y]) => (
        <circle key={`${x}-${y}`} className="svc-dot svc-live" cx={x} cy={y} r="4" />
      ))}
      <rect {...line} x="200" y="60" width="64" height="64" rx="10" />
      <path className="svc-line svc-live" pathLength={1} d="M220 90v-8a12 12 0 0 1 24 0v8M215 90h34v22h-34Z" strokeWidth="2.5" />
    </>
  ),
  'api-integration': (
    <>
      {API_NODES.map((node) => (
        <path key={node.join()} {...line} d={spoke(node)} />
      ))}
      <circle {...line} cx={HUB[0]} cy={HUB[1]} r="26" />
      <path className="svc-line svc-live" pathLength={1} d="M208 87c-6 0-2 9-8 11 6 2 2 11 8 11M220 87c6 0 2 9 8 11-6 2-2 11-8 11" strokeWidth="2.5" />
      {API_NODES.map(([x, y]) => (
        <circle key={`${x}-${y}`} className="svc-dot svc-live" cx={x} cy={y} r="6" />
      ))}
    </>
  ),
  'database-design': (
    <>
      {DISKS.map((y) => (
        <path key={y} {...line} d={`M178 ${y}a58 17 0 0 0 116 0v36a58 17 0 0 1-116 0Z`} />
      ))}
      <ellipse className="svc-line svc-live" pathLength={1} cx="236" cy="44" rx="58" ry="17" />
      <path {...line} d="M70 34h68v52H70ZM70 51h68M96 51v35" />
      <path className="svc-line svc-live" pathLength={1} d="M138 60h22v20h18" />
    </>
  ),
};

export default function ServiceBackdrop({ id }) {
  return (
    <div className="service-backdrop" aria-hidden="true">
      <svg viewBox="0 0 320 240" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {ART[id]}
      </svg>
    </div>
  );
}
