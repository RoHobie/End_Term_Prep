import http from 'http';
import express from 'express';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'index.html'));
});

io.on('connection', (socket) => {
	console.log('a user connected');

	socket.on('chat message', (msg) => {
		// Broadcast to everyone except the sender
		socket.broadcast.emit('chat message', msg);
	});

	socket.on('disconnect', () => {
		console.log('user disconnected');
	});
});

server.listen(9000, () => {
	console.log('Server listening on http://localhost:9000');
});