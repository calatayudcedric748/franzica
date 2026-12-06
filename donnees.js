// ===== Fransızca Öğren : données =====
// On réutilise le vocabulaire de l'application turque (data.js et data-plus.js, repris de l'application turque)
// en l'inversant : le mot à apprendre devient le français, la traduction devient le turc.
// Pour garder le même moteur, les champs gardent leur nom :
//   m.tr  = mot à apprendre (ici : FRANÇAIS)
//   m.fr  = traductions dans la langue de l'élève (ici : TURC)
//   m.pron = prononciation approximative écrite avec l'alphabet turc

// ---------- Prononciation du français écrite pour un lecteur turc ----------
const PRON_EXCEPTIONS = {
    "et": "e", "est": "e", "les": "le", "des": "de", "mes": "me", "tes": "te", "ses": "se", "ces": "se", "un": "en", "une": "ün",
    "femme": "fam", "monsieur": "mösyö", "messieurs": "mesyö", "oignon": "onyon", "second": "sögon", "seconde": "sögond",
    "œil": "öy", "yeux": "yö", "fils": "fis", "août": "ut", "sept": "set", "six": "sis", "dix": "dis", "huit": "üit",
    "vingt": "ven", "cinq": "senk", "ville": "vil", "mille": "mil", "tranquille": "trankil", "oui": "vi", "ail": "ay",
    "pays": "pei", "aujourd'hui": "ojurdüi", "hier": "iyer", "plus": "plü", "bus": "büs", "ours": "urs", "os": "os",
    "mars": "mars", "tennis": "tenis", "net": "net", "sud": "süd", "est-ce": "es", "ouest": "uest", "fer": "fer", "mer": "mer",
    "hiver": "iver", "cher": "şer", "chère": "şer", "fier": "fiyer", "amer": "amer", "ver": "ver", "enfer": "anfer", "super": "süper",
    "le": "lö", "je": "jö", "me": "mö", "te": "tö", "se": "sö", "ce": "sö", "de": "dö", "ne": "nö", "que": "kö",
    "en": "an", "on": "on", "a": "a", "à": "a", "y": "i", "eu": "ü", "eus": "ü", "œuf": "öf", "bœuf": "böf", "œufs": "ö",
    "sœur": "sör", "cœur": "kör", "chef": "şef", "clef": "kle", "clé": "kle", "nez": "ne", "chez": "şe", "tabac": "taba",
    "estomac": "estoma", "porc": "por", "banc": "ban", "blanc": "blan", "franc": "fran", "pied": "pye", "doigt": "dua",
    "poids": "pua", "temps": "tan", "corps": "kor", "sang": "san", "long": "lon", "vin": "ven", "pain": "pen", "faim": "fen",
    "examen": "egzamen", "exemple": "egzanpl", "exercice": "egzersis", "taxi": "taksi", "œuvre": "övr", "lycée": "lise",
    "ticket": "tike", "jeudi": "jödi", "samedi": "samdi", "vendredi": "vandrödi", "dimanche": "dimanş", "ok": "oke"
};
const VOYELLES = "aeiouyéèêëàâîïôûùœæ";
const estVoyelle = c => !!c && VOYELLES.includes(c);
const estConsonne = c => !!c && /[a-zç]/.test(c) && !estVoyelle(c);

