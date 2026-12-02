import GhostFibers from "@/components/GhostFibers";

export function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-dvh overflow-hidden"
    >
      <div
        className="site-background__hero-glow ambient-glow pointer-events-none absolute inset-x-0 h-[34rem] opacity-25"
        style={{ top: "calc(var(--az-header-height) - 10rem)" }}
      />
      <GhostFibers
        glowColor="#10b981"
        layers={3}
        twist={1.2}
        threads={72}
        fiberStyle="dots"
        depthOfField={0.85}
        hoverEffect="focus"
        intro
        mouseInteraction
        lineColor="#84cc16"
        secondaryColor="#06b6d4"
        gradient="depth"
        waves={1}
        volume={0.7}
        spread={1}
        scale={1}
        rotation={18}
        perspective={0.65}
        density={1}
        thickness={1}
        tips={0}
        foldGlow={1}
        speed={0.5}
        flow={0.4}
        rollSpeed={0.15}
        focusDepth={0}
        particles={0.5}
        sparkle={0.5}
        glow={0.8}
        brightness={1}
        vignette={0.3}
        grain={0.06}
        mouseStrength={1}
        pulseOnClick
        lightMode={false}
        className="h-full opacity-35"
      />
    </div>
  );
}