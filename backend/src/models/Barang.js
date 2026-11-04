const mongoose = require('mongoose');

const BarangSchema = new mongoose.Schema({
    namabarang: {
        type: String,
        required: true,
        trim: true
    },
    harga: {
        type: Number,
        required: true,
        default: 0
    },
    stok: {
        type: Number,
        required:true,
        default: 0  
    },
    jenisbarang: {
        type: String,
    },
    gambarbarang: {
        type: String
    }
},{
    timestamps: true // Otomatis mencatat createdAt dan updatedAt
});

const Barang = mongoose.model('Barang', BarangSchema);
module.exports = Barang;