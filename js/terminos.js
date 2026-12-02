/* TÉRMINOS | Confirmación informativa y navegación a registro. */
function aceptarTerminos() {
    const confirma = window.confirm("¿Has leído los términos y la política de privacidad de Fosfeno Marketing?");
    if (confirma) {
        window.alert("Gracias por confirmar la lectura. Serás dirigido al formulario de registro.");
        window.location.assign("registrate.html");
    } else {
        window.alert("Puedes revisar nuevamente los términos antes de continuar.");
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const boton = document.querySelector(".btn-dorado-extra[onclick*='aceptarTerminos']");
    if (boton) boton.setAttribute("aria-label", "Confirmar lectura de términos y continuar al registro");
});
