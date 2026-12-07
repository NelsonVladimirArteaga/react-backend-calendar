const {validarJWT} = require('../middlewares/validar-jwt')
const {getEventos, crearEventos,actualizarEventos , eliminarEventos} = require('../controllers/events')
const {Router} = require ('express')
const router = Router();
const {check}= require ('express-validator')
const {validarCampos}= require ('../middlewares/validar-campos')
const {isDate} = require('../helpers/isDate')


// todas tienen que pasar por la validacion de JWT
//obtener eventos


router.get('/',validarJWT,getEventos)


//crear nuevo evento

router.post('/', 
    [
        check('title', 'El nombre el evento es obligatorio').not().isEmpty(),
        check('start', 'La fecha de inicio del evento es obligatorio').custom(isDate),
        check('end','La fecha de la finalizacion del evento es ogligatorio').custom(isDate),
        validarCampos
    ],
    
    validarJWT, crearEventos)


//actualizar eventos

router.put('/:id', validarJWT, actualizarEventos)


//borrar eventos

router.delete('/:id', validarJWT,eliminarEventos);

module.exports = router;
