import {
  Home,
  Newspaper,
  LineChart,
  Building2,
  GraduationCap,
  Bot,
  Mail,
  Users,
  Settings,
  X,
  type LucideIcon,
} from 'lucide-react';
import { sidebarItems, type TabId } from '@/data/content';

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

interface MobileNavProps {
  active: TabId;
  onSelect: (id: TabId) => void;
  open: boolean;
  onClose: () => void;
}

/**
 * The off-canvas navigation drawer shown below the `lg` breakpoint.
 * Fully controlled by the parent (`open`/`onClose`) so the Topbar's
 * hamburger button can actually open it.
 */
export function MobileNav({ active, onSelect, open, onClose }: MobileNavProps) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={onClose} aria-hidden="true" />
      )}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed left-0 top-0 z-50 h-full w-64 transform border-r border-border bg-bg-soft transition-transform duration-300 lg:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-5">
          <span className="text-sm font-bold text-text">FIC</span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="text-text-muted transition-colors hover:text-text"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="space-y-1 px-3">
          {sidebarItems.map((item) => {
            const Icon = iconMap[item.icon];
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelect(item.id);
                  onClose();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-card text-text' : 'text-text-muted hover:bg-card/50 hover:text-text-light'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
