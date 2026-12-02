/* ==========================================================
   INDEX | Validación del formulario y demostración JS.
   ========================================================== */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const formulario = document.getElementById("formularioContacto");
    const tarjeta = document.querySelector(".formulario-card") || (formulario ? formulario.parentElement : null);
    if (!formulario) return;

    const salida = document.createElement("div");
    salida.id = "estadoFormularioInicio";
    salida.className = "mensaje-estado";
    salida.setAttribute("role", "status");
    formulario.insertAdjacentElement("afterend", salida);

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();
        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const servicio = document.getElementById("servicios").value;
        const presupuesto = document.getElementById("presupuesto").value;

        if (!nombre || !correo) {
            window.alert("Completa tu nombre y correo electrónico.");
            return;
        }
        if (!correo.includes("@") || !correo.includes(".")) {
            window.alert("Escribe un correo electrónico válido.");
            return;
        }
        if (!window.confirm("¿Confirmas la solicitud de información para " + nombre + "?")) return;

        // El formulario es una demostración frontend; no existe servidor conectado.
        salida.textContent = "Solicitud revisada correctamente. Gracias, " + nombre +
            ". Servicio: " + (servicio || "Por definir") +
            ". Presupuesto: " + (presupuesto || "Por definir") +
            ". Para enviar la solicitud real, utiliza los canales de contacto de la agencia.";
        formulario.reset();
        window.alert("¡Gracias, " + nombre + "! La validación del formulario terminó correctamente.");
    });

    if (tarjeta && !document.getElementById("btnDemoNegocio")) {
        const boton = document.createElement("button");
        boton.id = "btnDemoNegocio";
        boton.type = "button";
        boton.className = "btn-dorado-extra boton-demo-js";
        boton.textContent = "Probar procesamiento con JavaScript";
        boton.addEventListener("click", ejecutarProcesamientoNegocio);
        tarjeta.appendChild(boton);

        const resultado = document.createElement("pre");
        resultado.id = "resultadoProcesamiento";
        resultado.className = "resultado-js";
        resultado.setAttribute("aria-live", "polite");
        tarjeta.appendChild(resultado);
    }
});
