import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { api, homeFor } from '../lib/api';
import { inputCls, btnPrimary } from '../components/ui';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const panelRef = useRef(null);

  // Latar kiri: bola cahaya melayang + judul masuk berurutan.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' });
      gsap.utils.toArray('.orb').forEach((el, i) => {
        gsap.to(el, {
          x: gsap.utils.random(-50, 50), y: gsap.utils.random(-60, 60),
          duration: gsap.utils.random(4, 7), delay: i * 0.4,
          repeat: -1, yoyo: true, ease: 'sine.inOut',
        });
      });
    }, panelRef);
    return () => ctx.revert();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/login', { username, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      nav(homeFor(data.user), { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Tidak dapat terhubung ke server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div ref={panelRef} className="relative hidden overflow-hidden bg-slate-950 lg:block">
        <div className="orb absolute -left-20 top-10 h-96 w-96 rounded-full bg-indigo-600/50 blur-3xl" />
        <div className="orb absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/30 blur-3xl" />
        <div className="orb absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-sky-500/30 blur-3xl" />
        <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">
          <div className="hero-line flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-500 font-extrabold">e</div>
            <span className="text-xl font-bold tracking-tight">ecom</span>
          </div>
          <div>
            <h2 className="hero-line text-5xl font-extrabold leading-tight tracking-tight">Kelola toko,<br />tanpa ribet.</h2>
            <p className="hero-line mt-4 max-w-md text-lg text-slate-300">
              Pantau stok, proses pesanan, dan lihat performa penjualan dalam satu dashboard.
            </p>
          </div>
          <p className="hero-line text-sm text-slate-500">© {new Date().getFullYear()} ecomdash</p>
        </div>
      </div>

      <div className="flex items-center justify-center bg-slate-50 p-6">
        <motion.div className="w-full max-w-sm" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 24 }}>
          <h1 className="text-3xl font-extrabold tracking-tight">Selamat datang</h1>
          <p className="mt-1 text-sm text-slate-500">Masuk untuk melanjutkan ke dashboard.</p>

          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label htmlFor="username" className="mb-1.5 block text-sm font-medium text-slate-700">Username</label>
              <input id="username" type="text" autoComplete="username" className={inputCls}
                placeholder="username" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
              <input id="password" type="password" autoComplete="current-password" className={inputCls}
                placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <AnimatePresence>
              {error && (
                <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }} role="alert"
                  className="overflow-hidden rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                  {error}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button type="submit" disabled={loading} whileTap={{ scale: 0.98 }} className={`${btnPrimary} w-full`}>
              {loading ? 'Memproses…' : 'Log In'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

export default Login;
