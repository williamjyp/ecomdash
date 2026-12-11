const Barang = require('../models/Barang.js');
const path = require('path');
const multer = require('multer');


const getBarang = async (req, res) => {
    try {
        const daftarBarang = await  Barang.find();
        const barangAll = daftarBarang.map((item)=>
        {
            return {
                id: item._id,
                namabarang: item.namabarang,
                harga: item.harga,
                stok: item.stok,
                jenisbarang: item.jenisbarang,
                gambarbarang: item.gambarbarang
            };
        }
        );

        res.status(200).json({
            data: barangAll
        })
    }
    catch (err) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../public/uploads'));
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

const addBarang = async (req,res) => {
    try {
        const { namabarang, harga, stok, jenisbarang } = req.body;
        const namaFile = req.file ? req.file.filename : null;
        if (!namabarang || !harga || !stok || !jenisbarang){
            return res.status(400).json({ message: 'Semua kolom diisi terlebih dahulu!' });
        }
        const newBarang = new Barang({
            namabarang,
            harga,
            stok,
            jenisbarang,
            gambarbarang: namaFile
        });
        await newBarang.save();
        res.status(201).json({message: 'Barang sudah ditambah!'});
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

const updateBarang = async (req, res) => {
    try {
        const { id } = req.params;
        const { namabarang, harga, stok, jenisbarang } = req.body;
        const namaFile = req.file ? req.file.filename : null;
        if (!namabarang || !harga || !stok || !jenisbarang){
            return res.status(400).json({ message: 'Semua kolom diisi terlebih dahulu!' });
        }

        const updateForm = {};
        updateForm.namabarang = namabarang;
        updateForm.harga = harga;
        updateForm.stok = stok;
        updateForm.jenisbarang = jenisbarang;
         
        if (namaFile !== null) updateForm.gambarbarang = namaFile;

        const editBarang = await Barang.findByIdAndUpdate(id, { $set: updateForm }, { new: true });
        if (!editBarang) {
             return res.status(404).json({ message: 'Maaf, barang anda belum ditemukan' });
        }
        
        res.status(200).json({ message: 'Barang anda sudah diedit' });

    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = { getBarang, upload, addBarang, updateBarang }