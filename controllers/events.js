
const {response} = require('express');
const Eventos= require('../models/Eventos')



const getEventos = async (req, res = response)=>{

    // const {title}= req.body;
    const event = await Eventos.find()          
                                .populate('user','name')

    if(!event) {
        return res.status(400).json({
            ok:false,
            msg:'No existe nigun evento'
        })
    }
    

    try {

        res.status(201).json({
        ok: true,
        eventos:event,
    })
        
    } catch (error) {
        console.log(error)
        res.status(400).json({
            ok:false,
            msg:'no se encontro el evento'
        })
        
    }

}

const crearEventos = async(req, res = response) =>{

    const {title}= req.body

    const event = await Eventos.findOne({title});
    if(event) {
        return res.status(400).json({
            ok:false,
            msg:'El evento ya existe'
        })
    }
    try {

        
        const event2 = new Eventos(req.body);
        event2.user = req.uid;
        const evento3 = await event2.save();
        res.status(200).json({
            ok: true,
            msg:'Evento creado',
            evento: evento3,

        })
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            ok:false,
            msg: 'Error al crear el evento verifique todos los campos'
        })
        
    }

}
const actualizarEventos = async(req, res = response) =>{

    const eventId= req.params.id
    const event = await Eventos.findById(eventId)
    const uId = req.uid;

    if(!event) {
        return res.status(404).json({
            ok:false,
            msg: 'El id no pertenece a ningun evento de nuestra base de datos'
        })
    }

    if(event.user.toString() !== uId){
        return res.status(401).json({
            ok:false,
            msg:'Usted no creo el mensaje no puede modificarlo'
        })
    }

        
    try {

    const nuevoEvento = {...req.body, user:req.uid};
    const actualizacionEvent = await Eventos.findByIdAndUpdate(eventId, nuevoEvento, {new:true})
    res.status(200).json({
        ok: true,
        msg:'Se actualizo correctamente el evento',
        evento:actualizacionEvent,
    })
        
        
    } catch (error) {
        console.log(error);
        res.status(400).json({
            ok: false,
            mgs: 'El evento no se pudo actualizar'
        })
        
    }

}

const eliminarEventos = async(req, res= response) =>{
    
    const eventId = req.params.id;
    const event = await Eventos.findById(eventId);
    const uid = req.uid;

    if(!event){
        return res.status(400).json({
            ok:false,
            msg:'No se encontro ningun evento con ese id'
        })
    };

    if(event.user.toString()!==uid){
        return res.status(400).json({
            ok:false,
            msg:'Usted no puede eliminar porque usted no creo el evento'
        })
    }

    try {
    
    await Eventos.findByIdAndDelete(event);
    res.status(200).json({
        ok:true,
        msg:'Evento eliminado'
    })

        
    } catch (error) {
        console.log(error);
        res.status(400).json({
            ok:false,
            msg:'error de id'
        })
        
    }

}

module.exports = {
    getEventos,
    crearEventos,
    actualizarEventos,
    eliminarEventos,

}