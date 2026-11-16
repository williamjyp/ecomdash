import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import MainLayout from '../layouts/MainLayout';
import { api, imgUrl, rupiah } from '../lib/api';
import { Card, Empty, Modal, Thumb, toast, inputCls, btnPrimary, btnGhost, listVariants, itemVariants } from '../components/ui';

const EMPTY_FORM = { namabarang: '', jenisbarang: '', stok: '', harga: '' };

function ListBarang() {
  const [daftarBarang, setDaftarBarang] = useState([]);
  const [bukaModal, setBukaModal] = useState(false);
  const [bukaModalEdit, setBukaModalEdit] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [gambar, setGambar] = useState(null);
  const [saving, setSaving] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});

  const fetchBarang = async () => {
    try {
      const resp = await api.get('/barang');
      setDaftarBarang(resp.data.data || []);
    } catch {
      toast('Gagal memuat barang', 'err');
    }
  };
  useEffect(() => { fetchBarang(); }, []);

  const bukaModalBaru = () =>
  {
    setForm(EMPTY_FORM);
    setGambar(null);
    setBukaModal(true);
  }
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (gambar) formData.append('gambar', gambar);

    setSaving(true);
    try {
      const resp = await api.post('/barang', formData);
      toast(resp.data.message);
      setBukaModal(false);
      setForm(EMPTY_FORM);
      setGambar(null);
      fetchBarang();
    } catch (err) {
      toast(err.response?.data?.message || 'Gagal menyimpan barang', 'err');
    } finally {
      setSaving(false);
    }
  };

  const handleKlik = async (selectedRec) => {
    setSelectedItem(selectedRec);
    setForm({
      namabarang: selectedRec.namabarang ?? '',
      jenisbarang: selectedRec.jenisbarang ?? '',
      stok: selectedRec.stok ?? '',
      harga: selectedRec.harga ?? '',
    });
    setGambar(null);
    setBukaModalEdit(true);
  }
 
  const handleEdit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (gambar) formData.append('gambar', gambar);
    const id = selectedItem?.id || selectedItem?._id;
    setSaving(true);
    try {
      const resp = await api.put(`/barang/${id}/update`, formData);
      toast(resp.data.message);
      setBukaModalEdit(false);
      setForm(EMPTY_FORM);
      setGambar(null);
      fetchBarang();
    } catch (err) {
      toast(err.response?.data?.message || 'Gagal edit barang', 'err');
    } finally {
      setSaving(false);
    }
  }

  return (
    <MainLayout
      title="Barang"
      subtitle={`${daftarBarang.length} barang terdaftar`}
      actions={<button className={btnPrimary} onClick={() => bukaModalBaru()}>+ Tambah Barang</button>}
    >
      <div data-animate>
        {daftarBarang.length === 0 ? (
          <Empty title="Belum ada barang" hint="Klik “Tambah Barang” untuk mulai." />
        ) : (
          <motion.ul variants={listVariants} initial="hidden" animate="show" className="space-y-3">
            {daftarBarang.map((b) => (
              <motion.li key={b.id || b._id} variants={itemVariants} whileHover={{ y: -2 }} onClick={() => handleKlik(b)}>
                <Card className="flex items-center gap-4 p-4 transition hover:shadow-md">
                  <Thumb src={imgUrl(b.gambarbarang)} alt={b.namabarang} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{b.namabarang}</p>
                    <p className="text-sm text-slate-500">{b.jenisbarang || '—'}</p>
                  </div>
                  <p className="hidden font-semibold text-slate-700 sm:block">{rupiah(b.harga)}</p>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${b.stok > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                    Stok {b.stok}
                  </span>
                </Card>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </div>

      <Modal open={bukaModalEdit} onClose={() => setBukaModalEdit(false)} title="Edit Barang">
        <form onSubmit={handleEdit} className="space-y-3">
          <Field label="Nama Barang"><input className={inputCls} value={form.namabarang} onChange={set('namabarang')} required /></Field>
          <Field label="Jenis Barang"><input className={inputCls} value={form.jenisbarang} onChange={set('jenisbarang')} required /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Stok Awal"><input type="number" min="0" className={inputCls} value={form.stok} onChange={set('stok')} required /></Field>
            <Field label="Harga (Rp)"><input type="number" min="0" className={inputCls} value={form.harga} onChange={set('harga')} required /></Field>
          </div>
          <Field label="Gambar">
            <input type="file" accept="image/*" onChange={(e) => setGambar(e.target.files[0])}
              className="block w-full text-sm text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100" />
          </Field>
          <Field>
              <Thumb src={imgUrl(selectedItem?.gambarbarang)} alt={selectedItem?.namabarang} />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className={btnGhost} onClick={() => setBukaModalEdit(false)}>Batal</button>
            <button type="submit" className={btnPrimary} disabled={saving}>{saving ? 'Menyimpan…' : 'Edit Barang'}</button>
          </div>
        </form>
      </Modal>

      <Modal open={bukaModal} onClose={() => setBukaModal(false)} title="Tambah Barang">
        <form onSubmit={handleSubmit} className="space-y-3">
          <Field label="Nama Barang"><input className={inputCls} value={form.namabarang} onChange={set('namabarang')} required /></Field>
          <Field label="Jenis Barang"><input className={inputCls} value={form.jenisbarang} onChange={set('jenisbarang')} required /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Stok Awal"><input type="number" min="0" className={inputCls} value={form.stok} onChange={set('stok')} required /></Field>
            <Field label="Harga (Rp)"><input type="number" min="0" className={inputCls} value={form.harga} onChange={set('harga')} required /></Field>
          </div>
          <Field label="Gambar">
            <input type="file" accept="image/*" onChange={(e) => setGambar(e.target.files[0])}
              className="block w-full text-sm text-slate-500 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:font-semibold file:text-indigo-700 hover:file:bg-indigo-100" />
          </Field>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className={btnGhost} onClick={() => setBukaModal(false)}>Batal</button>
            <button type="submit" className={btnPrimary} disabled={saving}>{saving ? 'Menyimpan…' : 'Simpan Barang'}</button>
          </div>
        </form>
      </Modal>
    </MainLayout>
  );
}

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
    {children}
  </label>
);

export default ListBarang;
