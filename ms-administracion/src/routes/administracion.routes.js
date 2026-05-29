const express = require('express');
const router = express.Router();

const verificarToken = require('../middlewares/verificarToken');

const {
    actualizarEstadoReporte,
    asignarResponsable,
    atenderReporte
} = require('../controllers/administracion.controller');

// 🔒 rutas protegidas
router.put('/reportes/:id/estado', verificarToken, actualizarEstadoReporte);

router.put('/reportes/:id/asignar', verificarToken, asignarResponsable);

router.put('/reportes/:id/atender', verificarToken, atenderReporte);

module.exports = router;