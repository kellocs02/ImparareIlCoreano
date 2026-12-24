// Verbi (tabelle + quiz) e particelle. In coreano il verbo non cambia con la persona.
(function () {
  // infinito|significato|presente|passato|futuro|negativo
  const V = `가다|andare|가요|갔어요|갈 거예요|안 가요
오다|venire|와요|왔어요|올 거예요|안 와요
보다|vedere|봐요|봤어요|볼 거예요|안 봐요
먹다|mangiare|먹어요|먹었어요|먹을 거예요|안 먹어요
마시다|bere|마셔요|마셨어요|마실 거예요|안 마셔요
하다|fare|해요|했어요|할 거예요|안 해요
읽다|leggere|읽어요|읽었어요|읽을 거예요|안 읽어요
쓰다|scrivere|써요|썼어요|쓸 거예요|안 써요
자다|dormire|자요|잤어요|잘 거예요|안 자요
사다|comprare|사요|샀어요|살 거예요|안 사요
살다|vivere|살아요|살았어요|살 거예요|안 살아요
듣다|ascoltare|들어요|들었어요|들을 거예요|안 들어요
배우다|imparare|배워요|배웠어요|배울 거예요|안 배워요
만나다|incontrare|만나요|만났어요|만날 거예요|안 만나요
주다|dare|줘요|줬어요|줄 거예요|안 줘요
있다|esserci, avere|있어요|있었어요|있을 거예요|없어요`.split("\n").map((r) => r.split("|"));
  const T = ["Presente", "Passato", "Futuro", "Negativo"];
  // frase|italiano|giusta|errata|errata|regola
  const P = `저_ 학생이에요.|Io sono studente.|는|을|에|은/는 segna il tema; 는 dopo vocale.
책_ 읽어요.|Leggo un libro.|을|를|에|을 segna l'oggetto dopo consonante.
커피_ 마셔요.|Bevo il caffè.|를|을|에|를 segna l'oggetto dopo vocale.
학교_ 가요.|Vado a scuola.|에|에서|를|에 indica la destinazione.
도서관_ 공부해요.|Studio in biblioteca.|에서|에|를|에서 indica dove si svolge un'azione.
비_ 와요.|Piove.|가|를|에서|이/가 segna il soggetto; 가 dopo vocale.
물_ 있어요.|C'è dell'acqua.|이|를|에서|이 segna il soggetto dopo consonante.
빵_ 우유를 사요.|Compro pane e latte.|과|와|에|과 = «e», dopo consonante.
친구_ 만나요.|Incontro un amico.|를|에서|이|만나다 regge l'oggetto: 를.
저_ 가요.|Vado anch'io.|도|를|에서|도 = «anche».`.split("\n").map((r) => r.split("|"));

  const back = (id, f) => { view.querySelector("#" + id).onclick = f; };
  function quiz(title, items, home) {
    const list = shuffle(items.slice()).slice(0, 10);
    let i = 0, right = 0;
    (function step() {
      const q = list[i];
      if (!q) {
        view.innerHTML = `<div class="done"><h2>${right} / ${list.length}</h2><button class="big" id="ok">Torna indietro</button></div>`;
        return back("ok", home);
      }
      view.innerHTML = `<button class="back" id="bk">‹ Esci</button><p class="count">${title}, ${i + 1} / ${list.length}</p>
        <div class="card"><div class="gr sm" lang="ko">${q.q}</div><p class="tap">${q.sub}</p></div>
        <div class="opts">${shuffle(q.opts.slice()).map((o) => `<button class="opt" lang="ko">${o}</button>`).join("")}</div><div class="fb" id="fb"></div>`;
      back("bk", home);
      const bs = [...view.querySelectorAll(".opt")];
      bs.forEach((b) => (b.onclick = () => {
        const ok = b.textContent === q.a;
        if (ok) right++; else b.classList.add("bad");
        bs.forEach((x) => { x.disabled = true; if (x.textContent === q.a) x.classList.add("ok"); });
        speak(q.say);
        view.querySelector("#fb").innerHTML = `<p class="note">${q.why}</p><button class="big" id="nx">Avanti</button>`;
        back("nx", () => { i++; step(); });
      }));
    })();
  }
  const verbQs = () => V.flatMap((v) => T.map((t, k) => ({
    q: v[0], sub: `${v[1]}: qual è il ${t.toLowerCase()}?`, a: v[k + 2], say: v[k + 2],
    opts: [v[2], v[3], v[4], v[5]], why: `${t} di ${v[0]}: ${v[k + 2]}`
  })));
  const partQs = () => P.map((p) => ({
    q: p[0].replace("_", "___"), sub: p[1], a: p[2], opts: p.slice(2, 5),
    say: p[0].replace("_", p[2]), why: p[5]
  }));
  function verbs() {
    view.innerHTML = `<button class="back" id="bk">‹ Home</button><h1>Verbi <small>Tocca una forma per ascoltarla</small></h1>
      <button class="big" id="q">Fai il quiz</button>
      ${V.map((v) => `<h2 lang="ko">${v[0]} (${v[1]})</h2><div class="kpi">${T.map((t, k) => `<div data-s="${v[k + 2]}"><b lang="ko" style="font-size:20px">${v[k + 2]}</b><span>${t}</span></div>`).join("")}</div>`).join("")}`;
    back("bk", () => go("home"));
    back("q", () => quiz("Verbi", verbQs(), verbs));
    view.querySelectorAll("[data-s]").forEach((d) => (d.onclick = () => speak(d.dataset.s)));
  }
  const base = renderHome;
  renderHome = function () {
    base();
    view.querySelector(".bojagi").insertAdjacentHTML("beforeend",
      `<button class="patch trn" id="goVb"><i lang="ko">동사</i><b>Verbi</b><span>tabelle e quiz</span></button>
       <button class="patch rd" id="goPt"><i lang="ko">조사</i><b>Particelle</b><span>completa la frase</span></button>`);
    back("goVb", verbs);
    back("goPt", () => quiz("Particelle", partQs(), () => go("home")));
  };
  go("home");
})();
