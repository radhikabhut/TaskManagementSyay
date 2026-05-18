// index.js

require('dotenv').config()
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const SocketServer = require('./socketServer');
const app = express();

app.use(express.json())
app.use(cors({
    origin: [, 'http://localhost:5173'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));
app.use(cookieParser())

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', "*");
    next();
})

//#region // !Socket
const http = require('http').createServer(app);
const io = require('socket.io')(http);



io.on('connection', socket => {
    SocketServer(socket);
})

//#endregion
app.get("/", (req, res) => {
    res.send("Task Management Syatem")
})
//#region // !Routes
// app.use('/api', require('./routes/authRouter'));
app.use('/api', require('./routes/taskRouter'));

//#endregion


const URI = process.env.MONGO_URI;
mongoose.connect(URI, {
    useCreateIndex: true,
    useFindAndModify: false,
    useNewUrlParser: true,
    useUnifiedTopology: true
}, err => {
    if (err) throw err;
    console.log("Database Connected!!")
})

const port = process.env.PORT || 3001;
http.listen(port, () => {
    console.log("Listening on ", port);
});