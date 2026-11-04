const mongoose = require('mongoose');

const PesananSchema = new mongoose.Schema({
    pengguna: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pengguna',
        required: true
    },
    barangpesanan: [
        {
            barang: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Barang', 
                required: true
            },
            namabarang: { type: String, required: true }, 
            harga: { type: Number, required: true },       
            jumlah: { type: Number, required: true }      
        }
    ],
    hargatotal: {
        type: Number,
        required: true,
        default: 0
    },
    alamat: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Pending', 'Diproses', 'Dikirim', 'Sampai', 'Dibatalkan'],
        default: 'Pending'
    }
},{
    timestamps: true // Otomatis mencatat createdAt dan updatedAt
});

module.exports = mongoose.model('Pesanan', PesananSchema);