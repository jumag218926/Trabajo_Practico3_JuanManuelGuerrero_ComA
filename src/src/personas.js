const elFormulario = document.getElementById('formulario-dom');
const cuerpoTabla = document.getElementById('filas-datos');

elFormulario.onsubmit = (evento) => {
    evento.preventDefault();

    const n = document.getElementById('inp-nom').value;
    const a = document.getElementById('inp-ape').value;
    const e = document.getElementById('inp-edad').value;
    const alt = parseFloat(document.getElementById('inp-alt').value);
    const p = parseFloat(document.getElementById('inp-peso').value);

    const valorImc = (p / Math.pow(alt, 2)).toFixed(1);

    const nodoFila = document.createElement('tr');
    nodoFila.innerHTML = `
        <td><strong>${a}</strong>, ${n}</td>
        <td>${e}</td>
        <td>${alt}m</td>
        <td>${p}kg</td>
        <td style="color:var(--accent); font-weight:bold;">${valorImc}</td>
        <td style="text-align:right;"><button class="badge-del">X</button></td>
    `;

    // Evento de borrado directamente atado al botón generado
    nodoFila.querySelector('.badge-del').onclick = () => nodoFila.remove();

    cuerpoTabla.appendChild(nodoFila);
    elFormulario.reset();
};