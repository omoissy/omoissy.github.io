"use client";
import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/content/site";

// "From sensor to decision": sensors -> checks -> model -> alert. Draws once in about 1.3s.
const nodes = [
  { x: 40, label: hero.diagram[0] },
  { x: 150, label: hero.diagram[1] },
  { x: 260, label: hero.diagram[2] },
  { x: 370, label: hero.diagram[3] },
];

export function HeroDiagram() {
  const reduce = useReducedMotion();
  const draw = (delay: number, duration = 0.3) =>
    reduce ? {} : { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { delay, duration, ease: "easeOut" as const } };
  const pop = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, scale: 0.85 }, animate: { opacity: 1, scale: 1 }, transition: { delay, duration: 0.25 } };

  return (
    <svg viewBox="0 0 410 200" className="hero-diagram h-auto w-full" role="img" aria-label="Diagram: sensor readings pass data checks, feed a model, and raise an alert.">
      {/* connectors */}
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d={`M${nodes[i].x + 30} 90 L${nodes[i + 1].x - 30} 90`} stroke="#e6f5f6" strokeWidth="2" strokeDasharray="0" fill="none" {...draw(0.25 + i * 0.3)} />
      ))}
      {[0, 1, 2].map((i) => (
        <motion.path key={"a" + i} d={`M${nodes[i + 1].x - 38} 84 L${nodes[i + 1].x - 30} 90 L${nodes[i + 1].x - 38} 96`} stroke="#e6f5f6" strokeWidth="2" fill="none" {...draw(0.5 + i * 0.3, 0.1)} />
      ))}
      {/* nodes */}
      {nodes.map((n, i) => (
        <motion.g key={n.label} style={{ transformOrigin: `${n.x}px 90px` }} {...pop(i * 0.3)}>
          <rect x={n.x - 30} y={60} width={60} height={60} rx={12} fill={i === 3 ? "#f0a53a" : "rgba(230,245,246,0.12)"} stroke={i === 3 ? "#f0a53a" : "#e6f5f6"} strokeWidth="1.5" />
          <text x={n.x} y={146} textAnchor="middle" fill="#e6f5f6" fontSize="13" fontWeight="600">{n.label}</text>
        </motion.g>
      ))}
      {/* icons */}
      <motion.path d="M18 98 q6 -18 11 0 t11 0 t11 0 t11 0" stroke="#e6f5f6" strokeWidth="2" fill="none" {...draw(0.05, 0.35)} />
      <motion.path d="M136 90 l9 9 l17 -19" stroke="#e6f5f6" strokeWidth="3" fill="none" strokeLinecap="round" {...draw(0.4, 0.25)} />
      <motion.g {...pop(0.7)}>
        {[[248, 78], [272, 78], [248, 102], [272, 102], [260, 90]].map(([cx, cy], k) => (
          <circle key={k} cx={cx} cy={cy} r="4" fill="#e6f5f6" />
        ))}
        <path d="M248 78 L260 90 L272 78 M248 102 L260 90 L272 102" stroke="#e6f5f6" strokeWidth="1.2" fill="none" />
      </motion.g>
      <motion.path d="M360 100 h20 l-3 -4 v-9 a7 7 0 0 0 -14 0 v9 z M367 103 a3 3 0 0 0 6 0" stroke="#0a3a3f" strokeWidth="2" fill="none" strokeLinejoin="round" {...draw(1.0, 0.3)} />
      <text x="205" y="186" textAnchor="middle" fill="#e6f5f6" fontSize="12" letterSpacing="2">FROM SENSOR TO DECISION</text>
    </svg>
  );
}
