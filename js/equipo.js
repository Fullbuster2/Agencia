/* EQUIPO | Ventana modal con ficha de cada integrante. */
const perfilesEquipo = [
    { nombre: "Valeria Paredes", cargo: "Directora Creativa & Branding", bio: "Especialista en identidad visual, dirección creativa y comunicación para marcas turísticas." },
    { nombre: "Camila Torres", cargo: "Especialista SEO & Contenidos", bio: "Trabaja en posicionamiento orgánico, redacción estratégica y contenidos orientados a buscadores." },
    { nombre: "José Roque", cargo: "Arquitecto Web & Analítica", bio: "Responsable de desarrollo frontend, estructura web y análisis de resultados digitales." }
];

function verPerfilMiembro(indice) {
    const perfil = perfilesEquipo[Number(indice)];
    const modal = document.getElementById("modalPerfil");
    if (!perfil || !modal) return;
    document.getElementById("modalTitulo").textContent = perfil.nombre;
    document.getElementById("modalCargo").textContent = perfil.cargo;
    document.getElementById("modalBio").textContent = perfil.bio;
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
    const cerrar = modal.querySelector("button");
    if (cerrar) cerrar.focus();
}

function cerrarModalPerfil() {
    const modal = document.getElementById("modalPerfil");
    if (!modal) return;
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("DOMContentLoaded", function () {
    const modal = document.getElementById("modalPerfil");
    if (!modal) return;
    modal.setAttribute("aria-hidden", "true");
    modal.addEventListener("click", function (evento) {
        if (evento.target === modal) cerrarModalPerfil();
    });
    document.addEventListener("keydown", function (evento) {
        if (evento.key === "Escape") cerrarModalPerfil();
    });
});
