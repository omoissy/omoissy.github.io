import type { VisualId } from "@/content/site";

// Simple 16:10 diagrams, one per project. Shapes are schematic; the only numbers shown
// are the sourced figures from content/site.ts.
const T = "#0f5c63";
const L = "#9db8b8";
const A = "#e08a12";
const INK = "#17262a";

function Frame({ alt, children }: { alt: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full" role="img" aria-label={alt} preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}
const Label = ({ x, y, children, size = 12, anchor = "middle", weight = 600, fill = INK }: { x: number; y: number; children: React.ReactNode; size?: number; anchor?: "start" | "middle" | "end"; weight?: number; fill?: string }) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} fontWeight={weight} fill={fill} fontFamily="ui-sans-serif, system-ui, sans-serif">{children}</text>
);

const visuals: Record<VisualId, () => React.ReactNode> = {
  sensor: () => (
    <>
      <rect x="30" y="62" width="270" height="70" fill={T} opacity="0.08" />
      <line x1="30" y1="62" x2="300" y2="62" stroke={T} strokeDasharray="4 4" />
      <line x1="30" y1="132" x2="300" y2="132" stroke={T} strokeDasharray="4 4" />
      <Label x={304} y={58} anchor="end" size={11} weight={500}>+3σ</Label>
      <Label x={304} y={146} anchor="end" size={11} weight={500}>−3σ</Label>
      <polyline fill="none" stroke={INK} strokeWidth="2" points="30,100 50,92 70,108 90,96 110,104 130,90 150,110 170,98 190,102 210,40 230,100 250,94 270,106 290,98" />
      <circle cx="210" cy="40" r="7" fill={A} />
      <Label x={210} y={26} size={12} fill={A}>flagged</Label>
      <Label x={30} y={180} anchor="start" size={12} weight={500}>12 offshore wells · 50,000+ readings a day</Label>
    </>
  ),
  chemistry: () => (
    <>
      {Array.from({ length: 6 }).map((_, r) => (
        <g key={r}>
          <rect x="24" y={24 + r * 22} width="150" height="16" rx="3" fill="#fff" stroke={L} />
          <rect x="30" y={29 + r * 22} width={60 + ((r * 23) % 50)} height="6" rx="3" fill={L} />
          {r === 3 ? (
            <path d={"M182 " + (27 + r * 22) + " l10 10 M192 " + (27 + r * 22) + " l-10 10"} stroke={A} strokeWidth="2.5" />
          ) : (
            <path d={"M181 " + (32 + r * 22) + " l4 4 l8 -9"} stroke={T} strokeWidth="2.5" fill="none" />
          )}
        </g>
      ))}
      <rect x="214" y="40" width="84" height="84" rx="10" fill={T} opacity="0.1" />
      <Label x={256} y={78} size={22} fill={T} weight={700}>99.9%</Label>
      <Label x={256} y={98} size={11} weight={500}>match with</Label>
      <Label x={256} y={112} size={11} weight={500}>expert review</Label>
      <Label x={24} y={180} anchor="start" size={12} weight={500}>3,499 of 3,503 records · 200+ pytest checks</Label>
    </>
  ),
  trips: () => (
    <>
      {[
        "M20,20 h80 v60 h-80z", "M110,20 h90 v40 h-90z", "M210,20 h90 v70 h-90z",
        "M20,90 h60 v70 h-60z", "M90,70 h110 v50 h-110z", "M90,130 h110 v30 h-110z", "M210,100 h90 v60 h-90z",
      ].map((d, i) => (
        <path key={i} d={d} fill={i === 4 || i === 2 ? T : "#fff"} fillOpacity={i === 4 || i === 2 ? 0.14 : 1} stroke={L} />
      ))}
      {[[140, 92], [148, 98], [135, 100], [152, 90], [143, 104], [250, 50], [258, 58], [244, 60], [262, 46]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill={T} />
      ))}
      <circle cx="56" cy="125" r="3.5" fill={A} />
      <circle cx="56" cy="125" r="18" fill="none" stroke={A} strokeDasharray="3 3" />
      <Label x={80} y={150} anchor="start" size={10} weight={500} fill={A}>100 m fallback</Label>
      <Label x={20} y={184} anchor="start" size={12} weight={500}>66,543 trips · DBSCAN + spatial joins</Label>
    </>
  ),
  evals: () => (
    <>
      <line x1="60" y1="150" x2="290" y2="150" stroke={L} />
      <rect x="90" y={150 - 4 * 5.5} width="54" height={4 * 5.5} fill={L} />
      <rect x="190" y={150 - 20 * 5.5} width="54" height={20 * 5.5} fill={T} />
      <Label x={117} y={120} size={16} weight={700}>4/20</Label>
      <Label x={217} y={32} size={16} weight={700} fill={T}>20/20</Label>
      <Label x={117} y={168} size={12} weight={500}>prompt v1</Label>
      <Label x={217} y={168} size={12} weight={500}>prompt v2</Label>
      <rect x="20" y="20" width="62" height="24" rx="12" fill={A} opacity="0.18" />
      <Label x={51} y={36} size={11} fill="#8a5207">CI gate</Label>
      <Label x={20} y={190} anchor="start" size={11} weight={500}>incidents passing, deterministic graders</Label>
    </>
  ),
  headline: () => (
    <>
      <path d="M40 30 H280 L220 110 H100 Z" fill={T} opacity="0.12" stroke={T} />
      <path d="M100 118 H220 L190 160 H130 Z" fill={T} opacity="0.3" stroke={T} />
      <Label x={160} y={66} size={20} weight={700}>690</Label>
      <Label x={160} y={86} size={11} weight={500}>apparent winners</Label>
      <Label x={160} y={145} size={18} weight={700} fill={T}>230</Label>
      <Label x={160} y={186} size={11} weight={500}>after correction · 1,825 experiments</Label>
    </>
  ),
  plantpulse: () => (
    <>
      <rect x="120" y="70" width="80" height="56" rx="6" fill={T} opacity="0.15" stroke={T} />
      <Label x={160} y={94} size={12} weight={700}>fct_cycles</Label>
      <Label x={160} y={112} size={11} weight={500}>265,256 rows</Label>
      {[[40, 30, "dim_engine"], [280, 30, "dim_date"], [40, 166, "dim_fleet"], [280, 166, "metrics"]].map(([x, y, t]) => (
        <g key={t as string}>
          <line x1={160} y1={98} x2={x as number} y2={y as number} stroke={L} strokeWidth="1.5" />
          <rect x={(x as number) - 38} y={(y as number) - 14} width="76" height="28" rx="5" fill="#fff" stroke={L} />
          <Label x={x as number} y={(y as number) + 4} size={11} weight={500}>{t}</Label>
        </g>
      ))}
    </>
  ),
  metrics: () => (
    <>
      <rect x="16" y="40" width="96" height="44" rx="10" fill="#fff" stroke={L} />
      <Label x={64} y={58} size={11} weight={600}>metric</Label>
      <Label x={64} y={73} size={11} weight={600}>question</Label>
      <rect x="130" y="34" width="70" height="56" rx="8" fill={T} opacity="0.15" stroke={T} />
      <Label x={165} y={58} size={11} weight={700}>semantic</Label>
      <Label x={165} y={73} size={11} weight={700}>layer</Label>
      <path d="M112 62 h16 M200 62 h18" stroke={INK} strokeWidth="1.5" />
      <rect x="220" y="26" width="84" height="74" rx="8" fill="#fff" stroke={L} />
      {[34, 50, 26, 58].map((h, i) => <rect key={i} x={232 + i * 17} y={92 - h} width="11" height={h} fill={T} />)}
      <Label x={160} y={140} size={22} weight={700} fill={T}>20/20</Label>
      <Label x={160} y={160} size={11} weight={500}>eval questions · no free-form SQL</Label>
    </>
  ),
  saemas: () => (
    <>
      <line x1="60" y1="150" x2="290" y2="150" stroke={L} />
      <rect x="95" y={150 - 0.62 * 140} width="54" height={0.62 * 140} fill={L} />
      <rect x="195" y={150 - 0.84 * 140} width="54" height={0.84 * 140} fill={T} />
      <Label x={122} y={150 - 0.62 * 140 - 8} size={15} weight={700}>0.62</Label>
      <Label x={222} y={150 - 0.84 * 140 - 8} size={15} weight={700} fill={T}>0.84</Label>
      <Label x={122} y={168} size={12} weight={500}>text only</Label>
      <Label x={222} y={168} size={12} weight={500}>hidden states</Label>
      <Label x={20} y={190} anchor="start" size={11} weight={500}>balanced accuracy · 101,168 episodes</Label>
    </>
  ),
  forecast: () => (
    <>
      <polyline fill="none" stroke={L} strokeWidth="2" points="20,110 50,90 80,120 110,80 140,105 170,85" />
      <polyline fill="none" stroke={T} strokeWidth="2.5" strokeDasharray="5 4" points="170,85 200,95 230,82 260,98 290,88" />
      <line x1="170" y1="30" x2="170" y2="130" stroke={L} strokeDasharray="2 3" />
      <Label x={176} y={40} anchor="start" size={11} weight={500}>forecast</Label>
      <rect x="40" y="148" width={18 * 6} height="12" fill={L} />
      <rect x="40" y="168" width={9 * 6} height="12" fill={T} />
      <Label x={156} y={158} anchor="start" size={11} weight={600}>18% MAPE before</Label>
      <Label x={102} y={178} anchor="start" size={11} weight={600} fill={T}>9% after</Label>
    </>
  ),
  uplift: () => (
    <>
      <line x1="60" y1="150" x2="290" y2="150" stroke={L} />
      <rect x="95" y="60" width="54" height="90" fill={L} />
      <rect x="195" y={60 - 90 * 0.062} width="54" height={90 * 1.062} fill={T} />
      <Label x={222} y={44} size={16} weight={700} fill={T}>+6.2%</Label>
      <Label x={122} y={168} size={12} weight={500}>control</Label>
      <Label x={222} y={168} size={12} weight={500}>new flow</Label>
      <Label x={20} y={190} anchor="start" size={11} weight={500}>7-day conversion · 210,000 users (relative lift)</Label>
    </>
  ),
  lakehouse: () => (
    <>
      {[["raw", "SAP · production · equipment", 30], ["transformation", "quality checks · exceptions", 82], ["curated", "master asset model", 134]].map(([t, s, y], i) => (
        <g key={t as string}>
          <rect x={40 + i * 10} y={y as number} width={240 - i * 20} height="40" rx="6" fill={T} fillOpacity={0.08 + i * 0.1} stroke={T} />
          <Label x={160} y={(y as number) + 18} size={12} weight={700}>{t}</Label>
          <Label x={160} y={(y as number) + 33} size={10} weight={500}>{s}</Label>
        </g>
      ))}
      <Label x={160} y={194} size={11} weight={600} fill={T}>1,200+ assets · Delta Lake</Label>
    </>
  ),
  rag: () => (
    <>
      <rect x="16" y="30" width="80" height="40" rx="8" fill="#fff" stroke={L} />
      <Label x={56} y={54} size={12} weight={600}>question</Label>
      <rect x="120" y="22" width="90" height="56" rx="8" fill={T} opacity="0.14" stroke={T} />
      <Label x={165} y={46} size={12} weight={700}>retrieve</Label>
      <Label x={165} y={62} size={11} weight={500}>SOP passages</Label>
      <rect x="230" y="30" width="76" height="40" rx="8" fill="#fff" stroke={L} />
      <Label x={268} y={54} size={12} weight={600}>answer</Label>
      <path d="M96 50 h22 M210 50 h18" stroke={INK} strokeWidth="1.5" />
      <rect x="120" y="100" width="90" height="36" rx="8" fill="#fff" stroke={T} />
      <Label x={165} y={123} size={11} weight={600}>validation tools</Label>
      <path d="M165 78 v20" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <rect x="230" y="100" width="76" height="36" rx="8" fill={A} opacity="0.18" stroke={A} />
      <Label x={268} y={123} size={11} weight={600}>expert review</Label>
      <path d="M210 118 h18" stroke={INK} strokeWidth="1.5" />
      <Label x={20} y={170} anchor="start" size={12} weight={500}>5-tier evaluation · 4 acceptance tests</Label>
    </>
  ),
  failure: () => (
    <>
      <line x1="24" y1="150" x2="300" y2="150" stroke={L} />
      <line x1="24" y1="70" x2="300" y2="70" stroke={A} strokeDasharray="5 4" />
      <Label x={298} y={62} anchor="end" size={11} weight={500} fill="#8a5207">alert threshold</Label>
      <polyline fill="none" stroke={T} strokeWidth="2.5" points="24,138 70,132 110,136 150,120 190,104 230,84 270,56" />
      <circle cx="230" cy="84" r="6" fill={A} />
      <Label x={230} y={110} size={11} weight={600}>flag early</Label>
      <Label x={24} y={178} anchor="start" size={12} weight={500}>10+ failure conditions flagged</Label>
    </>
  ),
  uspto: () => (
    <>
      <rect x="20" y="20" width="280" height="140" rx="8" fill="#fff" stroke={L} />
      {Array.from({ length: 60 }).map((_, i) => {
        const x = 30 + ((i * 47) % 260);
        const y = 30 + ((i * 29) % 120);
        return <circle key={i} cx={x} cy={y} r={i % 7 === 0 ? 6 : 2.5} fill={T} opacity={i % 7 === 0 ? 0.5 : 0.8} />;
      })}
      <Label x={20} y={184} anchor="start" size={12} weight={500}>493,942 location records · 99.1% geocoded</Label>
    </>
  ),
};

export function ProjectVisual({ id, alt }: { id: VisualId; alt: string }) {
  return <Frame alt={alt}>{visuals[id]()}</Frame>;
}
