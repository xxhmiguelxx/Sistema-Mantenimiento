const API = {
    reportes: 'http://localhost:3001',
    administracion: 'http://localhost:3002',
    analitica: 'http://localhost:3003',
    auth: 'http://localhost:3004'
};

const API_REPORTES = "http://localhost:3001/api/reportes";

function getHeaders() {

    const token = localStorage.getItem("token");

    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };
}

async function obtenerReportes() {

    const token = localStorage.getItem("token");

    const respuesta = await fetch("http://localhost:3001/reportes", {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    });

    if (!respuesta.ok) {
        throw new Error("Error al cargar reportes");
    }

    return await respuesta.json();
}

async function crearReporte(datos) {

    const token = localStorage.getItem("token");

    const respuesta = await fetch(`${API.reportes}/reportes`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(datos)
    });

    return await respuesta.json();
}