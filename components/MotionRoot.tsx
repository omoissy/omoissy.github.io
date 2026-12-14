"use client";
import { LazyMotion, MotionConfig, domAnimation, m, useScroll } from "framer-motion";

// Loads the small DOM animation feature set once for every motion element on the page.
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user"><LazyMotion features={domAnimation} strict>
      <ScrollProgress />
      {children}
    </LazyMotion></MotionConfig>
  );
}

// A thin bar at the top edge that fills as the page scrolls. Transform only; hidden for reduced motion.
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <m.div aria-hidden className="progress-bar pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-amber" style={{ scaleX: scrollYProgress }} />;
}
