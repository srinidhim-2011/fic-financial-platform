import { TrendingUp, TrendingDown, Sparkles, ArrowUpRight } from 'lucide-react';

export function DashboardPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-accent/10 via-transparent to-secondary/10 blur-2xl" />

      <div className="relative rounded-2xl border border-border bg-card/80 p-3 shadow-float backdrop-blur">
        {/* window chrome */}
        <div className="flex items-center gap-1.5 px-2 py-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <div className="ml-2 flex-1">
            <div className="mx-auto h-4 w-40 rounded-md bg-white/[0.04]" />
          </div>
        </div>

        <div className="rounded-xl border border-border bg-bg-soft/80 p-4">
          {/* header */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-text-muted">Today's Brief</div>
              <div className="mt-0.5 text-sm font-semibold text-text">Market Pulse · Aug 5</div>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent-soft px-2 py-1 text-[10px] font-semibold text-accent">
              <Sparkles className="h-3 w-3" /> AI
            </div>
          </div>

          {/* index cards */}
          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { name: 'S&P 500', val: '5,847.21', chg: '+0.66%', up: true },
              { name: 'Nasdaq', val: '18,932', chg: '+0.76%', up: true },
              { name: 'Dow', val: '42,118', chg: '-0.15%', up: false },
              { name: 'VIX', val: '14.82', chg: '-3.52%', up: false },
            ].map((m) => (
              <div key={m.name} className="rounded-lg border border-border bg-card/60 p-2.5">
                <div className="text-[10px] text-text-muted">{m.name}</div>
                <div className="mt-0.5 text-sm font-semibold text-text">{m.val}</div>
                <div className={`mt-0.5 flex items-center gap-0.5 text-[10px] font-medium ${m.up ? 'text-accent' : 'text-rose-400'}`}>
                  {m.up ? <TrendingUp className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
                  {m.chg}
                </div>
              </div>
            ))}
          </div>

          {/* AI summary */}
          <div className="mt-3 rounded-lg border border-accent/20 bg-accent-soft/40 p-3">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span className="text-[11px] font-semibold text-accent">AI Summary</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-text-light">
              Markets rallied on cooling inflation data. Semiconductors led gains as data-center demand
              beat expectations. The Fed signaled patience on rate cuts.
            </p>
          </div>

          {/* trending row */}
          <div className="mt-3 space-y-1.5">
            {[
              { t: 'NVDA', n: 'NVIDIA', up: true, c: '+3.2%' },
              { t: 'AAPL', n: 'Apple', up: true, c: '+0.8%' },
            ].map((c) => (
              <div key={c.t} className="flex items-center justify-between rounded-lg border border-border bg-card/40 px-2.5 py-1.5">
                <div className="flex items-center gap-2">
                  <div className="grid h-6 w-6 place-items-center rounded-md bg-white/5 text-[9px] font-bold text-text-light">{c.t.slice(0, 2)}</div>
                  <span className="text-[11px] font-medium text-text">{c.n}</span>
                </div>
                <span className={`text-[11px] font-semibold ${c.up ? 'text-accent' : 'text-rose-400'}`}>{c.c}</span>
              </div>
            ))}
          </div>

          {/* mini chart */}
          <div className="mt-3 flex items-end justify-between gap-1 rounded-lg border border-border bg-card/40 p-3">
            {[40, 55, 48, 62, 58, 72, 68, 80, 76, 88, 84, 95].map((h, i) => (
              <div
                key={i}
                className="w-full rounded-sm bg-gradient-to-t from-accent/30 to-accent/70"
                style={{ height: `${h * 0.32}px` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* floating chip */}
      <div className="absolute -right-3 -bottom-3 hidden rounded-xl border border-border bg-card p-2.5 shadow-float sm:block">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-secondary-soft text-secondary">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
          <div>
            <div className="text-[10px] text-text-muted">Daily lesson</div>
            <div className="text-[11px] font-semibold text-text">What is a yield curve?</div>
          </div>
        </div>
      </div>
    </div>
  );
}
