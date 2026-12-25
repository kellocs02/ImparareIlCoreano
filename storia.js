// Storia ampliata: capitoli per epoca, personaggi, miti. Ogni voce: #titolo|hangul|sottotitolo, poi Sezione: testo.
(function () {
const parse = (s) => s.trim().split(/\n(?=#)/).map((b) => { const [h, ...p] = b.split("\n"); return [...h.slice(1).split("|"), p]; });
const EPOCHE = parse(`#Gojoseon|고조선|fino al 108 a.C.
Politica: È considerato il primo stato coreano, tra la Manciuria meridionale e il nord della penisola. La data del 2333 a.C. viene dal mito; le testimonianze storiche sono molto più tarde. Intorno al 194 a.C. prese il potere Wiman, e nel 108 a.C. il regno cadde sotto la Cina degli Han.
Vita quotidiana: Si coltivavano cereali e riso, si usavano bronzo e poi ferro. Alcune antiche leggi tramandate punivano l'omicidio, le ferite e il furto.
Religione: Culti legati al cielo, alla natura e agli antenati, con figure di tipo sciamanico.
Arte e tracce: Restano i dolmen, grandi tombe di pietra, e pugnali di bronzo dalla forma caratteristica.
#Tre Regni|삼국 시대|I sec. a.C. – 668
Politica: Goguryeo al nord, Baekje a sud-ovest e Silla a sud-est lottarono per secoli; a sud c'era anche la confederazione di Gaya. Silla, alleata con la Cina dei Tang, sconfisse Baekje nel 660 e Goguryeo nel 668.
Vita quotidiana: La società era aristocratica, con contadini soggetti a tasse e lavori. Gaya era nota per il ferro.
Religione: Il buddhismo arrivò a Goguryeo nel 372 e a Baekje nel 384; Silla lo adottò ufficialmente nel VI secolo.
Arte: Le pitture tombali di Goguryeo, la raffinatezza di Baekje e le corone d'oro di Silla. L'influenza di Baekje raggiunse il Giappone.
#Silla unificato e Balhae|남북국 시대|668 – 935
Politica: Nel 676 Silla allontanò le forze Tang. A nord Dae Joyeong fondò Balhae nel 698, durato fino al 926: per questo si parla di epoca degli stati del Nord e del Sud.
Vita quotidiana: Il rango di nascita, detto «delle ossa», decideva carriera e matrimonio. Il mercante Jang Bogo controllò rotte tra Cina, Corea e Giappone.
Religione: Il buddhismo fiorì e si diffuse anche tra il popolo; si studiavano i classici confuciani.
Arte: Il tempio Bulguksa e la grotta di Seokguram, dell'VIII secolo, sono i capolavori dell'epoca.
#Goryeo|고려|918 – 1392
Politica: Wang Geon fondò il regno e riunì la penisola nel 936. Nel 958 nacquero gli esami di stato. Dal 1170 governarono i militari; dal 1231 arrivarono le invasioni mongole e poi una lunga dipendenza.
Vita quotidiana: Fiorì il commercio, anche con mercanti stranieri, e da qui il nome «Corea» si diffuse all'estero.
Religione: Il buddhismo era religione di stato; i monasteri erano ricchi e influenti.
Arte e tecnica: Celadon intarsiato, le tavole di legno del canone buddhista conservate a Haeinsa e il Jikji del 1377, il più antico libro esistente stampato con caratteri mobili metallici.
#Primo Joseon|조선 전기|1392 – 1592
Politica: Yi Seong-gye fondò la dinastia e la capitale fu portata a Seoul. Il governo era guidato da funzionari scelti tramite esami. Il regno di Sejong fu un periodo d'oro.
Vita quotidiana: La società era divisa tra nobili letterati (yangban), ceto medio, popolani e persone di condizione servile.
Religione: Il neoconfucianesimo divenne l'ideologia di stato; il buddhismo fu limitato.
Arte e scienza: L'hangul, il palazzo Gyeongbokgung, strumenti astronomici, il pluviometro e la porcellana bianca.
#Tardo Joseon|조선 후기|1592 – 1876
Politica: Le invasioni giapponesi (1592–1598) e mancesi (1627, 1636) lasciarono gravi distruzioni. Seguirono le lotte tra fazioni e le riforme dei re Yeongjo e Jeongjo.
Vita quotidiana: Crebbero mercati e moneta. Nel XIX secolo corruzione e tasse provocarono rivolte.
Religione: Si diffusero il cattolicesimo, perseguitato, e il Donghak, movimento che predicava la dignità di ogni persona.
Arte e pensiero: Gli studiosi del «sapere pratico», la fortezza di Hwaseong, il pansori, la pittura di genere e i romanzi in hangul.
#Apertura e Impero|개항과 대한제국|1876 – 1910
Politica: Il trattato del 1876 aprì i porti sotto pressione giapponese. Nel 1894 scoppiò la rivolta contadina Donghak, nel 1895 fu uccisa la regina Min, nel 1897 nacque l'Impero coreano. Nel 1905 divenne protettorato del Giappone.
Vita quotidiana: Arrivarono giornali, scuole moderne, tram ed elettricità.
Religione: Crebbe il protestantesimo, che aprì scuole e ospedali.
Cultura: L'hangul entrò sempre più nei documenti e nella stampa.
#Dominio giapponese|일제 강점기|1910 – 1945
Politica: La Corea fu annessa. Il movimento del 1º marzo 1919 fu represso duramente; in quell'anno nacque a Shanghai un governo provvisorio.
Vita quotidiana: Terre e risorse passarono in mani giapponesi. Durante la guerra molti coreani furono costretti al lavoro forzato, e molte donne alla schiavitù sessuale militare.
Identità: Negli ultimi anni si limitò l'uso del coreano e si spinse ad adottare nomi giapponesi.
Cultura: Studiosi e scrittori difesero la lingua. La liberazione arrivò il 15 agosto 1945.
#Divisione e guerra|분단과 한국 전쟁|1945 – 1953
Politica: Il paese fu diviso al 38º parallelo tra zona sovietica e statunitense. Nel 1948 nacquero la Repubblica di Corea e la Repubblica Popolare Democratica di Corea.
La guerra: Il 25 giugno 1950 il Nord attaccò. Intervennero le forze ONU a guida statunitense e poi la Cina. L'armistizio del 27 luglio 1953 non è un trattato di pace.
Vita quotidiana: Milioni di vittime e sfollati, città distrutte, famiglie separate.
Eredità: Lungo il confine c'è la zona demilitarizzata.
#Corea contemporanea|현대|dal 1953
Il Sud: Dal 1961 il governo autoritario di Park Chung-hee guidò una rapida industrializzazione, con forti costi per le libertà. Dopo la repressione di Gwangju del 1980, le proteste del 1987 portarono alle elezioni dirette.
Il Nord: Stato a partito unico guidato dalla famiglia Kim; negli anni Novanta subì una grave carestia.
Economia e società: Il Sud ospitò le Olimpiadi del 1988, superò la crisi del 1997 ed è oggi un'economia avanzata.
Cultura: Musica, serie, film e cucina coreana si sono diffusi nel mondo: è l'onda coreana.`);
const PERSONE = parse(`#Gwanggaeto il Grande|광개토대왕|re di Goguryeo, regnò 391 – 413
Impresa: Ampliò enormemente il territorio, soprattutto in Manciuria.
Ricordo: Una grande stele eretta dal figlio racconta le sue campagne.
#Regina Seondeok|선덕여왕|regnò 632 – 647
Impresa: Prima regina regnante di Silla, governò in anni di guerra e sostenne il buddhismo.
Ricordo: Al suo regno risale Cheomseongdae, considerato un antico osservatorio.
#Wang Geon|왕건|877 – 943
Impresa: Fondò Goryeo e riunificò la penisola, accogliendo anche le élite dei regni rivali.
Ricordo: Lasciò dieci precetti ai successori.
#Re Sejong|세종대왕|1397 – 1450
Impresa: Creò l'hangul e promosse scienza, agricoltura e musica.
Ricordo: È sulla banconota da 10.000 won.
#Shin Saimdang|신사임당|1504 – 1551
Impresa: Pittrice, calligrafa e poetessa, celebre per i dipinti di piante e insetti.
Ricordo: Madre dello studioso Yi I, è sulla banconota da 50.000 won.
#Yi Sun-sin|이순신|1545 – 1598
Impresa: Ammiraglio mai sconfitto in mare. A Myeongnyang, nel 1597, fermò con 13 navi una flotta molto più numerosa.
Ricordo: Morì nella battaglia di Noryang. È legato alle «navi tartaruga».
#Jeong Yak-yong|정약용|1762 – 1836
Impresa: Studioso del sapere pratico, scrisse di governo, diritto e tecnica.
Ricordo: Progettò gru usate per costruire Hwaseong e scrisse molto durante l'esilio.
#Ahn Jung-geun|안중근|1879 – 1910
Impresa: Attivista per l'indipendenza, nel 1909 a Harbin uccise Ito Hirobumi, figura chiave del dominio giapponese.
Ricordo: Fu giustiziato nel 1910; in Corea è onorato come patriota.
#Yu Gwan-sun|유관순|1902 – 1920
Impresa: Studentessa, organizzò proteste nel movimento del 1º marzo.
Ricordo: Morì in carcere ed è un simbolo della resistenza.
#Kim Gu|김구|1876 – 1949
Impresa: Guidò il governo provvisorio in esilio e si oppose alla divisione.
Ricordo: Fu assassinato nel 1949.`);
const MITI = parse(`#Dangun|단군|il fondatore
Racconto: Hwanung, figlio del signore del cielo, scese sulla terra. Un orso e una tigre gli chiesero di diventare umani: dovevano mangiare artemisia e aglio ed evitare il sole. La tigre rinunciò, l'orsa resistette e divenne donna. Da lei e Hwanung nacque Dangun.
Significato: Lega il popolo coreano al cielo e premia la pazienza. Il 3 ottobre si celebra la fondazione.
#Jumong|주몽|l'arciere di Goguryeo
Racconto: Yuhwa, figlia del dio del fiume, diede alla luce un uovo da cui nacque Jumong, arciere straordinario. In fuga da chi lo invidiava, attraversò un fiume grazie a pesci e tartarughe che fecero da ponte, e fondò Goguryeo.
Significato: L'origine divina legittima la dinastia.
#Park Hyeokgeose|박혁거세|il primo re di Silla
Racconto: Accanto a un pozzo un cavallo bianco si inchinava davanti a un grande uovo. Ne uscì un bambino luminoso, che gli anziani scelsero come re.
Significato: La nascita dall'uovo è tipica dei fondatori coreani.
#Re Suro|수로왕|il fondatore di Gaya
Racconto: La gente cantò su una collina e dal cielo scese uno scrigno con sei uova d'oro. Il primo nato fu Suro, che secondo la leggenda sposò una principessa venuta da lontano per mare.
Significato: Unisce rito, canto e nascita del potere.
#Il Sole e la Luna|해와 달|fiaba popolare
Racconto: Una tigre divora una madre e cerca di ingannare i figli. I due salgono su un albero e pregano: dal cielo scende una corda solida. La tigre ne riceve una marcia e cade. I fratelli diventano sole e luna.
Significato: L'astuzia e la preghiera vincono la violenza.
#Il mandriano e la tessitrice|견우와 직녀|leggenda del settimo giorno
Racconto: Due innamorati, separati dalla Via Lattea, possono incontrarsi solo una volta l'anno, quando corvi e gazze formano un ponte.
Significato: Si ricorda a Chilseok, il settimo giorno del settimo mese lunare; la pioggia sarebbe il loro pianto.`);
const PARTI = [["Epoche", "시대", EPOCHE], ["Personaggi", "인물", PERSONE], ["Miti e leggende", "신화", MITI]];
const $v = (s) => view.querySelector(s);
const top = (back, t, s) => { return `<button class="back" id="bk">‹ ${back}</button><h1>${t} <small>${s}</small></h1>`; };
const list = (items, attr, small) => `<div class="lvlist">${items.map((x, i) => `<button class="lv" ${attr}="${i}"><i>${i + 1}</i><div><b>${x[0]}</b><small>${small(x)}</small></div><span>›</span></button>`).join("")}</div>`;
function menu() {
  view.innerHTML = top("Home", "Storia della Corea", "역사") + list(PARTI, "data-p", (p) => `${p[1]}, ${p[2].length} capitoli`);
  $v("#bk").onclick = () => go("home");
  view.querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => index(PARTI[b.dataset.p])));
}
function index(p) {
  view.innerHTML = top("Storia", p[0], p[1]) + list(p[2], "data-c", (x) => x[2]);
  $v("#bk").onclick = menu; window.scrollTo(0, 0);
  view.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => page(p, +b.dataset.c)));
}
function page(p, i) {
  const [t, h, when, body] = p[2][i];
  view.innerHTML = top(p[0], t, when) + `<button class="big" id="say">🔊 <span lang="ko">${h}</span></button>` +
    body.map((l) => { const k = l.indexOf(": "); return `<div class="card"><h2>${l.slice(0, k)}</h2><p style="line-height:1.6">${l.slice(k + 2)}</p></div>`; }).join("") +
    (p[2][i + 1] ? `<button class="big" id="nx">Avanti: ${p[2][i + 1][0]}</button>` : "");
  $v("#bk").onclick = () => index(p); $v("#say").onclick = () => speak(h); window.scrollTo(0, 0);
  if ($v("#nx")) $v("#nx").onclick = () => page(p, i + 1);
}
const base = renderHome;
renderHome = function () {
  base();
  $v("#goHis span").textContent = "epoche, personaggi, miti";
  $v("#goHis").onclick = menu;
};
go("home");
})();
