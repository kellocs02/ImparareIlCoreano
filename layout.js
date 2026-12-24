// Home a schede: azioni principali in griglia, livelli come chip.
(function () {
  renderHome = function () {
    inHome();
    const total = UNITS.reduce((n, us) => n + us.length, 0), done = Object.keys(state.pu).filter((id) => UNITS.some((us) => us.some((u) => u.id === id))).length;
    const nx = nextStep(), due = pool().filter(isDue).length;
    const nxLabel = !nx ? "Percorso completato" : nx.final ? `Test finale · Livello ${LEVELS[nx.a].n}` : UNITS[nx.a][nx.i].t;
    const cur = nx ? nx.a : LEVELS.length - 1;
    let h = `<h1>한국어 <small>🔥 ${currentStreak()} giorni · ${done}/${total} unità · ${learnedCount()}/${WORDS.length} parole</small></h1>${goalCard()}
      <div class="bojagi">
        <button class="patch go" id="goNext"><i lang="ko">계속</i><b>Continua</b><span>${esc(nxLabel)}</span></button>
        <button class="patch rev" id="goReview"><i lang="ko">복습</i><b>Ripasso</b><span>${due} da fare</span></button>
        <button class="patch trn" id="goTrain"><i lang="ko">연습</i><b>Allenati</b><span>quiz e giochi</span></button>
        <button class="patch rd" id="goRead"><i lang="ko">읽기</i><b>Letture</b><span>${READINGS.length} testi graduati</span></button>
      </div>${backupNudge()}<h2>Livelli</h2><div class="lvlist">`;
    const NUM = ["일","이","삼","사","오","육","칠"];
    LEVELS.forEach((l, a) => {
      const n = UNITS[a].filter((u) => passedU(u.id)).length, open = levelOpen(a);
      h += `<button class="lv${open ? "" : " lk"}" data-a="${a}"><i lang="ko">${NUM[a]}</i><div><b>Livello ${l.n}</b><small>${esc(l.sub)}</small></div><span>${!open ? "🔒" : state.pl[a] ? "✓" : n + "/" + UNITS[a].length}</span></button>`;
    });
    h += `</div><button class="minor" id="free">Modalità prova: ${state.free ? "attiva (tutto sbloccato)" : "spenta"}</button>`;
    view.innerHTML = h;
    view.querySelectorAll(".lvlist .lv").forEach((b) => (b.onclick = () => {
      const a = +b.dataset.a;
      if (!levelOpen(a)) return toast(`Supera il test finale del livello ${LEVELS[a - 1].n} per sbloccarlo`);
      openLevel(a);
    }));
    $("#goNext").onclick = () => (nx ? (nx.final ? startFinal(nx.a) : openUnit(nx.a, nx.i)) : toast("Hai completato tutto il percorso"));
    $("#goReview").onclick = () => go("review");
    $("#goTrain").onclick = () => go("train");
    $("#goRead").onclick = () => { go("train"); const b = $("#goRead"); if (b) b.click(); };
    $("#free").onclick = () => { state.free = !state.free; save(); renderHome(); };
    bindHome();
  };
})();
