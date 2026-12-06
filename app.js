// ===== Fransızca Öğren : application pour apprendre le français depuis le turc =====
// Même moteur que l'application turque : m.tr = mot FRANÇAIS à apprendre, m.fr = traductions TURQUES

// ---------- Données : vocabulaire aplati avec un identifiant unique ----------
const MOTS = [];
for (const [theme, liste] of Object.entries(VOCABULAIRE)) {
    liste.forEach(m => MOTS.push({ ...m, theme, id: theme + "|" + m.tr }));
}

// ---------- Progression (sauvegardée dans le navigateur) ----------
// niveau de chaque mot : 0 à 5 (boîtes de Leitner simplifiées)
const CLE = "fr-progression-v1";
let prog = JSON.parse(localStorage.getItem(CLE) || "null") || { xp: 0, serie: 0, niveaux: {} };
const niveau = m => prog.niveaux[m.id] || 0;
const sauver = () => { localStorage.setItem(CLE, JSON.stringify(prog)); majStats(); };

function resultat(mot, bon) {
    const n = niveau(mot);
    prog.niveaux[mot.id] = bon ? Math.min(5, n + 1) : Math.max(0, n - 1);
    if (bon) { gagnerXP(10); prog.serie += 1; } else { prog.serie = 0; }
    sauver();
    if (bon) animerPop("stat-xp");
}

