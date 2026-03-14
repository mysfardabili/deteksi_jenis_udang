import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
});

// Response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      const message =
        error.response.data?.message ||
        error.response.data?.error ||
        `Terjadi kesalahan pada server (${error.response.status})`;
      return Promise.reject(new Error(message));
    } else if (error.request) {
      // Network error / no response
      return Promise.reject(
        new Error(
          'Tidak dapat terhubung ke server. Pastikan server API berjalan di http://localhost:8000'
        )
      );
    } else {
      return Promise.reject(new Error('Terjadi kesalahan yang tidak terduga.'));
    }
  }
);

export default axiosInstance;
