import { useEffect, useMemo, useState } from 'react';
import { useLessons } from '@/hooks/useLessons';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/components/Toast';
import type { Lesson } from '@/lib/supabase';
import { PageHeader, ListSkeleton, EmptyState, ErrorState, SectionCard, DifficultyBadge, ProgressBar } from '@/components/ui';
import { GraduationCap, BookOpen, Lightbulb, Target, Clock, ArrowRight, ArrowLeft, CheckCircle2, Circle } from 'lucide-react';

interface LearnPageProps {
  /** Deep-links straight into a specific lesson, e.g. from the Dashboard's "Start lesson" button. */
  initialLessonSlug?: string;
}

function progressStorageKey(userId: string) {
  return `fic:completed-lessons:${userId}`;
}

function loadCompletedLessons(userId: string | undefined): Set<string> {
  if (!userId) return new Set();
  try {
    const raw = window.localStorage.getItem(progressStorageKey(userId));
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

export function LearnPage({ initialLessonSlug }: LearnPageProps) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const { lessons, state, errorMessage, refetch } = useLessons();
  const [selected, setSelected] = useState<Lesson | null>(null);
  const [completed, setCompleted] = useState<Set<string>>(() => loadCompletedLessons(user?.id));

  // Deep-link support: if we arrived here from another page with a specific
  // lesson in mind, open it once the lesson list has loaded.
  useEffect(() => {
    if (initialLessonSlug && lessons.length > 0) {
      const match = lessons.find((lesson) => lesson.slug === initialLessonSlug);
      if (match) setSelected(match);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessons]);

  useEffect(() => {
    setCompleted(loadCompletedLessons(user?.id));
  }, [user?.id]);

  function toggleComplete(lessonId: string) {
    if (!user) return;
    setCompleted((prev) => {
      const next = new Set(prev);
      const wasComplete = next.has(lessonId);
      if (wasComplete) {
        next.delete(lessonId);
      } else {
        next.add(lessonId);
        showToast('Lesson marked as complete.', 'success');
      }
      try {
        window.localStorage.setItem(progressStorageKey(user.id), JSON.stringify(Array.from(next)));
      } catch {
        // Local progress tracking is a nice-to-have — if storage is unavailable, fail silently.
      }
      return next;
    });
  }

  const completedCount = useMemo(
    () => lessons.filter((lesson) => completed.has(lesson.id)).length,
    [lessons, completed]
  );

  if (state === 'loading') {
    return (
      <div className="space-y-6 p-4 sm:p-6">
        <PageHeader
          eyebrow="Learn"
          title="Financial Literacy, One Idea at a Time"
          subtitle="Short lessons that take 3–5 minutes each. No prior finance knowledge needed."
        />
        <ListSkeleton rows={5} />
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="p-4 sm:p-6">
        <ErrorState message={errorMessage ?? "We couldn't load lessons."} onRetry={refetch} />
      </div>
    );
  }

  if (selected) {
    const isComplete = completed.has(selected.id);
    const sections = [
      { icon: BookOpen, label: 'Simple Explanation', content: selected.simple_explanation, color: 'text-accent', bg: 'bg-accent-soft' },
      { icon: Lightbulb, label: 'Real-Life Analogy', content: selected.real_life_analogy, color: 'text-amber-400', bg: 'bg-amber-500/10' },
      { icon: Target, label: 'Example', content: selected.example, color: 'text-secondary', bg: 'bg-secondary-soft' },
    ];

    return (
      <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
        <button
          onClick={() => setSelected(null)}
          className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          <ArrowLeft className="h-4 w-4" />
          All lessons
        </button>

        <div className="animate-fade-in">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-text">{selected.title}</h1>
            <DifficultyBadge difficulty={selected.difficulty} />
          </div>
          <div className="mt-1.5 flex items-center gap-3 text-xs text-text-muted">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {selected.reading_time_min} min read
            </span>
            <span>{selected.category}</span>
          </div>
        </div>

        {sections.map((s) => (
          <SectionCard key={s.label}>
            <div className="flex items-center gap-2.5">
              <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${s.bg} ${s.color}`}>
                <s.icon className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-semibold text-text">{s.label}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-text-light">{s.content}</p>
          </SectionCard>
        ))}

        <SectionCard className="border-accent/20 bg-accent-soft/20">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-accent">
              <Target className="h-4 w-4" />
            </div>
            <h3 className="text-sm font-semibold text-accent">Key Takeaway</h3>
          </div>
          <p className="mt-3 text-base font-medium leading-relaxed text-text">{selected.key_takeaway}</p>
        </SectionCard>

        <button
          onClick={() => toggleComplete(selected.id)}
          disabled={!user}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:cursor-not-allowed disabled:opacity-50 ${
            isComplete
              ? 'border-accent/30 bg-accent-soft text-accent'
              : 'border-border-strong bg-card text-text hover:bg-card-hover'
          }`}
        >
          {isComplete ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
          {isComplete ? 'Completed — nice work' : 'Mark as complete'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <PageHeader
        eyebrow="Learn"
        title="Financial Literacy, One Idea at a Time"
        subtitle="Short lessons that take 3–5 minutes each. No prior finance knowledge needed — we start from zero."
      />

      {lessons.length === 0 ? (
        <EmptyState
          icon={<GraduationCap className="h-6 w-6" />}
          title="No lessons yet"
          description="Financial lessons will appear here once they're added."
        />
      ) : (
        <>
          {user && (
            <SectionCard className="hover:border-border">
              <ProgressBar value={completedCount} total={lessons.length} label={`${completedCount} of ${lessons.length} lessons completed`} />
            </SectionCard>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson, i) => {
              const isComplete = completed.has(lesson.id);
              return (
                <button
                  key={lesson.id}
                  onClick={() => setSelected(lesson)}
                  className="group relative flex flex-col rounded-2xl border border-border bg-card p-5 text-left shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                >
                  {isComplete && (
                    <span className="absolute right-4 top-4 grid h-5 w-5 place-items-center rounded-full bg-accent-soft text-accent">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <div className="flex items-center justify-between pr-6">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary-soft text-secondary">
                      <span className="text-sm font-bold">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <DifficultyBadge difficulty={lesson.difficulty} />
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-text transition-colors group-hover:text-accent">{lesson.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-text-muted">{lesson.simple_explanation}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[11px] text-text-muted">
                      <Clock className="h-3 w-3" />
                      {lesson.reading_time_min} min
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                      {isComplete ? 'Review' : 'Read'}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
