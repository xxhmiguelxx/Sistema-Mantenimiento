const express = require('express');
const router = express.Router();

const verificarToken = require('../middlewares/verificarToken');

const {
    obtenerReportes,
    crearReporte,
    obtenerReportePorId
} = require('../controllers/reportes.controller');

// ❌ QUITAR /reportes
router.get('/', verificarToken, obtenerReportes);

router.post('/', verificarToken, crearReporte);

router.get('/:id', verificarToken, obtenerReportePorId);

module.exports = router;