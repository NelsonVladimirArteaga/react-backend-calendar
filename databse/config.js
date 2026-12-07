const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1'])

const mongoose = require('mongoose')

const dbConnection = async() =>{
try {

   await mongoose.connect(process.env.DB_CNN);
   
console.log('Servidor de datos online')

} catch (error) {
    console.log(error);
    throw new Error('Error al ingresar a la base de datos')
}
}

module.exports = {dbConnection};