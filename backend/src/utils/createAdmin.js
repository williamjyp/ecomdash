const bcrypt = require('bcryptjs');
const pengguna = require('../models/Pengguna');

const createAdmin = async () => {
    try {
        const adminAda = await pengguna.findOne({ username: 'admin'});

        if (!adminAda){
            const gen = await bcrypt.genSalt(10);
            const hashed = await bcrypt.hash('admin12345', gen);

            await pengguna.create({
                username: 'admin',
                email: 'adminecom@gmail.com',
                password: hashed,
                level: 1
            });   
        }
    }
    catch (err){
        
    }
}

module.exports = createAdmin;