// Contenuti: alfabeto hangul, lettere doppie/composte, vocaboli, letture.
const ALPHABET = [["ㄱ", "ㄱ", "기역", "g/k"], ["ㄴ", "ㄴ", "니은", "n"], ["ㄷ", "ㄷ", "디귿", "d/t"], ["ㄹ", "ㄹ", "리을", "r tra vocali, l in fine sillaba"], ["ㅁ", "ㅁ", "미음", "m"], ["ㅂ", "ㅂ", "비읍", "b/p"], ["ㅅ", "ㅅ", "시옷", "s (sci davanti a ㅣ)"], ["ㅇ", "ㅇ", "이응", "muta a inizio sillaba, ng alla fine"], ["ㅈ", "ㅈ", "지읒", "j come «gelo»"], ["ㅊ", "ㅊ", "치읓", "c aspirata come «cena»"], ["ㅋ", "ㅋ", "키읔", "k aspirata"], ["ㅌ", "ㅌ", "티읕", "t aspirata"], ["ㅍ", "ㅍ", "피읖", "p aspirata"], ["ㅎ", "ㅎ", "히읗", "h aspirata"], ["ㅏ", "ㅏ", "아", "a"], ["ㅑ", "ㅑ", "야", "ya"], ["ㅓ", "ㅓ", "어", "o molto aperta (eo)"], ["ㅕ", "ㅕ", "여", "yeo"], ["ㅗ", "ㅗ", "오", "o chiusa"], ["ㅛ", "ㅛ", "요", "yo"], ["ㅜ", "ㅜ", "우", "u"], ["ㅠ", "ㅠ", "유", "yu"], ["ㅡ", "ㅡ", "으", "u senza arrotondare le labbra (eu)"], ["ㅣ", "ㅣ", "이", "i"]];
const DIGRAPHS = [["ㄲ", "kk", "k tesa"], ["ㄸ", "tt", "t tesa"], ["ㅃ", "pp", "p tesa"], ["ㅆ", "ss", "s tesa"], ["ㅉ", "jj", "c tesa"], ["ㅐ", "ae", "e aperta"], ["ㅔ", "e", "e"], ["ㅘ", "wa", "ua"], ["ㅝ", "wo", "uo"], ["ㅚ", "oe", "ue"], ["ㅟ", "wi", "ui"], ["ㅢ", "ui", "eu + i"]];
const DIGRAPH_EX = [];
const CATS = [{"id": "saluti", "nome": "Saluti", "emoji": "👋", "words": [["안녕하세요", "annyeonghaseyo", "buongiorno"], ["안녕", "annyeong", "ciao"], ["감사합니다", "gamsahamnida", "grazie"], ["죄송합니다", "joesonghamnida", "mi scusi"], ["네", "ne", "sì"], ["아니요", "aniyo", "no"]]}, {"id": "numeri", "nome": "Numeri sino-coreani", "emoji": "🔢", "words": [["일", "il", "uno"], ["이", "i", "due"], ["삼", "sam", "tre"], ["사", "sa", "quattro"], ["오", "o", "cinque"], ["육", "yuk", "sei"], ["칠", "chil", "sette"], ["팔", "pal", "otto"], ["구", "gu", "nove"], ["십", "sip", "dieci"]]}, {"id": "famiglia", "nome": "Famiglia e persone", "emoji": "👪", "words": [["가족", "gajok", "famiglia"], ["어머니", "eomeoni", "madre"], ["아버지", "abeoji", "padre"], ["친구", "chingu", "amico"], ["선생님", "seonsaengnim", "insegnante"], ["학생", "haksaeng", "studente"]]}, {"id": "cibo", "nome": "Cibo", "emoji": "🍚", "words": [["밥", "bap", "riso, pasto"], ["물", "mul", "acqua"], ["김치", "gimchi", "kimchi"], ["빵", "ppang", "pane"], ["커피", "keopi", "caffè"], ["과일", "gwail", "frutta"]]}];
const READINGS = [
  { n: 1, t: "Mi presento", s: [["안녕하세요.","Buongiorno."],["저는 학생이에요.","Sono uno studente."]],
    g: "안녕하세요|annyeonghaseyo|buongiorno;저는|jeoneun|io;학생이에요|haksaeng-ieyo|sono studente" },
  { n: 2, t: "A pranzo", s: [["저는 밥을 먹어요.","Mangio il riso."],["친구는 물을 마셔요.","Il mio amico beve acqua."]],
    g: "저는|jeoneun|io;밥을|babeul|il riso;먹어요|meogeoyo|mangio;친구는|chinguneun|l'amico;물을|mureul|l'acqua;마셔요|masyeoyo|beve" }
];
const WORDS = CATS.flatMap(c => c.words.map((w, i) => ({
  id: c.id + "-" + i, cat: c.id, gr: w[0], tr: w[1], it: w[2]
})));
