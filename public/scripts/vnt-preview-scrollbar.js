// Este estilo es visual: nunca cambia enlaces, permisos ni el desplazamiento.
if (window.parent !== window) {
  window.addEventListener("message", (event) => {
    if (
      event.origin === "https://vntagencia.com" &&
      event.source === window.parent &&
      event.data === "vnt:preview:discreet-scrollbar"
    ) {
      document.documentElement.setAttribute("data-vnt-preview", "");
    }
  });
}
