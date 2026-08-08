import { marketIndices, economicCalendar } from '@/lib/marketData';
import { useAuth } from '@/lib/auth';
import { useDashboardData } from '@/hooks/useDashboardData';
import type { NavigateFn } from '@/types/navigation';
import { MarketCard } from './MarketCard';
import { AISummary } from './AISummary';
import { TopStories } from './TopStories';
import { TrendingCompanies } from './TrendingCompanies';
import { EconomicEvents } from './EconomicEvents';
import { DailyLesson } from './DailyLesson';
import { NewsletterPreview } from './NewsletterPreview';
import { CardSkeleton, MarketCardSkeleton, ErrorState, Skeleton, DifficultyBadge } from '@/components/ui';
import { Sparkles, ArrowRight, Clock, LineChart, GraduationCap, Bot } from 'lucide-react';

const quickActions: Array<{ label: string; tab: Parameters<NavigateFn>[0]; icon: typeof LineChart }> = [
  { label: 'Markets', tab: 'markets', icon: LineChart },
  { label: 'Learn', tab: 'learn', icon: GraduationCap },
  { label: 'Ask FIC', tab: 'ai', icon: Bot },
];

export function Dashboard({ onNavigate }: { onNavigate: NavigateFn }) {
  const { profile } = useAuth();
  const { brief, articles, lesson, newsletter, state, errorMessage, refetch } = useDashboardData();

  if (state === 'loading') {
    return (
      <div className="space-y-6 p-4 sm:p-6">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <div>
          <Skeleton className="mb-3 h-4 w-32" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <MarketCardSkeleton key={i} />)}
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <CardSkeleton />
            <CardSkeleton />
          </div>
          <div className="space-y-6">
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </div>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="p-4 sm:p-6">
        <ErrorState
          message={errorMessage ?? "We couldn't load your dashboard. Please check your connection and try again."}
          onRetry={refetch}
        />
      </div>
    );
  }

  const firstName = profile?.display_name?.split(' ')[0] || 'there';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Welcome + today's brief (the primary focal point of the page) */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-card to-bg-soft p-6 shadow-card sm:p-7">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              {greeting}, {firstName}
            </div>
            {brief && (
              <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-text-muted">Today's Brief</div>
            )}
            <h2 className="mt-1.5 text-2xl font-bold leading-tight tracking-tight text-text sm:text-3xl">
              {brief ? brief.title : "Here's your market brief for today"}
            </h2>
            <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-text-muted">
              {brief ? brief.summary : 'Check back soon for today\'s market summary.'}
            </p>
            {brief && (
              <div className="mt-3 flex items-center gap-3">
                <DifficultyBadge difficulty={brief.difficulty} />
                <span className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                  <Clock className="h-3.5 w-3.5" />
                  {brief.reading_time_min} min read
                </span>
              </div>
            )}
          </div>
          <button
            onClick={() => onNavigate('brief')}
            className="group inline-flex items-center justify-center gap-2 self-start rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_28px_-8px_rgba(16,185,129,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:self-auto"
          >
            Read today's brief
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-2">
        {quickActions.map((action) => (
          <button
            key={action.tab}
            onClick={() => onNavigate(action.tab)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-text-light transition-colors hover:border-accent/30 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            <action.icon className="h-3.5 w-3.5" />
            {action.label}
          </button>
        ))}
      </div>

      {/* Market overview */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-text">Market Overview</h3>
          <span className="text-xs text-text-muted">Sample data</span>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {marketIndices.map((m) => <MarketCard key={m.symbol} index={m} />)}
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <AISummary brief={brief} />
          <TopStories articles={articles} onNavigate={onNavigate} />
        </div>
        <div className="space-y-6">
          <TrendingCompanies onNavigate={onNavigate} />
          <EconomicEvents events={economicCalendar.slice(0, 4)} />
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DailyLesson lesson={lesson} onNavigate={onNavigate} />
        <NewsletterPreview newsletter={newsletter} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
