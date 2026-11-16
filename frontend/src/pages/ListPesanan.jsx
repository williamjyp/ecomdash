import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import MainLayout from '../layouts/MainLayout';
import { api, rupiah, tanggal } from '../lib/api';
import { Card, Empty, StatusBadge, STATUS_OPTIONS, toast, inputCls, listVariants, itemVariants } from '../components/ui';

function ListPesanan() {
  const [daftarPesanan, setDaftarPesanan] = useState([]);

  useEffect(() => {
    api.get('/pesanan')
      .then((r) => setDaftarPesanan(r.data.data || []))
      .catch(() => toast('Gagal memuat pesanan', 'err'));
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const resp = await api.put(`/pesanan/${id}/status`, { status });
      toast(resp.data.message);
      setDaftarPesanan((prev) => prev.map((p) => (p._id === id ? { ...p, status } : p)));
    } catch {
      toast('Gagal mengubah status', 'err');
    }
  };

  return (
    <MainLayout title="Pesanan" subtitle={`${daftarPesanan.length} pesanan masuk`}>
      <div data-animate>
        {daftarPesanan.length === 0 ? (
          <Empty title="Belum ada pesanan yang masuk" />
        ) : (
          <motion.ul variants={listVariants} initial="hidden" animate="show" className="space-y-4">
            {daftarPesanan.map((p) => (
              <motion.li key={p._id} variants={itemVariants}>
                <Card className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{p.pengguna?.username}</p>
                      <p className="text-sm text-slate-500">{p.pengguna?.email}</p>
                      <p className="mt-1 text-xs text-slate-400">{tanggal(p.createdAt)}{p.alamat && ` · ${p.alamat}`}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={p.status} />
                      <select value={p.status} onChange={(e) => handleStatusChange(p._id, e.target.value)}
                        className={`${inputCls} !w-auto cursor-pointer !py-1.5 font-medium`}>
                        {STATUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                  </div>

                  <ul className="mt-4 divide-y divide-slate-100 rounded-xl bg-slate-50 px-4">
                    {p.barangpesanan.map((item, i) => (
                      <li key={item._id || i} className="flex items-center justify-between py-2.5 text-sm">
                        <span className="font-medium text-slate-700">{item.namabarang}</span>
                        <span className="text-slate-500">{item.jumlah} × {rupiah(item.harga)} = <b className="text-slate-800">{rupiah(item.jumlah * item.harga)}</b></span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-right text-sm text-slate-500">Total <b className="ml-1 text-base text-slate-900">{rupiah(p.hargatotal)}</b></p>
                </Card>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>
    </MainLayout>
  );
}

export default ListPesanan;
