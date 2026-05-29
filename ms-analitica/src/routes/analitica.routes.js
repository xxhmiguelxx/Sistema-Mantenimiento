const express = require('express');
const router = express.Router();

const {
    obtenerResumen,
    porEdificio,
    promedioAtencion
} = require('../controllers/analitica.controller');

router.get('/resumen', obtenerResumen);
router.get('/edificios', porEdificio);
router.get('/promedio-atencion', promedioAtencion);

module.exports = router;