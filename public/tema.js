// Aplica el tema antes de pintar, para que no parpadee
(function () {
  var t;
  try { t = localStorage.getItem("tema"); } catch { /* navegación privada */ }
  document.documentElement.dataset.tema = t === "claro" ? "claro" : "oscuro";
})();
