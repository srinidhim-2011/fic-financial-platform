import { PageHeader, SectionCard, InfoTip } from '@/components/ui';
import { marketIndices, sectorPerformance, topGainers, topLosers, upcomingEarnings, economicCalendar } from '@/lib/marketData';
import { MarketCard } from '@/components/app/MarketCard';
import { TrendingUp, TrendingDown, Calendar, BarChart3, Building2 } from 'lucide-react';

export function MarketsPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6">
      <PageHeader
        eyebrow="Markets"
        title="What's Moving Today"
        subtitle="A plain-English view of what's moving in the stock market today — with every term explained."
      />

      <div className="-mt-3 mb-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-2.5 py-1 text-[11px] text-text-muted">
        Sample data — live market data is coming soon
      </div>

      {/* Major indexes */}
      <div>
        <div className="mb-3 flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-accent" />
          <h3 className="text-sm font-semibold text-text">Major Indexes</h3>
        </div>
        <div className="mb-3"><InfoTip>An index tracks the performance of a group of stocks. The S&P 500 tracks the 500 biggest U.S. companies.
              When it goes up, most of the stock market is doing well.</InfoTip></div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {marketIndices.map((m) => <MarketCard key={m.symbol} index={m} />)}
        </div>
      </div>

      {/* Sector performance */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-text">Sector Performance</h3>
        <div className="mb-3"><InfoTip>The stock market is divided into sectors — groups of similar companies. When a sector is "up," the
              companies in that group are doing well on average.</InfoTip></div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {sectorPerformance.map((s) => (
            <div
              key={s.name}
              className="flex items-center justify-between rounded-xl border border-border bg-card p-3.5 transition-colors hover:bg-card-hover"
            >
              <span className="text-sm font-medium text-text">{s.name}</span>
              <span className={`flex items-center gap-1 text-sm font-semibold ${s.up ? 'text-accent' : 'text-rose-400'}`}>
                {s.up ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                {s.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Top gainers & losers */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-text">
            <TrendingUp className="h-4 w-4 text-accent" />
            Top Gainers
          </h3>
          <SectionCard className="space-y-2">
            {topGainers.map((g) => (
              <div key={g.ticker} className="flex items-center justify-between rounded-lg border border-border bg-bg-soft/40 p-3 transition-colors hover:bg-bg-soft/80">
                <div>
                  <div className="text-sm font-semibold text-text">{g.ticker}</div>
                  <div className="text-xs text-text-muted">{g.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-text">{g.price}</div>
                  <div className="text-xs font-medium text-accent">{g.changePct}</div>
                </div>
              </div>
            ))}
          </SectionCard>
        </div>

        <div>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-text">
            <TrendingDown className="h-4 w-4 text-rose-400" />
            Top Losers
          </h3>
          <SectionCard className="space-y-2">
            {topLosers.map((l) => (
              <div key={l.ticker} className="flex items-center justify-between rounded-lg border border-border bg-bg-soft/40 p-3 transition-colors hover:bg-bg-soft/80">
                <div>
                  <div className="text-sm font-semibold text-text">{l.ticker}</div>
                  <div className="text-xs text-text-muted">{l.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-text">{l.price}</div>
                  <div className="text-xs font-medium text-rose-400">{l.changePct}</div>
                </div>
              </div>
            ))}
          </SectionCard>
        </div>
      </div>

      {/* Upcoming earnings */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-text">
          <Building2 className="h-4 w-4 text-secondary" />
          Upcoming Earnings
        </h3>
        <div className="mb-3"><InfoTip>Earnings are a company's quarterly profit report. When a company reports earnings, investors learn
              how much money it made — and the stock often moves a lot that day.</InfoTip></div>
        <SectionCard className="space-y-2">
          {upcomingEarnings.map((e) => (
            <div key={e.ticker} className="flex items-center justify-between rounded-lg border border-border bg-bg-soft/40 p-3 transition-colors hover:bg-bg-soft/80">
              <div className="flex items-center gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/5 text-xs font-bold text-text-light">
                  {e.ticker.slice(0, 2)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-text">{e.ticker}</div>
                  <div className="text-xs text-text-muted">{e.name}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-text">{e.date}</div>
                <div className="text-xs text-text-muted">{e.time}</div>
              </div>
            </div>
          ))}
        </SectionCard>
      </div>

      {/* Economic calendar */}
      <div>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-text">
          <Calendar className="h-4 w-4 text-secondary" />
          Economic Calendar
        </h3>
        <div className="mb-3"><InfoTip>Economic events are scheduled reports about the economy — like inflation data or jobs numbers.
              These reports can move the entire stock market when they're released.</InfoTip></div>
        <div className="mb-3 mt-2 flex flex-wrap items-center gap-3 text-[11px] text-text-muted">
          <span className="font-medium text-text-light">Impact:</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-400" />High — often moves markets</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-400" />Medium — worth watching</span>
          <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-secondary" />Low — usually minor</span>
        </div>
        <SectionCard className="space-y-2">
          {economicCalendar.map((e) => (
            <div key={e.title} className="flex items-center gap-3 rounded-lg border border-border bg-bg-soft/40 p-3 transition-colors hover:bg-bg-soft/80">
              <div className="w-20 shrink-0 text-[11px] font-semibold text-text-light">{e.time}</div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-text">{e.title}</div>
                <div className="text-[11px] text-text-muted">{e.region}</div>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                e.importance === 'High' ? 'bg-rose-500/10 text-rose-400' :
                e.importance === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                'bg-secondary/10 text-secondary'
              }`}>
                {e.importance}
              </span>
            </div>
          ))}
        </SectionCard>
      </div>
    </div>
  );
}
