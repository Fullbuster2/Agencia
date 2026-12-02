/* CONTACTO | Valida y muestra un resumen local; no envía datos a un servidor. */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const formulario = document.getElementById("formularioContacto");
    if (!formulario) return;

    const estado = document.createElement("div");
    estado.className = "mensaje-estado";
    estado.setAttribute("role", "status");
    formulario.appendChild(estado);

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();
        const politicas = document.getElementById("politicas");

        if (nombre.length < 2) {
            window.alert("Ingresa un nombre de al menos 2 caracteres.");
            document.getElementById("nombre").focus();
            return;
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            window.alert("Ingresa un correo electrónico válido.");
            document.getElementById("email").focus();
            return;
        }
        if (mensaje.length < 10) {
            window.alert("Describe tu proyecto con al menos 10 caracteres.");
            document.getElementById("mensaje").focus();
            return;
        }
        if (politicas && !politicas.checked) {
            window.alert("Debes aceptar las políticas para continuar.");
            return;
        }
        const confirmar = window.confirm("¿Confirmas que los datos ingresados son correctos?");
        if (!confirmar) return;

        estado.textContent = "Validación completada para " + nombre + ". Este proyecto es frontend y no cuenta con un servidor para recibir la solicitud.";
        window.alert("Formulario validado. Para una entrega real, debe conectarse a un backend o servicio de correo.");
        formulario.reset();
    });
});
