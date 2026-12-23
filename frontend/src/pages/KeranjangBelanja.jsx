import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import MainLayout from '../layouts/MainLayout';
import { api, imgUrl, rupiah } from '../lib/api';
import { Card, Empty, Modal, Thumb, toast, inputCls, btnPrimary, listVariants, itemVariants } from '../components/ui';

function KeranjangBelanja() {
  const [daftarBarang, setDaftarBarang] = useState([]);
  const [keranjang, setKeranjang] = useState([]);
  const [alamat, setAlamat] = useState('');
  const [loading, setLoading] = useState(false);
  const [bukaKeranjangBelanja, setBukaKeranjangBelanja] = useState(false)
  const fetchBarang = async () => {
    try {
      const resp = await api.get('/barang');
      setDaftarBarang(resp.data.data || []);
    } catch {
      toast('Gagal memuat barang', 'err');
    }
  };
  useEffect(() => { fetchBarang(); setBukaKeranjangBelanja(false) }, []);

  const total = useMemo(() => keranjang.reduce((s, i) => s + i.harga * i.jumlah, 0), [keranjang]);
  const jumlahItem = keranjang.reduce((s, i) => s + i.jumlah, 0);

  const tambah = (barang) => {
    const ada = keranjang.find((i) => i.id === barang.id);
    if ((ada?.jumlah || 0) >= barang.stok) {
      toast('Stok barang ini tidak mencukupi', 'err');
      return;
    }
    setKeranjang((prev) =>
      ada ? prev.map((i) => (i.id === barang.id ? { ...i, jumlah: i.jumlah + 1 } : i)) : [...prev, { ...barang, jumlah: 1 }]
    );
  };

  const kurang = (id) =>
    setKeranjang((prev) => prev.flatMap((i) => (i.id !== id ? [i] : i.jumlah > 1 ? [{ ...i, jumlah: i.jumlah - 1 }] : [])));

  const hapus = (id) => setKeranjang((prev) => prev.filter((i) => i.id !== id));

  const handleCheckout = async () => {
    if (keranjang.length === 0) return toast('Keranjang belanja masih kosong', 'err');
    if (!alamat.trim()) return toast('Isi alamat pengiriman terlebih dahulu', 'err');

    setLoading(true);
    try {
      const resp = await api.post('/pesanan', {
        barangpesanan: keranjang.map((i) => ({ barang: i.id, namabarang: i.namabarang, harga: i.harga, jumlah: i.jumlah })),
        alamat,
      });
      toast(resp.data.message);
      setKeranjang([]);
      setAlamat('');
      fetchBarang();
    } catch (err) {
      toast(err.response?.data?.message || 'Gagal membuat pesanan', 'err');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout title="Belanja" subtitle="Pilih barang, lalu checkout.">
      <div className="grid items-start gap-6 xl:grid-cols-1">
        <div data-animate>
          {daftarBarang.length === 0 ? (
            <Empty title="Belum ada barang tersedia" />
          ) : (
            <motion.ul variants={listVariants} initial="hidden" animate="show" className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
              {daftarBarang.map((b) => (
                <motion.li key={b.id} variants={itemVariants} whileHover={{ y: -4 }}>
                  <Card className="flex h-full flex-col overflow-hidden transition hover:shadow-md">
                    <Thumb src={imgUrl(b.gambarbarang)} alt={b.namabarang} className="h-40 w-full !rounded-none" />
                    <div className="flex flex-1 flex-col p-4">
                      <p className="truncate font-semibold">{b.namabarang}</p>
                      <p className="text-xs text-slate-500">{b.jenisbarang || '—'}</p>
                      <div className="mt-3 flex items-end justify-between">
                        <div>
                          <p className="font-bold text-indigo-600">{rupiah(b.harga)}</p>
                          <p className={`text-xs ${b.stok > 0 ? 'text-slate-500' : 'font-semibold text-rose-600'}`}>
                            {b.stok > 0 ? `Stok ${b.stok}` : 'Stok habis'}
                          </p>
                        </div>
                        <motion.button whileTap={{ scale: 0.92 }} disabled={b.stok <= 0} onClick={() => {tambah(b); setBukaKeranjangBelanja(true)} }
                          className={`${btnPrimary} !px-3 !py-2`}>+ Tambah</motion.button>
                      </div>
                    </div>
                  </Card>
                </motion.li>
              ))}
            </motion.ul>
          )}
        </div>
      
      {bukaKeranjangBelanja && (
      
        <Card data-animate className="fixed bottom-5 right-5 z-50 max-w-sm rouded-lg w-[calc(100vh-2.5rem)] p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold">Keranjang</h2>
            {/* {jumlahItem > 0 && (
              <motion.span key={jumlahItem} initial={{ scale: 1.4 }} animate={{ scale: 1 }}
                className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-bold text-white">{jumlahItem}</motion.span>
            )} */}
            <button onClick={() => setBukaKeranjangBelanja(false)} aria-label="Tutup"
                className="grid h-8 w-8 place-items-center rounded-lg text-slate-500 transition hover:bg-slate-100">✕</button>
          </div>

          <ul className="mt-4 space-y-3">
            <AnimatePresence initial={false}>
              {keranjang.map((i) => (
                <motion.li key={i.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{i.namabarang}</p>
                      <p className="text-xs text-slate-500">{rupiah(i.harga * i.jumlah)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => kurang(i.id)} aria-label="Kurangi" className="grid h-7 w-7 place-items-center rounded-lg bg-white font-bold shadow-sm hover:bg-slate-100">−</button>
                      <span className="w-6 text-center text-sm font-semibold">{i.jumlah}</span>
                      <button onClick={() => tambah(i)} aria-label="Tambah" className="grid h-7 w-7 place-items-center rounded-lg bg-white font-bold shadow-sm hover:bg-slate-100">+</button>
                      <button onClick={() => hapus(i.id)} aria-label="Hapus" className="ml-1 grid h-7 w-7 place-items-center rounded-lg text-rose-500 hover:bg-rose-50">✕</button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {keranjang.length === 0 && <p className="py-6 text-center text-sm text-slate-400">Belum ada barang di keranjang.</p>}

          <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Total</span>
              <span className="text-lg font-extrabold">{rupiah(total)}</span>
            </div>
            <input className={inputCls} placeholder="Alamat pengiriman" value={alamat} onChange={(e) => setAlamat(e.target.value)} />
            <button onClick={handleCheckout} disabled={loading || keranjang.length === 0} className={`${btnPrimary} w-full`}>
              {loading ? 'Memproses…' : 'Checkout'}
            </button>
          </div>
        </Card>)}
      </div>

      {!bukaKeranjangBelanja && (
        <div class="fixed bottom-5 right-5 z-50">
          <button className="grid h-10 w-10 place-items-center rounded-full bg-indigo-500/20 font-bold text-xl uppercase text-indigo-300 hover:bg-indigo-500 hover:shadow hover:shadow-indigo-400/20 transition duration-500" onClick={() => setBukaKeranjangBelanja(true)}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01" />
                </svg>
          </button>
        </div>
      )}
    </MainLayout>
  );
}

export default KeranjangBelanja;
