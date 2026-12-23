import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { api, homeFor } from '../lib/api';
import { inputCls, btnPrimary, btnGhost, Modal, toast } from '../components/ui';

gsap.registerPlugin(useGSAP);

const EMPTY_FORM = { username: '', email: '', password: '', konfirmasi: '', alamat: '', no_telp: 0};

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [errorRegister, setErrorRegister] = useState('');
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const panelRef = useRef(null);
  const [bukaModal, setBukaModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loadingRegister, setLoadingRegister] = useState(false);

  const tidakCocok = form.password !== form.konfirmasi;

  const bukaRegister = () => {
    setForm(EMPTY_FORM);
    setErrorRegister('');
    setBukaModal(true);
  };

  useGSAP(()=> {
    gsap.to('.orb1', {
      x: 52, y: 20,
      duration: 5, delay: 0.12,
      repeat:-1, yoyo:true,
      ease: 'sine.inOut' 
    });
    gsap.to('.orb2', {
      x: 20, y: 43,
      duration: 5, delay: 0.12,
      repeat:-1, yoyo:true,
      ease: 'sine.inOut' 
    });
    gsap.to('.orb3', {
      x: 32, y: 10,
      duration: 5, delay: 0.12,
      repeat:-1, yoyo:true,
      ease: 'sine.inOut'
    });
  }, { scope: container } );
  

  //     gsap.from('.hero-line', { y: 40, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power4.out' });
 
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) =>
  {
    e.preventDefault();
    setLoadingRegister(true);
    try {
      if (form.password !== form.konfirmasi) return setErrorRegister('Konfirmasi password tidak sama');
      const { konfirmasi, ...data } = form;
      const resp = await api.post('/login/register', data);
      toast(resp.data.message);
    }
    catch (err) {
      setErrorRegister(err.response?.data?.message || 'Tidak dapat terhubung ke server');
    } 
    finally {
      setLoadingRegister(false);
    }
  }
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
    <div className="grid min-h-screen">
      <div ref={panelRef} className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 p-4">
        <div className="orb1 absolute -left-20 top-10 h-96 w-96 rounded-full bg-indigo-600/50 blur-3xl" />
        <div className="orb2 absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/30 blur-3xl" />
        <div className="orb3 absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-sky-500/30 blur-3xl" />
        

        <div className="relative z-10 w-full max-w-sm rounded-xl bg-slate-50 p-6 shadow-2xl">
          <motion.div className="w-full max-w-sm" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 24 }}>
            <div className="flex flex-row align-center items-center">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-500 font-extrabold text-white">e</div>
              <span className="text-xl font-bold tracking-tight pl-2">ecom</span>
            </div>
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
            <br></br>
            <motion.button whileTap={{ scale: 0.98}} className={`${btnGhost} w-full`} onClick={() => bukaRegister()}>
              Register
            </motion.button>
            <p className="hero-line text-sm text-slate-500">© {new Date().getFullYear()} ecomdash</p>
          </motion.div>
        </div>
      </div>

      

      <Modal open={bukaModal} onClose={() => setBukaModal(false)} title="Register">
        <form onSubmit={handleSubmit} className="space-y-3">
              <label>Username</label>
              <input className={inputCls} value={form.username} onChange={set('username')} placeholder="Username" required />
              <label>Email</label>
              <input className={inputCls} value={form.email} onChange={set('email')} placeholder="Email" required />
              <label>Alamat</label>
              <input className={inputCls} value={form.alamat} onChange={set('alamat')} placeholder="Alamat" required />
              <label>Nomor</label>
              <input className={inputCls} value={form.no_telp} onChange={set('no_telp')} placeholder="Nomor Telepon" required />
              <label>Password</label>
              <input  type="password" className={inputCls} value={form.password} onChange={set('password')} placeholder="Password" required />
              <label>Password Confirm</label>
              <input  type="password" className={inputCls} value={form.konfirmasi} onChange={set('konfirmasi')} placeholder="Confirm Password" required />
              {tidakCocok && <p className="mt-1 text-xs text-rose-600">Password belum sama.</p>}
              <button type="submit" disabled={loadingRegister || tidakCocok} className={`${btnPrimary} w-full`}>
              {loadingRegister ? 'Memproses…' : 'Daftar'} 
              </button>
              <AnimatePresence>
                {errorRegister && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }} role="alert"
                    className="overflow-hidden rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                    {errorRegister}
                  </motion.p>
                )}
              </AnimatePresence>
        </form>
      </Modal>
    </div>
  );
}

export default Login;
