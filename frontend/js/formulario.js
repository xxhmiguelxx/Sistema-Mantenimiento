const formulario = document.getElementById("form-reporte");

formulario.addEventListener("submit", async (e) => {

    e.preventDefault();

    const datos = {

        nombre_reportero: document.getElementById("nombre_reportero").value,

        fecha_inspeccion: document.getElementById("fecha_inspeccion").value,

        tipo_ubicacion: document.getElementById("tipo_ubicacion").value,

        edificio: document.getElementById("edificio").value,

        aula_seccion: document.getElementById("aula_seccion").value,

        limpieza: parseInt(
        document.querySelector('input[name="limpieza"]:checked')?.value || 0
        ),

        seguridad: parseInt(
        document.querySelector('input[name="seguridad"]:checked')?.value || 0
        ),

        iluminacion:
        document.getElementById("iluminacion").checked,

        equipo_operativo:
        document.getElementById("equipo_operativo").checked,

        comentarios: document.getElementById("comentarios").value
    };

    try {

        await crearReporte(datos);

        alert("Reporte creado correctamente");

        window.location.href = "dashboard.html";

    } catch (error) {

        console.error(error);

        alert("Error al crear reporte");
    }

});