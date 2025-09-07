const express = require('express');

const db = require('./db_connection');


const app = express();



const userRoute = require('./route/Route');

app.use(express.json());
app.use('/users/create', userRoute);








app.listen(3000,()=>{console.log(' click here : http://localhost:3000')});