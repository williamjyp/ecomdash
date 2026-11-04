const Pesanan = require('../models/Pesanan.js');
const Barang = require('../models/Barang');


const addPesanan = async (req, res) => {
    try {
        const { pengguna,barangpesanan, hargatotal, alamat } = req.body;
        const userid = pengguna;
        if (!barangpesanan || !barangpesanan.length === 0){
            return res.status(400).json({ message: 'Isi Keranjang Terlebih Dahulu' });
        }

        const orderBaru = new Pesanan({
            pengguna: userid,
            barangpesanan,
            hargatotal,
            alamat,
            status: 'Pending'
        });
        await orderBaru.save();
        res.status(201).json({
            message: 'Pesanan sudah di simpan'
        });

        for (const item of barangpesanan){
            await Barang.findByIdAndUpdate(item.barang, { $inc: { stok: -item.jumlah } },{ new: true })
        }

    } catch (err) {
        res.status(500).json({ 
            message: 'Terjadi kesalahan pada server', 
            error: err.message 
        });
    }
}
const getPesanan = async (req, res) => {
    try {
        const pesananAll = await Pesanan.find().populate('pengguna','username email').populate('barangpesanan','namabarang harga gambarbarang').sort({ createdAt: -1});   
        res.status(200).json({
            data: pesananAll
        });
    }
    catch (err) {
    }
}

const getPesananUser = async (req, res) => {
    try {
        const pesananUserAll = await Pesanan.find({ user: req.user.id }).populate('barangpesanan','namabarang harga gambarbarang').sort({ createdAt: -1});  
        res.status(200).json({
            data: pesananUserAll
        });

    }
    catch (err){
    }
}


const updatePesanan = async (req, res) => {
    try {
        const { id } =  req.params;
        const { status } = req.body;

        const updatePesanan = await Pesanan.findByIdAndUpdate(
            id, 
            { status },
            { new: true }
        )

        if (!updatePesanan){
             return res.status(400).json({ message: 'Maaf, pesanan anda belum ditemukan' });   
        }

        res.status(200).json({ message: 'Pesanan sudah diubah statusnya'});
    }
    catch (err){
        
    }
}

module.exports = {
    addPesanan,
    getPesanan,
    getPesananUser,
    updatePesanan
};