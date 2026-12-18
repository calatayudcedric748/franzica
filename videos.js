// ===== VIDÉOS : scènes jouées par des avatars 3D + vidéos YouTube =====

let scene = null, ligne = 0, enLecture = false, jeton = 0, minuteur = null, rendu3d = null;

function afficherScenes() {
    if (rendu3d && scene) rendu3d.demarrer(); // reprend la 3D en revenant sur l'onglet
    const zone = $("scenes-liste");
    if (zone.childElementCount) return;
    DIALOGUES.forEach((d, i) => {
        const b = document.createElement("button");
        b.className = "scene-carte";
        b.style.background = `linear-gradient(140deg, ${d.fond[0]}, ${d.fond[1]})`;
        b.style.animationDelay = (i * 0.05) + "s";
        b.innerHTML = `<span class="scene-icone"></span><b></b><i></i><small></small>`;
        b.children[0].textContent = d.decor;
        b.children[1].textContent = d.titre;
        b.children[2].textContent = d.tr;
        b.children[3].textContent = d.lignes.length + " replik";
        b.onclick = () => ouvrirScene(i);
        zone.appendChild(b);
    });
}

// ---------- Ouverture d'une scène ----------
async function ouvrirScene(i) {
    fermerRendu();
    scene = DIALOGUES[i];
    ligne = 0;
    $("scenes-zone").classList.add("cache");
    $("lecteur").classList.remove("cache");
    rejouerAnimation($("lecteur"), "vue");
    $("lecteur-titre").textContent = `${scene.decor} ${scene.titre} · ${scene.tr}`;
    $("scene").style.background = `linear-gradient(160deg, ${scene.fond[0]}, ${scene.fond[1]})`;
    afficherTranscription();
    afficherLigne();
    majBoutonLecture();
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Nouveau canvas à chaque scène (évite de réutiliser un contexte 3D)
    const ancien = $("scene-3d"), canvas = document.createElement("canvas");
    canvas.id = "scene-3d";
    ancien.replaceWith(canvas);

    const charge = $("chargement");
    if (!Scene3D.webglDisponible()) { charge.textContent = "Bu cihazda 3D kullanılamıyor"; charge.classList.remove("cache"); return; }
    charge.textContent = "3D yükleniyor…";
    charge.classList.remove("cache");
    try {
        await Scene3D.charger();
        if (scene !== DIALOGUES[i]) return; // l'utilisateur a changé de scène entre-temps
        rendu3d = Scene3D.creer(canvas, scene);
        rendu3d.demarrer();
        charge.classList.add("cache");
    } catch (e) {
        charge.textContent = "3D yüklenemedi (bağlantı?)";
    }
}

function fermerRendu() {
    pause();
    if (rendu3d) { rendu3d.detruire(); rendu3d = null; }
}

// ---------- Affichage des sous-titres ----------
function afficherLigne() {
    const n = scene.lignes.length, fin = ligne >= n;
    $("barre").style.width = (Math.min(ligne + (enLecture ? 1 : 0), n) / n * 100) + "%";
    document.querySelectorAll("#transcription button").forEach((b, k) => b.classList.toggle("actuelle", k === ligne));
    const qui = $("st-qui"), tr = $("st-tr"), fr = $("st-fr");
    if (fin) {
        qui.textContent = ""; tr.textContent = "";
        fr.textContent = "🎉 Bravo! Sahne bitti. Tekrar izlemek için ▶ simgesine dokunun.";
        if (window.marquerSceneVue) marquerSceneVue(scene);
        return;
    }
    const [p, texteTr, texteFr] = scene.lignes[ligne];
    qui.textContent = scene.persos[p].nom;
    tr.textContent = texteTr;
    fr.textContent = texteFr;
    tr.classList.toggle("cache", !$("opt-st-tr").checked);
    fr.classList.toggle("cache", !$("opt-st-fr").checked);
    rejouerAnimation(tr, "change"); rejouerAnimation(fr, "change");
}

function afficherTranscription() {
    const zone = $("transcription");
    zone.innerHTML = "";
    scene.lignes.forEach(([p, tr, fr], k) => {
        const b = document.createElement("button");
        b.innerHTML = `<small></small><b></b><small></small>`;
        b.children[0].textContent = scene.persos[p].nom;
        b.children[1].textContent = tr;
        b.children[2].textContent = fr;
        b.onclick = () => allerA(k, true);
        zone.appendChild(b);
    });
}

function majBoutonLecture() {
    $("ctl-lecture").textContent = enLecture ? "⏸" : "▶";
    $("ecran-pause").style.opacity = enLecture ? 0 : 1;
    $("ecran-pause").style.pointerEvents = enLecture ? "none" : "auto";
}

// ---------- Lecture : voix + bouche des avatars ----------
function jouerLigne() {
    afficherLigne();
    if (ligne >= scene.lignes.length) { enLecture = false; majBoutonLecture(); if (rendu3d) rendu3d.taire(); return; }
    const monJeton = ++jeton;
    const [qui, tr] = scene.lignes[ligne];
    const vitesse = parseFloat($("opt-vitesse").value);
    const dureeEstimee = (300 + tr.length * 80) / vitesse;
    const suivante = () => {
        if (monJeton !== jeton || !enLecture) return;
        clearTimeout(minuteur);
        if (rendu3d) rendu3d.taire();
        minuteur = setTimeout(() => {
            if (monJeton !== jeton || !enLecture) return;
            ligne++;
            jouerLigne();
        }, 750);
    };
    // Sécurité : si la voix ne se déclenche pas, la scène avance quand même
    minuteur = setTimeout(suivante, dureeEstimee + 1500);
    if (rendu3d) rendu3d.parler(qui, tr, dureeEstimee);
    direReplique(tr, vitesse, scene.persos[qui].voix, {
        debut: () => { if (monJeton === jeton && rendu3d) rendu3d.parler(qui, tr, dureeEstimee); },
        mot: i => { if (monJeton === jeton && rendu3d) rendu3d.caler(i); },
        fin: suivante
    });
}

