/* SERVICIOS | Acordeón de preguntas y diálogo de casos de éxito. */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const preguntas = Array.from(document.querySelectorAll(".faq-preguntas h3"));
    preguntas.forEach(function (pregunta, indice) {
        const respuestaTexto = [
            "La duración depende de los objetivos, el presupuesto, el mercado y los resultados observados durante la optimización.",
            "Los resultados se revisan mediante indicadores como visitas, consultas, conversiones y costo por resultado. No se garantizan cifras específicas.",
            "La inversión se define de acuerdo con el alcance, los canales, la competencia y el mercado que se desea alcanzar."
        ][indice] || "Para conocer más detalles, comunícate con el equipo de Fosfeno Marketing.";
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "pregunta-servicio";
        boton.textContent = pregunta.textContent;
        boton.setAttribute("aria-expanded", "false");
        const respuesta = document.createElement("p");
        respuesta.className = "respuesta-servicio";
        respuesta.textContent = respuestaTexto;
        respuesta.hidden = true;
        pregunta.textContent = "";
        pregunta.appendChild(boton);
        pregunta.insertAdjacentElement("afterend", respuesta);
        boton.addEventListener("click", function () {
            const abierto = boton.getAttribute("aria-expanded") !== "true";
            boton.setAttribute("aria-expanded", String(abierto));
            respuesta.hidden = !abierto;
        });
    });

    document.querySelectorAll('a[href="#"]').forEach(function (enlace) {
        const texto = enlace.textContent.trim().toLocaleLowerCase("es");
        if (texto === "blog") enlace.href = "blog.html";
        if (texto.includes("política")) enlace.href = "terminos.html#privacidad";
        if (texto.includes("publicidad") || texto.includes("seo") || texto.includes("diseño web") || texto.includes("marketing")) enlace.href = "#servicios";
    });
});
