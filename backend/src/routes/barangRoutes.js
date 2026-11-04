const express = require('express');
const router = express.Router();
const { getBarang, upload, addBarang } = require('../controllers/barangController');

router.get('/barang', getBarang);
router.post('/barang', upload.single('gambar'), addBarang);

module.exports = router;
