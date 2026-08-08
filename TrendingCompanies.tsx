import { useTrendingCompanies } from '@/hooks/useTrendingCompanies';
import type { NavigateFn } from '@/types/navigation';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { ListSkeleton, EmptyState, ErrorState } from '@/components/ui';

export function TrendingCompanies({ onNavigate }: { onNavigate: NavigateFn }) {
  const { companies, state, errorMessage, refetch } = useTrendingCompanies(4);

  if (state === 'loading') return <ListSkeleton rows={4} />;

  if (state === 'error') {
    return (
      <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
        <h3 className="text-sm font-semibold text-text">Trending Companies</h3>
        <div className="mt-4">
          <ErrorState message={errorMessage ?? "We couldn't load trending companies."} onRetry={refetch} />
        </div>
      </div>
    );
  }

  if (companies.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
        <h3 className="text-sm font-semibold text-text">Trending Companies</h3>
        <div className="mt-4">
          <EmptyState
            icon={<TrendingUp className="h-6 w-6" />}
            title="No companies yet"
            description="Company profiles will appear here once they're added."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text">Trending Companies</h3>
        <button
          onClick={() => onNavigate('companies')}
          className="text-xs font-medium text-accent transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded"
        >
          Explore
        </button>
      </div>

      <div className="mt-4 space-y-2">
        {companies.map((c) => {
          const isUp = c.change_pct?.startsWith('+') ?? false;
          return (
            <button
              key={c.id}
              onClick={() => onNavigate('companies', { ticker: c.ticker })}
              className="group flex w-full items-center gap-3 rounded-xl border border-border bg-bg-soft/40 p-3 text-left transition-all hover:border-border-strong hover:bg-bg-soft/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-white/10 to-white/5 text-xs font-bold text-text-light">
                {c.ticker.slice(0, 2)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-text">{c.ticker}</span>
                  <span className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] text-text-muted">{c.sector}</span>
                </div>
                <div className="truncate text-xs text-text-muted">{c.name}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-text">{c.price}</div>
                <div className={`flex items-center justify-end gap-0.5 text-xs font-medium ${isUp ? 'text-accent' : 'text-rose-400'}`}>
                  {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {c.change_pct}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
