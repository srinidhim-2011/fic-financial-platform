import { useBrief } from '@/hooks/useBrief';
import type { NavigateFn } from '@/types/navigation';
import { PageHeader, DifficultyBadge, CardSkeleton, ErrorState, SectionCard } from '@/components/ui';
import { Newspaper, Brain, Lightbulb, Users, BookOpen, Clock, Telescope, GraduationCap, ArrowRight } from 'lucide-react';

export function DailyBriefPage({ onNavigate }: { onNavigate?: NavigateFn }) {
  const { brief, articles, state, errorMessage, refetch } = useBrief();

  if (state === 'loading') {
    return (
      <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  if (state === 'error' || !brief) {
    return (
      <div className="p-4 sm:p-6">
        <ErrorState message={errorMessage ?? "We couldn't load today's brief. Please try again."} onRetry={refetch} />
      </div>
    );
  }

  // Every brief is taught the same way, in the same order, so reading one
  // teaches you how to read the next: what happened, explained simply, why
  // it matters, who it touches, a term worth knowing, and the wider context.
  const sections = [
    { icon: Newspaper, label: 'What Happened', question: 'The facts, no spin.', content: brief.what_happened, color: 'text-accent', bg: 'bg-accent-soft' },
    { icon: Brain, label: "Explain Like I'm 15", question: "If you've never followed the markets, start here.", content: brief.explain_like_new, color: 'text-secondary', bg: 'bg-secondary-soft' },
    { icon: Lightbulb, label: 'Why It Matters', question: 'The bigger consequence of this story.', content: brief.why_it_matters, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { icon: Users, label: 'Who Is Affected', question: 'Who feels this — directly or indirectly.', content: brief.who_affected, color: 'text-pink-400', bg: 'bg-pink-500/10' },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
      <PageHeader eyebrow="Daily Brief" title={brief.title} subtitle={brief.summary} />

      <div className="flex flex-wrap items-center gap-3">
        <DifficultyBadge difficulty={brief.difficulty} />
        <span className="inline-flex items-center gap-1.5 text-xs text-text-muted">
          <Clock className="h-3.5 w-3.5" />
          {brief.reading_time_min} min read
        </span>
        <span className="text-xs text-text-muted">
          {new Date(brief.brief_date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </span>
      </div>

      {sections.map((s) => (
        <SectionCard key={s.label}>
          <div className="flex items-center gap-2.5">
            <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${s.bg} ${s.color}`}>
              <s.icon className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text">{s.label}</h3>
              <p className="text-[11px] text-text-muted">{s.question}</p>
            </div>
          </div>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-text-light">{s.content}</p>
        </SectionCard>
      ))}

      {/* Financial Word */}
      <SectionCard className="border-accent/20">
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-accent">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text">Financial Word</h3>
            <p className="text-[11px] text-text-muted">One term worth adding to your vocabulary.</p>
          </div>
        </div>
        <div className="mt-3 rounded-xl border border-accent/15 bg-accent-soft/30 p-4">
          <div className="text-lg font-bold text-accent">{brief.word_of_day_term}</div>
          <p className="mt-1 text-sm leading-relaxed text-text-light">{brief.word_of_day_def}</p>
        </div>
      </SectionCard>

      {/* Big Picture */}
      <SectionCard className="border-secondary/20">
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-secondary-soft text-secondary">
            <Telescope className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text">Big Picture</h3>
            <p className="text-[11px] text-text-muted">Zooming out from today's headline.</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-text-light">{brief.summary}</p>
      </SectionCard>

      {/* Related stories */}
      {articles.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-semibold text-text">Stories in this brief</h3>
          <div className="space-y-2.5">
            {articles.map((a) => {
              const meta = (
                <div className="flex items-center gap-2 text-[11px] text-text-muted">
                  <span className="font-semibold text-text-light">{a.source}</span>
                  <span>·</span>
                  <span>{a.category}</span>
                </div>
              );

              if (a.url) {
                return (
                  <a
                    key={a.id}
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:border-border-strong hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                  >
                    {meta}
                    <h4 className="mt-1.5 text-sm font-semibold text-text transition-colors group-hover:text-accent">{a.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-text-muted">{a.excerpt}</p>
                  </a>
                );
              }

              return (
                <div key={a.id} className="rounded-xl border border-border bg-card p-4">
                  {meta}
                  <h4 className="mt-1.5 text-sm font-semibold text-text">{a.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-text-muted">{a.excerpt}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Learn More */}
      {onNavigate && (
        <SectionCard className="border-accent/20 bg-accent-soft/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text">Want the fundamentals behind this?</h3>
                <p className="text-[11px] text-text-muted">Explore short lessons that build the concepts in today's brief.</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('learn')}
              className="group inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-black transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              Browse lessons
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </SectionCard>
      )}

      <div className="rounded-2xl border border-accent/20 bg-accent-soft/20 p-5 text-center">
        <p className="text-sm font-medium text-text">
          You just understood today's market in {brief.reading_time_min} minutes.
        </p>
        <p className="mt-1 text-xs text-text-muted">Come back tomorrow for another brief.</p>
      </div>
    </div>
  );
}
