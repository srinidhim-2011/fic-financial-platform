import { useCallback, useEffect, useState } from 'react';
import { fetchUserInterests } from '@/services/settingsService';

type LoadState = 'loading' | 'error' | 'success';

/** Loads a user's saved interests, for the Settings page. */
export function useUserInterests(userId: string | undefined) {
  const [interests, setInterests] = useState<string[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    if (!userId) {
      setInterests([]);
      setState('success');
      return;
    }
    setState('loading');
    setErrorMessage(null);
    const { data, error } = await fetchUserInterests(userId);
    if (error) {
      setState('error');
      setErrorMessage(error.message);
      return;
    }
    setInterests((data ?? []).map((row) => row.interest));
    setState('success');
  }, [userId]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { interests, state, errorMessage, refetch };
}
