import { useCallback, useEffect, useState } from 'react';
import { fetchTrendingCompanies } from '@/services/companyService';
import type { Company } from '@/lib/supabase';

type LoadState = 'loading' | 'error' | 'success';

/** Loads a short list of trending companies, for the Dashboard's "Trending Companies" widget. */
export function useTrendingCompanies(limit = 4) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setState('loading');
    setErrorMessage(null);
    const { data, error } = await fetchTrendingCompanies(limit);
    if (error) {
      setState('error');
      setErrorMessage(error.message);
      return;
    }
    setCompanies((data as Company[]) ?? []);
    setState('success');
  }, [limit]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { companies, state, errorMessage, refetch };
}
