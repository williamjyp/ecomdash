const express = require('express');
const router = express.Router();
const { addPesanan, getPesanan, getPesananUser, updatePesanan } = require('../controllers/pesananController');
const { authenticate, requireAdmin } = require('../middleware/auth');

router.post('/pesanan', authenticate, addPesanan);
router.get('/pesanan', authenticate, requireAdmin, getPesanan);
router.get('/pesanan/user', authenticate, getPesananUser);
router.put('/pesanan/:id/status', authenticate, requireAdmin, updatePesanan);

module.exports = router;
