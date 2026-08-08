import { Logo } from '@/components/Logo';

const groups = [
  {
    title: 'Product',
    links: ['Features', 'Daily Brief', 'Ask FIC', 'Club Mode', 'Pricing'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Learn Finance', 'Glossary', 'Help Center', 'Community', 'API'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'Security', 'Disclaimer'],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-bg-soft/50">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted">
              AI-powered financial intelligence for students, beginner investors, and finance clubs.
            </p>
            <p className="mt-4 text-xs text-text-muted/70">
              FIC is an educational tool. Not investment advice.
            </p>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">{g.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-text-light transition-colors hover:text-accent">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-text-muted">© 2026 FIC. All rights reserved.</p>
          <div className="flex items-center gap-5 text-xs text-text-muted">
            <a href="#" className="transition-colors hover:text-text">Twitter</a>
            <a href="#" className="transition-colors hover:text-text">LinkedIn</a>
            <a href="#" className="transition-colors hover:text-text">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
