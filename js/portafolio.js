/* PORTAFOLIO | Filtros nativos y ventanas emergentes de cada caso. */
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const contenedor = document.querySelector(".proyectos-grid");
    if (!contenedor) return;
    const tarjetas = Array.from(contenedor.querySelectorAll(".proyecto-card"));
    if (!tarjetas.length) return;

    const filtros = document.createElement("div");
    filtros.className = "filtros-portafolio";
    filtros.setAttribute("aria-label", "Filtrar proyectos por categoría");
    ["Todos", "Presencia digital", "Contenido", "Campañas", "SEO"].forEach(function (categoria) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = categoria;
        boton.className = categoria === "Todos" ? "filtro-activo" : "";
        boton.addEventListener("click", function () {
            filtros.querySelectorAll("button").forEach(function (item) { item.classList.remove("filtro-activo"); });
            boton.classList.add("filtro-activo");
            const clave = categoria.toLocaleLowerCase("es");
            tarjetas.forEach(function (tarjeta) {
                const etiqueta = tarjeta.querySelector(".proyecto-info > span");
                const texto = etiqueta ? etiqueta.textContent.toLocaleLowerCase("es") : "";
                tarjeta.hidden = categoria !== "Todos" && !texto.includes(clave);
            });
        });
        filtros.appendChild(boton);
    });
    contenedor.insertAdjacentElement("beforebegin", filtros);

    const capa = document.createElement("div");
    capa.className = "modal-proyecto-capa";
    capa.hidden = true;
    capa.innerHTML = '<section class="modal-proyecto" role="dialog" aria-modal="true" aria-labelledby="tituloProyecto"><button type="button" class="modal-proyecto-cerrar" aria-label="Cerrar">×</button><h2 id="tituloProyecto"></h2><p id="detalleProyecto"></p><a href="contacto.html" class="ayuda-enlace">Consultar un proyecto similar</a></section>';
    document.body.appendChild(capa);

    function cerrar() { capa.hidden = true; }
    capa.querySelector(".modal-proyecto-cerrar").addEventListener("click", cerrar);
    capa.addEventListener("click", function (evento) { if (evento.target === capa) cerrar(); });
    document.addEventListener("keydown", function (evento) { if (evento.key === "Escape") cerrar(); });

    tarjetas.forEach(function (tarjeta) {
        const titulo = tarjeta.querySelector("h3");
        const descripcion = tarjeta.querySelector("p");
        const enlace = tarjeta.querySelector("a[href='#']");
        if (enlace) {
            enlace.addEventListener("click", function (evento) {
                evento.preventDefault();
                capa.querySelector("#tituloProyecto").textContent = titulo ? titulo.textContent : "Caso de portafolio";
                capa.querySelector("#detalleProyecto").textContent = descripcion ? descripcion.textContent : "Caso demostrativo del portafolio de Fosfeno Marketing.";
                capa.hidden = false;
                capa.querySelector(".modal-proyecto-cerrar").focus();
            });
        }
    });
});
