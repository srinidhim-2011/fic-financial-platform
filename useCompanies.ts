import { useCallback, useEffect, useState } from 'react';
import { fetchCompanies } from '@/services/companyService';
import type { Company } from '@/lib/supabase';

type LoadState = 'loading' | 'error' | 'success';

/** Loads the full company list, for the Companies page. */
export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setState('loading');
    setErrorMessage(null);
    const { data, error } = await fetchCompanies();
    if (error) {
      setState('error');
      setErrorMessage(error.message);
      return;
    }
    setCompanies((data as Company[]) ?? []);
    setState('success');
  }, []);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { companies, state, errorMessage, refetch };
}
