import type { MarketIndex, EconomicEvent } from './supabase';

/**
 * Everything in this file is static placeholder data, not a live feed.
 * Wiring the Markets page and Dashboard up to a real market-data provider
 * is a deliberately separate piece of work — see the product roadmap.
 * Numbers here should never be presented to users as current/live.
 */

export const marketIndices: MarketIndex[] = [
  { name: 'S&P 500', symbol: 'SPX', value: '5,847.21', change: '+38.42', changePct: '+0.66%', up: true },
  { name: 'Nasdaq', symbol: 'IXIC', value: '18,932.14', change: '+142.18', changePct: '+0.76%', up: true },
  { name: 'Dow Jones', symbol: 'DJI', value: '42,118.55', change: '-62.30', changePct: '-0.15%', up: false },
  { name: 'VIX', symbol: 'VIX', value: '14.82', change: '-0.54', changePct: '-3.52%', up: false },
];

export const sectorPerformance = [
  { name: 'Technology', change: '+1.84%', up: true },
  { name: 'Semiconductors', change: '+2.31%', up: true },
  { name: 'Healthcare', change: '+0.42%', up: true },
  { name: 'Financials', change: '+0.18%', up: true },
  { name: 'Consumer Staples', change: '-0.12%', up: false },
  { name: 'Energy', change: '-0.34%', up: false },
  { name: 'Real Estate', change: '-0.56%', up: false },
  { name: 'Utilities', change: '-0.71%', up: false },
];

export const topGainers = [
  { ticker: 'NVDA', name: 'NVIDIA', changePct: '+3.2%', price: '$142.18' },
  { ticker: 'AMD', name: 'Advanced Micro Devices', changePct: '+2.8%', price: '$168.44' },
  { ticker: 'AVGO', name: 'Broadcom', changePct: '+2.1%', price: '$182.30' },
  { ticker: 'MSFT', name: 'Microsoft', changePct: '+1.1%', price: '$438.12' },
  { ticker: 'META', name: 'Meta Platforms', changePct: '+0.9%', price: '$542.80' },
];

export const topLosers = [
  { ticker: 'TSLA', name: 'Tesla', changePct: '-2.1%', price: '$248.50' },
  { ticker: 'XOM', name: 'Exxon Mobil', changePct: '-1.4%', price: '$118.22' },
  { ticker: 'CVX', name: 'Chevron', changePct: '-1.2%', price: '$152.88' },
  { ticker: 'PFE', name: 'Pfizer', changePct: '-0.8%', price: '$28.14' },
  { ticker: 'WMT', name: 'Walmart', changePct: '-0.6%', price: '$72.40' },
];

export const upcomingEarnings = [
  { ticker: 'NVDA', name: 'NVIDIA', date: 'Aug 28', time: 'After Close' },
  { ticker: 'COST', name: 'Costco', date: 'Sep 5', time: 'After Close' },
  { ticker: 'ORCL', name: 'Oracle', date: 'Sep 12', time: 'After Close' },
  { ticker: 'ADBE', name: 'Adobe', date: 'Sep 15', time: 'After Close' },
];

export const economicCalendar: EconomicEvent[] = [
  { time: '08:30 ET', title: 'Core CPI (MoM)', region: 'US', importance: 'High' },
  { time: '10:00 ET', title: 'Consumer Confidence', region: 'US', importance: 'Medium' },
  { time: '14:00 ET', title: 'FOMC Minutes', region: 'US', importance: 'High' },
  { time: 'Tomorrow', title: 'ECB Rate Decision', region: 'EU', importance: 'High' },
  { time: 'Aug 7', title: 'Initial Jobless Claims', region: 'US', importance: 'Medium' },
  { time: 'Aug 8', title: 'Non-Farm Payrolls', region: 'US', importance: 'High' },
];

export const availableInterests = [
  'Technology', 'Semiconductors', 'AI & Machine Learning', 'Energy', 'Healthcare',
  'Finance & Banking', 'Consumer Goods', 'Automotive', 'Real Estate', 'Cryptocurrency',
  'Climate & Sustainability', 'Biotechnology', 'E-commerce', 'Gaming', 'Social Media',
];
