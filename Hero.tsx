import { ArrowRight, BookOpen } from 'lucide-react';
import { DashboardPreview } from './DashboardPreview';

export function Hero({ onEnter }: { onEnter: () => void }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute inset-0 bg-radial-fade" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-text-light backdrop-blur">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Live market intelligence, refreshed daily
          </div>

          <h1 className="mt-6 text-balance text-5xl font-bold leading-[1.05] tracking-tight text-text sm:text-6xl lg:text-[64px]">
            The Smarter Way to{' '}
            <span className="bg-gradient-to-r from-accent via-emerald-400 to-secondary bg-clip-text text-transparent">
              Understand Financial News
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-text-muted">
            Daily AI-powered market briefings, simplified explanations, company insights, and financial
            education—all in one place.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button onClick={onEnter} className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_30px_-8px_rgba(16,185,129,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50">
              Explore Today's Brief
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
            </button>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-strong bg-card/50 px-5 py-3 text-sm font-semibold text-text backdrop-blur transition-colors hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <BookOpen className="h-4 w-4" strokeWidth={2} />
              Learn More
            </a>
          </div>

          <div className="mt-10 flex items-center gap-6 text-xs text-text-muted">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {['from-accent to-emerald-500', 'from-secondary to-blue-500', 'from-amber-400 to-orange-500', 'from-pink-400 to-rose-500'].map((g, i) => (
                  <div key={i} className={`h-6 w-6 rounded-full bg-gradient-to-br ${g} ring-2 ring-bg`} />
                ))}
              </div>
              <span className="font-medium text-text-light">Built for students &amp; self-directed learners</span>
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <span className="hidden sm:inline">Designed for finance clubs &amp; classrooms</span>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:150ms]">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
