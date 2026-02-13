require('dotenv').config();
const express = require('express');

const app = express();

const dbConfig = require('./db');
const roomsRoute = require('./routes/roomsRoute');

app.use(express.json());

app.use('/api/rooms/', roomsRoute);

const port = process.env.PORT || 5000;

app.listen(port, '127.0.0.1', () => console.log(`Node server started on port ${port} (127.0.0.1)`));