/* ==========================================================
   FOSFENO MARKETING | scriptGlobal.js
   Funciones compartidas: navegación, accesibilidad, ayuda,
   propiedades de navegación y cotizador interactivo.
   JavaScript nativo: no requiere frameworks ni CDN.
   ========================================================== */
(function () {
    "use strict";

    function iniciarNavegacion() {
        const nav = document.querySelector(".navegacion");
        const menu = document.getElementById("menuToggle");
        const lista = document.querySelector(".listanavegar");

        // Si la plantilla de una página no tiene el botón, se crea aquí.
        if (nav && lista && !menu) {
            const boton = document.createElement("button");
            boton.id = "menuToggle";
            boton.type = "button";
            boton.className = "menu-hamburguesa";
            boton.setAttribute("aria-label", "Abrir menú de navegación");
            boton.setAttribute("aria-expanded", "false");
            boton.innerHTML = "<span></span><span></span><span></span>";
            lista.insertAdjacentElement("afterend", boton);
            conectarBotonMenu(boton, lista);
        } else if (menu && lista) {
            conectarBotonMenu(menu, lista);
        }

        if (lista) {
            conectarDesplegables(lista);
        }

        // Propiedades de navegación y detección de página actual.
        const archivoActual = decodeURIComponent(window.location.pathname.split("/").pop() || "index.html");
        document.querySelectorAll(".listanavegar a").forEach(function (enlace) {
            const destino = (enlace.getAttribute("href") || "").split("#")[0];
            if (destino === archivoActual) {
                enlace.classList.add("activo");
                enlace.setAttribute("aria-current", "page");
                const grupoActivo = enlace.closest(".nav-grupo");
                if (grupoActivo) grupoActivo.classList.add("grupo-activo");
            } else {
                enlace.classList.remove("activo");
                enlace.removeAttribute("aria-current");
            }
            enlace.addEventListener("click", function () {
                cerrarMenu();
            });
        });

        // Indica en el pie la página abierta y la ruta del navegador.
        const footerBottom = document.querySelector(".footer-bottom");
        if (footerBottom && !footerBottom.querySelector(".estado-navegacion")) {
            const estado = document.createElement("small");
            estado.className = "estado-navegacion";
            estado.textContent = "Página actual: " + archivoActual + " | Ruta: " + window.location.pathname;
            footerBottom.appendChild(estado);
        }

        // Botón para regresar al inicio de la página.
        if (!document.querySelector(".btn-volver-arriba")) {
            const arriba = document.createElement("button");
            arriba.type = "button";
            arriba.className = "btn-volver-arriba";
            arriba.textContent = "↑";
            arriba.setAttribute("aria-label", "Volver al inicio de la página");
            arriba.title = "Volver arriba";
            document.body.appendChild(arriba);
            arriba.addEventListener("click", function () {
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
            window.addEventListener("scroll", function () {
                arriba.classList.toggle("visible", window.scrollY > 360);
            }, { passive: true });
        }

        // Cierra los submenús al pulsar fuera de la navegación o usar Escape.
        document.addEventListener("click", function (evento) {
            if (nav && !nav.contains(evento.target)) cerrarDesplegables(lista);
        });
        document.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape") {
                cerrarDesplegables(lista);
                cerrarMenu();
            }
        });

        crearAyudaFlotante();
    }

    function conectarDesplegables(lista) {
        const grupos = lista.querySelectorAll(".nav-grupo");

        grupos.forEach(function (grupo) {
            const boton = grupo.querySelector(":scope > .nav-desplegable");
            const submenu = grupo.querySelector(":scope > .submenu");
            if (!boton || !submenu) return;

            boton.addEventListener("click", function () {
                const seAbrira = !grupo.classList.contains("desplegable-abierto");
                cerrarDesplegables(lista);
                if (seAbrira) {
                    grupo.classList.add("desplegable-abierto");
                    boton.setAttribute("aria-expanded", "true");
                }
            });

            boton.addEventListener("keydown", function (evento) {
                if (evento.key === "ArrowDown") {
                    evento.preventDefault();
                    grupo.classList.add("desplegable-abierto");
                    boton.setAttribute("aria-expanded", "true");
                    const primerEnlace = submenu.querySelector("a");
                    if (primerEnlace) primerEnlace.focus();
                }
            });
        });
    }

    function cerrarDesplegables(lista) {
        if (!lista) return;
        lista.querySelectorAll(".nav-grupo").forEach(function (grupo) {
            grupo.classList.remove("desplegable-abierto");
            const boton = grupo.querySelector(":scope > .nav-desplegable");
            if (boton) boton.setAttribute("aria-expanded", "false");
        });
    }

    function conectarBotonMenu(boton, lista) {
        boton.setAttribute("aria-controls", "menuPrincipal");
        boton.setAttribute("aria-expanded", "false");
        if (!lista.id) lista.id = "menuPrincipal";
        // Es un botón HTML nativo: Enter y Espacio ya activan su evento click.
        boton.addEventListener("click", function () {
            alternarMenu(boton, lista);
        });
    }

    function alternarMenu(boton, lista) {
        const abierto = lista.classList.toggle("menu-abierto");
        boton.classList.toggle("active", abierto);
        boton.setAttribute("aria-expanded", String(abierto));
        boton.setAttribute("aria-label", abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    }

    function cerrarMenu() {
        const lista = document.querySelector(".listanavegar");
        const boton = document.getElementById("menuToggle");
        if (lista) {
            lista.classList.remove("menu-abierto");
            cerrarDesplegables(lista);
        }
        if (boton) {
            boton.classList.remove("active");
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-label", "Abrir menú de navegación");
        }
    }

    function crearAyudaFlotante() {
        if (document.querySelector(".ayuda-flotante")) return;

        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "ayuda-flotante";
        boton.textContent = "¿Ayuda?";
        boton.setAttribute("aria-haspopup", "dialog");
        boton.setAttribute("aria-expanded", "false");

        const capa = document.createElement("div");
        capa.className = "ayuda-capa";
        capa.hidden = true;
        capa.innerHTML = [
            '<section class="ayuda-dialogo" role="dialog" aria-modal="true" aria-labelledby="tituloAyuda">',
            '<button type="button" class="ayuda-cerrar" aria-label="Cerrar ventana">×</button>',
            '<h2 id="tituloAyuda">¿Cómo podemos ayudarte?</h2>',
            '<p>Escríbenos para conocer nuestros servicios de marketing para hoteles y empresas turísticas.</p>',
            '<a class="ayuda-enlace" href="contacto.html">Ir a la página de contacto</a>',
            '</section>'
        ].join("");

        document.body.appendChild(boton);
        document.body.appendChild(capa);

        function cerrar() {
            capa.hidden = true;
            boton.setAttribute("aria-expanded", "false");
            boton.focus();
        }
        boton.addEventListener("click", function () {
            capa.hidden = false;
            boton.setAttribute("aria-expanded", "true");
            const cerrarBtn = capa.querySelector(".ayuda-cerrar");
            if (cerrarBtn) cerrarBtn.focus();
        });
        capa.querySelector(".ayuda-cerrar").addEventListener("click", cerrar);
        capa.addEventListener("click", function (evento) {
            if (evento.target === capa) cerrar();
        });
        document.addEventListener("keydown", function (evento) {
            if (evento.key === "Escape" && !capa.hidden) cerrar();
        });
    }

    document.addEventListener("DOMContentLoaded", iniciarNavegacion);
})();

