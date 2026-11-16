import { Navigate, Outlet } from 'react-router-dom';
import { getUser, homeFor, isLoggedIn } from '../lib/api';

// Halaman yang butuh login. `level` membatasi peran (1 = admin, 0 = pembeli).
export function RequireAuth({ level }) {
  if (!isLoggedIn()) return <Navigate to="/" replace />;
  const user = getUser();
  if (level !== undefined && user.level !== level) return <Navigate to={homeFor(user)} replace />;
  return <Outlet />;
}

// Halaman login: kalau sudah login, langsung diarahkan ke beranda sesuai peran.
export function GuestOnly() {
  return isLoggedIn() ? <Navigate to={homeFor(getUser())} replace /> : <Outlet />;
}
