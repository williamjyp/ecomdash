const bcrypt = require('bcryptjs');
const pengguna = require('../models/Pengguna');

const createUser = async () => {
    try {
        const userAda = await pengguna.findOne({ username: 'amosdz60'});

        if (!userAda){
            const gen = await bcrypt.genSalt(10);
            const hashed = await bcrypt.hash('soso0soso', gen);

            await pengguna.create({
                username: 'amosdz60',
                email: 'amosdz60@gmail.com',
                password: hashed,
                level: 0
            });   
        }
    }
    catch (err){
        
    }
}

module.exports = createUser;