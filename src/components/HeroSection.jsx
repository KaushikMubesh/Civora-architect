import Button from "./Button";
import Reveal from "./Reveal";

const stats = [
  { label: "Built for", value: "Civil Engineers & Builders" },
  { label: "Positioning", value: "Premium, Budget-Based Design" },
  { label: "Outcome", value: "Stronger Client Presentations" },
];

const HeroSection = () => (
  <section id="home" className="relative overflow-hidden px-4 pb-20 pt-12 sm:pt-20">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.18),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(94,168,255,0.18),transparent_22%),linear-gradient(180deg,rgba(255,255,255,0.03),transparent_35%)]" />
    <div className="absolute inset-0 bg-hero-grid bg-[size:48px_48px] opacity-[0.08]" />
    <div className="absolute left-8 top-32 h-32 w-32 rounded-full bg-gold/20 blur-3xl animate-pulse-soft" />
    <div className="absolute right-8 top-20 h-40 w-40 rounded-full bg-azure/20 blur-3xl animate-pulse-soft" />

    <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div>
        <Reveal>
          <div className="inline-flex rounded-full border border-gold/25 bg-gold/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            Designs that help you win projects
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mt-8 max-w-4xl text-5xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Win More Clients with Better Designs
          </h1>
        </Reveal>

        <Reveal delay={220}>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            We help civil engineers and builders deliver stunning, budget-based
            house designs that impress clients and close deals.
          </p>
        </Reveal>

        <Reveal delay={320} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="#contact">Get Started</Button>
          <Button href="#portfolio" variant="secondary">
            View Portfolio
          </Button>
        </Reveal>

        <Reveal delay={420} className="mt-12 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-glass backdrop-blur"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-slate-400">{stat.label}</p>
              <p className="mt-3 text-sm font-semibold text-white">{stat.value}</p>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal delay={180} className="relative">
        <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-gold/20 via-transparent to-azure/20 blur-2xl" />
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.04] p-4 shadow-glass backdrop-blur-xl">
          <div className="rounded-[28px] border border-white/10 bg-slate-950/90 p-6">
            <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[28px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.32em] text-gold/80">Featured Concept</p>
                    <p className="mt-2 text-2xl font-bold text-white">Modern Client Pitch Deck</p>
                  </div>
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-gold/80 to-amber-200" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2 rounded-[24px] bg-gradient-to-br from-white/10 to-white/5 p-4">
                    <div className="h-36 rounded-[20px] border border-white/10 bg-[linear-gradient(135deg,rgba(94,168,255,0.18),rgba(255,255,255,0.03))] p-4">
                      <div className="h-full rounded-[18px] border border-dashed border-white/15 bg-slate-950/50" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-16 rounded-[20px] bg-white/5" />
                    <div className="h-24 rounded-[20px] bg-gold/10" />
                    <div className="h-20 rounded-[20px] bg-azure/10" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300">
                    Why it converts
                  </p>
                  <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-300">
                    <li>Premium visuals matched to the client budget.</li>
                    <li>Layouts engineered for real site execution.</li>
                    <li>Presentation-ready material for quick approvals.</li>
                  </ul>
                </div>
                <div className="mt-8 rounded-[24px] border border-azure/20 bg-azure/10 p-5 text-sm text-mist animate-float">
                  Civora helps you present design with confidence before construction begins.
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default HeroSection;
