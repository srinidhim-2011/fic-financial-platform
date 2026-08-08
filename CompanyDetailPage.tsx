import { useCompany } from '@/hooks/useCompany';
import { CardSkeleton, ErrorState, SectionCard } from '@/components/ui';
import { TrendingUp, TrendingDown, ArrowLeft, Info, Building2, DollarSign, Package, Swords, AlertTriangle, Rocket } from 'lucide-react';

export function CompanyDetailPage({ ticker, onBack }: { ticker: string; onBack: () => void }) {
  const { company, state, errorMessage, refetch } = useCompany(ticker);

  if (state === 'loading') {
    return (
      <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    );
  }

  if (state === 'error' || !company) {
    return (
      <div className="p-4 sm:p-6">
        <ErrorState message={errorMessage ?? `We couldn't load the profile for ${ticker}.`} onRetry={refetch} />
      </div>
    );
  }

  const isUp = company.change_pct?.startsWith('+') ?? false;

  // Framed as "getting to know a company" rather than a spec sheet — each
  // section answers a plain question a beginner would actually ask.
  const sections = [
    { icon: Building2, label: 'What is this company?', question: 'The basics, in plain English.', content: company.overview, color: 'text-accent', bg: 'bg-accent-soft' },
    { icon: Info, label: 'How does the business work?', question: 'Its business model, simplified.', content: company.business_model, color: 'text-secondary', bg: 'bg-secondary-soft' },
    { icon: DollarSign, label: 'How does it make money?', question: 'Where the revenue actually comes from.', content: company.how_makes_money, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { icon: Package, label: 'What does it actually sell?', question: 'Its main products or services.', content: company.major_products, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { icon: Swords, label: 'Who is it up against?', question: 'The competitive landscape.', content: company.competitors, color: 'text-pink-400', bg: 'bg-pink-500/10' },
    { icon: AlertTriangle, label: 'What could go wrong?', question: 'Risks worth understanding.', content: company.risks, color: 'text-rose-400', bg: 'bg-rose-500/10' },
    { icon: Rocket, label: "Where's the upside?", question: 'Growth opportunities ahead.', content: company.growth_opportunities, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to companies
      </button>

      <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card animate-fade-in">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-white/10 to-white/5 text-lg font-bold text-text-light">
          {company.ticker.slice(0, 2)}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold tracking-tight text-text">{company.name}</h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs font-medium text-text-muted">{company.ticker}</span>
            <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs text-text-muted">{company.sector}</span>
          </div>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-xl font-bold text-text">{company.price}</div>
          <div className={`flex items-center justify-end gap-0.5 text-sm font-medium ${isUp ? 'text-accent' : 'text-rose-400'}`}>
            {isUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
            {company.change_pct}
          </div>
        </div>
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

      <div className="rounded-2xl border border-secondary/20 bg-secondary-soft/20 p-5 text-center">
        <p className="text-sm font-medium text-text">
          Now you understand {company.name} beyond just the stock price.
        </p>
        <p className="mt-1 text-xs text-text-muted">
          Understanding a company isn't the same as recommending you buy its stock. FIC is for learning.
        </p>
      </div>
    </div>
  );
}
