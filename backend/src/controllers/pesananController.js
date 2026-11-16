const Pesanan = require('../models/Pesanan.js');
const Barang = require('../models/Barang');

const serverError = (res, err) =>
    res.status(500).json({ message: 'Terjadi kesalahan pada server', error: err.message });

const addPesanan = async (req, res) => {
    try {
        const { barangpesanan, alamat } = req.body;

        if (!Array.isArray(barangpesanan) || barangpesanan.length === 0) {
            return res.status(400).json({ message: 'Isi Keranjang Terlebih Dahulu' });
        }
        if (!alamat || !alamat.trim()) {
            return res.status(400).json({ message: 'Alamat pengiriman wajib diisi' });
        }

        // Nama, harga, dan stok diambil dari database, bukan dari kiriman client.
        const items = [];
        let hargatotal = 0;
        for (const dipesan of barangpesanan) {
            const jumlah = Number(dipesan.jumlah);
            const barang = await Barang.findById(dipesan.barang);
            if (!barang) {
                return res.status(400).json({ message: 'Ada barang yang tidak ditemukan' });
            }
            if (!Number.isInteger(jumlah) || jumlah < 1 || jumlah > barang.stok) {
                return res.status(400).json({ message: `Stok ${barang.namabarang} tidak mencukupi` });
            }
            items.push({ barang: barang._id, namabarang: barang.namabarang, harga: barang.harga, jumlah });
            hargatotal += barang.harga * jumlah;
        }

        await new Pesanan({
            pengguna: req.user.id,
            barangpesanan: items,
            hargatotal,
            alamat: alamat.trim(),
            status: 'Pending'
        }).save();

        for (const item of items) {
            await Barang.findByIdAndUpdate(item.barang, { $inc: { stok: -item.jumlah } });
        }

        res.status(201).json({ message: 'Pesanan sudah di simpan' });
    } catch (err) {
        serverError(res, err);
    }
};

// Admin: semua pesanan
const getPesanan = async (req, res) => {
    try {
        const data = await Pesanan.find()
            .populate('pengguna', 'username email')
            .sort({ createdAt: -1 });
        res.status(200).json({ data });
    } catch (err) {
        serverError(res, err);
    }
};

// Pembeli: hanya pesanan miliknya
const getPesananUser = async (req, res) => {
    try {
        const data = await Pesanan.find({ pengguna: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json({ data });
    } catch (err) {
        serverError(res, err);
    }
};

const updatePesanan = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!Pesanan.schema.path('status').enumValues.includes(status)) {
            return res.status(400).json({ message: 'Status tidak valid' });
        }

        const pesanan = await Pesanan.findByIdAndUpdate(id, { status }, { new: true });
        if (!pesanan) {
            return res.status(404).json({ message: 'Maaf, pesanan anda belum ditemukan' });
        }

        res.status(200).json({ message: 'Pesanan sudah diubah statusnya' });
    } catch (err) {
        serverError(res, err);
    }
};

module.exports = { addPesanan, getPesanan, getPesananUser, updatePesanan };
