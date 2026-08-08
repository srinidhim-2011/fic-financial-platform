import type { NewsletterIssue } from '@/lib/supabase';
import type { NavigateFn } from '@/types/navigation';
import { Mail, ArrowUpRight } from 'lucide-react';
import { EmptyState } from '@/components/ui';

export function NewsletterPreview({ newsletter, onNavigate }: { newsletter: NewsletterIssue | null; onNavigate: NavigateFn }) {
  if (!newsletter) {
    return (
      <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-accent-soft text-accent">
            <Mail className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-semibold text-text">Latest Newsletter</h3>
        </div>
        <div className="mt-2">
          <EmptyState
            icon={<Mail className="h-6 w-6" />}
            title="No newsletter yet"
            description="Your latest issue will appear here once one is published."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center gap-2">
        <div className="grid h-7 w-7 place-items-center rounded-lg bg-accent-soft text-accent">
          <Mail className="h-4 w-4" />
        </div>
        <h3 className="text-sm font-semibold text-text">Latest Newsletter</h3>
        <span className="ml-auto text-[11px] text-text-muted">
          Issue #{newsletter.issue_number}
        </span>
      </div>

      <div className="mt-4 rounded-xl border border-border bg-bg-soft/50 p-4">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-accent">The FIC Morning</div>
        <h4 className="mt-1 text-sm font-semibold text-text">{newsletter.subject}</h4>
        <p className="mt-2 text-xs leading-relaxed text-text-muted">{newsletter.preview}</p>
      </div>

      <div className="mt-3 flex items-center justify-end">
        <button
          onClick={() => onNavigate('newsletter', { newsletterId: newsletter.id })}
          className="group inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded"
        >
          Read full issue
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  );
}
