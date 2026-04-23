/**
 * Shared full-bleed hero visual behind <Hero /> + <DemoWorkbench /> so two sections read as one strip.
 */
export function HeroDemoBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-x-hidden bg-[#050a14]"
      aria-hidden
    >
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="vm-hero-bg-wave absolute inset-[min(-6%,-1.75rem)] bg-cover bg-[center_24%] bg-no-repeat"
          style={{ backgroundImage: "url('/03.jpg')" }}
        />
      </div>
      <div className="vm-hero-wave-sweep absolute inset-[-35%] mix-blend-soft-light" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#03050a]/85 via-[#050814]/55 to-[#03050a]/92" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_70%_at_50%_-10%,rgba(123,92,255,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_115%,rgba(0,212,255,0.08),transparent_45%)]" />
      <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.55),inset_0_-80px_100px_rgba(3,5,10,0.75)]" />
    </div>
  );
}
