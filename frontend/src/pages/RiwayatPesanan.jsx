import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import MainLayout from '../layouts/MainLayout';
import { api, rupiah, tanggal } from '../lib/api';
import { Card, Empty, StatusBadge, toast, listVariants, itemVariants } from '../components/ui';

function RiwayatPesanan() {
  const [daftarPesanan, setDaftarPesanan] = useState([]);

  useEffect(() => {
    api.get('/pesanan/user')
      .then((r) => setDaftarPesanan(r.data.data || []))
      .catch(() => toast('Gagal memuat riwayat', 'err'));
  }, []);

  return (
    <MainLayout title="Riwayat Pesanan" subtitle="Status pesanan yang sudah kamu buat.">
      <div data-animate>
        {daftarPesanan.length === 0 ? (
          <Empty title="Belum ada pesanan" hint="Pesanan yang kamu buat akan muncul di sini." />
        ) : (
          <motion.ul variants={listVariants} initial="hidden" animate="show" className="space-y-4">
            {daftarPesanan.map((p) => (
              <motion.li key={p._id} variants={itemVariants}>
                <Card className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm text-slate-500">{tanggal(p.createdAt)}{p.alamat && ` · ${p.alamat}`}</p>
                    <StatusBadge status={p.status} />
                  </div>
                  <ul className="mt-3 divide-y divide-slate-100 rounded-xl bg-slate-50 px-4">
                    {p.barangpesanan.map((item, i) => (
                      <li key={item._id || i} className="flex items-center justify-between py-2.5 text-sm">
                        <span className="font-medium text-slate-700">{item.namabarang}</span>
                        <span className="text-slate-500">{item.jumlah} × {rupiah(item.harga)}</span>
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

export default RiwayatPesanan;
