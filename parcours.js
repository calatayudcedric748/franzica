// ===== PARCOURS (Fransızca Öğren) : un chemin de leçons avec XP, étoiles, niveaux, série de jours et succès =====

// Ordre pédagogique des thèmes : les bases d'abord, le vocabulaire spécialisé ensuite
const ORDRE_THEMES = [
    "Salutations", "Pronoms", "Nombres", "Couleurs", "Famille", "Questions", "Jours", "Phrases utiles",
    "Nourriture", "Verbes", "Adjectifs", "Corps", "Maison", "Vêtements", "Mois", "Animaux", "Directions",
    "Voyage", "Ville", "Émotions", "Nature et météo", "Métiers", "École", "Expressions", "Noms courants",
    "Cuisine turque", "Loisirs et sport", "Transports", "Santé", "Argent et commerce", "Travail et bureau",
    "Technologie", "Adverbes et liaisons", "Mesures et formes", "Géographie et pays", "Arts et culture",
    "Religion et traditions", "Médias et communication", "Matériaux", "Agriculture", "Sciences",
    "Société et politique", "Droit et justice"
].map(t => THEMES_TR[t] || t);
const TAILLE_UNITE = 24, TAILLE_LECON = 6, UNITES_PAR_SECTION = 8;
const NOMS_SECTIONS = ["İlk adımlar", "Temeller", "Günlük hayat", "Kendini idare etmek", "Sohbet", "Derinleşmek"];
const COULEURS_UNITES = ["#1d4ed8", "#e11d48", "#16a34a", "#9333ea", "#ea580c", "#0891b2", "#db2777", "#65a30d"];
const nomSection = k => k < NOMS_SECTIONS.length ? NOMS_SECTIONS[k]
    : k < 15 ? "Orta seviye " + (k - NOMS_SECTIONS.length + 1) : "İleri seviye " + (k - 14);

// Découpe une liste en paquets ; un dernier paquet trop petit rejoint le précédent
function decouper(liste, taille, min) {
    const paquets = [];
    for (let i = 0; i < liste.length; i += taille) paquets.push(liste.slice(i, i + taille));
    if (paquets.length > 1 && paquets[paquets.length - 1].length < min) paquets[paquets.length - 2].push(...paquets.pop());
    return paquets;
}

// Construction du parcours : chaque thème est découpé en unités de 24 mots, puis les unités sont
// entrelacées (1re partie de chaque thème, puis 2e partie…) et regroupées en sections de 8 unités.
const PARCOURS = (() => {
    const themes = [...ORDRE_THEMES.filter(t => VOCABULAIRE[t]), ...Object.keys(VOCABULAIRE).filter(t => !ORDRE_THEMES.includes(t))];
    const morceaux = themes.map(t => decouper(MOTS.filter(m => m.theme === t), TAILLE_UNITE, 8));
    const unites = [], sections = [], noeuds = [];
    for (let r = 0; ; r++) {
        let ajout = false;
        themes.forEach((t, k) => {
            const p = morceaux[k][r];
            if (p) { ajout = true; unites.push({ theme: t, partie: r, nbParties: morceaux[k].length, mots: p }); }
        });
        if (!ajout) break;
    }
    unites.forEach((u, i) => {
        u.num = i + 1;
        u.id = u.theme + "#" + u.partie;
        u.couleur = COULEURS_UNITES[i % COULEURS_UNITES.length];
        u.titre = u.theme + (u.nbParties > 1 ? " " + (u.partie + 1) : "");
        const s = Math.floor(i / UNITES_PAR_SECTION);
        if (!sections[s]) sections[s] = { num: s + 1, nom: nomSection(s), unites: [] };
        u.section = sections[s];
        sections[s].unites.push(u);
        u.noeuds = decouper(u.mots, TAILLE_LECON, 3).map((mots, j) => ({ id: u.id + "/L" + j, type: "lecon", num: j + 1, mots, unite: u }));
        u.noeuds.push({ id: u.id + "/R", type: "revision", mots: u.mots, unite: u });
        u.noeuds.forEach(n => { n.index = noeuds.length; noeuds.push(n); });
    });
    sections.forEach(s => {
        s.noeuds = s.unites.flatMap(u => u.noeuds);
        s.mots = s.unites.flatMap(u => u.mots);
    });
    return { unites, sections, noeuds };
})();

// ---------- Progression du parcours ----------
function dp() {
    if (!prog.parcours) prog.parcours = { faits: {}, lecons: 0, parfaites: 0, meilleurCombo: 0, succes: [] };
    if (!prog.objectif) prog.objectif = 50;
    return prog.parcours;
}
const etoilesDe = n => dp().faits[n.id] || 0;
function etatNoeud(n) {
    if (etoilesDe(n)) return "fait";
    return n.index === 0 || etoilesDe(PARCOURS.noeuds[n.index - 1]) ? "ouvert" : "ferme";
}
const noeudActuel = () => PARCOURS.noeuds.find(n => !etoilesDe(n));
const totalEtoiles = () => Object.values(dp().faits).reduce((a, b) => a + b, 0);

