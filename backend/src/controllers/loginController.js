const Pengguna = require('../models/Pengguna.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const loginPengguna = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Semua kolom diisi terlebih dahulu' });
        }
        const pengguna = await Pengguna.findOne({ username });
        if (!pengguna) {
            return res.status(400).json({ message: 'Pengguna tidak ditemukan' });
        }

        const passMatch = await bcrypt.compare(password, pengguna.password);
        if (!passMatch) {
            return res.status(400).json({ message: 'Password salah' });
        }

        // Token hanya berisi id. Jangan masukkan password/hash ke dalam token.
        const jwttoken = jwt.sign({ id: pengguna._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(200).json({
            token: jwttoken,
            user: {
                id: pengguna._id,
                username: pengguna.username,
                level: pengguna.level
            }
        });
    } catch (err) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
};

const registerPengguna = async (req, res) => {
    try {
        const { username, email, password, alamat, no_telp } = req.body;
        const gen = await bcrypt.genSalt(10);
        
        const hash = await bcrypt.hash(password, gen);
        const newUser = new Pengguna({
            username,
            email,
            password: hash,
            level: 0,
            alamat,
            no_telp
        });
        await newUser.save();
        res.status(201).json({ message: 'Akun berhasil dibuat, silakan login' });
    } catch (err) {
        res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
}
module.exports = { loginPengguna, registerPengguna };
