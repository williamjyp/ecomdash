import { useEffect, useMemo, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import MainLayout from '../layouts/MainLayout';
import { api, rupiah, tanggal } from '../lib/api';
import { Card, CountUp, StatusBadge, Empty } from '../components/ui';

function Home() {
  const [barang, setBarang] = useState([]);
  const [pesanan, setPesanan] = useState([]);

  useEffect(() => {
    api.get('/barang').then((r) => setBarang(r.data.data || [])).catch(() => {});
    api.get('/pesanan').then((r) => setPesanan(r.data.data || [])).catch(() => {});
  }, []);

  const stats = useMemo(() => {
    const aktif = pesanan.filter((p) => p.status !== 'Dibatalkan');
    return [
      { label: 'Total Barang', value: barang.length, icon: '📦', tone: 'bg-indigo-50 text-indigo-600' },
      { label: 'Total Pesanan', value: pesanan.length, icon: '🧾', tone: 'bg-sky-50 text-sky-600' },
      { label: 'Menunggu', value: pesanan.filter((p) => p.status === 'Pending').length, icon: '⏳', tone: 'bg-amber-50 text-amber-600' },
      { label: 'Pendapatan', value: aktif.reduce((s, p) => s + (p.hargatotal || 0), 0), icon: '💰', tone: 'bg-emerald-50 text-emerald-600', money: true },
    ];
  }, [barang, pesanan]);

  // Pendapatan 7 hari terakhir
  const chart = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - (6 - i));
      return { key: d.toDateString(), hari: d.toLocaleDateString('id-ID', { weekday: 'short' }), total: 0 };
    });
    pesanan.forEach((p) => {
      if (p.status === 'Dibatalkan') return;
      const hit = days.find((d) => d.key === new Date(p.createdAt).toDateString());
      if (hit) hit.total += p.hargatotal || 0;
    });
    return days;
  }, [pesanan]);

  return (
    <MainLayout title="Dashboard" subtitle="Ringkasan toko kamu hari ini.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} data-animate className="p-5 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className={`mb-4 grid h-10 w-10 place-items-center rounded-xl text-lg ${s.tone}`}>{s.icon}</div>
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight">
              <CountUp value={s.value} format={s.money ? rupiah : undefined} />
            </p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card data-animate className="p-5 lg:col-span-2">
          <h2 className="font-bold">Pendapatan 7 hari terakhir</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart} margin={{ left: 0, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="hari" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} width={48}
                  tickFormatter={(v) => (v >= 1e6 ? `${v / 1e6}jt` : v >= 1e3 ? `${v / 1e3}rb` : v)} />
                <Tooltip formatter={(v) => rupiah(v)} contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0' }} />
                <Area type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card data-animate className="p-5">
          <h2 className="font-bold">Pesanan terbaru</h2>
          <ul className="mt-4 space-y-3">
            {pesanan.slice(0, 5).map((p) => (
              <li key={p._id} className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{p.pengguna?.username}</p>
                  <p className="text-xs text-slate-500">{tanggal(p.createdAt)} · {rupiah(p.hargatotal)}</p>
                </div>
                <StatusBadge status={p.status} />
              </li>
            ))}
          </ul>
          {pesanan.length === 0 && <Empty title="Belum ada pesanan" />}
        </Card>
      </div>
    </MainLayout>
  );
}

export default Home;
