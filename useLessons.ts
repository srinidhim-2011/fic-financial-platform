import { useCallback, useEffect, useState } from 'react';
import { fetchLessons } from '@/services/lessonService';
import type { Lesson } from '@/lib/supabase';

type LoadState = 'loading' | 'error' | 'success';

/** Loads every lesson, for the Learn page. */
export function useLessons() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setState('loading');
    setErrorMessage(null);
    const { data, error } = await fetchLessons();
    if (error) {
      setState('error');
      setErrorMessage(error.message);
      return;
    }
    setLessons((data as Lesson[]) ?? []);
    setState('success');
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { lessons, state, errorMessage, refetch };
}
