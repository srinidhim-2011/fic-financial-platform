import { useCallback, useEffect, useState } from 'react';
import { fetchCompanyByTicker } from '@/services/companyService';
import type { Company } from '@/lib/supabase';

type LoadState = 'loading' | 'error' | 'success';

/** Loads a single company by ticker, for the Company Detail page. */
export function useCompany(ticker: string) {
  const [company, setCompany] = useState<Company | null>(null);
  const [state, setState] = useState<LoadState>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    setState('loading');
    setErrorMessage(null);
    const { data, error } = await fetchCompanyByTicker(ticker);
    if (error) {
      setState('error');
      setErrorMessage(error.message);
      return;
    }
    setCompany(data as Company | null);
    setState('success');
  }, [ticker]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { company, state, errorMessage, refetch };
}
