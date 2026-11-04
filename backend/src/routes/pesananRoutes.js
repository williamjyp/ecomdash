const express = require('express');
const router = express.Router();
const { addPesanan, getPesanan, getPesananUser, updatePesanan } = require('../controllers/pesananController');


router.post('/pesanan', addPesanan);
router.get('/pesanan', getPesanan);
router.get('/pesanan/user', getPesananUser);
router.put('/pesanan/:id/status', updatePesanan);

module.exports = router;
