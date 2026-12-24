// Tasto "Installa app": usa il prompt del browser, altrimenti spiega come fare.
(function () {
  if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) return;
  let ask = null;
  const b = document.createElement("button");
  b.className = "big";
  b.textContent = "📲 Installa l'app sul telefono";
  const help = document.createElement("p");
  help.className = "note"; help.hidden = true;
  help.textContent = /iphone|ipad|ipod/i.test(navigator.userAgent)
    ? "Su iPhone: apri in Safari, tocca Condividi e poi «Aggiungi alla schermata Home»."
    : "Apri il menu ⋮ del browser e tocca «Installa app» o «Aggiungi a schermata Home».";
  b.onclick = async () => {
    if (!ask) { help.hidden = false; return; }
    ask.prompt(); await ask.userChoice; ask = null;
  };
  addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); ask = e; });
  addEventListener("appinstalled", () => { b.remove(); help.remove(); });
  const base = renderHome;
  renderHome = function () { base(); view.append(b, help); };
  go("home");
})();
