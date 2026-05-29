const conexion = require('../config/db');

const obtenerResumen = async (req, res) => {
    try {

        const [total] = await conexion.query(
            "SELECT COUNT(*) AS total FROM reportes"
        );

        const [pendientes] = await conexion.query(
            "SELECT COUNT(*) AS total FROM reportes WHERE estado = 'pendiente'"
        );

        const [enProceso] = await conexion.query(
            "SELECT COUNT(*) AS total FROM reportes WHERE estado = 'en_proceso'"
        );

        const [atendidos] = await conexion.query(
            "SELECT COUNT(*) AS total FROM reportes WHERE estado = 'atendido'"
        );

        res.json({
            ok: true,
            data: {
                total: total[0].total,
                pendientes: pendientes[0].total,
                en_proceso: enProceso[0].total,
                atendidos: atendidos[0].total
            }
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: "Error en analítica",
            error: error.message
        });
    }
};

const porEdificio = async (req, res) => {
    try {

        const [data] = await conexion.query(`
            SELECT edificio, COUNT(*) AS total
            FROM reportes
            GROUP BY edificio
        `);

        res.json({
            ok: true,
            data
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: "Error en analítica por edificio",
            error: error.message
        });
    }
};

const promedioAtencion = async (req, res) => {
    try {

        const [data] = await conexion.query(`
            SELECT 
                IFNULL(
                    AVG(TIMESTAMPDIFF(HOUR, fecha_creacion, fecha_atencion)),
                    0
                ) AS promedio_horas
            FROM reportes
            WHERE fecha_atencion IS NOT NULL
        `);

        res.json({
            ok: true,
            promedio_horas: data?.[0]?.promedio_horas ?? 0
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            ok: false,
            mensaje: "Error calculando promedio",
            error: error.message
        });
    }
};

module.exports = {
    obtenerResumen,
    porEdificio,
    promedioAtencion
};