/* Cotizador solicitado como demostración de JavaScript:
   variables, constantes, arreglos 1D/2D, operadores,
   if/else anidado, switch, for, forEach, while, prompt,
   confirm, alert y salida por el navegador. */
function ejecutarCotizadorInteractivo() {
    "use strict";
    const deseaCotizar = window.confirm("¿Deseas calcular una cotización de Fosfeno Marketing?");
    if (!deseaCotizar) {
        window.alert("Cotización cancelada. Puedes volver a intentarlo cuando quieras.");
        return;
    }

    let empresa = window.prompt("Escribe el nombre de tu empresa:", "Mi empresa turística");
    if (empresa === null) return;
    empresa = empresa.trim() || "Cliente invitado";

    // Arreglo unidimensional.
    const beneficios = ["Diagnóstico inicial", "Plan de trabajo", "Seguimiento de resultados"];

    // Arreglo bidimensional: [nombre del plan, precio mensual en soles].
    const matrizPlanes = [
        ["Presencia", 350],
        ["Crecimiento", 650],
        ["Integral", 1200]
    ];

    let opcion = window.prompt(
        "Selecciona el plan:\n1. Presencia - S/ 350 al mes\n2. Crecimiento - S/ 650 al mes\n3. Integral - S/ 1200 al mes",
        "1"
    );
    if (opcion === null) return;

    // while: vuelve a solicitar una opción cuando no es válida.
    while (!["1", "2", "3"].includes(opcion.trim())) {
        opcion = window.prompt("Opción incorrecta. Escribe 1, 2 o 3:", "1");
        if (opcion === null) return;
    }

    let indicePlan;
    switch (opcion.trim()) {
        case "1": indicePlan = 0; break;
        case "2": indicePlan = 1; break;
        case "3": indicePlan = 2; break;
        default: indicePlan = 0;
    }

    const nombrePlan = matrizPlanes[indicePlan][0];
    const precioMensual = Number(matrizPlanes[indicePlan][1]);

    let mesesTexto = window.prompt("¿Cuántos meses deseas contratar? (1 a 24)", "3");
    if (mesesTexto === null) return;
    let meses = Number(mesesTexto);
    while (!Number.isInteger(meses) || meses < 1 || meses > 24) {
        mesesTexto = window.prompt("Ingresa un número entero entre 1 y 24:", "3");
        if (mesesTexto === null) return;
        meses = Number(mesesTexto);
    }

    const subtotal = precioMensual * meses; // operador aritmético.
    let porcentajeDescuento = 0;
    const clienteFrecuente = window.confirm("¿La empresa ya es cliente de Fosfeno?");

    // Decisión doble y anidada con operadores lógicos.
    if (clienteFrecuente && meses >= 3) {
        if (precioMensual >= 650) {
            porcentajeDescuento = 0.15;
        } else {
            porcentajeDescuento = 0.05;
        }
    } else if (meses >= 6 || precioMensual >= 1200) {
        porcentajeDescuento = 0.05;
    } else {
        porcentajeDescuento = 0;
    }

    const descuento = subtotal * porcentajeDescuento;
    const total = subtotal - descuento;

    // for: recorre el arreglo de beneficios.
    let beneficiosEnTexto = "";
    for (let i = 0; i < beneficios.length; i += 1) {
        beneficiosEnTexto += "- " + beneficios[i] + "\n";
    }

    // forEach: muestra también la matriz de opciones.
    let resumenPlanes = "";
    matrizPlanes.forEach(function (fila, indice) {
        resumenPlanes += (indice + 1) + ". " + fila[0] + ": S/ " + fila[1] + "\n";
    });

    const resultado = "COTIZACIÓN REFERENCIAL\n" +
        "Empresa: " + empresa + "\n" +
        "Plan: " + nombrePlan + "\n" +
        "Meses: " + meses + "\n" +
        "Subtotal: S/ " + subtotal.toFixed(2) + "\n" +
        "Descuento: S/ " + descuento.toFixed(2) + "\n" +
        "Total: S/ " + total.toFixed(2) + "\n\n" +
        "Beneficios:\n" + beneficiosEnTexto +
        "\nPlanes disponibles:\n" + resumenPlanes;

    window.alert(resultado);
    const salida = document.getElementById("resultadoCotizacion");
    if (salida) salida.textContent = resultado;
}

