const codeLines = [
  { text: "const project = await buildProduct({", tone: "cyan" },
  { text: "  stack: ['React', 'TypeScript', 'Python'],", tone: "white" },
  { text: "  backend: createApi('Node.js'),", tone: "rose" },
  { text: "  database: connect('PostgreSQL'),", tone: "lime" },
  { text: "  deploy: 'production-ready'", tone: "amber" },
  { text: "});", tone: "white" }
];

const toneClass: Record<string, string> = {
  cyan: "text-neon-cyan",
  rose: "text-neon-rose",
  lime: "text-neon-lime",
  amber: "text-neon-amber",
  white: "text-white/62"
};

export default function HeroShowcase() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 top-20 -z-10 mx-auto max-w-6xl overflow-hidden opacity-80">
      <div className="absolute left-1/2 top-8 h-[34rem] w-[82rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(85,241,255,0.14),rgba(255,79,216,0.08)_34%,transparent_68%)]" />

      <div className="absolute left-1/2 top-4 w-[min(78rem,92vw)] -translate-x-1/2 overflow-hidden rounded-[2rem] border border-white/10 bg-[#080d14]/72 shadow-xl shadow-black/35 backdrop-blur-sm">
        <div className="flex h-11 items-center gap-2 border-b border-white/10 bg-white/[0.035] px-5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-4 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs font-semibold text-white/38">
            src/app/fullstack.ts
          </span>
        </div>

        <div className="grid min-h-[27rem] grid-cols-[1fr_0.72fr] gap-0">
          <div className="relative border-r border-white/10 p-6">
            <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.45)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.45)_1px,transparent_1px)] [background-size:32px_32px]" />
            <div className="relative space-y-3 font-mono text-sm leading-7">
              {codeLines.map((line, index) => (
                <div key={line.text} className="flex gap-4">
                  <span className="w-6 shrink-0 select-none text-right text-white/22">{index + 1}</span>
                  <span className={toneClass[line.tone]}>{line.text}</span>
                </div>
              ))}
            </div>

            <div className="relative mt-8 grid grid-cols-3 gap-3">
              {["API", "CRM", "BOT", "SQL", "CMS", "DESKTOP"].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2 text-center text-xs font-black text-white/42"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden p-6 md:block">
            <div className="rounded-2xl border border-neon-cyan/18 bg-black/30 p-4 font-mono text-xs text-white/56">
              <p className="text-neon-lime">$ npm run deploy</p>
              <p className="mt-3">✓ build completed</p>
              <p>✓ api routes connected</p>
              <p>✓ database optimized</p>
              <p className="mt-3 text-neon-cyan">ready on production</p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                ["Frontend", "React TS"],
                ["Backend", "Node Python"],
                ["Database", "PostgreSQL"],
                ["CMS", "WordPress"]
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                  <p className="text-xs font-bold uppercase text-white/30">{label}</p>
                  <p className="mt-2 text-sm font-black text-white/62">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
