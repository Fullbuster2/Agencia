/* LIBRO DE RECLAMACIONES | Validación y ticket visual de demostración. */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const formulario = document.getElementById("formReclamos");
    if (!formulario) return;
    const documento = document.getElementById("recDocumento");
    const detalle = document.getElementById("recDetalle");
    const estado = document.createElement("div");
    estado.className = "mensaje-estado mensaje-reclamo";
    estado.setAttribute("role", "status");
    formulario.appendChild(estado);

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const nombre = document.getElementById("recNombre").value.trim();
        const numero = documento.value.trim();
        const tipo = document.getElementById("recTipo").value;
        const descripcion = detalle.value.trim();

        if (nombre.length < 3) {
            window.alert("Ingresa tus nombres y apellidos.");
            document.getElementById("recNombre").focus();
            return;
        }
        if (!/^\d{8}$/.test(numero) && !/^\d{11}$/.test(numero)) {
            window.alert("El documento debe contener 8 dígitos (DNI) u 11 dígitos (RUC).");
            documento.focus();
            return;
        }
        if (descripcion.length < 15) {
            window.alert("Describe el reclamo o queja con al menos 15 caracteres.");
            detalle.focus();
            return;
        }
        if (!window.confirm("¿Confirmas el registro de este " + tipo.toLowerCase() + "?")) return;

        const codigo = "FOS-" + new Date().getFullYear() + "-" + Math.floor(100000 + Math.random() * 900000);
        estado.textContent = "Registro de demostración preparado. Código: " + codigo + ". Tipo: " + tipo + ". Este código no se envía a una entidad ni se registra en un sistema externo.";
        window.alert("Se validó el formulario. Código referencial: " + codigo + ". Para un libro de reclamaciones oficial se necesita integración y almacenamiento seguro.");
        formulario.reset();
    });
});
