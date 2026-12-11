import axios from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const api = axios.create({ baseURL: `${API_URL}/api`,headers: {
    'ngrok-skip-browser-warning': 'true'
  } });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Token kedaluwarsa/tidak valid: bersihkan sesi dan kembali ke login.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && window.location.pathname !== '/') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.assign('/');
    }
    return Promise.reject(err);
  }
);

export const imgUrl = (file) => (file ? `${API_URL}/uploads/${file}` : null);

export const rupiah = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n || 0);

export const tanggal = (d) =>
  new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

export const getUser = () => {
  try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
};
export const isLoggedIn = () => !!localStorage.getItem('token') && !!getUser();
export const homeFor = (user) => (user?.level === 1 ? '/home' : '/keranjangbelanja');
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
