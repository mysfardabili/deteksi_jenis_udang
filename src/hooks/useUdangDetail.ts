import { useState, useEffect } from 'react';
import axiosInstance from '../lib/axios';
import type { Udang } from '../types';

interface UseUdangDetailReturn {
  udang: Udang | null;
  loading: boolean;
  error: string | null;
}

export function useUdangDetail(id: string | undefined): UseUdangDetailReturn {
  const [udang, setUdang] = useState<Udang | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setError('ID spesies tidak ditemukan.');
      return;
    }
    let cancelled = false;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axiosInstance.get<Udang>(`/udang/${id}`);
        if (!cancelled) setUdang(response.data);
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Gagal memuat detail udang.';
          setError(message);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchData();
    return () => { cancelled = true; };
  }, [id]);

  return { udang, loading, error };
}
