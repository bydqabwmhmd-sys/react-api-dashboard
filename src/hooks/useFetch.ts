import { useCallback, useEffect, useState } from 'react';
import { apiClient } from '@/services/apiClient';
import type { FetchStatus } from '@/types/api.types';

export function useFetch<T>(fetcher: () => Promise<T[]>) {
  const [status, setStatus] = useState<FetchStatus>('loading');
  const [data, setData] = useState<T[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    setError(null);

    fetcher()
      .then((result) => {
        if (cancelled) return;
        setData(result);
        setStatus(result.length === 0 ? 'empty' : 'success');
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message);
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt]);

  return { status, data, error, retry };
}
