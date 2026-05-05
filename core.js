// 1. Lógica para el dado (Sección Math)
function generarAleatorio() {
    const dado = Math.floor(Math.random() * 6) + 1;
    document.getElementById('resMath').innerText = "Has sacado un: " + dado;
}

// 2. Lógica para el analizador de texto (Sección Strings)
function analizarTexto() {
    const texto = document.getElementById('inputTexto').value;
    const info = `Longitud: ${texto.length} | MAYÚSCULAS: ${texto.toUpperCase()}`;
    document.getElementById('resStrings').innerText = info;
}

// 3. Lógica para la caja de colores (Sección Eventos)
function cambiarColor(encima) {
    const caja = document.getElementById('cajaColor');
    if (encima) {
        caja.style.backgroundColor = "#ff9800";
        caja.innerText = "¡Sigue ahí!";
    } else {
        caja.style.backgroundColor = "#2196F3";
        caja.innerText = "Pasa el ratón aquí";
    }
}