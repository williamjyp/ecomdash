import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { getUser, logout } from '../lib/api';
import { useState, useRef, useEffect } from 'react';
import { Card, inputCls } from '../components/ui';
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
  const socketRef = useRef(null);
  const [bukaModalNav, setBukaModalNav] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [chatbox, setChatbox] = useState(false);
  const [status, setStatus] = useState('Connecting...');


  const user = getUser();
  const items = MENU[user?.level] || [];

  const handleLogout = () => {
    logout();
    nav('/', { replace: true });
  };

  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const socketUrl = import.meta.env.DEV 
      ? 'ws://localhost:8080' 
      : `${protocol}//${window.location.host}/ws`;


    const socket = new WebSocket(socketUrl);
    socketRef.current = socket;

    socket.onopen = () => {
      setStatus('Connected');
    };

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        setMessages((previousMessages) => [
          ...previousMessages,
          data
        ]);
      } catch (error) {
        console.log('Tidak bisa membaca pesan');
      }
    }
      socket.onerror = () => {
        setStatus('Connection error');
      };

      socket.onclose = () => {
        setStatus('Disconnected');
      };

   return () => {
      if (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING) {
        socket.close();
      }
    };

  }, []);

  const kirimPesan = () => {
    const socket = socketRef.current;

    const data = {
      username: user?.username,
      message: message
    };

    socket.send(JSON.stringify(data));
            setMessage('');
  }

  return (
    <div className="flex h-full flex-col bg-slate-950 text-slate-300">
      <div className="flex justify-between h-16 items-center gap-2.5 border-b border-white/5 px-6">
        <div className="flex flex-row gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-500 font-extrabold text-white">e</div>
          <span className="text-lg font-bold tracking-tight text-white">ecom</span>
        </div>
        <button type="button" className="grid h-9 w-9 place-items-center rounded-full bg-indigo-500/20 font-bold uppercase text-indigo-300 hover:bg-indigo-500 hover:shadow hover:shadow-indigo-400/20 transition duration-500" onClick={() => setBukaModalNav(true)} >
          {user?.username?.[0] || '?'}
        </button>
        { bukaModalNav && (<div className="absolute left-full top-0 z-50 ml-1 mt-2 flex w-30 flex-col rounded-lg border border-white/10 bg-slate-800 p-1 shadow-xl">
          <button onClick={handleLogout} title="Log out" aria-label="Log out"
            className="flex flex-row w-50 gap-3 rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5V3h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            Log Out
          </button>
          {/* <button onClick={handleLogout} title="Settings" aria-label="Log out"
            className="flex flex-row w-50 gap-3 rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5V3h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            Settings
          </button> */}
        </div> )}
      </div>

      <div className="border-t border-white m-2"></div>
      
      <nav className="flex-1 space-y-1 p-3">
        {items.map((item) => (
          <NavLink key={item.to} to={item.to} onClick={onNavigate}
            className={({ isActive }) =>
              `relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'text-white' : 'hover:text-white'}`}>
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-xl bg-indigo-600"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}>
                  </motion.span>
                )}
                <span className="relative z-10 bg-slate-950 rounded-full p-2"><Icon name={item.icon} /></span>
                <span className="relative z-10">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/20 p-3">
        <div className="flex items-center justify-center rounded-xl p-2">
          <button className="grid h-10 w-10 place-items-center rounded-full bg-indigo-500/20 font-bold text-xl uppercase text-indigo-300 hover:bg-indigo-500 hover:shadow hover:shadow-indigo-400/20 transition duration-500" onClick={() => setChatbox(true)}>
            ?
          </button>
        </div>
      </div> 

      {chatbox && (
        <div>
          <Card data-animate className="fixed bottom-5 right-5 z-50 max-w-sm rouded-lg w-[calc(100vh-2.5rem)] p-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold">Chatbox</h2>
              <button onClick={() => setChatbox(false)} aria-label="Tutup"
                  className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100">✕</button>
            </div>
            <ul className="mt-4 space-y-3">
                <AnimatePresence initial={false}>
                   {messages.map((item) => (
                      <motion.li key={item.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                           <div className="min-w-0 flex-1 flex-col">
                              <p className="truncate text-xs font-semibold">{item.username}</p>
                              <p className="text-sm text-slate-500">{item.message}</p>
                           </div>
                        </div>
                      </motion.li>
                   ))}
                </AnimatePresence>
            </ul>

            {messages.length === 0 && <p className="py-6 text-center text-sm text-slate-400">Belum ada chat.</p>}

            <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
              <input className={inputCls} placeholder="Kirim pesan" value={message} onChange={(e) => setMessage(e.target.value)} />
              <button onClick={kirimPesan}  className="w-full bg-indigo-500 text-white py-2 px-4 rounded-lg hover:bg-indigo-600 transition">Post</button>
            </div>
          </Card>

        </div>)}
    </div>
  );
}

export default Navbar;
