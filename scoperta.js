// Coppie che si confondono, mappa e storia della Corea.
(function () {
  const G = "가 카 까|다 타 따|바 파 빠|자 차 짜|사 싸|어 오|으 우|달 탈 딸|불 풀 뿔|자다 차다 짜다|방 빵|살 쌀|거기 고기|글 굴".split("|").map((g) => g.split(" "));
  // nome|hangul|longitudine|latitudine|descrizione
  const C = `Seoul|서울|126.98|37.57|Capitale della Corea del Sud, attraversata dal fiume Han.
Incheon|인천|126.55|37.46|Grande porto e sede del principale aeroporto internazionale.
Gangneung|강릉|128.9|37.75|Città sulla costa orientale, nota per il mare e il caffè.
Daejeon|대전|127.38|36.35|Polo della ricerca scientifica nel centro del paese.
Jeonju|전주|127.15|35.82|Famosa per il bibimbap e il villaggio di case tradizionali.
Daegu|대구|128.6|35.87|Grande città dell'entroterra, con estati molto calde.
Gyeongju|경주|129.3|35.9|Antica capitale del regno di Silla.
Busan|부산|129.05|35.18|Seconda città e principale porto del paese.
Gwangju|광주|126.85|35.16|Simbolo del movimento democratico del 1980.
Jeju|제주|126.53|33.45|Isola vulcanica con il monte Hallasan.
Pyongyang|평양|125.75|39.03|Capitale della Corea del Nord.`.split("\n").map((r) => r.split("|"));
  // periodo|nome|hangul|testo
  const H = `2333 a.C. (leggenda)|Gojoseon|고조선|Il primo regno coreano, fondato secondo il mito da Dangun.
I sec. a.C. – 668|Tre Regni|삼국 시대|Goguryeo, Baekje e Silla si contendono la penisola.
668 – 935|Silla unificato|통일 신라|Silla domina gran parte della penisola; a nord sorge Balhae. Fiorisce il buddhismo.
918 – 1392|Goryeo|고려|Da questo nome deriva «Corea». Celebri il celadon e la stampa a caratteri mobili.
1392 – 1897|Joseon|조선|Lunga dinastia di impronta confuciana, con capitale a Seoul.
1443 – 1446|Nascita dell'hangul|한글|Re Sejong crea il nuovo alfabeto e lo promulga.
1592 – 1598|Guerra Imjin|임진왜란|Invasioni giapponesi; l'ammiraglio Yi Sun-sin vince in mare.
1897 – 1910|Impero coreano|대한제국|Il paese si proclama impero mentre crescono le pressioni straniere.
1910 – 1945|Dominio giapponese|일제 강점기|Occupazione coloniale; il 1º marzo 1919 nasce un grande movimento per l'indipendenza.
1945 – 1948|Liberazione e divisione|광복과 분단|Fine dell'occupazione; nascono due stati, a Sud e a Nord.
1950 – 1953|Guerra di Corea|한국 전쟁|Conflitto devastante, fermato da un armistizio e non da un trattato di pace.
1960 – oggi (Sud)|Sviluppo e democrazia|민주화|Rapida industrializzazione, svolta democratica nel 1987, onda culturale coreana.`.split("\n").map((r) => r.split("|"));
  const $v = (s) => view.querySelector(s);
  const head = (t, s) => `<button class="back" id="bk">‹ Home</button><h1>${t} <small>${s}</small></h1>`;
  const bind = () => { $v("#bk").onclick = () => go("home"); };

  function pairs() {
    let i = 0, right = 0;
    (function step() {
      if (i === 10) {
        view.innerHTML = head("Risultato", `${right} su 10`) + `<button class="big" id="re">Ricomincia</button>`;
        bind(); $v("#re").onclick = pairs; return;
      }
      const g = shuffle(G.slice())[0], a = shuffle(g.slice())[0];
      view.innerHTML = head("Coppie", `Ascolta e scegli, ${i + 1} / 10`) +
        `<button class="big" id="pl">🔊 Riascolta</button><div class="opts">${g.map((o) => `<button class="opt" lang="ko">${o}</button>`).join("")}</div><div id="fb"></div>`;
      bind(); $v("#pl").onclick = () => speak(a); speak(a);
      const bs = [...view.querySelectorAll(".opt")];
      bs.forEach((b) => (b.onclick = () => {
        const done = !!$v("#nx");
        if (done) return speak(b.textContent);
        if (b.textContent === a) right++; else b.classList.add("bad");
        bs.forEach((x) => { if (x.textContent === a) x.classList.add("ok"); });
        $v("#fb").innerHTML = `<p class="note">Tocca le opzioni per confrontarne il suono.</p><button class="big" id="nx">Avanti</button>`;
        $v("#nx").onclick = () => { i++; step(); };
      }));
    })();
  }

  function map() {
    const xy = (lo, la) => [((lo - 124) * 50).toFixed(0), ((43.2 - la) * 60).toFixed(0)];
    const poly = (s) => s.split(" ").map((p) => xy(...p.split(",")).join(",")).join(" ");
    view.innerHTML = head("Mappa", "Schema semplificato: tocca una città") +
      `<svg viewBox="0 0 360 600" width="100%" role="img" aria-label="Mappa della penisola coreana">
      <g fill="var(--jade)" stroke="var(--fg)" stroke-width="1.5"><polygon points="${poly("124.4,40 126,41.7 128,42 129.8,43 130.7,42.3 129.7,40.9 127.5,39.8 127.4,39.2 128.4,38.6 129.4,37.1 129.6,36 129.2,35.2 128,34.8 126.5,34.3 126.4,35.6 126.6,36.9 126.6,37.8 125.3,37.7 124.7,38.1 125.3,38.7 125.3,39.6")}"/>
      <polygon points="${poly("126.2,33.4 126.6,33.55 126.95,33.45 126.6,33.2")}"/></g>
      <polyline points="${poly("126.7,37.9 127.5,38.3 128.4,38.6")}" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="6 4"/>
      ${C.map((c, i) => { const [x, y] = xy(c[2], c[3]); return `<g data-i="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="13" fill="transparent"/><circle cx="${x}" cy="${y}" r="5" fill="var(--red)"/><text x="${+x + 7}" y="${+y + 4}" font-size="12" fill="var(--fg)">${c[1]}</text></g>`; }).join("")}</svg><div id="info"></div>`;
    bind();
    view.querySelectorAll("[data-i]").forEach((g) => (g.onclick = () => {
      const c = C[g.dataset.i];
      $v("#info").innerHTML = `<div class="card"><h2>${c[0]} <span lang="ko">${c[1]}</span></h2><p>${c[4]}</p></div>`;
      speak(c[1]); $v("#info").scrollIntoView?.({ block: "nearest" });
    }));
  }

  function history() {
    view.innerHTML = head("Storia", "Le tappe principali") +
      H.map((h) => `<div class="card" data-s="${h[2]}"><p class="note">${h[0]}</p><h2>${h[1]} <span lang="ko">${h[2]}</span></h2><p>${h[3]}</p></div>`).join("");
    bind();
    view.querySelectorAll("[data-s]").forEach((d) => (d.onclick = () => speak(d.dataset.s)));
  }

  const base = renderHome;
  renderHome = function () {
    base();
    $v(".bojagi").insertAdjacentHTML("beforeend",
      `<button class="patch rev" style="grid-row:auto" id="goPair"><i lang="ko">발음</i><b>Coppie</b><span>suoni simili</span></button>
       <button class="patch rd" id="goMap"><i lang="ko">지도</i><b>Mappa</b><span>città della Corea</span></button>
       <button class="patch trn" style="grid-column:1/-1" id="goHis"><i lang="ko">역사</i><b>Storia della Corea</b><span>${H.length} tappe</span></button>`);
    $v("#goPair").onclick = pairs; $v("#goMap").onclick = map; $v("#goHis").onclick = history;
  };
  go("home");
})();
