import { Logo } from '@/components/Logo';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Platform', href: '#platform' },
];

export function Navbar({ onEnter }: { onEnter: () => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="glass border-b border-border">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Logo />
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-text-muted transition-colors hover:text-text"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <button onClick={onEnter} className="hidden rounded-lg px-3.5 py-2 text-sm font-medium text-text-muted transition-colors hover:text-text sm:block">
              Sign in
            </button>
            <button onClick={onEnter} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_24px_-6px_rgba(16,185,129,0.7)]">
              Get started
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
