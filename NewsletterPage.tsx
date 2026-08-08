import { useEffect, useState } from 'react';
import { useNewsletterIssues } from '@/hooks/useNewsletterIssues';
import type { NewsletterIssue } from '@/lib/supabase';
import { PageHeader, ListSkeleton, EmptyState, ErrorState, SectionCard } from '@/components/ui';
import { Mail, ArrowUpRight, ArrowLeft } from 'lucide-react';

interface NewsletterPageProps {
  /** Deep-links straight into a specific issue, e.g. from the Dashboard's "Read full issue" button. */
  initialIssueId?: string;
}

export function NewsletterPage({ initialIssueId }: NewsletterPageProps) {
  const { issues, state, errorMessage, refetch } = useNewsletterIssues();
  const [selected, setSelected] = useState<NewsletterIssue | null>(null);

  useEffect(() => {
    if (initialIssueId && issues.length > 0) {
      const match = issues.find((issue) => issue.id === initialIssueId);
      if (match) setSelected(match);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [issues]);

  if (state === 'loading') {
    return (
      <div className="space-y-6 p-4 sm:p-6">
        <PageHeader eyebrow="Newsletter" title="The FIC Morning" subtitle="An automatically generated daily market newsletter." />
        <ListSkeleton rows={4} />
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="p-4 sm:p-6">
        <ErrorState message={errorMessage ?? "We couldn't load newsletters."} onRetry={refetch} />
      </div>
    );
  }

  if (selected) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
        <button
          onClick={() => setSelected(null)}
          className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          <ArrowLeft className="h-4 w-4" />
          All issues
        </button>

        <div className="animate-fade-in">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">The FIC Morning · Issue #{selected.issue_number}</div>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-text">{selected.subject}</h1>
          <p className="mt-1.5 text-xs text-text-muted">
            {new Date(selected.issue_date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>

        <SectionCard>
          <div className="whitespace-pre-line text-sm leading-relaxed text-text-light">{selected.body}</div>
        </SectionCard>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <PageHeader eyebrow="Newsletter" title="The FIC Morning" subtitle="An automatically generated daily market newsletter, ready to read or share." />

      {issues.length === 0 ? (
        <EmptyState
          icon={<Mail className="h-6 w-6" />}
          title="No newsletters yet"
          description="Daily newsletters will appear here once they're generated."
        />
      ) : (
        <div className="space-y-3">
          {issues.map((issue) => (
            <button
              key={issue.id}
              onClick={() => setSelected(issue)}
              className="group flex w-full items-center gap-4 rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all duration-200 hover:border-border-strong hover:shadow-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                    Issue #{issue.issue_number}
                  </span>
                  <span className="text-[11px] text-text-muted">
                    {new Date(issue.issue_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-semibold text-text transition-colors group-hover:text-accent">{issue.subject}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-text-muted">{issue.preview}</p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
