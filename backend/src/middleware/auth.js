const jwt = require('jsonwebtoken');
const Pengguna = require('../models/Pengguna');

// Memastikan request membawa token valid: Authorization: Bearer <token>
const authenticate = async (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
        return res.status(401).json({ message: 'Silakan login terlebih dahulu' });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        // Level dibaca dari database, jadi perubahan peran langsung berlaku.
        const pengguna = await Pengguna.findById(payload.id).select('username level');
        if (!pengguna) {
            return res.status(401).json({ message: 'Akun tidak ditemukan' });
        }
        req.user = { id: pengguna._id.toString(), username: pengguna.username, level: pengguna.level };
        next();
    } catch (err) {
        res.status(401).json({ message: 'Sesi tidak valid atau sudah berakhir' });
    }
};

// Hanya admin (level 1). Pakai setelah authenticate.
const requireAdmin = (req, res, next) => {
    if (req.user?.level !== 1) {
        return res.status(403).json({ message: 'Akses khusus admin' });
    }
    next();
};

module.exports = { authenticate, requireAdmin };
