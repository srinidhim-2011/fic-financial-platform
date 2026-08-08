import { useCallback, useEffect, useState } from 'react';
import { fetchClubPosts, createClubPost, type CreateClubPostInput } from '@/services/clubService';
import type { ClubPost } from '@/lib/supabase';

type LoadState = 'loading' | 'error' | 'success';

/** Loads club posts and exposes a `submitPost` helper with its own posting state, for the Club page. */
export function useClubPosts() {
  const [posts, setPosts] = useState<ClubPost[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);

  const refetch = useCallback(async () => {
    setState('loading');
    setErrorMessage(null);
    const { data, error } = await fetchClubPosts();
    if (error) {
      setState('error');
      setErrorMessage(error.message);
      return;
    }
    setPosts((data as ClubPost[]) ?? []);
    setState('success');
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  const submitPost = useCallback(
    async (input: CreateClubPostInput): Promise<{ error: string | null }> => {
      setPosting(true);
      const { error } = await createClubPost(input);
      setPosting(false);
      if (error) return { error: error.message };
      await refetch();
      return { error: null };
    },
    [refetch]
  );

  return { posts, state, errorMessage, refetch, posting, submitPost };
}
