import { useState } from 'react';
import axiosInstance from '../lib/axios';
import type { FormInput, HasilIdentifikasi } from '../types';

interface UseIdentifikasiReturn {
  hasil: HasilIdentifikasi | null;
  loading: boolean;
  error: string | null;
  identifikasi: (data: FormInput) => Promise<HasilIdentifikasi | null>;
  reset: () => void;
}

export function useIdentifikasi(): UseIdentifikasiReturn {
  const [hasil, setHasil] = useState<HasilIdentifikasi | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const identifikasi = async (data: FormInput): Promise<HasilIdentifikasi | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await axiosInstance.post<HasilIdentifikasi>('/identifikasi', data);
      setHasil(response.data);
      return response.data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Terjadi kesalahan saat identifikasi.';
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setHasil(null);
    setError(null);
  };

  return { hasil, loading, error, identifikasi, reset };
}
