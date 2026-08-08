import { useState, type FormEvent } from 'react';
import { Search, Bell, Sparkles, Menu } from 'lucide-react';
import { useToast } from '@/components/Toast';
import type { NavigateFn } from '@/types/navigation';

interface TopbarProps {
  activeLabel: string;
  onMenuClick: () => void;
  onNavigate: NavigateFn;
}

export function Topbar({ activeLabel, onMenuClick, onNavigate }: TopbarProps) {
  const { showToast } = useToast();
  const [searchValue, setSearchValue] = useState('');
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const query = searchValue.trim();
    if (!query) return;
    onNavigate('companies', { query });
    setSearchValue('');
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border glass px-4 sm:px-6">
      <button
        onClick={onMenuClick}
        aria-label="Open navigation menu"
        aria-controls="mobile-nav"
        className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-card/60 text-text-muted transition-colors hover:text-text lg:hidden"
      >
        <Menu className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-2">
        <h1 className="text-sm font-semibold text-text">{activeLabel}</h1>
        <span className="hidden text-xs text-text-muted sm:inline">· {today}</span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <form onSubmit={handleSearchSubmit} className="hidden items-center gap-2 rounded-lg border border-border bg-card/60 px-3 py-1.5 md:flex">
          <Search className="h-3.5 w-3.5 text-text-muted" />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search companies…"
            aria-label="Search companies"
            className="w-56 bg-transparent text-xs text-text placeholder:text-text-muted focus:outline-none"
          />
          <kbd className="rounded border border-border bg-white/5 px-1.5 py-0.5 text-[10px] text-text-muted">⏎</kbd>
        </form>

        <button
          onClick={() => onNavigate('ai')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent transition-all hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Ask FIC</span>
        </button>

        <button
          onClick={() => showToast('Notifications are coming soon.', 'info')}
          aria-label="Notifications"
          className="relative grid h-9 w-9 place-items-center rounded-lg border border-border bg-card/60 text-text-muted transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          <Bell className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
