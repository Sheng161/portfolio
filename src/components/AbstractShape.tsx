const points = [
  { cx: 92, cy: 260, fill: "#55f1ff" },
  { cx: 178, cy: 118, fill: "#ff4fd8" },
  { cx: 330, cy: 170, fill: "#b8ff5f" },
  { cx: 244, cy: 314, fill: "#ffcf5a" },
  { cx: 209, cy: 92, fill: "#55f1ff" },
  { cx: 298, cy: 241, fill: "#ff4fd8" }
];

export default function AbstractShape() {
  return (
    <div className="relative min-h-[320px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-xl shadow-black/25 backdrop-blur-md">
      <svg
        viewBox="0 0 420 420"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="shape-gradient" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop stopColor="#55f1ff" />
            <stop offset="0.48" stopColor="#ff4fd8" />
            <stop offset="1" stopColor="#b8ff5f" />
          </linearGradient>
        </defs>
        <path
          d="M98 91C136 47 206 35 262 58C326 84 365 144 354 209C343 276 286 316 226 345C166 374 96 372 62 322C28 273 51 146 98 91Z"
          fill="url(#shape-gradient)"
          opacity="0.22"
        />
        <g fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth="1.4">
          <path d="M92 260L178 118L330 170L244 314Z" />
          <path d="M132 210L209 92L298 241L168 318Z" />
          <path d="M90 260L168 318L244 314L330 170L298 241" />
        </g>
        <g>
          {points.map(({ cx, cy, fill }) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="5"
              fill={fill}
            />
          ))}
        </g>
      </svg>
      <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-black/28 p-4 backdrop-blur-md">
        <p className="text-xs font-semibold uppercase text-white/45">Stack signal</p>
        <p className="mt-2 text-sm text-white/78">
          React, TypeScript, Python, C# / C++, WordPress, PostgreSQL и API.
        </p>
      </div>
    </div>
  );
}