function prononcerMotFr(mot) {
    const w = mot.toLowerCase();
    if (PRON_EXCEPTIONS[w] != null) return PRON_EXCEPTIONS[w];
    let out = "", i = 0;
    const n = w.length;
    const nasaleOk = k => !estVoyelle(w[k]) && w[k] !== "n" && w[k] !== "m"; // la voyelle nasale n'est pas suivie d'une voyelle ni de n/m
    while (i < n) {
        const r = w.slice(i), c = w[i], s1 = w[i + 1], s2 = w[i + 2];
        // ----- fins de mots muettes -----
        if (i > 0 && n > 3 && /^(e?s|e?nt)$/.test(r) && r.endsWith("s")) { break; }
        if (i > 0 && n > 4 && r === "ent") { out += "an"; break; }
        if (i > 0 && /^(er|ez|et|ed|ers|ets)$/.test(r)) { out += "e"; break; }
        if (i > 0 && r === "e") { break; }
        if (i > 0 && /^[tdpxzgs]$/.test(r)) { break; }
        // ----- groupes de lettres -----
        let m;
        if (r.startsWith("eau")) { out += "o"; i += 3; continue; }
        if (r.startsWith("au")) { out += "o"; i += 2; continue; }
        if (r.startsWith("oin") && nasaleOk(i + 3)) { out += "uen"; i += 3; continue; }
        if (r.startsWith("oi") || r.startsWith("oî")) { out += "ua"; i += 2; continue; }
        if (r.startsWith("ou") || r.startsWith("où") || r.startsWith("oû")) { out += estVoyelle(s2) ? "v" : "u"; i += 2; continue; }
        if (r.startsWith("œu") || r.startsWith("eu")) { out += "ö"; i += 2; continue; }
        if (c === "œ") { out += "ö"; i += 1; continue; }
        if ((m = r.match(/^(ain|aim|ein)/)) && nasaleOk(i + 3)) { out += "en"; i += 3; continue; }
        if (r.startsWith("aill")) { out += "ay"; i += 4; continue; }
        if (r.startsWith("eill")) { out += "ey"; i += 4; continue; }
        if (r.startsWith("ouill")) { out += "uy"; i += 5; continue; }
        if (r.startsWith("ai") || r.startsWith("ei") || r.startsWith("aî")) { out += "e"; i += 2; continue; }
        if (r.startsWith("ill") && i > 0) { out += "iy"; i += 3; continue; }
        if (r.startsWith("ien") && nasaleOk(i + 3)) { out += (i > 0 ? "yen" : "iyen"); i += 3; continue; }
        if (r.startsWith("tion")) { out += w[i - 1] === "s" ? "tyon" : "syon"; i += 4; continue; }
        if (/^[ae][nm]/.test(r) && nasaleOk(i + 2)) { out += "an"; i += 2; continue; }
        if (/^o[nm]/.test(r) && nasaleOk(i + 2)) { out += "on"; i += 2; continue; }
        if (/^[iyu][nm]/.test(r) && nasaleOk(i + 2)) { out += "en"; i += 2; continue; }
        if (r.startsWith("ch")) { out += "ş"; i += 2; continue; }
        if (r.startsWith("ph")) { out += "f"; i += 2; continue; }
        if (r.startsWith("th")) { out += "t"; i += 2; continue; }
        if (r.startsWith("gn")) { out += "ny"; i += 2; continue; }
        if (r.startsWith("qu")) { out += "k"; i += 2; continue; }
        if (r.startsWith("gu") && /[eiéèêy]/.test(s2 || "")) { out += "g"; i += 2; continue; }
        if (r.startsWith("ge") && /[aou]/.test(s2 || "")) { out += "j"; i += 2; continue; }
        if (r.startsWith("cc") && /[eiéèêy]/.test(s2 || "")) { out += "ks"; i += 2; continue; }
        if (c === "ç") { out += "s"; i++; continue; }
        if (c === "c") { out += /[eiéèêy]/.test(s1 || "") ? "s" : "k"; i += s1 === "c" ? 2 : 1; continue; }
        if (c === "g") { out += /[eiéèêy]/.test(s1 || "") ? "j" : "g"; i += s1 === "g" ? 2 : 1; continue; }
        if (c === "s") {
            if (s1 === "s") { out += "s"; i += 2; continue; }
            out += estVoyelle(w[i - 1]) && estVoyelle(s1) ? "z" : "s"; i++; continue;
        }
        if (c === "x") { out += "ks"; i++; continue; }
        if (c === "h") { i++; continue; }
        if (c === "w") { out += "v"; i++; continue; }
        if (c === "y") { out += estVoyelle(s1) ? "y" : "i"; i++; continue; }
        if ("éèêë".includes(c)) { out += "e"; i++; continue; }
        if ("àâ".includes(c)) { out += "a"; i++; continue; }
        if ("îï".includes(c)) { out += "i"; i++; continue; }
        if (c === "ô") { out += "o"; i++; continue; }
        if ("ûù".includes(c) || c === "u") { out += "ü"; i++; continue; }
        if (c === "i") { out += estVoyelle(s1) && i > 0 && estConsonne(w[i - 1]) ? "y" : "i"; i++; continue; }
        if (c === "e") {
            // e devant deux consonnes (ou une consonne finale prononcée) : « e » ; sinon « ö »
            const fermee = (estConsonne(s1) && (estConsonne(s2) || s2 == null)) || s1 === "x";
            out += fermee ? "e" : i === 0 ? "e" : "ö"; i++; continue;
        }
        if (estConsonne(c) && s1 === c) { out += c; i += 2; continue; }
        if (c === "'" || c === "’") { i++; continue; }
        out += c; i++;
    }
    return out || w;
}

