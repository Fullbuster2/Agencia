/* RECOMENDACIONES | Botones para guardar tips localmente en esta sesión. */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const tarjetas = Array.from(document.querySelectorAll(".porque-item, .testimonio"));
    const guardados = new Set();
    tarjetas.forEach(function (tarjeta, indice) {
        const titulo = tarjeta.querySelector("h3, h4")?.textContent.trim() || ("Recomendación " + (indice + 1));
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "btn-guardar-tip";
        boton.textContent = "Guardar recomendación";
        boton.setAttribute("aria-pressed", "false");
        tarjeta.appendChild(boton);
        boton.addEventListener("click", function () {
            if (guardados.has(titulo)) {
                guardados.delete(titulo);
                boton.textContent = "Guardar recomendación";
                boton.setAttribute("aria-pressed", "false");
            } else {
                guardados.add(titulo);
                boton.textContent = "Guardada ✓";
                boton.setAttribute("aria-pressed", "true");
            }
            let resumen = document.getElementById("resumenGuardados");
            if (!resumen) {
                resumen = document.createElement("p");
                resumen.id = "resumenGuardados";
                resumen.className = "mensaje-estado";
                tarjeta.parentElement.insertAdjacentElement("beforebegin", resumen);
            }
            resumen.textContent = "Recomendaciones guardadas en esta página: " + guardados.size;
        });
    });
});
