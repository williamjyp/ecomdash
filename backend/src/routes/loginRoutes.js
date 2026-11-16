const express = require('express');
const router = express.Router();
const { loginPengguna, registerPengguna } = require('../controllers/loginController');

router.post('/login', loginPengguna);
router.post('/login/register', registerPengguna)
module.exports = router;
