require('dotenv').config();const express= require('express');
const cors = require('cors');
const fs = require('fs');
const connectdb = require('./config/db');
const createadmin = require('./utils/createAdmin');
const createuser = require('./utils/createUser');
const loginRoutes = require('./routes/loginRoutes'); 
const barangRoutes = require('./routes/barangRoutes');
const pesananRoutes = require('./routes/pesananRoutes');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 8080;

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((o) => o.trim());

app.use(cors({ origin: allowedOrigins }));


connectdb().then(() => {
    createadmin();
	createuser();
});

//app.use(cors());
app.use(express.json());
const uploadsPath = path.join(__dirname, '../public/uploads');
fs.mkdirSync(uploadsPath, { recursive: true });
app.use('/uploads', express.static(uploadsPath));

app.use('/api', loginRoutes);
app.use('/api', barangRoutes);
app.use('/api', pesananRoutes);

app.get('/api', (req,res) => {
	res.json({ message: 'connect'});
});

app.listen(PORT, () => {
	console.log(`server aktif di http://localhost:${PORT}`);
});


const distPath = path.join(__dirname, '../../frontend/dist');
if (fs.existsSync(path.join(distPath, 'index.html'))) {
    app.use(express.static(distPath));
    app.get('/{*splat}', (req, res, next) => {
        if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
        res.sendFile(path.join(distPath, 'index.html'));
    });
}