import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { getUser, logout } from '../lib/api';

const ICONS = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  box: 'M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8',
  list: 'M9 4h6v3H9zM7 5.5H5V21h14V5.5h-2M9 12h6M9 16h6',
  cart: 'M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01',
  clock: 'M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
};

const MENU = {
  1: [
    { to: '/home', label: 'Dashboard', icon: 'home' },
    { to: '/listbarang', label: 'Barang', icon: 'box' },
    { to: '/listpesanan', label: 'Pesanan', icon: 'list' },
  ],
  0: [
    { to: '/keranjangbelanja', label: 'Belanja', icon: 'cart' },
    { to: '/riwayatpesanan', label: 'Riwayat Pesanan', icon: 'clock' },
  ],
};

const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={ICONS[name]} />
  </svg>
);

function Navbar({ onNavigate }) {
  const nav = useNavigate();
  const user = getUser();
  const items = MENU[user?.level] || [];

  const handleLogout = () => {
    logout();
    nav('/', { replace: true });
  };

  return (
    <div className="flex h-full flex-col bg-slate-950 text-slate-300">
      <div className="flex h-16 items-center gap-2.5 border-b border-white/5 px-6">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-500 font-extrabold text-white">e</div>
        <span className="text-lg font-bold tracking-tight text-white">ecom</span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => (
          <NavLink key={item.to} to={item.to} onClick={onNavigate}
            className={({ isActive }) =>
              `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'text-white' : 'hover:text-white'}`}>
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-xl bg-indigo-600"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                )}
                <span className="relative z-10"><Icon name={item.icon} /></span>
                <span className="relative z-10">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/5 p-3">
        <div className="flex items-center gap-3 rounded-xl p-2">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-500/20 font-bold uppercase text-indigo-300">
            {user?.username?.[0] || '?'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{user?.username}</p>
            <p className="text-xs text-slate-500">{user?.level === 1 ? 'Admin' : 'Pembeli'}</p>
          </div>
          <button onClick={handleLogout} title="Log out" aria-label="Log out"
            className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5V3h4M16 17l5-5-5-5M21 12H9" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
