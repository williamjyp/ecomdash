const express = require('express');
const router = express.Router();
const { loginPengguna } = require('../controllers/loginController');

router.post('/login', loginPengguna);

module.exports = router;
