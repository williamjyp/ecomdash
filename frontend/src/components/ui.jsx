import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'motion/react';

export const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100';
export const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-50';
export const btnGhost =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[.98]';

export const Card = ({ className = '', ...props }) => (
  <div className={`rounded-2xl border border-slate-200/80 bg-white shadow-sm ${className}`} {...props} />
);

const STATUS = {
  Pending: ['Pending', 'bg-amber-50 text-amber-700 ring-amber-200'],
  Diproses: ['Diproses', 'bg-sky-50 text-sky-700 ring-sky-200'],
  Dikirim: ['Dikirim', 'bg-indigo-50 text-indigo-700 ring-indigo-200'],
  Sampai: ['Selesai', 'bg-emerald-50 text-emerald-700 ring-emerald-200'],
  Dibatalkan: ['Dibatalkan', 'bg-rose-50 text-rose-700 ring-rose-200'],
};
export const STATUS_OPTIONS = Object.entries(STATUS).map(([value, [label]]) => ({ value, label }));
export const StatusBadge = ({ status }) => {
  const [label, cls] = STATUS[status] || [status, 'bg-slate-100 text-slate-600 ring-slate-200'];
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${cls}`}>{label}</span>;
};

export const Empty = ({ title, hint }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center">
    <div className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-slate-100 text-xl">📭</div>
    <p className="font-semibold text-slate-700">{title}</p>
    {hint && <p className="mt-1 text-sm text-slate-500">{hint}</p>}
  </div>
);

export const Thumb = ({ src, alt, className = 'h-14 w-14' }) =>
  src ? (
    <img src={src} alt={alt} className={`${className} rounded-xl object-cover`} />
  ) : (
    <div className={`${className} grid place-items-center rounded-xl bg-slate-100 text-slate-400`}>🖼️</div>
  );

// Angka yang menghitung naik dengan GSAP.
export function CountUp({ value, format = (v) => Math.round(v).toLocaleString('id-ID') }) {
  const ref = useRef(null);
  useEffect(() => {
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: Number(value) || 0,
      duration: 1.2,
      ease: 'power2.out',
      onUpdate: () => { if (ref.current) ref.current.textContent = format(obj.v); },
    });
    return () => tween.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref}>{format(0)}</span>;
}

export function Modal({ open, onClose, title, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <motion.div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div role="dialog" aria-modal="true"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }} transition={{ type: 'spring', stiffness: 380, damping: 30 }}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold">{title}</h3>
              <button onClick={onClose} aria-label="Tutup"
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100">✕</button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// Toast sederhana pengganti alert().
const listeners = new Set();
export const toast = (message, type = 'ok') =>
  listeners.forEach((l) => l({ id: Date.now() + Math.random(), message, type }));

export function Toaster() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const l = (t) => {
      setItems((p) => [...p, t]);
      setTimeout(() => setItems((p) => p.filter((x) => x.id !== t.id)), 3200);
    };
    listeners.add(l);
    return () => listeners.delete(l);
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
      <AnimatePresence>
        {items.map((t) => (
          <motion.div key={t.id} layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40 }}
            className={`pointer-events-auto rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg ${t.type === 'err' ? 'bg-rose-600' : 'bg-slate-900'}`}>
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export const listVariants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
export const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 26 } },
};
