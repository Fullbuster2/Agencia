/* NOSOTROS | Interacciones accesibles para historia y cifras. */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const historia = document.querySelector(".seccion-historia");
    if (historia) {
        const items = Array.from(historia.querySelectorAll(".historia-item"));
        items.forEach(function (item, indice) {
            item.setAttribute("tabindex", "0");
            item.setAttribute("aria-label", "Etapa " + (indice + 1) + ": " + (item.querySelector(".anio")?.textContent || "Historia de Fosfeno"));
        });
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "btn-dorado-extra boton-historia";
        boton.textContent = "Resaltar recorrido de la agencia";
        boton.setAttribute("aria-pressed", "false");
        historia.querySelector(".container")?.insertAdjacentElement("afterbegin", boton);
        boton.addEventListener("click", function () {
            const activo = boton.getAttribute("aria-pressed") !== "true";
            boton.setAttribute("aria-pressed", String(activo));
            boton.textContent = activo ? "Quitar resaltado" : "Resaltar recorrido de la agencia";
            items.forEach(function (item, indice) {
                item.classList.toggle("historia-resaltada", activo && indice === items.length - 1);
            });
        });
    }

    // Conteo visual sencillo a partir de los valores de texto existentes.
    document.querySelectorAll(".estadistica .numero").forEach(function (numero) {
        numero.title = "Indicador informativo presentado por la agencia";
    });
});
