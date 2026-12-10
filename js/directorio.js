const joelSections = new Set(["#inicio", "#contenido", "#nombre", "#proyectos", "#habilidades", "#formacion", "#contacto"]);

function followJoelBookmark() {
  if (joelSections.has(location.hash)) {
    location.replace(`joel/${location.search}${location.hash}`);
  }
}

followJoelBookmark();
window.addEventListener("hashchange", followJoelBookmark);