function prononcerFr(texte) {
    return texte.replace(/\(.*?\)/g, "").trim().split(/\s+/).map(bloc =>
        bloc.split("-").map(partie => {
            const nettoye = partie.replace(/[!?.,;:«»"…]/g, "");
            if (!nettoye) return "";
            // l'eau, j'ai, qu'est… : on colle la consonne élidée au mot suivant
            const el = nettoye.match(/^([a-z]+)['’](.+)$/i);
            if (el && PRON_EXCEPTIONS[nettoye.toLowerCase()] == null) {
                const avant = el[1].toLowerCase() === "qu" ? "k" : el[1].toLowerCase().replace(/^c$/, "s");
                return avant + prononcerMotFr(el[2]);
            }
            return prononcerMotFr(nettoye);
        }).filter(Boolean).join("-")
    ).filter(Boolean).join(" ");
}

// ---------- Noms des thèmes en turc ----------
const THEMES_TR = {
    "Salutations": "Selamlaşma", "Nombres": "Sayılar", "Couleurs": "Renkler", "Famille": "Aile", "Nourriture": "Yiyecekler",
    "Voyage": "Seyahat", "Jours": "Günler ve zaman", "Verbes": "Fiiller", "Phrases utiles": "Faydalı cümleler", "Corps": "Vücut",
    "Maison": "Ev", "Animaux": "Hayvanlar", "Nature et météo": "Doğa ve hava", "Vêtements": "Giysiler", "Adjectifs": "Sıfatlar",
    "Mois": "Aylar", "Métiers": "Meslekler", "Questions": "Sorular", "Pronoms": "Zamirler", "Émotions": "Duygular",
    "Ville": "Şehir", "École": "Okul", "Loisirs et sport": "Hobiler ve spor", "Technologie": "Teknoloji", "Directions": "Yönler",
    "Expressions": "Deyimler ve ifadeler", "Noms courants": "Günlük isimler", "Santé": "Sağlık", "Travail et bureau": "İş ve ofis",
    "Argent et commerce": "Para ve ticaret", "Transports": "Ulaşım", "Géographie et pays": "Coğrafya ve ülkeler",
    "Société et politique": "Toplum ve siyaset", "Droit et justice": "Hukuk ve adalet", "Médias et communication": "Medya ve iletişim",
    "Sciences": "Bilim", "Agriculture": "Tarım", "Arts et culture": "Sanat ve kültür", "Religion et traditions": "Din ve gelenekler",
    "Mesures et formes": "Ölçüler ve şekiller", "Matériaux": "Malzemeler", "Adverbes et liaisons": "Zarflar ve bağlaçlar"
};
const THEMES_EXCLUS = ["Cuisine turque"]; // plats turcs : peu utiles pour apprendre le français

// ---------- Inversion du vocabulaire ----------
(() => {
    const nettoyerFr = t => t.replace(/\(.*?\)/g, "").replace(/(\p{L}+)\/\p{L}+/gu, "$1").replace(/\s+/g, " ").trim();
    const parCle = new Map(), nouveau = {};
    for (const [theme, liste] of Object.entries(VOCABULAIRE)) {
        if (THEMES_EXCLUS.includes(theme)) continue;
        const themeTr = THEMES_TR[theme] || theme;
        for (const m of liste) {
            const cible = nettoyerFr(m.fr[0] || "");
            if (!cible) continue;
            const cle = cible.toLowerCase();
            const sens = m.tr.replace(/…$/, "").trim();
            // mots turcs sans équivalent (simit, ayran…) : rien à apprendre en français
            const simple = t => t.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
            if (/[ışğİ]/.test(cible) || simple(cible) === simple(sens)) continue;
            if (parCle.has(cle)) {
                const deja = parCle.get(cle);
                if (!deja.fr.includes(sens) && deja.fr.length < 3) deja.fr.push(sens);
                continue;
            }
            const mot = { tr: cible, fr: [sens], pron: prononcerFr(cible) };
            parCle.set(cle, mot);
            (nouveau[themeTr] = nouveau[themeTr] || []).push(mot);
        }
    }
    for (const k of Object.keys(VOCABULAIRE)) delete VOCABULAIRE[k];
    Object.assign(VOCABULAIRE, nouveau);

    const icones = { "Tümü": ICONES_THEMES["Tous"] || "🌍" };
    for (const [fr, tr] of Object.entries(THEMES_TR)) if (ICONES_THEMES[fr]) icones[tr] = ICONES_THEMES[fr];
    for (const k of Object.keys(ICONES_THEMES)) delete ICONES_THEMES[k];
    Object.assign(ICONES_THEMES, icones);
})();

// ---------- Sons du français (onglet Alphabet) : [lettres, son, explication, exemple à écouter] ----------
ALPHABET.length = 0;
ALPHABET.push(
    ["é", "e", "Kapalı « e », Türkçedeki « e » gibi : café = kafe", "café"],
    ["è ê", "e", "Açık « e », « ev » kelimesindeki gibi : mère = mer", "mère"],
    ["e", "ö", "Hece sonunda « ö » gibi ya da hiç okunmaz : petit = pöti", "petit"],
    ["u", "ü", "Türkçedeki « ü » gibi : tu = tü", "tu"],
    ["ou", "u", "Türkçedeki « u » gibi : vous = vu", "vous"],
    ["eu œu", "ö", "Türkçedeki « ö » gibi : deux = dö", "deux"],
    ["oi", "ua", "« ua » diye okunur : moi = mua", "moi"],
    ["au eau", "o", "« o » diye okunur : eau = o", "eau"],
    ["ai ei", "e", "« e » diye okunur : lait = le", "lait"],
    ["an en", "an", "Genizden « a », n okunmaz : enfant", "enfant"],
    ["on", "on", "Genizden « o », n okunmaz : bon", "bon"],
    ["in ain un", "en", "Genizden « e », n okunmaz : vin, pain", "vin"],
    ["ch", "ş", "Türkçedeki « ş » gibi : chat = şa", "chat"],
    ["j", "j", "Türkçedeki « j » gibi : jour = jur", "jour"],
    ["ge gi", "j", "e ve i önünde g « j » olur : rouge = ruj", "rouge"],
    ["gn", "ny", "« ny » diye okunur : montagne = montany", "montagne"],
    ["c ç", "s", "e, i, y önünde ve ç : « s » ; diğerlerinde « k »", "ça"],
    ["qu", "k", "« k » diye okunur : qui = ki", "qui"],
    ["r", "ʁ", "Gırtlaktan, hafif hırıltılı bir « r »", "Paris"],
    ["h", "—", "Hiç okunmaz : hôtel = otel", "hôtel"],
    ["s", "z", "İki ünlü arasında « z » : maison = mezon", "maison"],
    ["ill", "iy", "« iy » diye okunur : fille = fiy", "fille"],
    ["t d s x", "—", "Kelime sonundaki ünsüzler çoğu zaman okunmaz : petit, grand", "grand"]
);
