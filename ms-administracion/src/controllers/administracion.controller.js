const conexion = require('../config/db');

const ESTADOS_VALIDOS = ['pendiente', 'en_proceso', 'atendido'];


const actualizarEstadoReporte = async (req, res) => {

    try {

        const { id } = req.params;
        const { estado } = req.body;

        if (!ESTADOS_VALIDOS.includes(estado)) {
            return res.status(400).json({
                ok: false,
                mensaje: 'Estado no válido',
                estados_validos: ESTADOS_VALIDOS
            });
        }

        await conexion.query(
            `UPDATE reportes SET estado = ? WHERE id = ?`,
            [estado, id]
        );

        res.json({
            ok: true,
            mensaje: 'Estado actualizado correctamente'
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: 'Error al actualizar estado',
            error: error.message
        });

    }
};

const asignarResponsable = async (req, res) => {

    try {

        const { id } = req.params;

        const { responsable, notas_tecnico } = req.body;

        await conexion.query(
            `
            UPDATE reportes
            SET
                responsable = ?,
                notas_tecnico = ?,
                estado = 'en_proceso'
            WHERE id = ?
            `,
            [responsable, notas_tecnico, id]
        );

        res.json({
            ok: true,
            mensaje: 'Responsable asignado correctamente'
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: 'Error asignando responsable',
            error: error.message
        });

    }
};

const atenderReporte = async (req, res) => {

    try {

        const { id } = req.params;
        const { notas_tecnico } = req.body;

        await conexion.query(
            `
            UPDATE reportes
            SET
                estado = 'atendido',
                notas_tecnico = ?,
                fecha_atencion = NOW()
            WHERE id = ?
            `,
            [notas_tecnico, id]
        );

        res.json({
            ok: true,
            mensaje: 'Reporte marcado como atendido'
        });

    } catch (error) {

        res.status(500).json({
            ok: false,
            mensaje: 'Error al atender reporte',
            error: error.message
        });

    }
};

module.exports = {
    actualizarEstadoReporte,
    asignarResponsable,
    atenderReporte
};