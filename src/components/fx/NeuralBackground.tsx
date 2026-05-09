export function NeuralBackground() {
  // Static neural-net SVG with pulsing nodes/edges
  const nodes = Array.from({ length: 18 }).map((_, i) => ({
    cx: 60 + (i * 73) % 1200,
    cy: 40 + ((i * 137) % 600),
    r: 1.5 + ((i * 7) % 3),
  }));
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-[0.18]"
    >
      <defs>
        <linearGradient id="nb-line" x1="0" x2="1">
          <stop offset="0%" stopColor="oklch(0.88 0.18 200)" />
          <stop offset="100%" stopColor="oklch(0.68 0.32 330)" />
        </linearGradient>
      </defs>
      {nodes.map((a, i) =>
        nodes.slice(i + 1, i + 4).map((b, j) => {
          const d = Math.hypot(a.cx - b.cx, a.cy - b.cy);
          if (d > 320) return null;
          return (
            <line
              key={`${i}-${j}`}
              x1={a.cx} y1={a.cy} x2={b.cx} y2={b.cy}
              stroke="url(#nb-line)" strokeWidth="0.6" strokeOpacity="0.5"
            />
          );
        })
      )}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill="oklch(0.88 0.18 200)">
          <animate attributeName="opacity" values="0.3;1;0.3" dur={`${3 + (i % 5)}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}

export function ScanLines() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-[0.08]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent 0, transparent 3px, oklch(0.88 0.18 200 / 0.4) 3px, oklch(0.88 0.18 200 / 0.4) 4px)",
      }}
    />
  );
}
