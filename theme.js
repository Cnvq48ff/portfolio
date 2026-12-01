// Aplica el tema guardado antes de pintar la página (evita el parpadeo de colores)
try { if (localStorage.getItem("tema") === "azul") document.documentElement.dataset.theme = "azul"; } catch (e) {}
