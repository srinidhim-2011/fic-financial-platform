import { ArrowRight, Sparkles, Check } from 'lucide-react';

const stats = [
  { value: '5 min', label: 'Average daily read' },
  { value: '4', label: 'Angles on every story' },
  { value: 'Free', label: 'To get started' },
  { value: 'K–12 & up', label: 'Built for classrooms' },
];

const pillars = [
  'AI briefings written in plain English',
  'Contextual learning while you read',
  'Company profiles beyond the stock price',
  'Built-in tools for clubs and classrooms',
];

export function CTASection({ onEnter }: { onEnter: () => void }) {
  return (
    <section id="platform" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-bg-soft p-8 sm:p-14">
          <div className="absolute inset-0 bg-radial-fade opacity-60" />
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
                <Sparkles className="h-3.5 w-3.5" /> Understand today's markets in 5 minutes
              </div>
              <h2 className="mt-5 text-balance text-4xl font-bold tracking-tight text-text sm:text-5xl">
                Start your day smarter
              </h2>
              <p className="mt-4 max-w-md text-balance text-lg text-text-muted">
                Built for students, beginner investors, and finance clubs who want a clearer view of
                the market every morning.
              </p>

              <ul className="mt-7 space-y-2.5">
                {pillars.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-text-light">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-accent-soft text-accent">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button onClick={onEnter} className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_30px_-8px_rgba(16,185,129,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">
                  Get started free
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
                </button>
                <button
                  onClick={onEnter}
                  className="inline-flex items-center justify-center rounded-xl border border-border-strong bg-card/50 px-5 py-3 text-sm font-semibold text-text transition-colors hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                >
                  See a sample brief
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-border bg-card/60 p-6 text-center">
                  <div className="text-3xl font-bold tracking-tight text-text sm:text-4xl">{s.value}</div>
                  <div className="mt-1 text-xs font-medium text-text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
