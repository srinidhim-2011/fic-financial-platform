export type IconName =
  | 'Newspaper'
  | 'Brain'
  | 'LineChart'
  | 'GraduationCap'
  | 'Bot'
  | 'Building2'
  | 'Target'
  | 'Mail'
  | 'Users';

export interface Feature {
  icon: IconName;
  title: string;
  description: string;
  accent: 'emerald' | 'blue';
}

export const features: Feature[] = [
  {
    icon: 'Newspaper',
    title: 'Daily Market Brief',
    description: 'AI-generated summaries of today\'s biggest financial stories, distilled to what actually matters.',
    accent: 'emerald',
  },
  {
    icon: 'Brain',
    title: 'AI Explanations',
    description: 'Complex financial news explained in plain English—no jargon, no finance degree required.',
    accent: 'blue',
  },
  {
    icon: 'LineChart',
    title: 'Market Dashboard',
    description: 'Track markets, sectors, and major companies with a clean, readable overview.',
    accent: 'emerald',
  },
  {
    icon: 'GraduationCap',
    title: 'Learn Finance',
    description: 'Interactive financial concepts surfaced contextually while you read the news.',
    accent: 'blue',
  },
  {
    icon: 'Bot',
    title: 'Ask FIC',
    description: 'Ask finance questions naturally and get sourced, conversational answers in seconds.',
    accent: 'emerald',
  },
  {
    icon: 'Building2',
    title: 'Company Profiles',
    description: 'Understand companies beyond stock prices—business model, moat, risks, and narrative.',
    accent: 'blue',
  },
  {
    icon: 'Target',
    title: 'Personalized Feed',
    description: 'Choose the industries and themes you care about. Your brief adapts to you.',
    accent: 'emerald',
  },
  {
    icon: 'Mail',
    title: 'AI Newsletter',
    description: 'An automatically generated daily market newsletter, ready to read or share.',
    accent: 'blue',
  },
  {
    icon: 'Users',
    title: 'Club Mode',
    description: 'Built specifically for finance clubs and classrooms—shared briefs, discussions, and tracks.',
    accent: 'emerald',
  },
];

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
}

/**
 * `as const satisfies` gives us literal string types for `id` (so `TabId` below
 * is a real union like 'home' | 'brief' | ...) while still checking the array
 * shape against `SidebarItem`.
 */
export const sidebarItems = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'brief', label: 'Daily Brief', icon: 'Newspaper' },
  { id: 'markets', label: 'Markets', icon: 'LineChart' },
  { id: 'companies', label: 'Companies', icon: 'Building2' },
  { id: 'learn', label: 'Learn', icon: 'GraduationCap' },
  { id: 'ai', label: 'Ask FIC', icon: 'Bot' },
  { id: 'newsletter', label: 'Newsletter', icon: 'Mail' },
  { id: 'club', label: 'Club', icon: 'Users' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
] as const satisfies readonly SidebarItem[];

/** The set of valid app tabs, derived from `sidebarItems` so it can never drift out of sync. */
export type TabId = (typeof sidebarItems)[number]['id'];
