import { Suspense, lazy, useState } from 'react';
import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { CTASection } from '@/components/landing/CTASection';
import { Footer } from '@/components/landing/Footer';
import { Sidebar } from '@/components/app/Sidebar';
import { Topbar } from '@/components/app/Topbar';
import { MobileNav } from '@/components/app/MobileNav';
import { Dashboard } from '@/components/app/Dashboard';
import { AuthPage } from '@/components/AuthPage';
import { AuthProvider, useAuth } from '@/lib/auth';
import { ToastProvider } from '@/components/Toast';
import { sidebarItems, type TabId } from '@/data/content';
import type { NavigateParams } from '@/types/navigation';
import { Spinner } from '@/components/ui';

// Only the Dashboard (the default view right after login) loads eagerly.
// Every other tab is code-split so signing in doesn't pay for pages the
// person may never open in this session.
const DailyBriefPage = lazy(() =>
  import('@/components/app/pages/DailyBriefPage').then((m) => ({ default: m.DailyBriefPage }))
);
const MarketsPage = lazy(() =>
  import('@/components/app/pages/MarketsPage').then((m) => ({ default: m.MarketsPage }))
);
const CompaniesPage = lazy(() =>
  import('@/components/app/pages/CompaniesPage').then((m) => ({ default: m.CompaniesPage }))
);
const CompanyDetailPage = lazy(() =>
  import('@/components/app/pages/CompanyDetailPage').then((m) => ({ default: m.CompanyDetailPage }))
);
const LearnPage = lazy(() => import('@/components/app/pages/LearnPage').then((m) => ({ default: m.LearnPage })));
const AIChatPage = lazy(() =>
  import('@/components/app/pages/AIChatPage').then((m) => ({ default: m.AIChatPage }))
);
const NewsletterPage = lazy(() =>
  import('@/components/app/pages/NewsletterPage').then((m) => ({ default: m.NewsletterPage }))
);
const ClubPage = lazy(() => import('@/components/app/pages/ClubPage').then((m) => ({ default: m.ClubPage })));
const SettingsPage = lazy(() =>
  import('@/components/app/pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);

function PageLoading() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <Spinner className="h-8 w-8" />
    </div>
  );
}

function AppContent() {
  const { session, loading } = useAuth();
  const [active, setActive] = useState<TabId>('home');
  const [navParams, setNavParams] = useState<NavigateParams>({});
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-bg">
        <Spinner className="h-10 w-10" />
      </div>
    );
  }

  if (!session) {
    return <AuthPage />;
  }

  function navigate(tab: TabId, params: NavigateParams = {}) {
    setActive(tab);
    setNavParams(params);
    setMobileNavOpen(false);
  }

  const activeLabel = sidebarItems.find((i) => i.id === active)?.label ?? 'Home';

  function renderPage() {
    if (active === 'companies' && navParams.ticker) {
      return <CompanyDetailPage ticker={navParams.ticker} onBack={() => navigate('companies')} />;
    }

    switch (active) {
      case 'home':
        return <Dashboard onNavigate={navigate} />;
      case 'brief':
        return <DailyBriefPage onNavigate={navigate} />;
      case 'markets':
        return <MarketsPage />;
      case 'companies':
        return <CompaniesPage onSelect={(ticker) => navigate('companies', { ticker })} initialQuery={navParams.query} />;
      case 'learn':
        return <LearnPage initialLessonSlug={navParams.lessonSlug} />;
      case 'ai':
        return <AIChatPage />;
      case 'newsletter':
        return <NewsletterPage initialIssueId={navParams.newsletterId} />;
      case 'club':
        return <ClubPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard onNavigate={navigate} />;
    }
  }

  return (
    <div className="flex min-h-screen bg-bg text-text">
      <Sidebar active={active} onSelect={navigate} />
      <MobileNav active={active} onSelect={navigate} open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar activeLabel={activeLabel} onMenuClick={() => setMobileNavOpen(true)} onNavigate={navigate} />
        <main className="flex-1 overflow-y-auto">
          <Suspense fallback={<PageLoading />}>{renderPage()}</Suspense>
        </main>
      </div>
    </div>
  );
}

function LandingPage({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar onEnter={onEnter} />
      <main>
        <Hero onEnter={onEnter} />
        <Features />
        <CTASection onEnter={onEnter} />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  const { session, loading } = useAuth();
  const [showApp, setShowApp] = useState(false);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-bg">
        <Spinner className="h-10 w-10" />
      </div>
    );
  }

  if (showApp || session) {
    return <AppContent />;
  }

  return <LandingPage onEnter={() => setShowApp(true)} />;
}

export default function AppWithProvider() {
  return (
    <AuthProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </AuthProvider>
  );
}
