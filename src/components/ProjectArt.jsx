// Illustrations used when a project has no screenshot.
const W = "rgba(255,255,255,.9)";
const W2 = "rgba(255,255,255,.35)";
const R = "#E3170A";
const F = (o) => `rgba(255,255,255,${o})`;

const art = {
  health: (
    <>
      <rect x="60" y="28" width="200" height="128" rx="12" fill={F(0.14)} stroke={W2} />
      <rect x="60" y="28" width="200" height="22" rx="12" fill={F(0.2)} />
      <circle cx="76" cy="39" r="4" fill={R} />
      <rect x="76" y="64" width="44" height="76" rx="6" fill={F(0.18)} />
      <path d="M132 128l22-18 18 10 24-26 22 14 26-18" fill="none" stroke={W} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M210 62h10v-10h10v10h10v10h-10v10h-10v-10h-10z" fill={R} />
    </>
  ),
  board: (
    <>
      <rect x="70" y="30" width="180" height="84" rx="8" fill={F(0.16)} stroke={W} strokeWidth="2.5" />
      <rect x="86" y="46" width="90" height="12" rx="4" fill={W} />
      <rect x="86" y="66" width="130" height="8" rx="4" fill={W2} />
      <rect x="86" y="82" width="110" height="8" rx="4" fill={W2} />
      <path d="M120 114v44M200 114v44" stroke={W} strokeWidth="4" />
      <path d="M252 52c-12 0-20 9-20 20 0 15 20 34 20 34s20-19 20-34c0-11-8-20-20-20z" fill={R} />
      <circle cx="252" cy="72" r="7" fill="#fff" />
    </>
  ),
  school: (
    <>
      <path d="M160 34l90 40H70z" fill={F(0.2)} stroke={W} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="84" y="74" width="152" height="70" fill={F(0.14)} stroke={W} strokeWidth="2.5" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={100 + i * 34} y="88" width="18" height="22" rx="3" fill={W} />)}
      <rect x="148" y="116" width="24" height="28" rx="3" fill={R} />
      <rect x="60" y="144" width="200" height="6" rx="3" fill={W} />
    </>
  ),
  cells: (
    <>
      {[[70, 60, 26], [110, 120, 20], [60, 130, 16], [120, 48, 14]].map(([x, y, r]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={F(0.16)} stroke={W2} />
      ))}
      {[[190, 50, 230, 90], [230, 90, 270, 60], [230, 90, 250, 140], [190, 50, 200, 120], [200, 120, 250, 140]].map(([a, b, c, d]) => (
        <line key={`${a}${b}${c}${d}`} x1={a} y1={b} x2={c} y2={d} stroke={W} strokeWidth="2" />
      ))}
      {[[190, 50], [230, 90], [270, 60], [250, 140], [200, 120]].map(([x, y]) => (
        <circle key={`n${x}${y}`} cx={x} cy={y} r="7" fill="#fff" />
      ))}
      <circle cx="230" cy="90" r="9" fill={R} />
      <path d="M140 90h30" stroke={W} strokeWidth="3" strokeDasharray="4 5" />
    </>
  ),
  ev: (
    <>
      <rect x="96" y="30" width="74" height="122" rx="12" fill={F(0.16)} stroke={W} strokeWidth="2.5" />
      <rect x="110" y="46" width="46" height="30" rx="5" fill={F(0.25)} />
      <path d="M136 88l-12 22h14l-8 20 22-28h-14l8-14z" fill={R} />
      <path d="M170 100c40 0 30 46 70 46h14" fill="none" stroke={W} strokeWidth="4" strokeLinecap="round" />
      <rect x="250" y="134" width="22" height="24" rx="5" fill="#fff" />
    </>
  ),
  water: (
    <>
      <path d="M160 30c-26 34-44 58-44 80a44 44 0 0088 0c0-22-18-46-44-80z" fill={F(0.18)} stroke={W} strokeWidth="2.5" />
      <path d="M138 112c0 14 10 24 22 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="232" cy="64" r="20" fill={R} />
      <path d="M223 64l6 6 12-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export default function ProjectArt({ name }) {
  return <svg viewBox="0 0 320 180">{art[name] || art.health}</svg>;
}
