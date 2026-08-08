import { TrendingUp, TrendingDown } from 'lucide-react';
import type { MarketIndex } from '@/lib/supabase';

export function MarketCard({ index }: { index: MarketIndex }) {
  return (
    <div className="group rounded-2xl border border-border bg-card p-4 shadow-card transition-all hover:border-border-strong hover:shadow-float">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-medium text-text-muted">{index.name}</div>
          <div className="text-[10px] text-text-muted/70">{index.symbol}</div>
        </div>
        <div className={`grid h-8 w-8 place-items-center rounded-lg ${index.up ? 'bg-accent-soft text-accent' : 'bg-rose-500/10 text-rose-400'}`}>
          {index.up ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
        </div>
      </div>
      <div className="mt-3 text-xl font-bold tracking-tight text-text">{index.value}</div>
      <div className={`mt-0.5 text-xs font-semibold ${index.up ? 'text-accent' : 'text-rose-400'}`}>
        {index.change} ({index.changePct})
      </div>
      {/* sparkline */}
      <div className="mt-3 flex h-8 items-end gap-0.5">
        {Array.from({ length: 24 }).map((_, i) => {
          const h = index.up ? 30 + Math.sin(i * 0.5) * 20 + i * 1.2 : 60 - Math.sin(i * 0.5) * 15 - i * 0.8;
          return (
            <div
              key={i}
              className={`flex-1 rounded-sm ${index.up ? 'bg-accent/40' : 'bg-rose-400/40'}`}
              style={{ height: `${Math.max(8, Math.min(100, h))}%` }}
            />
          );
        })}
      </div>
    </div>
  );
}
