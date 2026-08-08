import { Sparkles, ArrowUpRight } from 'lucide-react';
import type { DailyBrief } from '@/lib/supabase';
import { EmptyState } from '@/components/ui';

export function AISummary({ brief }: { brief: DailyBrief | null }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-accent-soft text-accent">
            <Sparkles className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-semibold text-text">AI Summary</h3>
        </div>
        {brief && (
          <span className="text-[10px] font-medium uppercase tracking-wider text-text-muted">
            {brief.reading_time_min} min read
          </span>
        )}
      </div>

      {brief ? (
        <div className="mt-4 space-y-3">
          <div className="rounded-xl border border-accent/20 bg-accent-soft/40 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">What happened</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent/70" />
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-text-light">{brief.what_happened}</p>
          </div>

          <div className="rounded-xl border border-secondary/20 bg-secondary-soft/40 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-secondary">Explain like I'm 15</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-secondary/70" />
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-text-light">{brief.explain_like_new}</p>
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <EmptyState
            icon={<Sparkles className="h-6 w-6" />}
            title="No brief yet"
            description="Today's AI-generated summary will appear here once it's published."
          />
        </div>
      )}
    </div>
  );
}
