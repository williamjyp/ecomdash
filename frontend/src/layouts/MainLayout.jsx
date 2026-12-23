import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from '../components/Navbar';
import { Toaster } from '../components/ui';



gsap.registerPlugin(useGSAP);

// Elemen dengan atribut data-animate akan masuk berurutan (GSAP) setiap halaman dibuka.
function MainLayout({ title, subtitle, actions, children }) {
  const rootRef = useRef(null);
  const [menu, setMenu] = useState(false);


  useGSAP(() => {
    const ctx = gsap.context(()=>{
    gsap.from('[data-animate]', {
      y: 24, opacity: 0, duration: 0.6, ease: 'power3.out'
      });
    }, rootRef);
    return () => ctx.revert();
  }, [title]);

  
  return (
    <div ref={rootRef} className="min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">
        <Navbar />
      </aside>

      <AnimatePresence>
        {menu && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <motion.div className="absolute inset-0 bg-slate-900/50" initial={{ opacity: 0 }}
              animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)} />
            <motion.aside className="absolute inset-y-0 left-0 w-64" initial={{ x: -264 }} animate={{ x: 0 }}
              exit={{ x: -264 }} transition={{ type: 'spring', stiffness: 350, damping: 34 }}>
              <Navbar onNavigate={() => setMenu(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur lg:hidden">
          <button onClick={() => setMenu(true)} aria-label="Buka menu"
            className="grid h-10 w-10 place-items-center rounded-lg hover:bg-slate-100">☰</button>
          <span className="font-bold">ecom</span>
        </header>

        <main className="mx-auto max-w-6xl p-4 sm:p-6 lg:p-8">
          <div data-animate className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
              {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
            </div>
            {actions}
          </div>
          {children}
        </main>
      </div>
      <Toaster />
    </div>
  );
}

export default MainLayout;
