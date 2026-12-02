/* REGISTRO | Validación de contraseña y campos del formulario. */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const formulario = document.querySelector(".registro form");
    if (!formulario) return;
    const password = document.getElementById("password");
    const confirmar = document.getElementById("confirmar");
    const estado = document.createElement("p");
    estado.className = "mensaje-estado";
    estado.setAttribute("role", "status");
    confirmar.insertAdjacentElement("afterend", estado);

    function revisarCoincidencia() {
        if (!confirmar.value) {
            estado.textContent = "";
            return;
        }
        const coincide = password.value === confirmar.value;
        estado.textContent = coincide ? "Las contraseñas coinciden." : "Las contraseñas todavía no coinciden.";
        estado.classList.toggle("estado-correcto", coincide);
        estado.classList.toggle("estado-error", !coincide);
    }
    password.addEventListener("input", revisarCoincidencia);
    confirmar.addEventListener("input", revisarCoincidencia);

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const acepta = document.getElementById("terminos").checked;
        if (nombre.length < 3) {
            window.alert("Escribe tu nombre completo.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            window.alert("Escribe un correo válido.");
            return;
        }
        if (password.value.length < 8) {
            window.alert("La contraseña debe contener al menos 8 caracteres.");
            password.focus();
            return;
        }
        if (password.value !== confirmar.value) {
            window.alert("Las contraseñas no coinciden.");
            confirmar.focus();
            return;
        }
        if (!acepta) {
            window.alert("Debes aceptar los términos y condiciones.");
            return;
        }
        if (!window.confirm("¿Confirmas la creación de este registro de demostración?")) return;
        window.alert("Validación completada. Esta web no crea cuentas reales ni guarda contraseñas; requiere un backend seguro para hacerlo.");
        formulario.reset();
        revisarCoincidencia();
    });

    // Ajusta los enlaces legales a las páginas que sí existen.
    formulario.querySelectorAll('a[href="#"]').forEach(function (enlace) {
        const texto = enlace.textContent.toLocaleLowerCase("es");
        enlace.href = texto.includes("privacidad") ? "terminos.html#privacidad" : "terminos.html";
    });
});
