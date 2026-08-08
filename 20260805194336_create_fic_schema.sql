/*
# Create FIC core schema

1. Purpose
   FIC is an AI-powered financial education platform. This migration creates the
   full multi-user schema: profiles, daily briefs, news articles, companies,
   lessons, user interests, bookmarks, newsletter history, and club posts.

2. New Tables
   - profiles: extends auth.users with display name, avatar, grade level, and reading difficulty preference
   - daily_briefs: the daily 5-minute AI briefing with structured sections and difficulty level
   - news_articles: individual news stories linked to a brief
   - companies: company profiles with beginner-friendly business model explanations
   - lessons: bite-sized 3-5 minute financial education lessons
   - user_interests: industries/sectors a user cares about for personalization
   - bookmarks: user-saved articles, briefs, lessons, or companies
   - newsletter_history: automatically generated daily newsletter issues
   - club_posts: finance club announcements, discussions, shared briefs, and resources

3. Security
   - RLS enabled on every table
   - profiles: owner-scoped read/update/insert
   - daily_briefs, news_articles, companies, lessons, newsletter_history: readable by all authenticated users (shared educational content)
   - user_interests, bookmarks: fully owner-scoped CRUD
   - club_posts: readable by all authenticated users; insert/update/delete owner-scoped

4. Important Notes
   - All owner columns default to auth.uid() so inserts work without explicitly passing user_id
   - Difficulty levels default to 'easy' as required
   - Foreign keys use ON DELETE CASCADE for owned data
*/

-- PROFILES
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT '',
  avatar_url text,
  grade_level text DEFAULT 'high_school',
  preferred_difficulty text NOT NULL DEFAULT 'easy' CHECK (preferred_difficulty IN ('easy','medium','advanced')),
  bio text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT TO authenticated USING (auth.uid() = id);
DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

-- DAILY BRIEFS
CREATE TABLE IF NOT EXISTS daily_briefs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brief_date date NOT NULL UNIQUE,
  title text NOT NULL,
  summary text NOT NULL,
  what_happened text NOT NULL,
  explain_like_new text NOT NULL,
  why_it_matters text NOT NULL,
  who_affected text NOT NULL,
  word_of_day_term text NOT NULL,
  word_of_day_def text NOT NULL,
  reading_time_min int NOT NULL DEFAULT 5,
  difficulty text NOT NULL DEFAULT 'easy' CHECK (difficulty IN ('easy','medium','advanced')),
  created_at timestamptz DEFAULT now()
);
ALTER TABLE daily_briefs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_briefs_authenticated" ON daily_briefs;
CREATE POLICY "select_briefs_authenticated" ON daily_briefs FOR SELECT TO authenticated USING (true);

-- NEWS ARTICLES
CREATE TABLE IF NOT EXISTS news_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brief_id uuid REFERENCES daily_briefs(id) ON DELETE CASCADE,
  source text NOT NULL,
  published_at timestamptz DEFAULT now(),
  category text NOT NULL,
  title text NOT NULL,
  excerpt text NOT NULL,
  impact text NOT NULL DEFAULT 'medium' CHECK (impact IN ('high','medium','low')),
  url text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_articles_authenticated" ON news_articles;
CREATE POLICY "select_articles_authenticated" ON news_articles FOR SELECT TO authenticated USING (true);

-- COMPANIES
CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticker text NOT NULL UNIQUE,
  name text NOT NULL,
  logo_url text,
  sector text NOT NULL,
  price text,
  change_pct text,
  overview text NOT NULL,
  business_model text NOT NULL,
  how_makes_money text NOT NULL,
  major_products text NOT NULL,
  competitors text NOT NULL,
  risks text NOT NULL,
  growth_opportunities text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_companies_authenticated" ON companies;
CREATE POLICY "select_companies_authenticated" ON companies FOR SELECT TO authenticated USING (true);

-- LESSONS
CREATE TABLE IF NOT EXISTS lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  category text NOT NULL,
  simple_explanation text NOT NULL,
  real_life_analogy text NOT NULL,
  example text NOT NULL,
  key_takeaway text NOT NULL,
  reading_time_min int NOT NULL DEFAULT 4,
  difficulty text NOT NULL DEFAULT 'easy' CHECK (difficulty IN ('easy','medium','advanced')),
  order_index int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_lessons_authenticated" ON lessons;
CREATE POLICY "select_lessons_authenticated" ON lessons FOR SELECT TO authenticated USING (true);

-- USER INTERESTS
CREATE TABLE IF NOT EXISTS user_interests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  interest text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE (user_id, interest)
);
ALTER TABLE user_interests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_interests" ON user_interests;
CREATE POLICY "select_own_interests" ON user_interests FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_interests" ON user_interests;
CREATE POLICY "insert_own_interests" ON user_interests FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_interests" ON user_interests;
CREATE POLICY "delete_own_interests" ON user_interests FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- BOOKMARKS
CREATE TABLE IF NOT EXISTS bookmarks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  item_type text NOT NULL CHECK (item_type IN ('brief','article','lesson','company')),
  item_id uuid NOT NULL,
  title text NOT NULL,
  subtitle text,
  created_at timestamptz DEFAULT now(),
  UNIQUE (user_id, item_type, item_id)
);
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_own_bookmarks" ON bookmarks;
CREATE POLICY "select_own_bookmarks" ON bookmarks FOR SELECT TO authenticated USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "insert_own_bookmarks" ON bookmarks;
CREATE POLICY "insert_own_bookmarks" ON bookmarks FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_bookmarks" ON bookmarks;
CREATE POLICY "delete_own_bookmarks" ON bookmarks FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- NEWSLETTER HISTORY
CREATE TABLE IF NOT EXISTS newsletter_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  issue_number int NOT NULL,
  issue_date date NOT NULL UNIQUE,
  subject text NOT NULL,
  preview text NOT NULL,
  body text NOT NULL,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE newsletter_history ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_newsletter_authenticated" ON newsletter_history;
CREATE POLICY "select_newsletter_authenticated" ON newsletter_history FOR SELECT TO authenticated USING (true);

-- CLUB POSTS
CREATE TABLE IF NOT EXISTS club_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  post_type text NOT NULL CHECK (post_type IN ('announcement','discussion','resource','brief_share')),
  title text NOT NULL,
  body text NOT NULL,
  author_name text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);
ALTER TABLE club_posts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "select_club_posts" ON club_posts;
CREATE POLICY "select_club_posts" ON club_posts FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "insert_own_club_posts" ON club_posts;
CREATE POLICY "insert_own_club_posts" ON club_posts FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "update_own_club_posts" ON club_posts;
CREATE POLICY "update_own_club_posts" ON club_posts FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "delete_own_club_posts" ON club_posts;
CREATE POLICY "delete_own_club_posts" ON club_posts FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_news_articles_brief_id ON news_articles(brief_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_id ON bookmarks(user_id);
CREATE INDEX IF NOT EXISTS idx_user_interests_user_id ON user_interests(user_id);
CREATE INDEX IF NOT EXISTS idx_club_posts_created_at ON club_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_daily_briefs_date ON daily_briefs(brief_date DESC);
CREATE INDEX IF NOT EXISTS idx_lessons_order ON lessons(order_index);
