export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(85,241,255,0.12),rgba(6,7,10,0)_30%,rgba(255,79,216,0.10)_56%,rgba(184,255,95,0.08)_82%,rgba(6,7,10,0))] bg-[length:180%_180%] opacity-85" />
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,rgba(6,7,10,0.38)_58%,rgba(6,7,10,0.94)_100%)]" />
      <div className="noise-layer absolute inset-0 opacity-[0.045]" />
    </div>
  );
}
