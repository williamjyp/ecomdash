const express = require('express');
const router = express.Router();
const { getBarang, upload, addBarang, updateBarang } = require('../controllers/barangController');
const { authenticate, requireAdmin } = require('../middleware/auth');

router.get('/barang', authenticate, getBarang);
router.post('/barang', authenticate, requireAdmin, upload.single('gambar'), addBarang);

router.put('/pesanan/:id/updaete', authenticate, requireAdmin, upload.single('gambar'), updateBarang);
module.exports = router;
