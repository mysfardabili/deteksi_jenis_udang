import { useState, useEffect } from 'react';
import axiosInstance from '../lib/axios';
import type { Udang } from '../types';

interface UseUdangListReturn {
  udangList: Udang[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useUdangList(): UseUdangListReturn {
  const [udangList, setUdangList] = useState<Udang[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [trigger, setTrigger] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosInstance.get<Udang[]>('/udang');
        if (!cancelled) setUdangList(response.data);
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Gagal memuat data udang.';
          setError(message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchData();
    return () => { cancelled = true; };
  }, [trigger]);

  const refetch = () => setTrigger((t) => t + 1);

  return { udangList, loading, error, refetch };
}
