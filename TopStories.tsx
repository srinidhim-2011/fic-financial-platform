import type { NewsArticle } from '@/lib/supabase';
import type { NavigateFn } from '@/types/navigation';
import { Newspaper } from 'lucide-react';
import { EmptyState } from '@/components/ui';

const impactStyles: Record<string, string> = {
  high: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  low: 'bg-secondary/10 text-secondary border-secondary/20',
};

export function TopStories({ articles, onNavigate }: { articles: NewsArticle[]; onNavigate: NavigateFn }) {
  if (articles.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
        <h3 className="text-sm font-semibold text-text">Top Stories</h3>
        <div className="mt-4">
          <EmptyState
            icon={<Newspaper className="h-6 w-6" />}
            title="No stories yet"
            description="Today's top financial stories will appear here once they're published."
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text">Top Stories</h3>
        <button
          onClick={() => onNavigate('brief')}
          className="text-xs font-medium text-accent transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 rounded"
        >
          View all
        </button>
      </div>

      <div className="mt-4 space-y-2.5">
        {articles.map((story) => {
          const meta = (
            <div className="flex items-center gap-2 text-[11px] text-text-muted">
              <span className="font-semibold text-text-light">{story.source}</span>
              <span>·</span>
              <span>{new Date(story.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              <span>·</span>
              <span>{story.category}</span>
              <span className={`ml-auto rounded-full border px-2 py-0.5 text-[10px] font-semibold ${impactStyles[story.impact]}`}>
                {story.impact} impact
              </span>
            </div>
          );

          // Only wire the card up as a link when we actually have somewhere
          // to send the reader — otherwise it's a static summary card.
          if (story.url) {
            return (
              <a
                key={story.id}
                href={story.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-border bg-bg-soft/40 p-3.5 transition-all hover:border-border-strong hover:bg-bg-soft/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
              >
                {meta}
                <h4 className="mt-2 text-sm font-semibold leading-snug text-text transition-colors group-hover:text-accent">
                  {story.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-text-muted">{story.excerpt}</p>
              </a>
            );
          }

          return (
            <div key={story.id} className="rounded-xl border border-border bg-bg-soft/40 p-3.5">
              {meta}
              <h4 className="mt-2 text-sm font-semibold leading-snug text-text">{story.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-text-muted">{story.excerpt}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
