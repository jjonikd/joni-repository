// Obtener elementos del DOM
const modal = document.getElementById("modal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModal = document.getElementsByClassName("close")[0];
const alumnoForm = document.getElementById("alumnoForm");
const datosAlumnoDiv = document.getElementById("datosAlumno");

// Abrir el modal cuando se hace clic en el botón
openModalBtn.onclick = function() {
    modal.style.display = "block";
}

// Cerrar el modal cuando se hace clic en la "X"
closeModal.onclick = function() {
    modal.style.display = "none";
}

// Cerrar el modal si se hace clic fuera del modal
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Evento para manejar el envío del formulario
alumnoForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Evitar que se recargue la página

    // Obtener valores de los inputs
    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const correo = document.getElementById("correo").value;

    // Crear el contenido a mostrar en el div de datos
    const datosHTML = `
        <h3>Datos del Alumno</h3>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Apellido:</strong> ${apellido}</p>
        <p><strong>Correo:</strong> ${correo}</p>
        <button id="borrarDatosBtn">Borrar Datos</button>
    `;

    // Imprimir los datos en el div
    datosAlumnoDiv.innerHTML = datosHTML;

    // Cerrar el modal
    modal.style.display = "none";

    // Limpiar el formulario
    alumnoForm.reset();

    // Agregar evento al botón "Borrar Datos"
    const borrarDatosBtn = document.getElementById("borrarDatosBtn");
    borrarDatosBtn.addEventListener("click", function() {
        datosAlumnoDiv.innerHTML = "";
    });
});