// Niveau du joueur : niveau n atteint à 50·n·(n−1) XP (0, 100, 300, 600, 1000…)
const xpPourNiveau = n => 50 * n * (n - 1);
function niveauJoueur(xp) { let n = 1; while (xp >= xpPourNiveau(n + 1)) n++; return n; }
const TITRES_NIVEAUX = ["Yeni başlayan", "Meraklı", "Çırak", "Gezgin", "Konuşkan", "Alışkın", "Deneyimli", "İleri", "Uzman", "Usta", "Efsane"];
const titreNiveau = n => TITRES_NIVEAUX[Math.min(TITRES_NIVEAUX.length - 1, Math.floor((n - 1) / 3))];

// ---------- Succès ----------
const SUCCES = [
    { id: "premiere", icone: "🌱", nom: "İlk adımlar", desc: "Bir ders bitir", test: p => p.lecons >= 1 },
    { id: "dix", icone: "📘", nom: "Çalışkan", desc: "10 ders bitir", test: p => p.lecons >= 10 },
    { id: "cinquante", icone: "🏃", nom: "Maraton", desc: "50 ders bitir", test: p => p.lecons >= 50 },
    { id: "parfait", icone: "💎", nom: "Hatasız", desc: "Kusursuz bir ders (3 yıldız)", test: p => p.parfaites >= 1 },
    { id: "perfection", icone: "👑", nom: "Mükemmeliyetçi", desc: "10 kusursuz ders", test: p => p.parfaites >= 10 },
    { id: "combo", icone: "⚡", nom: "Kombo", desc: "Art arda 10 doğru cevap", test: p => p.meilleurCombo >= 10 },
    { id: "feu3", icone: "🔥", nom: "Alev aldı", desc: "3 gün üst üste", test: () => serieJours() >= 3 },
    { id: "feu7", icone: "📅", nom: "Bir hafta", desc: "7 gün üst üste", test: () => serieJours() >= 7 },
    { id: "feu30", icone: "🏆", nom: "Durdurulamaz", desc: "30 gün üst üste", test: () => serieJours() >= 30 },
    { id: "mots100", icone: "🧠", nom: "Kelime hazinesi", desc: "100 kelime öğren", test: () => MOTS.filter(m => niveau(m) >= 1).length >= 100 },
    { id: "mots1000", icone: "📚", nom: "Poliglot", desc: "1.000 kelime öğren", test: () => MOTS.filter(m => niveau(m) >= 1).length >= 1000 },
    { id: "section1", icone: "🎓", nom: "Mezun", desc: "1. bölümü bitir", test: () => PARCOURS.sections[0].noeuds.every(n => etoilesDe(n)) },
    { id: "xp1000", icone: "⭐", nom: "1.000 XP", desc: "1.000 XP kazan", test: () => prog.xp >= 1000 },
    { id: "objectif", icone: "🎯", nom: "Hedefe ulaşıldı", desc: "Günlük hedefe ulaş", test: () => xpDuJour() >= prog.objectif }
];
// Renvoie les succès obtenus depuis la dernière vérification
function verifierSucces() {
    const p = dp(), nouveaux = [];
    SUCCES.forEach(s => { if (!p.succes.includes(s.id) && s.test(p)) { p.succes.push(s.id); nouveaux.push(s); } });
    return nouveaux;
}

// ---------- Effets sonores (générés, aucun fichier) ----------
const CLE_SONS = "fr-sons-v1";
const sons = (() => {
    let ctx = null;
    function jouer(notes, type = "sine", volume = .12) {
        if (localStorage.getItem(CLE_SONS) === "0") return;
        try {
            ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
            const t0 = ctx.currentTime + .01;
            notes.forEach(([f, dt, duree]) => {
                const o = ctx.createOscillator(), g = ctx.createGain();
                o.type = type; o.frequency.value = f;
                g.gain.setValueAtTime(.0001, t0 + dt);
                g.gain.exponentialRampToValueAtTime(volume, t0 + dt + .015);
                g.gain.exponentialRampToValueAtTime(.0001, t0 + dt + duree);
                o.connect(g).connect(ctx.destination);
                o.start(t0 + dt); o.stop(t0 + dt + duree + .05);
            });
        } catch { /* pas de son sur cet appareil */ }
    }
    return {
        bon: () => jouer([[784, 0, .12], [1175, .08, .22]]),
        faux: () => jouer([[311, 0, .16], [233, .12, .26]], "triangle", .1),
        paire: () => jouer([[988, 0, .12]], "sine", .08),
        fin: () => jouer([[523, 0, .16], [659, .12, .16], [784, .24, .16], [1047, .36, .45]])
    };
})();
function majBoutonSons() { $("lecon-sons").textContent = localStorage.getItem(CLE_SONS) === "0" ? "🔇" : "🔈"; }
$("lecon-sons").onclick = () => {
    localStorage.setItem(CLE_SONS, localStorage.getItem(CLE_SONS) === "0" ? "1" : "0");
    majBoutonSons();
};
majBoutonSons();

// Petit outil de création d'éléments
function el(tag, classe, texte) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texte != null) e.textContent = texte;
    return e;
}

// =====================================================================
// AFFICHAGE DU CHEMIN
// =====================================================================
const sectionsOuvertes = new Set();

