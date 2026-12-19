// =====================================================================
// Carte interactive de la ville : quartiers, habitants à rencontrer, progression.
// Générique : lit CARTE (quartiers, décor SVG, textes) et DIALOGUES (champ lieu).
// =====================================================================
(function () {
    const C = CARTE, T = C.textes, NS = "http://www.w3.org/2000/svg";
    const BASE = { x: 0, y: 0, w: 400, h: 600 };
    const cleScene = d => d.titre + "|" + d.tr;
    let vues = new Set(JSON.parse(localStorage.getItem(C.cle) || "[]"));
    let actif = localStorage.getItem(C.cle + "-pos") || null;
    let vb = { ...BASE }, anim = null;

    const parQuartier = id => DIALOGUES.map((d, i) => ({ d, i })).filter(o => o.d.lieu === id);
    const quartier = id => C.quartiers.find(q => q.id === id);

    // ---------- Structure ----------
    const zone = $("scenes-zone"), liste = $("scenes-liste");
    const bloc = document.createElement("div");
    bloc.id = "carte-bloc";
    bloc.innerHTML = `
      <div class="carte-onglets"><button class="actif" data-v="carte"></button><button data-v="liste"></button></div>
      <div id="carte-vue">
        <div class="carte-progres"><div class="carte-barre"><i></i></div><span></span></div>
        <div class="carte-cadre">
          <svg id="carte-svg" viewBox="0 0 400 600" role="img"></svg>
          <div class="carte-titre"><b></b><small></small></div>
          <div class="carte-legende"><span><i class="l-neuf"></i></span><span><i class="l-encours"></i></span><span><i class="l-fini">★</i></span></div>
          <div class="carte-zoom"><button data-z="1.5" aria-label="Zoom +">+</button><button data-z="0.66" aria-label="Zoom −">−</button><button data-z="0" aria-label="Vue entière">⟲</button></div>
        </div>
        <div id="carte-quartier"></div>
      </div>`;
    zone.insertBefore(bloc, liste);
    const sous = zone.querySelector(".entete-vue p");
    if (sous) sous.textContent = T.sousTitre;
    liste.classList.add("cache");
    const [ongletCarte, ongletListe] = bloc.querySelectorAll(".carte-onglets button");
    ongletCarte.textContent = T.carte; ongletListe.textContent = T.liste;
    ongletCarte.onclick = () => basculer(true);
    ongletListe.onclick = () => basculer(false);
    function basculer(carte) {
        ongletCarte.classList.toggle("actif", carte); ongletListe.classList.toggle("actif", !carte);
        $("carte-vue").classList.toggle("cache", !carte); liste.classList.toggle("cache", carte);
    }

    const svg = $("carte-svg");
    const B = C.boussole || { x: 368, y: 568 };
    svg.style.setProperty("--eau", "url(#motif-eau)");
    svg.innerHTML = `<defs>
        <pattern id="motif-eau" width="30" height="16" patternUnits="userSpaceOnUse">
          <rect width="30" height="16" fill="${C.eau}"/>
          <path d="M2 6 q4 -3 8 0 M17 13 q4 -3 8 0" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1" stroke-linecap="round"/>
        </pattern>
        <radialGradient id="degrade-nuage"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <linearGradient id="degrade-pin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--rouge-2)"/><stop offset="1" stop-color="var(--rouge)"/></linearGradient>
        <linearGradient id="degrade-fini" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fcd34d"/><stop offset="1" stop-color="#e59a0b"/></linearGradient>
      </defs>
      <g class="carte-fond">${C.svg}</g>
      <g class="boussole" transform="translate(${B.x} ${B.y})">
        <circle r="19" class="b-fond"/><circle r="15" class="b-cercle"/>
        <path d="M0,-16 L4,0 L0,16 L-4,0 Z M-16,0 L0,-4 L16,0 L0,4 Z" class="b-etoile"/>
        <path d="M0,-16 L4,0 L-4,0 Z" class="b-nord"/><text y="-21">N</text>
      </g>
      <g class="carte-nuages"><ellipse class="nuage n1" cx="80" cy="140" rx="70" ry="26"/><ellipse class="nuage n2" cx="260" cy="330" rx="90" ry="30"/><ellipse class="nuage n3" cx="140" cy="500" rx="60" ry="22"/></g>
      <g id="carte-marqueurs"></g>
      <g id="carte-toi" class="carte-toi"><circle r="12"/><text dy=".35em">🚶</text><text class="carte-toi-nom" y="-17"></text></g>`;
    // liseré clair le long des côtes et des fleuves
    svg.querySelectorAll('.carte-fond [stroke="var(--eau)"]').forEach(p => {
        const c = p.cloneNode();
        c.setAttribute("stroke", "rgba(255,255,255,.8)");
        c.setAttribute("stroke-width", (+p.getAttribute("stroke-width") || 4) + 3.5);
        c.setAttribute("class", "rivage");
        p.before(c);
    });
    svg.querySelectorAll('.carte-fond [fill="var(--eau)"]').forEach(p => p.classList.add("eau-surface"));
    bloc.querySelector(".carte-titre b").textContent = C.ville;
    bloc.querySelector(".carte-titre small").textContent = `· ${C.quartiers.length} ${T.quartiers || "quartiers"}`;
    const leg = bloc.querySelectorAll(".carte-legende span");
    [T.legNeuf || "À découvrir", T.legEnCours || "En cours", T.legFini || "Terminé"].forEach((t, k) => leg[k].append(t));
    svg.querySelector(".carte-toi-nom").textContent = T.toi;
    const groupe = $("carte-marqueurs"), toi = $("carte-toi");

    // ---------- Marqueurs des quartiers ----------
    function el(nom, attrs = {}, parent) {
        const e = document.createElementNS(NS, nom);
        for (const k in attrs) e.setAttribute(k, attrs[k]);
        if (parent) parent.appendChild(e);
        return e;
    }
    const RAYON = 12.5, CIRC = 2 * Math.PI * RAYON, HAUT = -22;
    let premiereFois = true;
    function dessinerMarqueurs() {
        groupe.innerHTML = "";
        C.quartiers.forEach((q, n) => {
            const scenes = parQuartier(q.id);
            if (!scenes.length) return;
            const nbVues = scenes.filter(o => vues.has(cleScene(o.d))).length, fini = nbVues === scenes.length;
            const g = el("g", { class: "quartier" + (q.id === actif ? " actif" : "") + (fini ? " fini" : nbVues ? " encours" : ""), transform: `translate(${q.x} ${q.y})`, "data-q": q.id, tabindex: 0 }, groupe);
            el("ellipse", { class: "q-halo", rx: 18, ry: 6.5 }, g);
            el("ellipse", { class: "q-ombre", rx: 7, ry: 2.4 }, g);
            const pin = el("g", { class: "q-pin" + (premiereFois ? " entree" : "") }, g);
            if (premiereFois) pin.style.animationDelay = (n * .02) + "s";
            el("path", { class: "q-goutte", d: `M0,0 C-3,-6 -${RAYON + 3},-11 -${RAYON + 3},${HAUT} A${RAYON + 3} ${RAYON + 3} 0 1 1 ${RAYON + 3},${HAUT} C${RAYON + 3},-11 3,-6 0,0 Z` }, pin);
            el("circle", { r: RAYON, cy: HAUT, class: "q-disque" }, pin);
            if (nbVues && !fini) el("circle", { r: RAYON - 1.5, cy: HAUT, class: "q-anneau", "stroke-dasharray": `${2 * Math.PI * (RAYON - 1.5) * nbVues / scenes.length} 999`, transform: `rotate(-90 0 ${HAUT})` }, pin);
            el("text", { class: "q-emoji", y: HAUT, dy: ".35em" }, pin).textContent = q.emoji;
            const b = el("g", { class: "q-badge", transform: `translate(${RAYON + 1} ${HAUT - RAYON + 1})` }, pin);
            el("circle", { r: 7 }, b);
            el("text", { dy: ".35em" }, b).textContent = fini ? "★" : scenes.length - nbVues;
            const w = q.nom.length * 5.6 + 12;
            const pos = q.et === "d" ? `${RAYON + 5 + w / 2} ${HAUT}` : q.et === "g" ? `${-RAYON - 5 - w / 2} ${HAUT}` : "0 12";
            const et = el("g", { class: "q-etiquette", transform: `translate(${pos})` }, g);
            el("rect", { x: -w / 2, y: -7, width: w, height: 14, rx: 7 }, et);
            el("text", { class: "q-nom", dy: ".35em" }, et).textContent = q.nom;
            g.addEventListener("keydown", e => { if (e.key === "Enter") (q.id === actif ? entrer : choisir)(q.id); });
        });
        premiereFois = false;
    }

    function progression() {
        const total = DIALOGUES.length, n = DIALOGUES.filter(d => vues.has(cleScene(d))).length;
        bloc.querySelector(".carte-barre i").style.width = (n / total * 100) + "%";
        bloc.querySelector(".carte-progres span").textContent = `${n} / ${total} ${T.rencontres}`;
    }

    // ---------- Panneau du quartier ----------
    function panneau() {
        const zoneQ = $("carte-quartier");
        zoneQ.innerHTML = "";
        const q = actif && quartier(actif);
        if (!q) { const p = document.createElement("p"); p.className = "carte-aide"; p.textContent = T.choisir; zoneQ.appendChild(p); return; }
        const scenes = parQuartier(q.id), nbVues = scenes.filter(o => vues.has(cleScene(o.d))).length;
        const tete = document.createElement("div");
        tete.className = "carte-q-tete";
        tete.innerHTML = `<span></span><div><h2></h2><small></small></div>`;
        tete.children[0].textContent = q.emoji;
        tete.querySelector("h2").textContent = q.nom;
        tete.querySelector("small").textContent = nbVues === scenes.length ? `🏆 ${T.termine}` : `${nbVues} / ${scenes.length} ${T.rencontres}`;
        zoneQ.appendChild(tete);
        if (typeof Balade3D !== "undefined" && Scene3D.webglDisponible()) {
            const bb = document.createElement("button");
            bb.className = "balade-bouton";
            bb.innerHTML = `<span>🚶</span><b></b><small></small>`;
            bb.querySelector("b").textContent = `${T.balade} ${q.nom}`;
            bb.querySelector("small").textContent = T.baladeAide;
            bb.onclick = () => ouvrirBalade(q.id);
            zoneQ.appendChild(bb);
            if (T.doubleTouche) { const a = document.createElement("p"); a.className = "carte-aide-double"; a.textContent = T.doubleTouche; zoneQ.appendChild(a); }
        }
        const grille = document.createElement("div");
        grille.className = "rencontres";
        scenes.forEach(({ d, i }, k) => {
            const vue = vues.has(cleScene(d));
            const b = document.createElement("button");
            b.className = "rencontre" + (vue ? " vue" : "");
            b.style.setProperty("--c1", d.fond[0]); b.style.setProperty("--c2", d.fond[1]);
            b.style.animationDelay = (k * 0.04) + "s";
            b.innerHTML = `<span class="r-emoji"></span><span class="r-texte"><b></b><i></i><small></small></span><em></em>`;
            b.querySelector(".r-emoji").textContent = d.decor;
            b.querySelector("b").textContent = d.titre;
            b.querySelector("i").textContent = d.tr;
            b.querySelector("small").textContent = `${T.avec} ${d.persos.map(p => p.nom).join(" & ")}`;
            b.querySelector("em").textContent = vue ? T.vue : T.nouvelle;
            b.onclick = () => ouvrirScene(i);
            grille.appendChild(b);
        });
        zoneQ.appendChild(grille);
        rejouerAnimation(zoneQ, "vue");
    }

    // ---------- Déplacement du personnage ----------
    function placerToi(x, y) { toi.setAttribute("transform", `translate(${x} ${y - 54})`); }
    function marcherVers(q) {
        const t = toi.getAttribute("transform") || "";
        const m = /translate\(([-\d.]+) ([-\d.]+)\)/.exec(t);
        const x0 = m ? +m[1] : q.x, y0 = m ? +m[2] + 54 : q.y;
        const debut = performance.now(), duree = Math.min(900, 250 + Math.hypot(q.x - x0, q.y - y0) * 3);
        toi.classList.add("marche");
        (function pas(t) {
            const k = Math.min(1, (t - debut) / duree), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
            placerToi(x0 + (q.x - x0) * e, y0 + (q.y - y0) * e - Math.sin(k * Math.PI) * 14);
            if (k < 1) requestAnimationFrame(pas); else toi.classList.remove("marche");
        })(debut);
    }

    function choisir(id) {
        const q = quartier(id);
        if (!q) return;
        actif = id;
        localStorage.setItem(C.cle + "-pos", id);
        marcherVers(q);
        const w = Math.min(vb.w, 230), h = w * 1.5;
        zoomerVers({ x: q.x - w / 2, y: q.y - h / 2, w, h });
        dessinerMarqueurs();
        panneau();
        clearTimeout(defilement);
        if (window.innerWidth < 900) defilement = setTimeout(() => $("carte-quartier").scrollIntoView({ behavior: "smooth", block: "start" }), 650);
    }
    let defilement = null, dernierToucher = null;
    // Double-toucher (ou double-clic) sur un quartier : on y entre directement
    function entrer(id) {
        clearTimeout(defilement);
        if (actif !== id) choisir(id), clearTimeout(defilement);
        if (typeof Balade3D !== "undefined" && Scene3D.webglDisponible()) ouvrirBalade(id);
        else $("carte-quartier").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // ---------- Zoom et déplacement de la carte ----------
    function borner(v) {
        const w = Math.max(110, Math.min(BASE.w, v.w)), h = w * 1.5;
        return { w, h, x: Math.max(0, Math.min(BASE.w - w, v.x)), y: Math.max(0, Math.min(BASE.h - h, v.y)) };
    }
    function appliquer() { svg.setAttribute("viewBox", `${vb.x} ${vb.y} ${vb.w} ${vb.h}`); svg.classList.toggle("zoome", vb.w < 300); }
    function zoomerVers(cible) {
        cible = borner(cible);
        const depart = { ...vb }, t0 = performance.now();
        cancelAnimationFrame(anim);
        (function etape(t) {
            const k = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - k, 3);
            for (const c of ["x", "y", "w", "h"]) vb[c] = depart[c] + (cible[c] - depart[c]) * e;
            appliquer();
            if (k < 1) anim = requestAnimationFrame(etape);
        })(t0);
    }
    function zoomAutour(facteur, cx, cy) {
        const w = vb.w / facteur;
        vb = borner({ w, x: cx - (cx - vb.x) * (w / vb.w), y: cy - (cy - vb.y) * (w / vb.w) });
        appliquer();
    }
    const versCarte = (px, py) => {
        const r = svg.getBoundingClientRect();
        return { x: vb.x + (px - r.left) / r.width * vb.w, y: vb.y + (py - r.top) / r.height * vb.h };
    };
    bloc.querySelectorAll(".carte-zoom button").forEach(b => b.onclick = () => {
        const z = +b.dataset.z;
        if (!z) return zoomerVers({ ...BASE });
        const w = vb.w / z;
        zoomerVers({ w, h: w * 1.5, x: vb.x + vb.w / 2 - w / 2, y: vb.y + vb.h / 2 - w * .75 });
    });

    const pointeurs = new Map();
    let depart = null, glisse = false, cibleDepart = null, ecart0 = 0;
    svg.addEventListener("pointerdown", e => {
        cancelAnimationFrame(anim);
        pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointeurs.size === 1) { depart = { x: e.clientX, y: e.clientY }; glisse = false; cibleDepart = e.target.closest(".quartier"); }
        if (pointeurs.size === 2) { const [a, b] = [...pointeurs.values()]; ecart0 = Math.hypot(a.x - b.x, a.y - b.y); glisse = true; }
    });
    svg.addEventListener("pointermove", e => {
        if (!pointeurs.has(e.pointerId)) return;
        const avant = pointeurs.get(e.pointerId);
        pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointeurs.size === 2) {
            const [a, b] = [...pointeurs.values()], ecart = Math.hypot(a.x - b.x, a.y - b.y);
            if (ecart0) { const c = versCarte((a.x + b.x) / 2, (a.y + b.y) / 2); zoomAutour(ecart / ecart0, c.x, c.y); }
            ecart0 = ecart;
            return;
        }
        if (!glisse && Math.hypot(e.clientX - depart.x, e.clientY - depart.y) > 6) { glisse = true; svg.setPointerCapture(e.pointerId); }
        if (glisse) {
            const r = svg.getBoundingClientRect();
            vb = borner({ ...vb, x: vb.x - (e.clientX - avant.x) / r.width * vb.w, y: vb.y - (e.clientY - avant.y) / r.height * vb.h });
            appliquer();
        }
    });
    const fin = e => {
        if (!pointeurs.has(e.pointerId)) return;
        pointeurs.delete(e.pointerId);
        if (pointeurs.size < 2) ecart0 = 0;
        if (!pointeurs.size && !glisse && e.type === "pointerup") {
            const t = performance.now(), id = cibleDepart && cibleDepart.dataset.q;
            // la carte zoome après le premier toucher : le second tombe souvent ailleurs (fond, quartier voisin),
            // on le compte quand même comme un double-toucher sur le premier quartier
            if (dernierToucher && t - dernierToucher.t < 450) { const q = dernierToucher.id; dernierToucher = null; entrer(q); }
            else if (id) { dernierToucher = { id, t }; choisir(id); }
        }
        if (!pointeurs.size) cibleDepart = null;
    };
    svg.addEventListener("pointerup", fin);
    svg.addEventListener("pointercancel", fin);
    svg.addEventListener("wheel", e => {
        e.preventDefault();
        const c = versCarte(e.clientX, e.clientY);
        zoomAutour(e.deltaY < 0 ? 1.15 : 1 / 1.15, c.x, c.y);
    }, { passive: false });

    // ---------- Scène terminée ----------
    window.marquerSceneVue = function (d) {
        const cle = cleScene(d);
        if (vues.has(cle)) return;
        vues.add(cle);
        localStorage.setItem(C.cle, JSON.stringify([...vues]));
        if (typeof gagnerXP === "function") gagnerXP(15);
        dessinerMarqueurs(); progression(); panneau();
    };

    // ---------- Balade 3D dans le quartier ----------
    const balade = document.createElement("div");
    balade.id = "balade"; balade.className = "cache";
    balade.innerHTML = `
      <canvas id="balade-3d"></canvas>
      <div class="balade-haut"><button id="balade-retour"></button><div class="balade-titre"><b></b><small></small></div></div>
      <div class="balade-chargement"></div>
      <p class="balade-astuce"></p>
      <div class="joystick" aria-hidden="true"><i></i></div>
      <button id="balade-parler" class="cache"><span></span><b></b><small></small></button>`;
    document.body.appendChild(balade);
    $("balade-retour").textContent = T.retour;
    let promenade = null, baladeQ = null, retourBalade = null, procheIdx = -1, listePnj = [];

    async function ouvrirBalade(id, position) {
        const q = quartier(id);
        if (!q) return;
        baladeQ = id;
        const scenes = parQuartier(id);
        listePnj = scenes.map(({ d, i }) => ({ ...d.persos[0], titre: d.titre, decor: d.decor, decor3d: d.decor3d, vue: vues.has(cleScene(d)), index: i }));
        balade.classList.remove("cache");
        document.body.classList.add("en-balade");
        balade.querySelector(".balade-titre b").textContent = `${q.emoji} ${q.nom}`;
        balade.querySelector(".balade-titre small").textContent = `${listePnj.filter(p => p.vue).length} / ${listePnj.length} ${T.rencontres}`;
        balade.querySelector(".balade-astuce").textContent = T.astuce;
        balade.querySelector(".balade-astuce").classList.remove("cache");
        const charge = balade.querySelector(".balade-chargement");
        charge.textContent = T.chargement; charge.classList.remove("cache");
        $("balade-parler").classList.add("cache");
        if (typeof arreterScene === "function") arreterScene();
        const ancien = $("balade-3d"), canvas = document.createElement("canvas");
        canvas.id = "balade-3d"; ancien.replaceWith(canvas);
        try {
            await Scene3D.charger();
            if (baladeQ !== id) return;
            await new Promise(r => setTimeout(r, 30)); // laisse le message de chargement s'afficher
            promenade = Balade3D.creer(canvas, {
                style: C.style, quartier: q, pnj: listePnj, joueur: C.joueur, position,
                surProximite: k => { procheIdx = k; majParler(); }
            });
            promenade.demarrer();
            window.promenadeActive = promenade;
            charge.classList.add("cache");
            setTimeout(() => balade.querySelector(".balade-astuce").classList.add("cache"), 5000);
        } catch (e) { charge.textContent = "3D ✗"; }
    }
    function majParler() {
        const b = $("balade-parler");
        if (procheIdx < 0) { b.classList.add("cache"); return; }
        const p = listePnj[procheIdx];
        b.querySelector("span").textContent = p.decor;
        b.querySelector("b").textContent = `${T.parler} ${p.nom}`;
        b.querySelector("small").textContent = p.titre + (p.vue ? " · " + T.vue : "");
        b.classList.remove("cache");
        rejouerAnimation(b, "pop-in");
    }
    function fermerBalade() {
        if (promenade) { promenade.detruire(); promenade = null; }
        balade.classList.add("cache");
        document.body.classList.remove("en-balade");
        procheIdx = -1;
    }
    $("balade-retour").onclick = () => { retourBalade = null; baladeQ = null; fermerBalade(); dessinerMarqueurs(); panneau(); };
    $("balade-parler").onclick = () => {
        if (procheIdx < 0) return;
        retourBalade = { q: baladeQ, position: promenade && promenade.position() };
        const i = listePnj[procheIdx].index;
        fermerBalade();
        ouvrirScene(i);
    };
    // retour de la scène : on revient dans la rue, au même endroit
    const retourScene = $("lecteur-retour").onclick;
    $("lecteur-retour").onclick = () => {
        retourScene();
        if (retourBalade) { const r = retourBalade; retourBalade = null; ouvrirBalade(r.q, r.position); }
    };
    // joystick
    const joy = balade.querySelector(".joystick"), bouton = joy.querySelector("i");
    let joyId = null, joyCentre = null;
    joy.addEventListener("pointerdown", e => {
        joyId = e.pointerId; joy.setPointerCapture(e.pointerId);
        const r = joy.getBoundingClientRect(); joyCentre = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        bougerJoy(e);
        balade.querySelector(".balade-astuce").classList.add("cache");
    });
    function bougerJoy(e) {
        if (e.pointerId !== joyId) return;
        const max = joy.clientWidth * .38;
        let dx = e.clientX - joyCentre.x, dy = e.clientY - joyCentre.y;
        const d = Math.hypot(dx, dy); if (d > max) { dx *= max / d; dy *= max / d; }
        bouton.style.transform = `translate(${dx}px, ${dy}px)`;
        if (promenade) promenade.joystick(dx / max, dy / max);
    }
    joy.addEventListener("pointermove", bougerJoy);
    const lacher = e => { if (e.pointerId !== joyId) return; joyId = null; bouton.style.transform = ""; if (promenade) promenade.joystick(0, 0); };
    joy.addEventListener("pointerup", lacher); joy.addEventListener("pointercancel", lacher);
    document.addEventListener("visibilitychange", () => { if (!promenade) return; document.hidden ? promenade.arreter() : promenade.demarrer(); });
    window.ouvrirBalade = ouvrirBalade;

    // ---------- Démarrage ----------
    dessinerMarqueurs();
    progression();
    const q0 = actif && quartier(actif);
    if (q0) placerToi(q0.x, q0.y); else { const m = quartier(C.depart) || C.quartiers[0]; placerToi(m.x, m.y); }
    panneau();
})();
