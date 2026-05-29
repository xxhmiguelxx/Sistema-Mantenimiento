const params = new URLSearchParams(window.location.search);
const id = params.get('id');

// 🔐 TOKEN
const token = localStorage.getItem("token");

// =========================
// 📄 CARGAR DETALLE
// =========================
async function cargarDetalle() {

    if (!id) {
        alert("ID de reporte no válido");
        return;
    }

    try {

        const respuesta = await fetch(`http://localhost:3001/reportes/${id}`, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(data.mensaje || "Error al cargar detalle");
        }

        const reporte = data.reporte;

        document.getElementById('titulo-reporte').textContent =
            `Reporte #${reporte.id}`;

        document.getElementById('reportero').textContent =
            reporte.nombre_reportero;

        document.getElementById('fecha').textContent =
            reporte.fecha_inspeccion;

        document.getElementById('ubicacion').textContent =
            `${reporte.edificio} - ${reporte.aula_seccion}`;

        document.getElementById('tipo').textContent =
            reporte.tipo_ubicacion;

        document.getElementById('estado').textContent =
            reporte.estado;

        document.getElementById('comentarios').textContent =
            reporte.comentarios || 'Sin comentarios';

        document.getElementById('responsable').textContent =
            reporte.responsable || 'No asignado';

        document.getElementById('notas').textContent =
            reporte.notas_tecnico || 'Sin notas';

    } catch (error) {

        console.error("ERROR DETALLE:", error);
        alert('Error cargando detalle');
    }
}

// =========================
// 👤 ASIGNAR RESPONSABLE
// =========================
async function asignarResponsable() {

    const responsable = prompt("Nombre del responsable");

    if (!responsable) return;

    try {

        const respuesta = await fetch(
            `http://localhost:3002/administracion/reportes/${id}/asignar`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    responsable,
                    notas_tecnico: "Asignado para revisión"
                })
            }
        );

        const data = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(data.mensaje || "Error asignando responsable");
        }

        alert("Responsable asignado");
        location.reload();

    } catch (error) {

        console.error("ERROR ASIGNAR:", error);
        alert("Error asignando responsable");
    }
}

// =========================
// ✅ MARCAR ATENDIDO
// =========================
async function marcarAtendido() {

    const notas_tecnico = prompt("Notas del técnico");

    if (!notas_tecnico) return;

    try {

        const respuesta = await fetch(
            `http://localhost:3002/administracion/reportes/${id}/atender`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    notas_tecnico
                })
            }
        );

        const data = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(data.mensaje || "Error al actualizar");
        }

        alert("Reporte marcado como atendido");
        location.reload();

    } catch (error) {

        console.error("ERROR ATENDER:", error);
        alert("Error marcando reporte");
    }
}

// 🚀 INIT
cargarDetalle();