function afficherParcours() {
    dp();
    const actuel = noeudActuel();
    if (!sectionsOuvertes.size) sectionsOuvertes.add(actuel ? actuel.unite.section.num : 1);
    afficherTableauBord(actuel);
    const zone = $("chemin");
    zone.innerHTML = "";
    PARCOURS.sections.forEach(s => zone.appendChild(rendreSection(s, actuel)));
    afficherSucces();
}

function afficherTableauBord(actuel) {
    const n = niveauJoueur(prog.xp), bas = xpPourNiveau(n), haut = xpPourNiveau(n + 1);
    $("p-niveau").textContent = n;
    $("p-titre-niveau").textContent = titreNiveau(n);
    $("p-niv-barre").style.width = ((prog.xp - bas) / (haut - bas) * 100) + "%";
    $("p-niv-texte").textContent = `${prog.xp} XP · seviye ${n + 1} için ${haut - prog.xp} XP kaldı`;
    $("p-jours").textContent = serieJours();
    $("p-etoiles").textContent = totalEtoiles();
    const fait = xpDuJour(), obj = prog.objectif;
    $("p-obj").textContent = `${Math.min(fait, obj)}/${obj}`;
    $("p-obj-anneau").style.strokeDashoffset = 97.4 * (1 - Math.min(1, fait / obj));
    $("p-obj-choix").value = obj;
    document.querySelector(".tuile-stat.objectif").classList.toggle("atteint", fait >= obj);
    document.querySelector(".tuile-stat.flamme").classList.toggle("eteinte", !xpDuJour());

    // Les 7 derniers jours
    const semaine = $("p-semaine");
    semaine.innerHTML = "";
    const noms = ["Pz", "Pt", "Sa", "Ça", "Pe", "Cu", "Ct"];
    for (let k = 6; k >= 0; k--) {
        const d = new Date(); d.setDate(d.getDate() - k);
        const xp = (prog.jours || {})[cleJour(d)] || 0;
        const j = el("span", "jour" + (xp ? " actif" : "") + (k === 0 ? " aujourdhui" : ""));
        j.append(el("i", null, xp ? "🔥" : ""), el("small", null, noms[d.getDay()]));
        j.title = xp ? `${xp} XP` : "Etkinlik yok";
        semaine.appendChild(j);
    }

    const b = $("p-continuer");
    if (actuel) {
        b.textContent = "";
        b.append(el("span", null, "▶ " + (etoilesDe(PARCOURS.noeuds[0]) ? "Devam et" : "Başla")),
                 el("small", null, `Ünite ${actuel.unite.num} · ${actuel.unite.titre} · ${actuel.type === "revision" ? "Tekrar" : "Ders " + actuel.num}`));
        b.onclick = () => demarrerLecon(actuel);
    } else {
        b.textContent = "🏆 Yol tamamlandı! Rastgele bir tekrar yapın";
        b.onclick = () => demarrerLecon(PARCOURS.noeuds.filter(n => n.type === "revision")[Math.floor(Math.random() * PARCOURS.unites.length)]);
    }
}
$("p-obj-choix").onchange = e => { prog.objectif = +e.target.value; sauver(); afficherParcours(); };

function rendreSection(s, actuel) {
    const faits = s.noeuds.filter(n => etoilesDe(n)).length;
    const verrouillee = etatNoeud(s.noeuds[0]) === "ferme";
    const terminee = faits === s.noeuds.length;
    const ouverte = sectionsOuvertes.has(s.num);
    const bloc = el("div", "section-parcours" + (verrouillee ? " verrouillee" : "") + (terminee ? " terminee" : "") + (ouverte ? " ouverte" : ""));

    const entete = el("button", "entete-section");
    const textes = el("div", "textes-section");
    textes.append(el("small", null, `Bölüm ${s.num}`), el("b", null, s.nom),
                  el("span", null, `${faits}/${s.noeuds.length} adım · ${s.mots.length} kelime`));
    const barre = el("span", "barre-section"), plein = el("i");
    plein.style.width = (faits / s.noeuds.length * 100) + "%";
    barre.appendChild(plein); textes.appendChild(barre);
    entete.append(el("span", "icone-section", terminee ? "✅" : verrouillee ? "🔒" : "📍"), textes, el("span", "chevron", "›"));
    entete.onclick = () => {
        if (sectionsOuvertes.has(s.num)) sectionsOuvertes.delete(s.num); else sectionsOuvertes.add(s.num);
        bloc.replaceWith(rendreSection(s, noeudActuel()));
    };
    bloc.appendChild(entete);

    if (verrouillee && s.num > 1) {
        const saut = el("button", "bouton-saut", "⏩ Zaten biliyorum: buraya atlamak için sınava gir");
        saut.onclick = () => demarrerLecon({ id: "saut-" + s.num, type: "saut", section: s, mots: PARCOURS.sections[s.num - 2].mots, unite: s.unites[0] });
        bloc.appendChild(saut);
    }

    if (ouverte) s.unites.forEach(u => bloc.appendChild(rendreUnite(u, actuel)));
    return bloc;
}

