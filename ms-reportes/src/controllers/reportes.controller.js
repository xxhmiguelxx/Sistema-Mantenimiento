const conexion = require('../config/db');


// Modulo 1 (Reportes)
const crearReporte = async (req, res) => {

    try {

        const {
            nombre_reportero,
            fecha_inspeccion,
            tipo_ubicacion,
            edificio,
            aula_seccion,
            limpieza,
            seguridad,
            iluminacion,
            equipo_operativo,
            comentarios
        } = req.body;

        const query = `
            INSERT INTO reportes (
                nombre_reportero,
                fecha_inspeccion,
                tipo_ubicacion,
                edificio,
                aula_seccion,
                limpieza,
                seguridad,
                iluminacion,
                equipo_operativo,
                comentarios
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const valores = [
            nombre_reportero,
            fecha_inspeccion,
            tipo_ubicacion,
            edificio,
            aula_seccion,
            limpieza,
            seguridad,
            iluminacion,
            equipo_operativo,
            comentarios
        ];

        const [resultado] = await conexion.query(query, valores);

        res.status(201).json({
            ok: true,
            mensaje: 'Reporte creado correctamente',
            id: resultado.insertId
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            ok: false,
            mensaje: 'Error al crear reporte',
            error: error.message
        });

    }

};

// Modulo 1 (Reportes)

const obtenerReportes = async (req, res) => {

    try {

        const query = `
            SELECT * FROM reportes
            ORDER BY fecha_creacion DESC
        `;

        const [reportes] = await conexion.query(query);

        res.json({
            ok: true,
            total: reportes.length,
            reportes
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            ok: false,
            mensaje: 'Error al obtener reportes',
            error: error.message
        });

    }

};


// Modulo 1 (Reportes)

const obtenerReportePorId = async (req, res) => {

    try {

        const { id } = req.params;

        const [rows] = await conexion.query(
            "SELECT * FROM reportes WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                ok: false,
                mensaje: "Reporte no encontrado"
            });
        }

        res.json({
            ok: true,
            reporte: rows[0]
        });

    } catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: "Error al obtener reporte",
            error: error.message
        });
    }
};


module.exports = {
    crearReporte,
    obtenerReportes,
    obtenerReportePorId
};