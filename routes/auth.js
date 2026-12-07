/*
rutas de usuarios/Auth
host+/api/auth
*/ 
const {crearUsuario , loginUsuario, revalidarToken} = require('../controllers/auth');
const {check} = require('express-validator')
const {validarCampos} = require ('../middlewares/validar-campos')
const {Router} = require('express');
const router = Router();
const {validarJWT} = require('../middlewares/validar-jwt')

router.post('/new',
    [
        check('name', 'EL nombre es obligatorio').not().isEmpty(),
        check('email', 'EL email es obligatorio').isEmail(),
        check('password', 'La contraseña debe contener almenos 6 caracteres').isLength({min:6}),
        validarCampos
    ],
    crearUsuario );

router.post('/', 
    [
        check ('email', 'El email es obligatorio').isEmail(),
        check('password', 'La contraseña debe contener minimo 5 caracteres').isLength({min:5}),
        validarCampos

    ], loginUsuario );

router.get('/renew',validarJWT, revalidarToken);

module.exports= router;
