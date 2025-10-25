// ==== BOTONES ====
const btnSi = document.querySelector('.btn-si');
const btnNo = document.querySelector('.btn-no');
const optionsContainer = document.getElementById('options-container');

// ----------------------------------------------------
// LÓGICA DE ESCAPE DEL BOTÓN "NO" (Mejorada con Rango y Animación)
// ----------------------------------------------------

// Define el rango de movimiento. Usaremos la caja de la propuesta (#cita-box)
// como referencia para que el botón no se vaya demasiado lejos.
const proposalBox = document.getElementById('cita-box');

// Función que calcula y aplica el nuevo movimiento aleatorio
const moveButton = () => {
    // Definimos un margen de seguridad interno para que no se pegue al borde.
    const safetyMargin = 10; 
    
    // Usaremos el tamaño del área donde está la pregunta (cita-box) 
    // como rango MÁXIMO de movimiento (por ejemplo, 600px de ancho y 500px de alto alrededor del centro).
    const maxRangeX = 600; 
    const maxRangeY = 500;
    
    // Obtener la posición del contenedor de la propuesta (punto central aproximado)
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Calcular límites de movimiento basados en el rango máximo y el tamaño del botón
    const btnWidth = btnNo.offsetWidth;
    const btnHeight = btnNo.offsetHeight;
    
    // Rango horizontal: [Centro - maxRangeX/2] a [Centro + maxRangeX/2]
    // Rango vertical: [Centro - maxRangeY/2] a [Centro + maxRangeY/2]
    
    // Generar una nueva posición aleatoria, asegurando que quede DENTRO
    // del área de la pantalla Y del rango definido.
    const minX = Math.max(safetyMargin, centerX - maxRangeX / 2);
    const maxX = Math.min(window.innerWidth - btnWidth - safetyMargin, centerX + maxRangeX / 2);
    
    const minY = Math.max(safetyMargin, centerY - maxRangeY / 2);
    const maxY = Math.min(window.innerHeight - btnHeight - safetyMargin, centerY + maxRangeY / 2);

    // Si los rangos son válidos, calcula la posición aleatoria
    if (maxX > minX && maxY > minY) {
        const newX = Math.random() * (maxX - minX) + minX;
        const newY = Math.random() * (maxY - minY) + minY;

        btnNo.style.position = 'absolute';
        btnNo.style.left = `${newX}px`;
        btnNo.style.top = `${newY}px`;
    } else {
         // Si el rango es demasiado pequeño (ej. móvil pequeño), lo centra
         btnNo.style.left = `${centerX - btnWidth / 2}px`;
         btnNo.style.top = `${centerY - btnHeight / 2}px`;
    }
};

// Detección de Dispositivo Táctil
const isTouchDevice = () => {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
};

// Aplicar la animación de desplazamiento (CSS)
// Esto debe ir ANTES de aplicar los eventos para que la animación se aplique inmediatamente.
btnNo.style.transition = 'left 0.25s ease-out, top 0.25s ease-out'; // Animación de desplazamiento suave

// Aplicar el evento basado en el dispositivo
if (isTouchDevice()) {
    // Si es teléfono (dispositivo táctil), el botón se mueve al hacer click.
    btnNo.addEventListener('click', moveButton);
} else {
    // Si es PC/Laptop (dispositivo de escritorio), el botón se mueve al pasar el mouse por encima.
    btnNo.addEventListener('mouseover', moveButton);
}

// ----------------------------------------------------

// === BOTÓN "SÍ" QUE MUESTRA OPCIONES ===
btnSi.addEventListener('click', () => {
    optionsContainer.style.display = 'flex';
    optionsContainer.classList.add('show');
});