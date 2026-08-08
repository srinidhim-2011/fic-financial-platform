import { features } from '@/data/content';
import { FeatureIcon } from '@/components/FeatureIcon';

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-text-light">
            Everything you need
          </div>
          <h2 className="mt-5 text-balance text-4xl font-bold tracking-tight text-text sm:text-5xl">
            One platform for market intelligence
          </h2>
          <p className="mt-4 text-balance text-lg text-text-muted">
            From your first market brief to running a finance club—FIC grows with you.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-float"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className={`absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${f.accent === 'emerald' ? 'bg-accent/20' : 'bg-secondary/20'}`} />

              <div className="relative">
                <div className={`grid h-11 w-11 place-items-center rounded-xl border ${f.accent === 'emerald' ? 'border-accent/20 bg-accent-soft text-accent' : 'border-secondary/20 bg-secondary-soft text-secondary'}`}>
                  <FeatureIcon name={f.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-text">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
