const mongoose = require('mongoose');

const PenggunaSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required:true     
    },
    level: {
        type: Number,
        default: 0
    },
    alamat: { 
        type: String,
        default: ""
    },
    no_telp: {
        type: Number, 
        default: 0
    }
},{
    timestamps: true // Otomatis mencatat createdAt dan updatedAt
});

const Pengguna = mongoose.model('Pengguna', PenggunaSchema);
module.exports = Pengguna;