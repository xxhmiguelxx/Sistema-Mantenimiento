const tabla = document.getElementById("tabla-reportes");

const total = document.getElementById("total");
const pendientes = document.getElementById("pendientes");
const atendidos = document.getElementById("atendidos");

const btnTema = document.getElementById("btnTema");

btnTema.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
});

async function cargarDashboard() {

    try {

        const respuesta = await obtenerReportes();

        const reportes = respuesta.reportes;

        total.textContent = reportes.length;

        pendientes.textContent =
            reportes.filter(r => r.estado === "pendiente").length;

        atendidos.textContent =
            reportes.filter(r => r.estado === "atendido").length;

        tabla.innerHTML = "";

        reportes.forEach(reporte => {

            tabla.innerHTML += `
                <tr class="border-t border-slate-200 dark:border-slate-700">

                    <td class="p-4">
                        ${reporte.id}
                    </td>

                    <td class="p-4">
                        ${reporte.nombre_reportero}
                    </td>

                    <td class="p-4">
                        ${reporte.edificio} - ${reporte.aula_seccion}
                    </td>

                    <td class="p-4">

                        <span class="
                            px-3 py-1 rounded-full text-xs font-semibold

                            ${reporte.estado === "pendiente"
                                ? "bg-red-100 text-red-700"
                                : reporte.estado === "en_proceso"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-green-100 text-green-700"}
                        ">

                            ${reporte.estado}

                        </span>

                    </td>

                    <td class="px-6 py-4 text-right">
    <a href="detalle.html?id=${reporte.id}"
   class="text-emerald-600 hover:text-emerald-800 font-medium">
   Ver detalle
</a>
</td>

                </tr>
            `;
        });

    } catch (error) {

        console.error(error);

        alert("Error cargando dashboard");

    }

}

function cerrarSesion() {

    localStorage.removeItem("token");
    localStorage.removeItem("usuario");

    window.location.href = "index.html";
}

const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "index.html";
}

cargarDashboard();