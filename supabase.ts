import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export type Difficulty = 'easy' | 'medium' | 'advanced';

export interface Profile {
  id: string;
  display_name: string;
  avatar_url: string | null;
  grade_level: string;
  preferred_difficulty: Difficulty;
  bio: string;
  created_at: string;
  updated_at: string;
}

export interface DailyBrief {
  id: string;
  brief_date: string;
  title: string;
  summary: string;
  what_happened: string;
  explain_like_new: string;
  why_it_matters: string;
  who_affected: string;
  word_of_day_term: string;
  word_of_day_def: string;
  reading_time_min: number;
  difficulty: Difficulty;
  created_at: string;
}

export interface NewsArticle {
  id: string;
  brief_id: string | null;
  source: string;
  published_at: string;
  category: string;
  title: string;
  excerpt: string;
  impact: 'high' | 'medium' | 'low';
  url: string | null;
}

export interface Company {
  id: string;
  ticker: string;
  name: string;
  logo_url: string | null;
  sector: string;
  price: string | null;
  change_pct: string | null;
  overview: string;
  business_model: string;
  how_makes_money: string;
  major_products: string;
  competitors: string;
  risks: string;
  growth_opportunities: string;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  category: string;
  simple_explanation: string;
  real_life_analogy: string;
  example: string;
  key_takeaway: string;
  reading_time_min: number;
  difficulty: Difficulty;
  order_index: number;
}

export interface UserInterest {
  id: string;
  user_id: string;
  interest: string;
  created_at: string;
}

export interface Bookmark {
  id: string;
  user_id: string;
  item_type: 'brief' | 'article' | 'lesson' | 'company';
  item_id: string;
  title: string;
  subtitle: string | null;
  created_at: string;
}

export interface NewsletterIssue {
  id: string;
  issue_number: number;
  issue_date: string;
  subject: string;
  preview: string;
  body: string;
  created_at: string;
}

export interface ClubPost {
  id: string;
  user_id: string;
  post_type: 'announcement' | 'discussion' | 'resource' | 'brief_share';
  title: string;
  body: string;
  author_name: string;
  created_at: string;
}

export interface MarketIndex {
  name: string;
  symbol: string;
  value: string;
  change: string;
  changePct: string;
  up: boolean;
}

export interface EconomicEvent {
  time: string;
  title: string;
  region: string;
  importance: 'High' | 'Medium' | 'Low';
}