/* Ejercicio complementario de secuencia de operaciones para la portada. */
function ejecutarProcesamientoNegocio() {
    const continuar = window.confirm("¿Deseas ejecutar el ejemplo de procesamiento del negocio?");
    if (!continuar) return;

    let nombre = window.prompt("Ingresa tu nombre:", "Cliente");
    if (nombre === null) return;
    nombre = nombre.trim() || "Cliente invitado";

    const servicios = ["Diseño web", "SEO", "Publicidad digital", "Contenido para redes"];
    const tablaPrecios = [
        ["Diseño web", 900],
        ["SEO", 500],
        ["Publicidad digital", 700],
        ["Contenido para redes", 400]
    ];

    let opcion = window.prompt("Elige un servicio:\n1. Diseño web\n2. SEO\n3. Publicidad digital\n4. Contenido para redes", "1");
    if (opcion === null) return;
    let precio = 0;
    let servicioElegido = "";

    switch (opcion) {
        case "1": servicioElegido = tablaPrecios[0][0]; precio = tablaPrecios[0][1]; break;
        case "2": servicioElegido = tablaPrecios[1][0]; precio = tablaPrecios[1][1]; break;
        case "3": servicioElegido = tablaPrecios[2][0]; precio = tablaPrecios[2][1]; break;
        case "4": servicioElegido = tablaPrecios[3][0]; precio = tablaPrecios[3][1]; break;
        default:
            window.alert("Opción no válida. Se utilizará Diseño web como ejemplo.");
            servicioElegido = tablaPrecios[0][0];
            precio = tablaPrecios[0][1];
    }

    let lista = "";
    servicios.forEach(function (servicio, indice) {
        lista += (indice + 1) + ". " + servicio + "\n";
    });

    const aplicaImpuesto = window.confirm("¿Deseas agregar IGV (18%) al ejemplo?");
    const igv = aplicaImpuesto ? precio * 0.18 : 0;
    const total = precio + igv;
    let clasificacion;
    if (total >= 1000) {
        clasificacion = "Proyecto de inversión alta";
    } else if (total >= 500) {
        clasificacion = "Proyecto de inversión media";
    } else {
        clasificacion = "Proyecto de inversión inicial";
    }

    const reporte = "REPORTE DE PROCESAMIENTO\nCliente: " + nombre +
        "\nServicio: " + servicioElegido + "\nSubtotal: S/ " + precio.toFixed(2) +
        "\nIGV: S/ " + igv.toFixed(2) + "\nTotal: S/ " + total.toFixed(2) +
        "\nClasificación: " + clasificacion + "\n\nServicios disponibles:\n" + lista;
    window.alert(reporte);
    const salida = document.getElementById("resultadoProcesamiento");
    if (salida) salida.textContent = reporte;
}
