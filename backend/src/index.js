require('dotenv').config();
const http = require('http')
const express= require('express');
const cors = require('cors');
const fs = require('fs');
const connectdb = require('./config/db');
const createadmin = require('./utils/createAdmin');
const createuser = require('./utils/createUser');
const loginRoutes = require('./routes/loginRoutes'); 
const barangRoutes = require('./routes/barangRoutes');
const pesananRoutes = require('./routes/pesananRoutes');
const path = require('path');
const { WebSocketServer, WebSocket } = require('ws'); 
const app = express();
const server =  http.createServer(app);
const wss = new WebSocketServer({ server }); 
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

wss.on('connection', (socket) => {
    console.log("Klien sudah terhubung");
    socket.on('message', (message)=>{
        try {
            const data = JSON.parse(message.toString());

            const broadcastMessage = JSON.stringify({
                username: data.username,
                message: data.message
            });

            wss.clients.forEach((client) => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(broadcastMessage);
                }
            });
        } catch (error) {
            console.log('Pesan tidak sah telah diterima');
        }
    });
    
    socket.on('close', () => {
        console.log('Klien terputus');
    });
})

const distPath = path.join(__dirname, '../../frontend/dist');
if (fs.existsSync(path.join(distPath, 'index.html'))) {
    app.use(express.static(distPath));
    app.get('/{*splat}', (req, res, next) => {
        if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
        res.sendFile(path.join(distPath, 'index.html'));
    });
}

server.listen(PORT, () => {
	console.log(`server dan websocket aktif di http://localhost:${PORT}`);
});


