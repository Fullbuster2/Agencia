document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    const seccion = document.getElementById("articulos");
    if (!seccion) return;
    const articulos = Array.from(seccion.querySelectorAll("article"));
    const buscador = document.createElement("input");
    buscador.type = "search";
    buscador.id = "buscarArticulos";
    buscador.className = "buscador-articulos";
    buscador.placeholder = "Buscar artículos por tema...";
    buscador.setAttribute("aria-label", "Buscar artículos del blog");
    const contenedor = document.createElement("div");
    contenedor.className = "buscador-blog-contenedor";
    contenedor.appendChild(buscador);
    seccion.querySelector(".encabezado-seccion")?.insertAdjacentElement("afterend", contenedor);

    const aviso = document.createElement("p");
    aviso.className = "mensaje-estado";
    aviso.setAttribute("role", "status");
    contenedor.appendChild(aviso);

    buscador.addEventListener("input", function () {
        const texto = buscador.value.trim().toLocaleLowerCase("es");
        let visibles = 0;
        articulos.forEach(function (articulo) {
            const coincide = articulo.textContent.toLocaleLowerCase("es").includes(texto);
            articulo.hidden = !coincide;
            if (coincide) visibles += 1;
        });
        aviso.textContent = texto ? "Artículos encontrados: " + visibles : "Mostrando todos los artículos.";
    });

    document.querySelectorAll('a[href="#"]').forEach(function (enlace) {
        const texto = enlace.textContent.toLocaleLowerCase("es");
        if (texto.includes("seo") || texto.includes("buscadores")) enlace.href = "#articulo-seo";
        else if (texto.includes("redes") || texto.includes("contenido")) enlace.href = "#articulo-redes";
        else if (texto.includes("anuncio") || texto.includes("campaña")) enlace.href = "#articulo-anuncios";
        else if (texto.includes("web") || texto.includes("página")) enlace.href = "#articulo-web";
    });
});
