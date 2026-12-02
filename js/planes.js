/* PLANES | Interacción de selección de planes y cotizador. */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const tarjetas = Array.from(document.querySelectorAll(".plan-card"));
    tarjetas.forEach(function (tarjeta, indice) {
        const enlace = tarjeta.querySelector(".boton-plan");
        if (enlace) {
            enlace.addEventListener("click", function () {
                tarjeta.classList.add("plan-seleccionado");
                tarjetas.filter(function (otra) { return otra !== tarjeta; }).forEach(function (otra) {
                    otra.classList.remove("plan-seleccionado");
                });
            });
        }
        tarjeta.setAttribute("data-indice-plan", String(indice + 1));
    });

    const cta = document.querySelector(".planes-cta");
    if (cta && !document.getElementById("btnCotizarInteractivo")) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.id = "btnCotizarInteractivo";
        boton.className = "boton-oscuro boton-cotizador-js";
        boton.textContent = "Abrir cotizador interactivo";
        boton.addEventListener("click", ejecutarCotizadorInteractivo);
        cta.appendChild(boton);
        const resultado = document.createElement("pre");
        resultado.id = "resultadoCotizacion";
        resultado.className = "resultado-js";
        resultado.setAttribute("aria-live", "polite");
        cta.appendChild(resultado);
    }

    // Solo una pregunta frecuente queda abierta a la vez.
    const preguntas = document.querySelectorAll(".preguntas-planes details");
    preguntas.forEach(function (detalle) {
        detalle.addEventListener("toggle", function () {
            if (detalle.open) {
                preguntas.forEach(function (otro) {
                    if (otro !== detalle) otro.open = false;
                });
            }
        });
    });
});