function direReplique(texte, vitesse, hauteur, rappels = {}) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(texte);
    const { voix, hauteur: h } = voixPersonnage(hauteur);
    u.lang = "fr-FR"; u.rate = vitesse; u.pitch = h;
    if (voix) u.voice = voix;
    if (rappels.debut) u.onstart = rappels.debut;
    if (rappels.mot) u.onboundary = e => rappels.mot(e.charIndex);
    if (rappels.fin) u.onend = rappels.fin;
    speechSynthesis.speak(u);
}

function lecture() {
    if (!scene) return;
    if (ligne >= scene.lignes.length) ligne = 0;
    enLecture = true; majBoutonLecture(); jouerLigne();
}
function pause() {
    enLecture = false; jeton++; clearTimeout(minuteur);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    if (rendu3d) rendu3d.taire();
    if (scene) majBoutonLecture();
}
function arreterScene() { if (scene) pause(); if (rendu3d) rendu3d.arreter(); }
function allerA(n, jouer) {
    const continuer = enLecture || jouer;
    pause();
    ligne = Math.max(0, Math.min(scene.lignes.length - 1, n));
    if (continuer) lecture();
    else {
        afficherLigne();
        const [qui, tr] = scene.lignes[ligne];
        const vitesse = parseFloat($("opt-vitesse").value);
        if (rendu3d) rendu3d.parler(qui, tr, (300 + tr.length * 80) / vitesse);
        direReplique(tr, vitesse, scene.persos[qui].voix, { fin: () => rendu3d && rendu3d.taire() });
    }
}

$("ctl-lecture").onclick = () => enLecture ? pause() : lecture();
$("scene").onclick = () => enLecture ? pause() : lecture();
$("ctl-prec").onclick = () => allerA(ligne - 1);
$("ctl-suiv").onclick = () => allerA(ligne + 1);
$("ctl-repeter").onclick = () => allerA(Math.min(ligne, scene.lignes.length - 1));
$("opt-st-fr").onchange = $("opt-st-tr").onchange = () => afficherLigne();
$("lecteur-retour").onclick = () => {
    fermerRendu();
    scene = null;
    $("lecteur").classList.add("cache");
    $("scenes-zone").classList.remove("cache");
    rejouerAnimation($("scenes-zone"), "vue");
};
// Économise la batterie : on arrête la 3D quand l'appli est en arrière-plan
document.addEventListener("visibilitychange", () => {
    if (!rendu3d) return;
    if (document.hidden) { pause(); rendu3d.arreter(); } else if (modeActif === "videos") rendu3d.demarrer();
});

// =====================================================================
// Vidéos YouTube ajoutées par l'utilisateur
// =====================================================================
const CLE_YT = "fr-videos-v1";
let mesVideos = JSON.parse(localStorage.getItem(CLE_YT) || "[]");

// Extrait l'identifiant de 11 caractères d'un lien YouTube (watch, youtu.be, shorts, embed)
function idYouTube(lien) {
    try {
        const u = new URL(lien.trim());
        let id = null;
        if (u.hostname.endsWith("youtu.be")) id = u.pathname.slice(1);
        else if (u.hostname.endsWith("youtube.com")) id = u.searchParams.get("v") || (u.pathname.match(/\/(shorts|embed|live)\/([^/?]+)/) || [])[2];
        return id && /^[\w-]{11}$/.test(id) ? id : null;
    } catch { return null; }
}

function afficherMesVideos() {
    const zone = $("yt-liste");
    zone.innerHTML = "";
    if (!mesVideos.length) { zone.innerHTML = `<p class="aide">Henüz video yok.</p>`; return; }
    mesVideos.forEach(id => {
        const bloc = document.createElement("div");
        bloc.className = "yt-bloc";
        const cadre = document.createElement("iframe");
        // cc_load_policy=1 : sous-titres affichés · cc_lang_pref=tr : turc si disponible
        cadre.src = `https://www.youtube-nocookie.com/embed/${id}?cc_load_policy=1&cc_lang_pref=tr&hl=tr&rel=0&playsinline=1`;
        cadre.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
        cadre.allowFullscreen = true; cadre.loading = "lazy"; cadre.title = "YouTube videosu";
        const suppr = document.createElement("button");
        suppr.className = "lien"; suppr.textContent = "Bu videoyu kaldır";
        suppr.onclick = () => { mesVideos = mesVideos.filter(v => v !== id); localStorage.setItem(CLE_YT, JSON.stringify(mesVideos)); afficherMesVideos(); };
        bloc.append(cadre, suppr);
        zone.appendChild(bloc);
    });
}

$("yt-form").onsubmit = e => {
    e.preventDefault();
    const id = idYouTube($("yt-url").value);
    if (!id) { $("yt-erreur").textContent = "Bu bağlantı bir YouTube videosuna benzemiyor."; return; }
    $("yt-erreur").textContent = "";
    if (!mesVideos.includes(id)) mesVideos.unshift(id);
    localStorage.setItem(CLE_YT, JSON.stringify(mesVideos));
    $("yt-url").value = "";
    afficherMesVideos();
};
afficherMesVideos();
