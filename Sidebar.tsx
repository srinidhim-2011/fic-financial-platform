import { Home, Newspaper, LineChart, Building2, GraduationCap, Bot, Mail, Users, Settings, type LucideIcon } from 'lucide-react';
import { sidebarItems, type TabId } from '@/data/content';
import { Logo } from '@/components/Logo';
import { useAuth } from '@/lib/auth';

const iconMap: Record<string, LucideIcon> = {
  Home,
  Newspaper,
  LineChart,
  Building2,
  GraduationCap,
  Bot,
  Mail,
  Users,
  Settings,
};

interface SidebarProps {
  active: TabId;
  onSelect: (id: TabId) => void;
}

export function Sidebar({ active, onSelect }: SidebarProps) {
  const { profile, signOut } = useAuth();
  const initials = (profile?.display_name || 'U').slice(0, 2).toUpperCase();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-bg-soft/40 px-3 py-5 lg:flex">
      <div className="px-2.5">
        <Logo />
      </div>

      <nav className="mt-8 flex-1 space-y-1">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-text-muted/70">
          Workspace
        </p>
        {sidebarItems.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`group relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                isActive
                  ? 'bg-card text-text shadow-card'
                  : 'text-text-muted hover:bg-card/50 hover:text-text-light'
              }`}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-accent" />
              )}
              <Icon className={`h-[18px] w-[18px] transition-colors ${isActive ? 'text-accent' : 'group-hover:text-text-light'}`} strokeWidth={1.75} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl border border-border bg-card/60 p-3">
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent to-secondary text-xs font-bold text-black">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-semibold text-text">{profile?.display_name || 'New user'}</div>
            <div className="truncate text-[11px] text-text-muted">FIC Member</div>
          </div>
        </div>
        <button
          onClick={signOut}
          className="mt-2.5 w-full rounded-lg border border-border bg-bg-soft/40 px-2.5 py-1.5 text-[11px] font-medium text-text-muted transition-colors hover:text-rose-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
