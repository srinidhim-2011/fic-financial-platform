import type { Lesson } from '@/lib/supabase';
import type { NavigateFn } from '@/types/navigation';
import { GraduationCap, ArrowRight, BookOpen } from 'lucide-react';
import { DifficultyBadge, EmptyState } from '@/components/ui';

export function DailyLesson({ lesson, onNavigate }: { lesson: Lesson | null; onNavigate: NavigateFn }) {
  if (!lesson) {
    return (
      <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-secondary-soft text-secondary">
            <GraduationCap className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-semibold text-text">Daily Lesson</h3>
        </div>
        <div className="mt-2">
          <EmptyState
            icon={<GraduationCap className="h-6 w-6" />}
            title="No lesson yet"
            description="A short daily lesson will appear here once one is added."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-card to-secondary/10 p-5 shadow-card">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-secondary/15 blur-2xl" />
      <div className="relative">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-secondary-soft text-secondary">
            <GraduationCap className="h-4 w-4" />
          </div>
          <h3 className="text-sm font-semibold text-text">Daily Lesson</h3>
          <span className="ml-auto rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-text-muted">
            {lesson.reading_time_min} min read
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <h4 className="text-base font-semibold text-text">{lesson.title}</h4>
          <DifficultyBadge difficulty={lesson.difficulty} />
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-text-muted">{lesson.simple_explanation}</p>

        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={() => onNavigate('learn', { lessonSlug: lesson.slug })}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/50"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Start lesson
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
          <span className="text-[11px] text-text-muted">{lesson.category}</span>
        </div>
      </div>
    </div>
  );
}