function rendreUnite(u, actuel) {
    const zone = el("div", "unite");
    zone.style.setProperty("--c", u.couleur);
    const banniere = el("div", "banniere-unite");
    const t = el("div");
    t.append(el("small", null, `Ünite ${u.num}`), el("b", null, u.titre), el("span", null, `${u.mots.length} kelime · ${u.noeuds.length - 1} ders + tekrar`));
    banniere.append(t, el("span", "icone-unite", ICONES_THEMES[u.theme] || "📘"));
    zone.appendChild(banniere);

    const chemin = el("div", "noeuds");
    const decalage = u.num % 2 ? 1 : -1;
    u.noeuds.forEach((n, j) => {
        const etat = etatNoeud(n), estActuel = n === actuel;
        const rangee = el("div", "rangee-noeud");
        rangee.style.setProperty("--x", Math.round(Math.sin(j * Math.PI / 3) * 70 * decalage) + "px");
        const b = el("button", `noeud ${etat}${estActuel ? " actuel" : ""}${n.type === "revision" ? " revision" : ""}`);
        b.dataset.id = n.id;
        b.style.animationDelay = (j * .05) + "s";
        b.appendChild(el("span", "noeud-icone", n.type === "revision" ? (etat === "fait" ? "🏆" : "🎁") : etat === "fait" ? "✓" : etat === "ferme" ? "🔒" : "★"));
        if (estActuel) b.appendChild(el("span", "noeud-bulle", etoilesDe(PARCOURS.noeuds[0]) ? "BURADASIN" : "BAŞLA"));
        rangee.appendChild(b);
        if (etat === "fait") rangee.appendChild(el("span", "noeud-etoiles", "★".repeat(etoilesDe(n)) + "☆".repeat(3 - etoilesDe(n))));
        b.onclick = () => ouvrirBulle(rangee, n, etat);
        chemin.appendChild(rangee);
    });
    zone.appendChild(chemin);
    return zone;
}

// Bulle d'information sous un nœud
function ouvrirBulle(rangee, n, etat) {
    const deja = rangee.querySelector(".bulle-noeud");
    document.querySelectorAll(".bulle-noeud").forEach(b => b.remove());
    if (deja) return;
    const bulle = el("div", "bulle-noeud");
    const titre = n.type === "revision" ? `Tekrar · ${n.unite.titre}` : `Ders ${n.num} · ${n.unite.titre}`;
    bulle.appendChild(el("b", null, titre));
    if (etat === "ferme") {
        bulle.appendChild(el("p", null, "🔒 Bunu açmak için önceki adımları bitirin."));
        rejouerAnimation(rangee.querySelector(".noeud"), "secoue");
        vibrer(20);
    } else {
        const apercu = n.type === "revision" ? "Ünitenin tüm kelimeleri, yardımsız" : n.mots.map(m => m.tr).join(" · ");
        bulle.appendChild(el("p", null, apercu));
        const go = el("button", "principal", etat === "fait" ? `Tekrar yap · ${"★".repeat(etoilesDe(n))}` : n.type === "revision" ? "Tekrara başla · +bonus XP" : "Başla · +XP");
        go.onclick = () => demarrerLecon(n);
        bulle.appendChild(go);
    }
    rangee.appendChild(bulle);
}

function afficherSucces() {
    const zone = $("p-succes"), obtenus = dp().succes;
    zone.innerHTML = "";
    SUCCES.forEach(s => {
        const ok = obtenus.includes(s.id);
        const d = el("div", "badge" + (ok ? " obtenu" : ""));
        d.append(el("span", null, s.icone), el("b", null, s.nom), el("small", null, s.desc));
        zone.appendChild(d);
    });
}

// =====================================================================
// LEÇON
// =====================================================================
let L = null; // état de la leçon en cours

