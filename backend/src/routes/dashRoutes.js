const express = require('express');
const router = express.Router();

router.get('/penjualan-per-hari', async (req, res) => {
    try {
        const response = await fetch('http://localhost:5678/webhook/graf-dashboard');
        const data = await response.json();
        res.status(200).json({
            success: true,
            data: data
        });
    } catch (error) {
        console.error('Gagal mengambil data:', error.message);
    }
});

module.exports = router;