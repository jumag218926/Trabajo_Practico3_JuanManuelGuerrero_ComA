const baseDatos = [
    { id: 101, titulo: "Autenticación OAuth", categoria: "Core", estado: "Estable" },
    { id: 102, titulo: "Pasarela de Pagos", categoria: "Servicio", estado: "Crítico" },
    { id: 103, titulo: "Base de datos Redis", categoria: "Core", estado: "Estable" },
    { id: 104, titulo: "Envío de Notificaciones", categoria: "Servicio", estado: "Normal" },
    { id: 105, titulo: "API GraphQL", categoria: "Core", estado: "Estable" },
    { id: 106, titulo: "Generador de Reportes", categoria: "Servicio", estado: "Normal" }
];

let memoria = [...baseDatos];
let ascendente = true;

const pintar = (coleccion) => {
    const lienzo = document.getElementById("escenario");
    lienzo.innerHTML = "";

    coleccion.forEach(obj => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "node-card";
        tarjeta.innerHTML = `
            <div style="font-size:0.75rem; color:var(--accent); font-family:monospace;">ID: #${obj.id}</div>
            <h3 style="margin: 6px 0; font-size:1.1rem;">${obj.titulo}</h3>
            <p style="font-size:0.85rem; color:var(--text-muted)">Tipo: ${obj.categoria} | Prioridad: ${obj.estado}</p>
        `;
        lienzo.appendChild(tarjeta);
    });
};

const ejecutarFiltro = (cat) => {
    memoria = (cat === 'TODOS') ? [...baseDatos] : baseDatos.filter(x => x.categoria === cat);
    pintar(memoria);
};

const alternarOrden = () => {
    ascendente = !ascendente;
    memoria.sort((a, b) => ascendente ? a.titulo.localeCompare(b.titulo) : b.titulo.localeCompare(a.titulo));
    pintar(memoria);
};

window.onload = () => pintar(memoria);