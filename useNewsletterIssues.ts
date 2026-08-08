import { useCallback, useEffect, useState } from 'react';
import { fetchNewsletterIssues } from '@/services/newsletterService';
import type { NewsletterIssue } from '@/lib/supabase';

type LoadState = 'loading' | 'error' | 'success';

/** Loads every newsletter issue, for the Newsletter page. */
export function useNewsletterIssues() {
  const [issues, setIssues] = useState<NewsletterIssue[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setState('loading');
    setErrorMessage(null);
    const { data, error } = await fetchNewsletterIssues();
    if (error) {
      setState('error');
      setErrorMessage(error.message);
      return;
    }
    setIssues((data as NewsletterIssue[]) ?? []);
    setState('success');
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { issues, state, errorMessage, refetch };
}
