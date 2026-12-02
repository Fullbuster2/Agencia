/* CLIENTES  */
const CLAVE_COTIZACIONES_CLIENTES = "fosfeno_clientes_cotizaciones_v1";

function obtenerCotizacionesGuardadas() {
    try {
        const raw = localStorage.getItem(CLAVE_COTIZACIONES_CLIENTES);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function guardarCotizaciones(lista) {
    try {
        localStorage.setItem(CLAVE_COTIZACIONES_CLIENTES, JSON.stringify(lista));
    } catch (error) {
    }
}

function renderizarCotizacionesGuardadas() {
    const listaEl = document.getElementById("listaCotizacionesGuardadas");
    if (!listaEl) return;

    const registros = obtenerCotizacionesGuardadas();
    listaEl.innerHTML = "";

    if (registros.length === 0) {
        const vacio = document.createElement("li");
        vacio.textContent = "Aún no se han agregado cotizaciones o clientes nuevos en este navegador.";
        listaEl.appendChild(vacio);
        return;
    }

    registros.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent =
            item.empresa +
            " | Rubro: " +
            item.rubro +
            " | Plan: " +
            item.plan +
            " | Crecimiento/Cotización: " +
            item.resultado;
        listaEl.appendChild(li);
    });
}

function agregarFilaATabla(datos) {
    const tabla = document.getElementById("tablaClientes");
    const cuerpo = tabla ? tabla.querySelector("tbody") : null;
    if (!cuerpo) return false;

    const fila = cuerpo.insertRow();
    [datos.empresa, datos.rubro, datos.plan, datos.resultado].forEach(function (dato) {
        const celda = fila.insertCell();
        celda.textContent = dato;
    });
    return true;
}

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // 1. Restaurar cotizaciones/clientes guardados tanto en la tabla como en el listado visible
    const guardados = obtenerCotizacionesGuardadas();
    guardados.forEach(function (item) {
        agregarFilaATabla(item);
    });
    renderizarCotizacionesGuardadas();

    // 2. Filtro y exportación CSV de la tabla
    const tabla = document.getElementById("tablaClientes");
    if (tabla) {
        const herramientas = document.createElement("div");
        herramientas.className = "herramientas-tabla";
        herramientas.innerHTML =
            '<label for="buscarCliente">Buscar cliente</label>' +
            '<input id="buscarCliente" type="search" placeholder="Escribe una empresa o rubro">' +
            '<button type="button" id="exportarClientes" class="btn-dorado-extra">Descargar CSV</button>';
        tabla.insertAdjacentElement("beforebegin", herramientas);

        const buscador = herramientas.querySelector("#buscarCliente");
        buscador.addEventListener("input", function () {
            const termino = buscador.value.toLocaleLowerCase("es");
            tabla.querySelectorAll("tbody tr").forEach(function (fila) {
                fila.hidden = !fila.textContent.toLocaleLowerCase("es").includes(termino);
            });
        });

        herramientas.querySelector("#exportarClientes").addEventListener("click", function () {
            const filas = Array.from(tabla.querySelectorAll("tr"));
            const csv = filas.map(function (fila) {
                return Array.from(fila.children).map(function (celda) {
                    return '"' + celda.textContent.trim().replace(/"/g, '""') + '"';
                }).join(";");
            }).join("\n");
            const archivo = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
            const enlace = document.createElement("a");
            const url = URL.createObjectURL(archivo);
            enlace.href = url;
            enlace.download = "clientes-fosfeno.csv";
            document.body.appendChild(enlace);
            enlace.click();
            enlace.remove();
            URL.revokeObjectURL(url);
        });
    }

    // 3. Carrusel giratorio de hoteles
    const track = document.getElementById("carruselHoteles");
    if (track) {
        const slides = Array.from(track.children);
        const prevBtn = document.querySelector(".carrusel-btn.prev");
        const nextBtn = document.querySelector(".carrusel-btn.next");
        let index = 0;

        function visibleSlidesCount() {
            return window.innerWidth >= 768 ? 3 : 1;
        }

        function updateCarousel() {
            const visible = visibleSlidesCount();
            const maxIndex = Math.max(0, slides.length - visible);
            if (index > maxIndex) index = 0;
            if (index < 0) index = maxIndex;

            const shiftPercent = (100 / visible) * index;
            track.style.transform = "translateX(-" + shiftPercent + "%)";
        }

        function nextSlide() {
            const visible = visibleSlidesCount();
            const maxIndex = Math.max(0, slides.length - visible);
            index = index >= maxIndex ? 0 : index + 1;
            updateCarousel();
        }

        function prevSlide() {
            const visible = visibleSlidesCount();
            const maxIndex = Math.max(0, slides.length - visible);
            index = index <= 0 ? maxIndex : index - 1;
            updateCarousel();
        }

        nextBtn?.addEventListener("click", nextSlide);
        prevBtn?.addEventListener("click", prevSlide);
        window.addEventListener("resize", updateCarousel);
        updateCarousel();

        let timer = setInterval(nextSlide, 3000);
        const wrapper = track.closest(".carrusel-wrapper") || track.parentElement;
        wrapper?.addEventListener("mouseenter", function () {
            clearInterval(timer);
        });
        wrapper?.addEventListener("mouseleave", function () {
            timer = setInterval(nextSlide, 3000);
        });
    }
});

function registrarNuevoCliente() {
    "use strict";
    const tabla = document.getElementById("tablaClientes");
    const cuerpo = tabla ? tabla.querySelector("tbody") : null;
    if (!cuerpo) {
        window.alert("No se encontró el cuerpo de la tabla de clientes.");
        return;
    }

    let empresa = window.prompt("Nombre de la empresa o hotel cliente:");
    if (empresa === null) return;
    while (!empresa.trim()) {
        empresa = window.prompt("El nombre es obligatorio. Escribe el nombre de la empresa:");
        if (empresa === null) return;
    }

    const rubro = window.prompt("Rubro de la empresa:", "Hotelería") || "No especificado";
    const plan = window.prompt("Plan contratado o cotización:", "Plan Crecimiento") || "Por definir";
    const resultado = window.prompt("Crecimiento o monto cotizado:", "Pendiente de medición") || "Pendiente";

    const nuevoRegistro = {
        empresa: empresa.trim(),
        rubro: rubro.trim(),
        plan: plan.trim(),
        resultado: resultado.trim()
    };

    agregarFilaATabla(nuevoRegistro);

    const actualizados = obtenerCotizacionesGuardadas();
    actualizados.push(nuevoRegistro);
    guardarCotizaciones(actualizados);
    renderizarCotizacionesGuardadas();

    window.alert("Registro y cotización agregados y guardados en la página.");
}