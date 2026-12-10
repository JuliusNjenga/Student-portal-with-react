const express = require('express');
const cors = require('cors');
const LoginRoute = require('./LoginRoute.js');
const RegisterRoute = require('./RegisterServer.js');
const StudentCard = require('./StudentCardServer.js');
const DeleteRoute = require('./DeleteServer.js');
const port = 4000;
const app = express();
const bcrypt = require('bcrypt');
const pool = require('./db');
const jwt = require('jsonwebtoken');
require('dotenv').config();

app.use(cors());
app.use(express.json());


app.use('/login' , LoginRoute);

app.use('/StudentCard' , StudentCard);

app.use('/Register' , RegisterRoute);

app.use('/Delete' , DeleteRoute);


const server = app.listen(port , ()=>{
    console.log('SERVER RUNNIG A PORT : '  ,port);
})

server.on('error' , (err)=>{
    if(err.code === 'EADDRINUSE'){
        console.error(`PORT ${port} IS ALREADY IN USE err.message`);
    } else{
        console.error('SERVER ERROR');
    }
})