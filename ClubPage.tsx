import { useState, type FormEvent } from 'react';
import type { ClubPost } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/components/Toast';
import { useClubPosts } from '@/hooks/useClubPosts';
import { PageHeader, ListSkeleton, EmptyState, ErrorState, SectionCard } from '@/components/ui';
import { Megaphone, MessageCircle, Link2, Newspaper, Send, Users, Plus, X } from 'lucide-react';

const postTypeConfig: Record<ClubPost['post_type'], { icon: typeof Megaphone; label: string; color: string; bg: string }> = {
  announcement: { icon: Megaphone, label: 'Announcement', color: 'text-accent', bg: 'bg-accent-soft' },
  discussion: { icon: MessageCircle, label: 'Discussion', color: 'text-secondary', bg: 'bg-secondary-soft' },
  resource: { icon: Link2, label: 'Resource', color: 'text-amber-400', bg: 'bg-amber-500/10' },
  brief_share: { icon: Newspaper, label: 'Brief Share', color: 'text-pink-400', bg: 'bg-pink-500/10' },
};

const emptyDraft = { title: '', body: '', post_type: 'discussion' as ClubPost['post_type'] };

export function ClubPage() {
  const { profile } = useAuth();
  const { showToast } = useToast();
  const { posts, state, errorMessage, refetch, posting, submitPost } = useClubPosts();
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);
  const [titleTouched, setTitleTouched] = useState(false);
  const [bodyTouched, setBodyTouched] = useState(false);

  const titleError = titleTouched && !draft.title.trim() ? 'Give your post a title.' : null;
  const bodyError = bodyTouched && !draft.body.trim() ? 'Write a message before posting.' : null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTitleTouched(true);
    setBodyTouched(true);
    if (!draft.title.trim() || !draft.body.trim()) {
      showToast('Please add a title and a message before posting.', 'error');
      return;
    }

    const { error } = await submitPost({
      title: draft.title.trim(),
      body: draft.body.trim(),
      post_type: draft.post_type,
      author_name: profile?.display_name || 'Anonymous',
    });

    if (error) {
      showToast("We couldn't publish your post. Please try again.", 'error');
      return;
    }

    setDraft(emptyDraft);
    setTitleTouched(false);
    setBodyTouched(false);
    setShowForm(false);
    showToast('Your post is live in the club feed.', 'success');
  }

  function closeForm() {
    setShowForm(false);
    setDraft(emptyDraft);
    setTitleTouched(false);
    setBodyTouched(false);
  }

  if (state === 'loading') {
    return (
      <div className="space-y-6 p-4 sm:p-6">
        <PageHeader eyebrow="Club" title="Club Feed" subtitle="A shared space for your finance club or classroom." />
        <ListSkeleton rows={4} />
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="p-4 sm:p-6">
        <ErrorState message={errorMessage ?? "We couldn't load club posts."} onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader eyebrow="Club" title="Club Feed" subtitle="A shared space for your finance club or classroom to post, discuss, and learn together." />
        <button
          onClick={() => (showForm ? closeForm() : setShowForm(true))}
          aria-expanded={showForm}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_24px_-6px_rgba(16,185,129,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? 'Cancel' : 'New post'}
        </button>
      </div>

      {showForm && (
        <SectionCard className="animate-fade-in">
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <span id="post-type-label" className="mb-1.5 block text-xs font-medium text-text-muted">Post type</span>
              <div role="group" aria-labelledby="post-type-label" className="flex flex-wrap gap-2">
                {(Object.keys(postTypeConfig) as ClubPost['post_type'][]).map((type) => {
                  const config = postTypeConfig[type];
                  const Icon = config.icon;
                  const isSelected = draft.post_type === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setDraft((prev) => ({ ...prev, post_type: type }))}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                        isSelected
                          ? 'border-accent/30 bg-accent-soft text-accent'
                          : 'border-border bg-bg-soft/40 text-text-muted hover:text-text'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {config.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="club-post-title" className="mb-1.5 block text-xs font-medium text-text-muted">Title</label>
              <input
                id="club-post-title"
                type="text"
                value={draft.title}
                onChange={(e) => setDraft((prev) => ({ ...prev, title: e.target.value }))}
                onBlur={() => setTitleTouched(true)}
                placeholder="What's this about?"
                aria-invalid={Boolean(titleError)}
                aria-describedby={titleError ? 'club-post-title-error' : undefined}
                className={`w-full rounded-xl border bg-bg-soft/60 px-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-1 ${
                  titleError ? 'border-rose-500/40 focus:ring-rose-500/30' : 'border-border focus:border-accent/40 focus:ring-accent/30'
                }`}
              />
              {titleError && <p id="club-post-title-error" className="mt-1 text-[11px] text-rose-400">{titleError}</p>}
            </div>

            <div>
              <label htmlFor="club-post-body" className="mb-1.5 block text-xs font-medium text-text-muted">Message</label>
              <textarea
                id="club-post-body"
                value={draft.body}
                onChange={(e) => setDraft((prev) => ({ ...prev, body: e.target.value }))}
                onBlur={() => setBodyTouched(true)}
                placeholder="Write your post…"
                rows={4}
                aria-invalid={Boolean(bodyError)}
                aria-describedby={bodyError ? 'club-post-body-error' : undefined}
                className={`w-full rounded-xl border bg-bg-soft/60 px-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:outline-none focus:ring-1 ${
                  bodyError ? 'border-rose-500/40 focus:ring-rose-500/30' : 'border-border focus:border-accent/40 focus:ring-accent/30'
                }`}
              />
              {bodyError && <p id="club-post-body-error" className="mt-1 text-[11px] text-rose-400">{bodyError}</p>}
            </div>

            <button
              type="submit"
              disabled={posting}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {posting ? (
                <>
                  <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-black/20 border-t-black" />
                  Posting…
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  Post
                </>
              )}
            </button>
          </form>
        </SectionCard>
      )}

      {posts.length === 0 ? (
        <EmptyState
          icon={<Users className="h-6 w-6" />}
          title="No posts yet"
          description="Be the first to post an announcement, discussion, or resource for your club."
          action={
            <button
              onClick={() => setShowForm(true)}
              className="rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-emerald-400"
            >
              Create the first post
            </button>
          }
        />
      ) : (
        <div className="space-y-3">
          {posts.map((post) => {
            const config = postTypeConfig[post.post_type];
            const Icon = config.icon;
            return (
              <SectionCard key={post.id}>
                <div className="flex items-start gap-3">
                  <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${config.bg} ${config.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-semibold uppercase tracking-wider ${config.color}`}>
                        {config.label}
                      </span>
                      <span className="text-[11px] text-text-muted">
                        {new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-text">{post.title}</h3>
                    <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-text-light">{post.body}</p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-text-muted">
                      <div className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-accent to-secondary text-[10px] font-bold text-black">
                        {post.author_name.slice(0, 2).toUpperCase()}
                      </div>
                      {post.author_name}
                    </div>
                  </div>
                </div>
              </SectionCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
