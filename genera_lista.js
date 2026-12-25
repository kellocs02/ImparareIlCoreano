// Scrive in audio/lista.json tutti i testi coreani che l'app può pronunciare.
// Uso: node genera_lista.js   (poi: python genera_audio.py)
const fs = require("fs"), crypto = require("crypto"), vm = require("vm");
const clean = (t) => t.split("→").pop().replace(/[…;?]/g, "").replace(/[\/·]/g, ",").trim();
const texts = new Set();
const ko = /[ㄱ-ㆎ가-힣]/;
const add = (t) => { if (typeof t === "string" && ko.test(t)) texts.add(clean(t)); };
const walk = (x) => Array.isArray(x) ? x.forEach(walk) : x && typeof x === "object" ? Object.values(x).forEach(walk) : add(x);

const ctx = vm.createContext({});
for (const f of ["data.js", "lessons.js"]) vm.runInContext(fs.readFileSync(f, "utf8"), ctx);
walk(vm.runInContext("[ALPHABET.map((l) => l[2]), DIGRAPHS.map((d) => d[0]), CATS, LEVELS, READINGS.map((r) => r.s)]", ctx));

// Parole, frasi e letteratura: elenchi JSON dentro i moduli.
for (const f of ["frequenti.js", "letteratura.js"])
  for (const m of fs.readFileSync(f, "utf8").matchAll(/const [WPQ] = (\[\[.*\]\]);/g)) walk(JSON.parse(m[1]));

// Verbi, particelle, coppie, mappa e storia: campi separati da | nel codice.
const g = fs.readFileSync("grammatica.js", "utf8");
for (const line of g.split("\n")) {
  const p = line.replace(/^.*`/, "").replace(/`.*$/, "").split("|");
  if (p[0].includes("_")) add(p[0].replace("_", p[2]));
  else if (p.length === 6) p.slice(2).forEach(add);
}
const s = fs.readFileSync("scoperta.js", "utf8");
s.match(/const G = "([^"]+)"/)[1].split(/[| ]/).forEach(add);
for (const line of s.split("\n")) {
  const p = line.replace(/^.*`/, "").split("|");
  if (p.length === 5) add(p[1]);
  if (p.length === 4) add(p[2]);
}

for (const m of fs.readFileSync("storia.js", "utf8").matchAll(/^(?:const \w+ = parse\(`)?#[^|\n]+\|([^|\n]+)\|/gm)) add(m[1]);

fs.mkdirSync("audio", { recursive: true });
const lista = {};
[...texts].sort().forEach((t) => { lista[t] = crypto.createHash("sha1").update(t).digest("hex").slice(0, 10) + ".mp3"; });
fs.writeFileSync("audio/lista.json", JSON.stringify(lista, null, 1));
console.log(texts.size + " testi in audio/lista.json");
