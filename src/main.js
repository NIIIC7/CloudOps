
// CloudOps: navegación básica. La autenticación y las APIs cloud se configurarán después.

const links = document.querySelectorAll(".nav a");
const notice = document.getElementById("notice");
const login = document.getElementById("loginBtn");
const refresh = document.getElementById("refreshBtn");

// Navegación entre secciones
links.forEach(link => {
  link.addEventListener("click", event => {
    const target = link.getAttribute("href");

    if (target === "#") {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    } else if (target?.startsWith("#")) {
      const section = document.querySelector(target);

      if (section) {
        event.preventDefault();

        section.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    }

    links.forEach(item => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// Botón de inicio de sesión
login?.addEventListener("click", () => {
  if (notice) {
    notice.className = "notice info";

    notice.textContent =
      "Inicio de sesión aún no configurado. Primero publica CloudOps; después conectaremos Cognito/IAM Identity Center o Entra ID.";
  }
});

// Botón para actualizar recursos
refresh?.addEventListener("click", () => {
  if (notice) {
    notice.className = "notice info";

    notice.textContent =
      "La consulta de recursos cloud aún no está conectada. Se habilitará al configurar el backend y los permisos.";
  }
});
