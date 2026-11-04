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
    }
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/uploads/');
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

module.exports = { getBarang, upload, addBarang }