const sonDisponible = () => "speechSynthesis" in window && voixTurques().length > 0;
const motsDe = t => t.replace(/[!?.,;:«»"“”…]/g, " ").split(/\s+/).filter(Boolean).map(w => w.toLowerCase());
// Mots pour l'exercice des paires : jamais deux fois la même traduction
function motsPaires(liste) {
    const vus = new Set(), r = [];
    for (const m of melanger(liste)) {
        const a = normaliser(m.tr), b = normaliser(m.fr[0]);
        if (vus.has(a) || vus.has("fr:" + b)) continue;
        vus.add(a); vus.add("fr:" + b); r.push(m);
        if (r.length === 5) break;
    }
    return r;
}
const construisible = m => { const n = motsDe(m.tr).length; return n >= 2 && n <= 7; };

// Choisit un exercice « difficile » pour un mot
function typeDifficile(m) {
    const types = ["fr-tr", "ecrire", "tr-fr"];
    if (sonDisponible()) types.push("ecoute", "ecoute");
    if (construisible(m)) types.push("construire", "construire", "construire");
    return types[Math.floor(Math.random() * types.length)];
}

function construireEtapes(n) {
    const etapes = [];
    if (n.type === "lecon") {
        n.mots.forEach(m => {
            if (!(m.id in prog.niveaux)) etapes.push({ t: "intro", m });
            etapes.push({ t: construisible(m) && m.id in prog.niveaux ? "construire" : "tr-fr", m });
        });
        etapes.push({ t: "paires", mots: motsPaires(n.mots) });
        melanger(n.mots).slice(0, 4).forEach(m => etapes.push({ t: typeDifficile(m), m }));
    } else {
        const nb = n.type === "saut" ? 14 : 12;
        const tires = melanger(n.mots).slice(0, nb);
        if (n.type === "revision") etapes.push({ t: "paires", mots: motsPaires(n.mots) });
        tires.forEach(m => etapes.push({ t: typeDifficile(m), m }));
    }
    return etapes;
}

function demarrerLecon(n) {
    document.querySelectorAll(".bulle-noeud").forEach(b => b.remove());
    const etapes = construireEtapes(n);
    L = { noeud: n, etapes, total: etapes.length, faites: 0, bonnes: 0, erreurs: 0, combo: 0, maxCombo: 0,
          xp: prog.xp, debut: Date.now(), vies: n.type === "saut" ? 3 : null, phase: null, fini: false };
    $("lecon").classList.remove("cache");
    rejouerAnimation($("lecon"), "ouvre");
    document.body.style.overflow = "hidden";
    $("lecon-vies").classList.toggle("cache", L.vies == null);
    majEnteteLecon();
    etapeSuivante();
}

function majEnteteLecon() {
    $("lecon-avance").style.width = (L.faites / L.total * 100) + "%";
    $("lecon-vies").textContent = L.vies != null ? "❤️ " + L.vies : "";
    const c = $("lecon-combo");
    c.textContent = L.combo >= 3 ? "🔥 " + L.combo : "";
    if (L.combo >= 3) rejouerAnimation(c, "pop");
}

function fermerLecon() {
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    $("lecon").classList.add("cache");
    document.body.style.overflow = "";
    L = null;
    afficherParcours();
    majStats();
    const actuel = document.querySelector(".noeud.actuel");
    if (actuel) setTimeout(() => actuel.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
}
$("lecon-quitter").onclick = () => {
    if (L && !L.fini && L.faites > 0 && !confirm("Dersten çıkılsın mı? Bu dersteki ilerlemeniz kaybolacak (kazanılan XP korunur).")) return;
    fermerLecon();
};

// ---------- Bouton du bas : Vérifier / Continuer ----------
function preparerBouton(texte, actif) {
    const b = $("lecon-bouton");
    b.textContent = texte;
    b.disabled = !actif;
    b.classList.remove("ok", "ko");
}
const pret = (actif = true) => { if (L && L.phase === "question") $("lecon-bouton").disabled = !actif; };

$("lecon-bouton").onclick = () => {
    if (!L) return;
    if (L.phase === "question" && L.verifier) return corriger();
    if (L.phase === "fin") return L.apresFin();
    etapeSuivante();
};
addEventListener("keydown", e => {
    // touches 1 à 4 pour choisir une réponse
    if (L && L.phase === "question" && /^[1-4]$/.test(e.key) && document.activeElement.tagName !== "INPUT") {
        const b = document.querySelectorAll("#lecon-corps .choix button")[+e.key - 1];
        if (b) b.click();
        return;
    }
    if (!L || e.key !== "Enter" || $("lecon-bouton").disabled) return;
    if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
    e.preventDefault();
    $("lecon-bouton").click();
});

function etapeSuivante() {
    const r = $("lecon-retour");
    r.className = "lecon-retour";
    $("lecon-bas").className = "lecon-bas";
    if (L.vies === 0) return finLecon(false);
    if (!L.etapes.length) return finLecon(true);
    const e = L.etapes.shift();
    L.courante = e; L.verifier = null; L.phase = "question";
    const corps = $("lecon-corps");
    corps.innerHTML = "";
    const zone = el("div", "exercice");
    corps.appendChild(zone);
    ({ intro: exIntro, "tr-fr": exChoix, "fr-tr": exChoix, ecoute: exChoix, ecrire: exEcrire, construire: exConstruire, paires: exPaires })[e.t](zone, e);
    corps.scrollTop = 0;
}

// Après « Vérifier »
function corriger() {
    const e = L.courante, { bon, presque, solution } = L.verifier();
    L.phase = "retour";
    const m = e.m;
    resultat(m, bon);
    if (bon) {
        L.faites++; L.bonnes++; L.combo++;
        L.maxCombo = Math.max(L.maxCombo, L.combo);
        sons.bon(); vibrer(15);
    } else {
        L.erreurs++; L.combo = 0;
        if (L.vies != null) L.vies--;
        else L.etapes.push({ ...e }); // on retravaille ce mot à la fin de la leçon
        sons.faux(); vibrer([30, 50, 30]);
        rejouerAnimation($("lecon-corps").firstChild, "secoue");
    }
    document.querySelectorAll("#lecon-corps input, #lecon-corps button:not(.son-rond)").forEach(x => x.disabled = true);
    const r = $("lecon-retour");
    r.className = "lecon-retour visible " + (bon ? "ok" : "ko");
    $("lecon-bas").className = "lecon-bas " + (bon ? "ok" : "ko");
    $("lecon-retour-titre").textContent = bon
        ? (presque ? "Neredeyse mükemmel!" : ["Harika! 🎉", "Bravo! ✨", "Aferin! 👏", "Süper! 🚀", "Çok iyi! 💪", "Mükemmel! ⭐"][Math.floor(Math.random() * 6)])
        : "Doğru cevap:";
    $("lecon-retour-texte").textContent = bon ? (presque ? "Aksanlara dikkat: " + solution : (L.combo >= 3 ? `Art arda ${L.combo} doğru cevap!` : "")) : solution;
    preparerBouton("Devam et", true);
    $("lecon-bouton").classList.add(bon ? "ok" : "ko");
    majEnteteLecon();
    if (e.t !== "ecoute" || !bon) setTimeout(() => parler(m.tr), 250);
}

// ---------- Exercices ----------
function consigne(zone, texte) { zone.appendChild(el("h2", "consigne", texte)); }
function boutonSon(texte, lent) {
    const b = el("button", "son-rond" + (lent ? " lent" : ""), lent ? "🐢" : "🔊");
    b.type = "button";
    b.title = lent ? "Yavaş dinle" : "Dinle";
    b.onclick = () => lent ? parlerLent(texte) : parler(texte);
    return b;
}
function parlerLent(texte) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte);
    u.lang = "fr-FR"; u.rate = 0.55;
    const v = voixTurque(); if (v) u.voice = v;
    speechSynthesis.speak(u);
}

// Nouveau mot : on le présente avant de le demander
function exIntro(zone, e) {
    const m = e.m;
    consigne(zone, "✨ Yeni kelime");
    const c = el("div", "carte-intro");
    c.append(boutonSon(m.tr), el("b", "intro-tr", m.tr), el("span", "intro-pron", m.pron ? "[" + m.pron + "]" : ""),
             el("span", "intro-fr", m.fr.join(" · ")));
    c.onclick = ev => { if (ev.target === c) parler(m.tr); };
    zone.appendChild(c);
    zone.appendChild(el("p", "astuce", "Dinleyin, yüksek sesle tekrarlayın, sonra devam edin."));
    L.phase = "intro";
    preparerBouton("Devam et", true);
    L.faites++; // une découverte compte dans la progression
    majEnteteLecon();
    setTimeout(() => parler(m.tr), 300);
}

// Mauvaises réponses plausibles, sans doublon ni synonyme de la bonne réponse
function distracteurs(m, texte, n = 3) {
    const essais = [
        L.noeud.mots.filter(x => x !== m),
        MOTS.filter(x => x.theme === m.theme && x !== m),
        MOTS.filter(x => x !== m)
    ];
    const vus = new Set([normaliser(texte(m))]), choisis = [];
    for (const pool of essais) {
        for (const x of melanger(pool)) {
            const t = normaliser(texte(x));
            if (vus.has(t) || x.fr.some(f => m.fr.includes(f)) || normaliser(x.tr) === normaliser(m.tr)) continue;
            vus.add(t); choisis.push(x);
            if (choisis.length === n) return choisis;
        }
    }
    return choisis;
}

// QCM : turc → français, français → turc, ou écoute
function exChoix(zone, e) {
    const m = e.m, versFr = e.t === "tr-fr";
    const texte = x => versFr ? x.fr[0] : x.tr;
    if (e.t === "tr-fr") {
        consigne(zone, "Bu kelime ne demek?");
        const q = el("div", "question-lecon");
        q.append(boutonSon(m.tr), el("b", null, m.tr));
        zone.appendChild(q);
        setTimeout(() => parler(m.tr), 250);
    } else if (e.t === "fr-tr") {
        consigne(zone, "Fransızcası nedir?");
        const q = el("div", "question-lecon");
        q.appendChild(el("b", null, "« " + m.fr[0] + " »"));
        zone.appendChild(q);
    } else {
        consigne(zone, "Ne duyuyorsunuz?");
        const q = el("div", "ecoute-zone");
        q.append(boutonSon(m.tr), boutonSon(m.tr, true));
        zone.appendChild(q);
        setTimeout(() => parler(m.tr), 300);
    }
    const choix = el("div", "choix");
    let choisi = null;
    melanger([m, ...distracteurs(m, texte)]).forEach((x, i) => {
        const b = el("button", null);
        b.append(el("small", "touche", String(i + 1)), document.createTextNode(texte(x)));
        b.onclick = () => {
            choix.querySelectorAll("button").forEach(y => y.classList.remove("choisi"));
            b.classList.add("choisi"); choisi = x; pret();
            if (!versFr) parler(x.tr);
        };
        b.dataset.bon = x === m;
        choix.appendChild(b);
    });
    zone.appendChild(choix);
    preparerBouton("Kontrol et", false);
    L.verifier = () => {
        choix.querySelectorAll("button").forEach(b => {
            if (b.dataset.bon === "true") b.classList.add("bon");
            else if (b.classList.contains("choisi")) b.classList.add("faux");
        });
        return { bon: choisi === m, solution: versFr ? `${m.tr} = ${m.fr.join(" / ")}` : `${m.tr} (${m.fr[0]})` };
    };
}

// Écrire le mot en turc
function exEcrire(zone, e) {
    const m = e.m;
    consigne(zone, "Fransızca yazın");
    const q = el("div", "question-lecon");
    q.appendChild(el("b", null, "« " + m.fr[0] + " »"));
    zone.appendChild(q);
    const champ = el("input", "champ-lecon");
    Object.assign(champ, { type: "text", placeholder: "Fransızca cevabınız…", autocomplete: "off", spellcheck: false });
    champ.setAttribute("autocapitalize", "off");
    champ.oninput = () => pret(champ.value.trim().length > 0);
    zone.appendChild(champ);
    const clavier = el("div", "clavier");
    ["é", "è", "ê", "à", "ç", "ù", "â", "î", "ô", "û", "ë", "ï", "œ"].forEach(l => {
        const b = el("button", null, l);
        b.type = "button";
        b.onpointerdown = ev => ev.preventDefault();
        b.onclick = () => {
            const d = champ.selectionStart ?? champ.value.length, f = champ.selectionEnd ?? d;
            champ.value = champ.value.slice(0, d) + l + champ.value.slice(f);
            champ.focus(); champ.setSelectionRange(d + 1, d + 1); champ.oninput();
        };
        clavier.appendChild(b);
    });
    zone.appendChild(clavier);
    zone.appendChild(el("p", "astuce", "İpucu: aksansız yazılan cevap da kabul edilir."));
    preparerBouton("Kontrol et", false);
    if (matchMedia("(pointer: fine)").matches) setTimeout(() => champ.focus(), 50);
    L.verifier = () => {
        const s = champ.value;
        const exact = normaliser(s) === normaliser(m.tr);
        const presque = !exact && normaliser(s, true) === normaliser(m.tr, true);
        champ.classList.add(exact || presque ? "bon" : "faux");
        return { bon: exact || presque, presque, solution: m.tr };
    };
}

// Reconstituer une phrase turque avec des étiquettes
function exConstruire(zone, e) {
    const m = e.m, attendus = motsDe(m.tr);
    consigne(zone, "Fransızcaya çevirin");
    const q = el("div", "question-lecon");
    q.appendChild(el("b", null, "« " + m.fr[0] + " »"));
    zone.appendChild(q);
    // quelques étiquettes pièges prises dans d'autres phrases
    const pieges = [], deja = new Set(attendus.map(x => x.toLocaleLowerCase("tr")));
    for (const x of melanger(MOTS.filter(y => y !== m && construisible(y)))) {
        for (const w of motsDe(x.tr)) {
            const k = w.toLocaleLowerCase("tr");
            if (!deja.has(k)) { deja.add(k); pieges.push(w); break; }
        }
        if (pieges.length >= Math.min(4, attendus.length + 1)) break;
    }
    const reponse = el("div", "ligne-reponse"), banque = el("div", "banque");
    const placer = b => {
        const dans = b.parentElement === reponse;
        (dans ? banque : reponse).appendChild(b);
        if (!dans) parler(b.textContent);
        pret(reponse.childElementCount > 0);
    };
    melanger([...attendus, ...pieges]).forEach(w => {
        const b = el("button", "tuile", w);
        b.onclick = () => placer(b);
        banque.appendChild(b);
    });
    zone.append(reponse, banque);
    preparerBouton("Kontrol et", false);
    L.verifier = () => {
        const donne = [...reponse.children].map(b => b.textContent).join(" ");
        const bon = normaliser(donne) === normaliser(attendus.join(" "));
        reponse.classList.add(bon ? "bon" : "faux");
        return { bon, solution: `${m.tr} (${m.fr[0]})` };
    };
}

// Associer les paires turc ↔ français
function exPaires(zone, e) {
    consigne(zone, "Eşleştirin");
    const grille = el("div", "paires");
    const gauche = el("div", "colonne"), droite = el("div", "colonne");
    let selection = null, restantes = e.mots.length;
    const rates = new Set();
    const creer = (m, cote) => {
        const b = el("button", "carte-paire", cote === "tr" ? m.tr : m.fr[0]);
        b.dataset.cote = cote;
        b.mot = m;
        b.onclick = () => {
            if (b.disabled) return;
            if (cote === "tr") parler(m.tr);
            if (!selection || selection.dataset.cote === cote) {
                if (selection) selection.classList.remove("choisi");
                selection = b; b.classList.add("choisi");
                return;
            }
            const a = selection; selection = null;
            a.classList.remove("choisi");
            if (a.mot === b.mot) {
                [a, b].forEach(x => { x.classList.add("bon"); x.disabled = true; });
                sons.paire(); vibrer(10);
                if (!rates.has(m)) resultat(m, true);
                if (--restantes === 0) {
                    L.faites++; L.bonnes++;
                    majEnteteLecon();
                    L.phase = "retour";
                    $("lecon-retour").className = "lecon-retour visible ok";
                    $("lecon-bas").className = "lecon-bas ok";
                    $("lecon-retour-titre").textContent = rates.size ? "İyi iş!" : "Mükemmel! 🎉";
                    $("lecon-retour-texte").textContent = "";
                    preparerBouton("Devam et", true);
                    $("lecon-bouton").classList.add("ok");
                    sons.bon();
                }
            } else {
                [a, b].forEach(x => { rejouerAnimation(x, "rate"); setTimeout(() => x.classList.remove("rate"), 600); });
                L.erreurs++; L.combo = 0; majEnteteLecon();
                sons.faux(); vibrer([30, 50, 30]);
                [a.mot, b.mot].forEach(x => { if (!rates.has(x)) { rates.add(x); resultat(x, false); } });
            }
        };
        return b;
    };
    melanger(e.mots).forEach(m => gauche.appendChild(creer(m, "tr")));
    melanger(e.mots).forEach(m => droite.appendChild(creer(m, "fr")));
    grille.append(gauche, droite);
    zone.appendChild(grille);
    L.phase = "paires";
    preparerBouton("Devam et", false);
}

// ---------- Fin de leçon ----------
function finLecon(reussi) {
    L.fini = true; L.phase = "fin";
    const n = L.noeud, corps = $("lecon-corps");
    corps.innerHTML = "";
    const ecran = el("div", "fin-lecon");
    $("lecon-avance").style.width = reussi ? "100%" : $("lecon-avance").style.width;

    if (!reussi) {
        ecran.append(el("div", "fin-icone", "💪"), el("h2", null, "Henüz değil…"),
                     el("p", null, "Canınız kalmadı. Bu bölümü biraz tekrar edip yeniden deneyin!"));
        corps.appendChild(ecran);
        preparerBouton("Yola dön", true);
        L.apresFin = fermerLecon;
        sons.faux();
        return;
    }

    const p = dp();
    const etoiles = L.erreurs === 0 ? 3 : L.erreurs <= 2 ? 2 : 1;
    const objectifAvant = xpDuJour() >= prog.objectif;
    let bonus = n.type === "revision" ? 30 : n.type === "saut" ? 50 : 15;
    if (etoiles === 3) bonus += 10;
    gagnerXP(bonus);
    if (n.type === "saut") {
        // on valide tout ce qui précède la section visée
        PARCOURS.noeuds.slice(0, n.section.noeuds[0].index).forEach(x => { if (!p.faits[x.id]) p.faits[x.id] = 1; });
        sectionsOuvertes.clear(); sectionsOuvertes.add(n.section.num);
    } else {
        p.faits[n.id] = Math.max(p.faits[n.id] || 0, etoiles);
    }
    p.lecons++;
    if (etoiles === 3) p.parfaites++;
    p.meilleurCombo = Math.max(p.meilleurCombo, L.maxCombo);
    const nouveaux = verifierSucces();
    sauver();

    const gagne = prog.xp - L.xp;
    const precision = Math.round(L.bonnes / Math.max(1, L.bonnes + L.erreurs) * 100);
    const duree = Math.round((Date.now() - L.debut) / 1000);

    ecran.appendChild(el("div", "fin-icone", n.type === "revision" ? "🏆" : n.type === "saut" ? "⏩" : etoiles === 3 ? "🎉" : "👏"));
    ecran.appendChild(el("h2", null, n.type === "saut" ? `${n.section.num}. bölüm açıldı!` : etoiles === 3 ? "Kusursuz ders!" : "Ders tamamlandı!"));
    const rangee = el("div", "fin-etoiles");
    for (let i = 0; i < 3; i++) {
        const s = el("span", i < etoiles ? "pleine" : "", "★");
        s.style.animationDelay = (.25 + i * .22) + "s";
        rangee.appendChild(s);
    }
    if (n.type !== "saut") ecran.appendChild(rangee);
    const tuiles = el("div", "fin-tuiles");
    [["⚡", "+" + gagne, "Kazanılan XP", "or"], ["🎯", "%" + precision, "Doğruluk", "vert"], ["⏱️", `${Math.floor(duree / 60)}:${String(duree % 60).padStart(2, "0")}`, "Süre", "bleu"]]
        .forEach(([i, v, t, c], k) => {
            const d = el("div", "fin-tuile " + c);
            d.style.animationDelay = (.5 + k * .1) + "s";
            d.append(el("small", null, t), el("b", null, i + " " + v));
            tuiles.appendChild(d);
        });
    ecran.appendChild(tuiles);
    if (!objectifAvant && xpDuJour() >= prog.objectif) ecran.appendChild(el("p", "fin-message", "🎯 Günlük hedefe ulaşıldı! Bravo!"));
    if (L.maxCombo >= 5) ecran.appendChild(el("p", "fin-message", `🔥 En iyi kombo: art arda ${L.maxCombo} doğru cevap`));
    nouveaux.forEach(s => ecran.appendChild(el("p", "fin-succes", `🏅 Başarı açıldı: ${s.icone} ${s.nom}`)));
    corps.appendChild(ecran);

    preparerBouton("Devam et", true);
    $("lecon-bouton").classList.add("ok");
    L.apresFin = fermerLecon;
    sons.fin(); vibrer([20, 40, 20, 40, 60]);
    setTimeout(() => { confettis(innerWidth / 2, innerHeight / 3); setTimeout(() => confettis(innerWidth / 3, innerHeight / 2), 250); }, 200);
}

afficherParcours();
