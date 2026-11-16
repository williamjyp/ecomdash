require('dotenv').config();
const express= require('express');
const cors = require('cors');
const connectdb = require('./config/db');
const createadmin = require('./utils/createAdmin');
const createuser = require('./utils/createUser');
const loginRoutes = require('./routes/loginRoutes'); 
const barangRoutes = require('./routes/barangRoutes');
const pesananRoutes = require('./routes/pesananRoutes');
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

fs.mkdirSync('public/uploads', { recursive: true });

app.use('/uploads', express.static('public/uploads'));
app.use('/api', loginRoutes);
app.use('/api', barangRoutes);
app.use('/api', pesananRoutes);

app.get('/api', (req,res) => {
	res.json({ message: 'connect'});
});

app.listen(PORT, () => {
	console.log(`server aktif di http://localhost:${PORT}`);
});