
const express = require('express')
const {dbConnection} = require('./databse/config');
const cors = require('cors')

require('dotenv').config();



// crear el servidor de express
const app = express();

// base de datos
dbConnection();

//cors es una proteccion

app.use(cors());

//Directorio publico
app.use(express.static('public'));

//lectura y parseo del body

app.use(express.json());

//rutas

//todos auth //crear, login rew

app.use('/api/auth', require('./routes/auth'));


//todos crud:eventos

app.use('/api/events', require('./routes/events'));


//escuchar peticiones

app.listen(process.env.PORT, () =>{
    console.log(`Servidor corriendo en ${process.env.PORT}`)
})