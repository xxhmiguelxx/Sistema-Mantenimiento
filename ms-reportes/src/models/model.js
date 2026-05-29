const conexion = require('../config/db');

const crearReporte = (datos, callback) => {

    const query = `
        INSERT INTO reportes
        (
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

    conexion.query(
        query,
        [
            datos.nombre_reportero,
            datos.fecha_inspeccion,
            datos.tipo_ubicacion,
            datos.edificio,
            datos.aula_seccion,
            datos.limpieza,
            datos.seguridad,
            datos.iluminacion,
            datos.equipo_operativo,
            datos.comentarios
        ],
        callback
    );
};

module.exports = {
    crearReporte
};