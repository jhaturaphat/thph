require('dotenv').config();
const express = require('express');
// const sqlinjection = require('sql-injection');
const https = require('https');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const bodyParser = require('body-parser');
// const session = require('express-session');
const app = express();

const isProduction = process.env.MODE === 'production';
const corsOptions = {
  origin: isProduction ? process.env.FRONTEND_URL : 'http://localhost:4401',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  credentials: true
}

console.log(corsOptions);


app.use(cors(corsOptions));
// Pre-flight routing for OPTIONS requests
// app.options('*', cors(corsOptions)); 

app.use(bodyParser.urlencoded({ extended: false })); // parse application/x-www-form-urlencoded
app.use(bodyParser.json()); // parse application/json

// สร้าง Custom function
app.use(require('./configs/middleware'));

// เรียกใช้งาน Routes
app.use('/api', require('./routes'));

// app.get('*',(req, res) => {
//     res.send(`<h1>Server is start on PORT ${PORT} </h1>`)
// })

const PORT = process.env.PORT;
// sslServer.listen(PORT, ()=>{console.log(`Server is start On PORT ${PORT}`)});
app.listen(PORT, ()=>{console.log(`Server is start On PORT ${PORT}`);})