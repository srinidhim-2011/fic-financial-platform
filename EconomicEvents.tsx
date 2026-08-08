import type { EconomicEvent } from '@/lib/supabase';
import { Calendar } from 'lucide-react';

const importanceStyles: Record<string, string> = {
  High: 'bg-rose-500/10 text-rose-400',
  Medium: 'bg-amber-500/10 text-amber-400',
  Low: 'bg-secondary/10 text-secondary',
};

export function EconomicEvents({ events }: { events: EconomicEvent[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center gap-2">
        <div className="grid h-7 w-7 place-items-center rounded-lg bg-secondary-soft text-secondary">
          <Calendar className="h-4 w-4" />
        </div>
        <h3 className="text-sm font-semibold text-text">Upcoming Economic Events</h3>
      </div>

      <div className="mt-4 space-y-2">
        {events.map((e) => (
          <div
            key={e.title}
            className="flex items-center gap-3 rounded-xl border border-border bg-bg-soft/40 p-3 transition-colors hover:bg-bg-soft/80"
          >
            <div className="w-16 shrink-0 text-[11px] font-semibold text-text-light">{e.time}</div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-text">{e.title}</div>
              <div className="text-[11px] text-text-muted">{e.region}</div>
            </div>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${importanceStyles[e.importance]}`}>
              {e.importance}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
