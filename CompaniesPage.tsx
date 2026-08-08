import { useState } from 'react';
import { useCompanies } from '@/hooks/useCompanies';
import { PageHeader, ListSkeleton, EmptyState, ErrorState } from '@/components/ui';
import { TrendingUp, TrendingDown, Search, Building2 } from 'lucide-react';

interface CompaniesPageProps {
  onSelect: (ticker: string) => void;
  /** Seeded from the topbar search box when the person searches from elsewhere in the app. */
  initialQuery?: string;
}

export function CompaniesPage({ onSelect, initialQuery }: CompaniesPageProps) {
  const { companies, state, errorMessage, refetch } = useCompanies();
  // `initialQuery` is only read once, right here at mount — the search box
  // then behaves like normal local state. If the person navigates away and
  // back to this tab, this component remounts and picks up whatever query
  // was seeded that time (or none).
  const [search, setSearch] = useState(initialQuery ?? '');

  const filtered = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.ticker.toLowerCase().includes(search.toLowerCase()) ||
      c.sector.toLowerCase().includes(search.toLowerCase())
  );

  if (state === 'loading') {
    return (
      <div className="space-y-6 p-4 sm:p-6">
        <PageHeader eyebrow="Companies" title="Get to Know a Company" subtitle="Understand companies beyond their stock price." />
        <ListSkeleton rows={5} />
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="p-4 sm:p-6">
        <ErrorState message={errorMessage ?? "We couldn't load company profiles."} onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <PageHeader eyebrow="Companies" title="Get to Know a Company" subtitle="Understand companies beyond their stock price — how they make money, their risks, and their growth." />

      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, ticker, or sector…"
          aria-label="Search companies by name, ticker, or sector"
          className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-text placeholder:text-text-muted focus:border-accent/40 focus:outline-none focus:ring-1 focus:ring-accent/30"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Building2 className="h-6 w-6" />}
          title="No companies found"
          description={search ? `No results for "${search}".` : 'Company profiles will appear here once they are added.'}
        />
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => {
            const isUp = c.change_pct?.startsWith('+') ?? false;
            return (
              <button
                key={c.id}
                onClick={() => onSelect(c.ticker)}
                className="group flex flex-col rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
              >
                <div className="flex items-center justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-white/10 to-white/5 text-sm font-bold text-text-light">
                    {c.ticker.slice(0, 2)}
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-text">{c.price}</div>
                    <div className={`flex items-center justify-end gap-0.5 text-xs font-medium ${isUp ? 'text-accent' : 'text-rose-400'}`}>
                      {isUp ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {c.change_pct}
                    </div>
                  </div>
                </div>
                <h3 className="mt-3 text-base font-semibold text-text group-hover:text-accent transition-colors">{c.name}</h3>
                <span className="mt-1 inline-flex w-fit rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] text-text-muted">{c.sector}</span>
                <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-text-muted">{c.overview}</p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
