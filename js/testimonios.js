/* TESTIMONIOS | Navegación entre opiniones y uso de medios locales. */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const tarjetas = Array.from(document.querySelectorAll(".card-extra"));
    if (tarjetas.length > 1) {
        const controles = document.createElement("div");
        controles.className = "controles-testimonios";
        const anterior = document.createElement("button");
        const siguiente = document.createElement("button");
        const estado = document.createElement("span");
        anterior.type = siguiente.type = "button";
        anterior.textContent = "Anterior";
        siguiente.textContent = "Siguiente";
        estado.setAttribute("aria-live", "polite");
        controles.append(anterior, estado, siguiente);
        const seccion = document.querySelector(".grid-tarjetas-extra");
        if (seccion) seccion.appendChild(controles);

        let actual = 0;
        function mostrar(indice) {
            actual = (indice + tarjetas.length) % tarjetas.length;
            tarjetas.forEach(function (tarjeta, i) {
                tarjeta.classList.toggle("testimonio-destacado", i === actual);
            });
            estado.textContent = "Testimonio " + (actual + 1) + " de " + tarjetas.length;
        }
        anterior.addEventListener("click", function () { mostrar(actual - 1); });
        siguiente.addEventListener("click", function () { mostrar(actual + 1); });
        mostrar(0);
    }

    document.querySelectorAll("video, audio").forEach(function (medio) {
        medio.controls = true;
        medio.preload = "metadata";
    });
});
