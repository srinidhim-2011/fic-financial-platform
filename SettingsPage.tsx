import { useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '@/lib/auth';
import { useToast } from '@/components/Toast';
import { useUserInterests } from '@/hooks/useUserInterests';
import { updateProfile, syncUserInterests } from '@/services/settingsService';
import type { Difficulty } from '@/lib/supabase';
import { availableInterests } from '@/lib/marketData';
import { PageHeader, SectionCard, ListSkeleton } from '@/components/ui';
import { User, Check, LogOut, Sparkles } from 'lucide-react';

const difficultyCopy: Record<Difficulty, string> = {
  easy: 'Plain English, short sentences, no assumed background.',
  medium: 'A bit more detail and a few real financial terms, explained as they come up.',
  advanced: 'Faster pace and industry terminology, for readers already comfortable with the basics.',
};

export function SettingsPage() {
  const { profile, user, refreshProfile, signOut } = useAuth();
  const { showToast } = useToast();
  const { interests: savedInterests, state: interestsState } = useUserInterests(user?.id);

  const [displayName, setDisplayName] = useState(profile?.display_name ?? '');
  const [bio, setBio] = useState(profile?.bio ?? '');
  const [difficulty, setDifficulty] = useState<Difficulty>(profile?.preferred_difficulty ?? 'easy');
  const [interests, setInterests] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  // Seed the editable interests once the user's saved interests have loaded.
  useEffect(() => {
    if (interestsState === 'success') setInterests(savedInterests);
  }, [interestsState, savedInterests]);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!user) return;

    if (!displayName.trim()) {
      showToast('Add a display name before saving.', 'error');
      return;
    }

    setSaving(true);
    const [{ error: profileError }, { error: interestsError }] = await Promise.all([
      updateProfile({ id: user.id, display_name: displayName.trim(), bio: bio.trim(), preferred_difficulty: difficulty }),
      syncUserInterests(user.id, interests, savedInterests),
    ]);
    setSaving(false);

    if (profileError || interestsError) {
      showToast("We couldn't save your changes. Please try again.", 'error');
      return;
    }

    await refreshProfile();
    showToast('Your settings have been saved.', 'success');
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-4 sm:p-6">
      <PageHeader eyebrow="Settings" title="Your Profile & Preferences" subtitle="Control how FIC looks, sounds, and what it shows you." />

      <SectionCard>
        <div className="flex items-center gap-3">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-accent to-secondary text-lg font-bold text-black">
            {(displayName || user?.email || 'U').slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="truncate text-base font-semibold text-text">{displayName || 'New user'}</div>
            <div className="truncate text-xs text-text-muted">{user?.email}</div>
          </div>
        </div>
      </SectionCard>

      <form onSubmit={handleSave} className="space-y-6">
        <SectionCard>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-accent" />
            <h3 className="text-sm font-semibold text-text">Profile</h3>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="settings-display-name" className="mb-1.5 block text-xs font-medium text-text-muted">Display name</label>
              <input
                id="settings-display-name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                autoComplete="name"
                className="w-full rounded-xl border border-border bg-bg-soft/60 px-4 py-2.5 text-sm text-text focus:border-accent/40 focus:outline-none focus:ring-1 focus:ring-accent/30"
              />
            </div>
            <div>
              <label htmlFor="settings-bio" className="mb-1.5 block text-xs font-medium text-text-muted">Bio</label>
              <textarea
                id="settings-bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                placeholder="Tell us about yourself…"
                className="w-full rounded-xl border border-border bg-bg-soft/60 px-4 py-2.5 text-sm text-text placeholder:text-text-muted focus:border-accent/40 focus:outline-none focus:ring-1 focus:ring-accent/30"
              />
            </div>
            <div>
              <span className="mb-1.5 block text-xs font-medium text-text-muted">Reading difficulty</span>
              <div role="group" aria-label="Reading difficulty" className="flex flex-wrap gap-2">
                {(['easy', 'medium', 'advanced'] as Difficulty[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={difficulty === d}
                    onClick={() => setDifficulty(d)}
                    className={`rounded-lg border px-4 py-2 text-xs font-semibold capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                      difficulty === d
                        ? 'border-accent/30 bg-accent-soft text-accent'
                        : 'border-border bg-bg-soft/40 text-text-muted hover:text-text'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-text-muted">{difficultyCopy[difficulty]}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-secondary" />
            <h3 className="text-sm font-semibold text-text">Interests</h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-text-muted">
            Pick a few topics you care about. We'll use these to personalize what shows up in your daily brief.
          </p>

          {interestsState === 'loading' ? (
            <div className="mt-3">
              <ListSkeleton rows={1} />
            </div>
          ) : (
            <div className="mt-3 flex flex-wrap gap-2">
              {availableInterests.map((interest) => {
                const selected = interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setInterests((prev) =>
                        selected ? prev.filter((i) => i !== interest) : [...prev, interest]
                      );
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 ${
                      selected
                        ? 'border-accent/30 bg-accent-soft text-accent'
                        : 'border-border bg-bg-soft/40 text-text-muted hover:text-text'
                    }`}
                  >
                    {selected && <Check className="h-3 w-3" />}
                    {interest}
                  </button>
                );
              })}
            </div>
          )}
        </SectionCard>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_24px_-6px_rgba(16,185,129,0.7)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? 'Saving…' : 'Save changes'}
          </button>
          <button
            type="button"
            onClick={signOut}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-text-muted transition-colors hover:text-rose-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </form>
    </div>
  );
}