// ---------- XP du jour et série de jours ----------
function cleJour(d = new Date()) {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function gagnerXP(n) {
    prog.xp += n;
    prog.jours = prog.jours || {};
    const j = cleJour();
    prog.jours[j] = (prog.jours[j] || 0) + n;
}
const xpDuJour = () => (prog.jours || {})[cleJour()] || 0;
// Nombre de jours d'affilée avec au moins un peu d'XP (aujourd'hui compte s'il est déjà joué)
function serieJours() {
    const j = prog.jours || {}, d = new Date();
    if (!j[cleJour(d)]) d.setDate(d.getDate() - 1);
    let n = 0;
    while (j[cleJour(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
}

function majStats() {
    const maitrises = MOTS.filter(m => niveau(m) >= 4).length;
    const pourcent = Math.round(maitrises / MOTS.length * 100);
    $("stat-xp").textContent = prog.xp;
    $("stat-serie").textContent = serieJours();
    $("stat-maitrise").textContent = maitrises;
    $("stat-total").textContent = MOTS.length;
    $("stat-pourcent").textContent = pourcent + "%";
    $("anneau-plein").style.strokeDashoffset = 97.4 * (1 - maitrises / MOTS.length);
}

// ---------- Outils ----------
const $ = id => document.getElementById(id);
const melanger = t => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const vibrer = motif => { if (navigator.vibrate) navigator.vibrate(motif); };
function animerPop(id) {
    const el = $(id).parentElement;
    el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop");
}
function rejouerAnimation(el, classe) {
    el.classList.remove(classe); void el.offsetWidth; el.classList.add(classe);
}

// Normalise une réponse : minuscules, sans ponctuation ni parenthèses.
// Mode strict : les accents comptent (é ≠ e). Mode souple : les accents sont ignorés.
function normaliser(s, souple) {
    s = s.toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFC")
        .replace(/\(.*?\)/g, "").replace(/[!?.,…'’«»\-]/g, " ").replace(/\s+/g, " ").trim();
    if (souple) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae");
    return s;
}

// Prononciation par la synthèse vocale : on choisit la voix turque la plus naturelle
const CLE_VOIX = "fr-voix-v1";
const FEMININES = /denise|eloise|élise|elise|amélie|amelie|audrey|aurélie|aurelie|marie|julie|hortense|céline|celine|virginie|brigitte|coralie|jacqueline|vivienne|female|femme|woman/i;
const MASCULINES = /henri|thomas|paul|claude|remy|rémy|nicolas|daniel|antoine|alain|jérôme|jerome|fabrice|gérard|\bmale\b|homme|\bman\b/i;

// Note de qualité : les voix « neuronales » / « naturelles » / « premium » sonnent beaucoup moins robotiques
function qualiteVoix(v) {
    const n = v.name;
    let q = 0;
    if (/natural|neural|naturel/i.test(n)) q += 50;
    if (/premium/i.test(n)) q += 45;
    if (/enhanced|améliorée|amelioree|high/i.test(n)) q += 35;
    if (/online|réseau|network/i.test(n)) q += 20;
    if (/google/i.test(n)) q += 15;
    if (/microsoft/i.test(n) && !/online|natural/i.test(n)) q -= 5; // voix Windows hors-ligne, plus métalliques
    if (/compact|espeak/i.test(n)) q -= 30;
    if (!v.localService) q += 5;
    return q;
}
function voixTurques() {
    if (!("speechSynthesis" in window)) return [];
    return speechSynthesis.getVoices()
        .filter(v => v.lang && v.lang.toLowerCase().replace("_", "-").startsWith("fr"))
        .sort((a, b) => qualiteVoix(b) - qualiteVoix(a));
}
function voixTurque() {
    const liste = voixTurques(), choisie = localStorage.getItem(CLE_VOIX);
    return liste.find(v => v.voiceURI === choisie) || liste[0];
}
// Voix d'un personnage : une voix d'homme ou de femme différente si l'appareil en propose,
// sinon la voix choisie avec une hauteur à peine modifiée (une hauteur forcée sonne robotique)
function voixPersonnage(hauteur) {
    const base = voixTurque(), h = hauteur || 1;
    const genre = h >= 1 ? FEMININES : MASCULINES;
    if (!base || genre.test(base.name)) return { voix: base, hauteur: 1 };
    // une voix du bon genre, pas beaucoup moins bonne que la voix choisie
    const v = voixTurques().find(x => genre.test(x.name) && qualiteVoix(x) >= qualiteVoix(base) - 20);
    if (v) return { voix: v, hauteur: 1 };
    return { voix: base, hauteur: 1 + (h - 1) * 0.35 };
}
function parler(texte) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte.replace("…", ""));
    u.lang = "fr-FR"; u.rate = 0.9;
    const v = voixTurque(); if (v) u.voice = v;
    speechSynthesis.speak(u);
}

// Choisit un mot en favorisant ceux qui sont le moins bien connus
function choisirMot(liste, eviter) {
    const candidats = liste.length > 1 ? liste.filter(m => m !== eviter) : liste;
    const poids = candidats.map(m => 6 - niveau(m));
    let r = Math.random() * poids.reduce((a, b) => a + b, 0);
    for (let i = 0; i < candidats.length; i++) { r -= poids[i]; if (r <= 0) return candidats[i]; }
    return candidats[0];
}

function pointsNiveau(el, n) {
    el.innerHTML = "";
    for (let i = 0; i < 5; i++) { const p = document.createElement("i"); if (i < n) p.className = "on"; el.appendChild(p); }
    el.title = `Seviye ${n}/5`;
}

// ---------- Confettis ----------
const confettis = (() => {
    const canvas = $("confettis"), ctx = canvas.getContext("2d");
    let parts = [], actif = false;
    const couleurs = ["#0055a4", "#ef4135", "#ffffff", "#f59e0b", "#3b82f6", "#16a34a"];
    function boucle() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        parts = parts.filter(p => p.vie > 0);
        for (const p of parts) {
            p.vx *= .985; p.vy += .35; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.vie--;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
            ctx.globalAlpha = Math.min(1, p.vie / 30);
            ctx.fillStyle = p.c; ctx.fillRect(-p.t / 2, -p.t / 4, p.t, p.t / 2);
            ctx.restore();
        }
        if (parts.length) requestAnimationFrame(boucle); else { actif = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
    }
    return function (x, y, nombre = 70) {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = devicePixelRatio || 1;
        canvas.width = innerWidth * r; canvas.height = innerHeight * r;
        ctx.setTransform(r, 0, 0, r, 0, 0);
        for (let i = 0; i < nombre; i++) {
            const a = Math.random() * Math.PI * 2, v = 4 + Math.random() * 9;
            parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6, rot: Math.random() * 6, vr: (Math.random() - .5) * .4,
                t: 7 + Math.random() * 7, c: couleurs[i % couleurs.length], vie: 70 + Math.random() * 40 });
        }
        if (!actif) { actif = true; requestAnimationFrame(boucle); }
    };
})();
function confettisSur(el) { const r = el.getBoundingClientRect(); confettis(r.left + r.width / 2, r.top + r.height / 2); }

// ---------- Thèmes ----------
let themeActif = "Tümü";
const motsDuTheme = () => themeActif === "Tümü" ? MOTS : MOTS.filter(m => m.theme === themeActif);

function choisirTheme(t) {
    themeActif = t;
    afficherThemes();
    const b = [...$("themes").querySelectorAll("button")].find(x => x.dataset.theme === t);
    if (b) b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    relancerMode();
}

// Feuille avec tous les thèmes, leur nombre de mots et la progression
function ouvrirFeuilleThemes() {
    const grille = $("grille-themes");
    grille.innerHTML = "";
    ["Tümü", ...Object.keys(VOCABULAIRE)].forEach((t, i) => {
        const mots = t === "Tümü" ? MOTS : MOTS.filter(m => m.theme === t);
        const maitrises = mots.filter(m => niveau(m) >= 4).length;
        const b = document.createElement("button");
        b.className = "tuile-theme" + (t === themeActif ? " actif" : "");
        b.style.animationDelay = Math.min(i * 0.015, 0.4) + "s";
        b.innerHTML = `<span class="icone"></span><b></b><small></small><span class="barre-theme"><i></i></span>`;
        b.querySelector(".icone").textContent = ICONES_THEMES[t] || "•";
        b.querySelector("b").textContent = t;
        b.querySelector("small").textContent = `${mots.length} kelime · ${maitrises} öğrenildi`;
        b.querySelector("i").style.width = (mots.length ? maitrises / mots.length * 100 : 0) + "%";
        b.onclick = () => { fermerFeuilleThemes(); choisirTheme(t); };
        grille.appendChild(b);
    });
    $("feuille-themes").classList.remove("cache", "ferme");
    $("feuille-themes").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}
function fermerFeuilleThemes() {
    const f = $("feuille-themes");
    f.classList.add("ferme");
    f.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => f.classList.add("cache"), 300);
}
$("feuille-fond").onclick = fermerFeuilleThemes;

function afficherThemes() {
    const zone = $("themes");
    zone.innerHTML = "";
    const ouvrir = document.createElement("button");
    ouvrir.className = "bouton-themes";
    ouvrir.innerHTML = "<span>🗂️</span><span>Konular</span>";
    ouvrir.onclick = ouvrirFeuilleThemes;
    zone.appendChild(ouvrir);
    ["Tümü", ...Object.keys(VOCABULAIRE)].forEach(t => {
        const b = document.createElement("button");
        b.innerHTML = `<span></span><span></span>`;
        b.children[0].textContent = ICONES_THEMES[t] || "•";
        b.children[1].textContent = t;
        b.dataset.theme = t;
        if (t === themeActif) b.classList.add("actif");
        b.onclick = () => choisirTheme(t);
        zone.appendChild(b);
    });
}

// ---------- Onglets ----------
let modeActif = "parcours";
function placerIndicateur() {
    const b = document.querySelector(".onglets button.actif");
    const ind = $("indicateur");
    ind.style.width = b.offsetWidth + "px";
    ind.style.transform = `translateX(${b.offsetLeft - 6}px)`;
}
document.querySelectorAll(".onglets button").forEach(b => {
    b.onclick = () => {
        if (b.dataset.mode === modeActif) return;
        document.querySelectorAll(".onglets button").forEach(x => x.classList.toggle("actif", x === b));
        placerIndicateur();
        modeActif = b.dataset.mode;
        document.querySelectorAll(".vue").forEach(s => s.classList.add("cache"));
        const vue = $("vue-" + modeActif);
        vue.classList.remove("cache");
        rejouerAnimation(vue, "vue");
        $("themes").classList.toggle("cache", ["alphabet", "videos", "parcours"].includes(modeActif));
        if (typeof arreterScene === "function") arreterScene();
        if ("speechSynthesis" in window) speechSynthesis.cancel();
        window.scrollTo({ top: 0, behavior: "smooth" });
        relancerMode();
    };
});
addEventListener("resize", placerIndicateur);

function relancerMode() {
    ({ parcours: () => typeof afficherParcours === "function" && afficherParcours(), cartes: nouvelleCarte, quiz: nouvelleQuestion, ecrire: nouvelleEcriture,
       liste: afficherListe, alphabet: afficherAlphabet,
       videos: () => typeof afficherScenes === "function" && afficherScenes() })[modeActif]();
}

// =====================================================================
// CARTES : retourner (toucher) et glisser (droite = je savais, gauche = à revoir)
// =====================================================================
let carteMot = null, carteOccupee = false;
const carte = $("carte");

function nouvelleCarte() {
    carteMot = choisirMot(motsDuTheme(), carteMot);
    // Remise côté français instantanée : le dos ne montre jamais l'ancienne traduction
    carte.classList.add("instant");
    carte.classList.remove("retournee", "anime");
    carte.style.transform = ""; carte.style.opacity = "";
    $("carte-tr").textContent = carteMot.tr;
    $("carte-pron").textContent = "[" + carteMot.pron + "]";
    $("carte-fr").textContent = carteMot.fr[0];
    $("carte-tr2").textContent = carteMot.tr;
    $("carte-theme").textContent = (ICONES_THEMES[carteMot.theme] || "") + " " + carteMot.theme;
    pointsNiveau($("carte-niveau"), niveau(carteMot));
    majTampons(0);
    void carte.offsetWidth;
    carte.classList.remove("instant");
    rejouerAnimation(carte, "entre");
    carteOccupee = false;
}

function retourner() {
    carte.classList.toggle("retournee");
    if (carte.classList.contains("retournee")) vibrer(8);
}

function majTampons(dx) {
    carte.querySelector(".tampon-ok").style.opacity = Math.max(0, Math.min(1, dx / 110));
    carte.querySelector(".tampon-ko").style.opacity = Math.max(0, Math.min(1, -dx / 110));
}

// Fait partir la carte d'un côté, enregistre la réponse, puis affiche la suivante
function ejecter(savait) {
    if (carteOccupee) return;
    carteOccupee = true;
    carte.classList.remove("entre");
    carte.classList.add("anime");
    majTampons(savait ? 200 : -200);
    const sens = savait ? 1 : -1;
    carte.style.transform = `translateX(${sens * 140}%) rotate(${sens * 28}deg)`;
    carte.style.opacity = "0";
    vibrer(savait ? 15 : [20, 40, 20]);
    resultat(carteMot, savait);
    if (savait && niveau(carteMot) === 4) confettisSur(carte);
    setTimeout(nouvelleCarte, 320);
}

// Glisser au doigt ou à la souris
(() => {
    let x0 = 0, y0 = 0, dx = 0, appui = false, glisse = false;
    carte.addEventListener("pointerdown", e => {
        if (carteOccupee) return;
        appui = true; glisse = false; dx = 0; x0 = e.clientX; y0 = e.clientY;
        carte.classList.remove("anime", "entre");
        carte.setPointerCapture(e.pointerId);
    });
    carte.addEventListener("pointermove", e => {
        if (!appui) {
            // Inclinaison 3D au survol (souris)
            if (e.pointerType !== "mouse" || carteOccupee) return;
            const r = carte.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
            carte.style.transform = `rotateX(${-py * 10}deg) rotateY(${px * 12}deg)`;
            return;
        }
        dx = e.clientX - x0;
        const dy = e.clientY - y0;
        if (!glisse && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { glisse = true; carte.classList.add("glisse"); }
        if (glisse) {
            carte.style.transform = `translateX(${dx}px) rotate(${dx / 14}deg) rotateY(${dx / 30}deg)`;
            majTampons(dx);
        }
    });
    const relacher = () => {
        if (!appui) return;
        appui = false;
        carte.classList.remove("glisse");
        if (glisse) {
            if (Math.abs(dx) > 100) ejecter(dx > 0);
            else { carte.classList.add("anime"); carte.style.transform = ""; majTampons(0); }
        } else retourner();
    };
    carte.addEventListener("pointerup", relacher);
    carte.addEventListener("pointercancel", () => { appui = false; carte.classList.add("anime"); carte.style.transform = ""; majTampons(0); });
    carte.addEventListener("pointerleave", e => { if (!appui && e.pointerType === "mouse" && !carteOccupee) { carte.classList.add("anime"); carte.style.transform = ""; } });
})();

$("carte-ecouter").onclick = () => parler(carteMot.tr);
$("carte-connu").onclick = () => ejecter(true);
$("carte-revoir").onclick = () => ejecter(false);
document.addEventListener("keydown", e => {
    if (modeActif !== "cartes" || document.activeElement.tagName === "INPUT") return;
    if (e.code === "Space") { e.preventDefault(); retourner(); }
    if (e.code === "ArrowRight") ejecter(true);
    if (e.code === "ArrowLeft") ejecter(false);
});

// =====================================================================
// QUIZ (QCM)
// =====================================================================
let quizMot = null;
const sens = nom => document.querySelector(`input[name="${nom}"]:checked`).value;

function nouvelleQuestion() {
    quizMot = choisirMot(motsDuTheme(), quizMot);
    const trVersFr = sens("sens-quiz") === "tr-fr";
    $("quiz-consigne").textContent = trVersFr ? "Bu ne demek…" : "Fransızcası nedir…";
    $("quiz-question").textContent = trVersFr ? quizMot.tr : quizMot.fr[0];
    $("quiz-ecouter").classList.toggle("cache", !trVersFr);
    $("quiz-retour").textContent = ""; $("quiz-retour").className = "retour-msg";
    $("quiz-suivant").classList.add("cache");
    rejouerAnimation($("quiz-carte"), "entre");

    // 3 mauvaises réponses, de préférence du même thème, sans doublon de texte
    const texte = m => trVersFr ? m.fr[0] : m.tr;
    let pool = MOTS.filter(m => m.theme === quizMot.theme && m !== quizMot);
    if (pool.length < 3) pool = MOTS.filter(m => m !== quizMot);
    const vus = new Set([texte(quizMot)]), mauvais = [];
    for (const m of melanger(pool)) { if (!vus.has(texte(m))) { vus.add(texte(m)); mauvais.push(m); } if (mauvais.length === 3) break; }

    const zone = $("quiz-choix");
    zone.innerHTML = "";
    melanger([quizMot, ...mauvais]).forEach(opt => {
        const b = document.createElement("button");
        b.textContent = texte(opt);
        b.dataset.bon = opt === quizMot;
        b.onclick = () => repondreQuiz(b, opt === quizMot);
        zone.appendChild(b);
    });
    if (trVersFr) parler(quizMot.tr);
}

function repondreQuiz(bouton, bon) {
    document.querySelectorAll("#quiz-choix button").forEach(b => {
        b.disabled = true;
        if (b.dataset.bon === "true") b.classList.add("bon");
    });
    if (!bon) bouton.classList.add("faux");
    resultat(quizMot, bon);
    const r = $("quiz-retour");
    r.className = "retour-msg " + (bon ? "ok" : "ko");
    r.textContent = bon ? ["Bravo ! 🎉", "Super ! ✨", "Génial ! 🚀", "Très bien ! 👏"][Math.floor(Math.random() * 4)]
                        : `${quizMot.tr} = ${quizMot.fr[0]}`;
    if (bon) { confettisSur(bouton); vibrer(15); } else { vibrer([30, 50, 30]); parler(quizMot.tr); }
    $("quiz-suivant").classList.remove("cache");
}
$("quiz-suivant").onclick = nouvelleQuestion;
$("quiz-ecouter").onclick = () => parler(quizMot.tr);
document.querySelectorAll('input[name="sens-quiz"]').forEach(r => r.onchange = nouvelleQuestion);

// =====================================================================
// ÉCRIRE
// =====================================================================
let ecrireMot = null, ecrireFini = false;

function nouvelleEcriture() {
    ecrireMot = choisirMot(motsDuTheme(), ecrireMot);
    ecrireFini = false;
    const trVersFr = sens("sens-ecrire") === "tr-fr";
    $("ecrire-consigne").textContent = trVersFr ? "Türkçeye çevirin" : "Fransızcaya çevirin";
    $("ecrire-question").textContent = trVersFr ? ecrireMot.tr : ecrireMot.fr[0];
    $("ecrire-ecouter").classList.toggle("cache", !trVersFr);
    $("clavier").classList.toggle("cache", trVersFr);
    const champ = $("ecrire-reponse");
    champ.value = ""; champ.disabled = false;
    $("ecrire-retour").textContent = ""; $("ecrire-retour").className = "retour-msg";
    $("ecrire-suivant").classList.add("cache");
    rejouerAnimation($("ecrire-carte"), "entre");
    if (matchMedia("(pointer: fine)").matches) champ.focus();
}

$("ecrire-form").onsubmit = e => {
    e.preventDefault();
    if (ecrireFini) return nouvelleEcriture();
    const saisie = $("ecrire-reponse").value;
    if (!saisie.trim()) return;
    const trVersFr = sens("sens-ecrire") === "tr-fr";
    const attendues = trVersFr ? ecrireMot.fr : [ecrireMot.tr];
    const r = $("ecrire-retour");
    const exact = attendues.some(a => normaliser(a) === normaliser(saisie));
    // En français, une réponse sans les accents est acceptée, mais signalée
    const presque = !exact && !trVersFr && attendues.some(a => normaliser(a, true) === normaliser(saisie, true));

    if (exact) { r.className = "retour-msg ok"; r.textContent = "Doğru! Bravo 🎉"; confettisSur($("ecrire-carte")); vibrer(15); }
    else if (presque) { r.className = "retour-msg ok"; r.textContent = `Neredeyse! Aksanlara dikkat: ${ecrireMot.tr}`; }
    else { r.className = "retour-msg ko"; r.textContent = `Cevap: ${trVersFr ? ecrireMot.fr.join(" / ") : ecrireMot.tr}`; vibrer([30, 50, 30]); rejouerAnimation($("ecrire-carte"), "secoue"); }
    resultat(ecrireMot, exact || presque);
    parler(ecrireMot.tr);
    ecrireFini = true;
    $("ecrire-reponse").disabled = true;
    $("ecrire-suivant").classList.remove("cache");
};
$("ecrire-suivant").onclick = nouvelleEcriture;
$("ecrire-ecouter").onclick = () => parler(ecrireMot.tr);
document.querySelectorAll('input[name="sens-ecrire"]').forEach(r => r.onchange = nouvelleEcriture);

// Clavier des lettres turques
["é", "è", "ê", "à", "ç", "ù", "â", "î", "ô", "û", "ë", "ï", "œ"].forEach(l => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = l;
    b.onpointerdown = e => e.preventDefault(); // garde le clavier du téléphone ouvert
    b.onclick = () => {
        const champ = $("ecrire-reponse");
        if (champ.disabled) return;
        const debut = champ.selectionStart ?? champ.value.length, fin = champ.selectionEnd ?? debut;
        champ.value = champ.value.slice(0, debut) + l + champ.value.slice(fin);
        champ.focus(); champ.setSelectionRange(debut + 1, debut + 1);
    };
    $("clavier").appendChild(b);
});

// =====================================================================
// LEXIQUE (groupé par thème)
// =====================================================================
// Le lexique s'affiche par paquets de 150 mots pour rester fluide
const PAQUET_LEXIQUE = 150;
let lexiqueTrouves = [], lexiqueAffiches = 0, lexiqueThemeCourant = null;

function afficherListe() {
    const q = normaliser($("recherche").value, true);
    $("liste-corps").innerHTML = "";
    lexiqueTrouves = motsDuTheme().filter(m => !q || normaliser(m.tr, true).includes(q) || m.fr.some(f => normaliser(f, true).includes(q)));
    $("liste-compte").textContent = `${lexiqueTrouves.length} kelime`;
    lexiqueAffiches = 0; lexiqueThemeCourant = null;
    afficherPaquetLexique();
}

function afficherPaquetLexique() {
    const corps = $("liste-corps");
    const paquet = lexiqueTrouves.slice(lexiqueAffiches, lexiqueAffiches + PAQUET_LEXIQUE);
    lexiqueAffiches += paquet.length;
    let themeCourant = lexiqueThemeCourant;
    const frag = document.createDocumentFragment();
    paquet.forEach(m => {
        if (m.theme !== themeCourant) {
            themeCourant = m.theme;
            const h = document.createElement("div");
            h.className = "titre-groupe";
            h.textContent = (ICONES_THEMES[m.theme] || "") + " " + m.theme;
            frag.appendChild(h);
        }
        const ligne = document.createElement("div");
        ligne.className = "ligne-mot";
        ligne.innerHTML = `<div class="textes"><b></b><small></small><div class="fr"></div></div><span class="niveau-points"></span><button title="Dinle">🔊</button>`;
        ligne.querySelector("b").textContent = m.tr;
        ligne.querySelector("small").textContent = "[" + m.pron + "]";
        ligne.querySelector(".fr").textContent = m.fr.join(", ");
        pointsNiveau(ligne.querySelector(".niveau-points"), niveau(m));
        ligne.querySelector("button").onclick = () => parler(m.tr);
        frag.appendChild(ligne);
    });
    lexiqueThemeCourant = themeCourant;
    corps.appendChild(frag);
    const reste = lexiqueTrouves.length - lexiqueAffiches;
    $("liste-plus").classList.toggle("cache", reste <= 0);
    $("liste-plus").textContent = `Daha fazla kelime göster (${reste} kaldı)`;
}
let minuterieRecherche = null;
$("recherche").oninput = () => { clearTimeout(minuterieRecherche); minuterieRecherche = setTimeout(afficherListe, 150); };
$("liste-plus").onclick = afficherPaquetLexique;

// =====================================================================
// ALPHABET
// =====================================================================
function afficherAlphabet() {
    afficherReglageVoix();
    const zone = $("alphabet");
    if (zone.childElementCount) return;
    ALPHABET.forEach(([lettre, son, explication, exemple], i) => {
        const d = document.createElement("div");
        d.className = "lettre";
        d.style.animation = `entree .45s ${i * 0.03}s var(--doux) backwards`;
        d.innerHTML = `<b></b><div></div><span></span>`;
        d.children[0].textContent = lettre;
        d.children[1].textContent = "« " + son + " »";
        d.children[2].textContent = explication;
        d.onclick = () => parler(exemple || lettre);
        zone.appendChild(d);
    });
}

// ---------- Réglage de la voix ----------
function afficherReglageVoix() {
    const menu = $("choix-voix"), info = $("voix-info");
    if (!menu) return;
    const liste = voixTurques(), actuelle = voixTurque();
    menu.innerHTML = "";
    if (!liste.length) {
        menu.disabled = true;
        menu.innerHTML = "<option>Bu cihazda Fransızca ses yok</option>";
        info.textContent = "Telaffuzu duymak için bir Fransızca ses yükleyin (aşağıya bakın).";
        return;
    }
    menu.disabled = false;
    liste.forEach((v, i) => {
        const o = document.createElement("option");
        o.value = v.voiceURI;
        o.textContent = (qualiteVoix(v) >= 30 ? "⭐ " : "") + v.name + (i === 0 ? " (recommandée)" : "");
        o.selected = actuelle && v.voiceURI === actuelle.voiceURI;
        menu.appendChild(o);
    });
    info.textContent = liste.length + " Fransızca ses mevcut" +
        (qualiteVoix(liste[0]) < 30 ? " · hiçbiri yüksek kaliteli değil: daha iyisini yükleyin (aşağıya bakın)" : "");
}
if ($("choix-voix")) {
    $("choix-voix").onchange = e => { localStorage.setItem(CLE_VOIX, e.target.value); parler("Bonjour ! J'apprends le français."); };
    $("tester-voix").onclick = () => parler("Bonjour ! Comment ça va ? J'apprends le français.");
    if ("speechSynthesis" in window) speechSynthesis.addEventListener("voiceschanged", afficherReglageVoix);
}

$("reinitialiser").onclick = () => {
    if (confirm("Tüm ilerlemeniz silinsin mi?")) {
        prog = { xp: 0, serie: 0, niveaux: {} };
        sauver();
        if (typeof afficherParcours === "function") afficherParcours();
    }
};

// =====================================================================
// APPLICATION INSTALLABLE (PWA)
// =====================================================================
if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js");

let invitation = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); invitation = e; $("installer").classList.remove("cache"); });
$("installer").onclick = async () => {
    if (!invitation) return;
    invitation.prompt(); await invitation.userChoice;
    invitation = null; $("installer").classList.add("cache");
};
addEventListener("appinstalled", () => $("installer").classList.add("cache"));

const estIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const estInstallee = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
if (estIOS && !estInstallee && !localStorage.getItem("fr-aide-ios-vue")) $("aide-ios").classList.remove("cache");
$("fermer-ios").onclick = () => { $("aide-ios").classList.add("cache"); localStorage.setItem("fr-aide-ios-vue", "1"); };

// =====================================================================
// DÉMARRAGE
// =====================================================================
if ("speechSynthesis" in window) speechSynthesis.getVoices(); // précharge les voix
afficherThemes();
majStats();
nouvelleCarte();
requestAnimationFrame(placerIndicateur);
