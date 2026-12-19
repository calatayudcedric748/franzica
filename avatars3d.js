// ===== Avatars 3D (Three.js) : personnages animés qui parlent =====
// Chaque avatar est construit à partir de formes simples (sphères, capsules…)
// et s'anime : respiration, clignement des yeux, bouche synchronisée avec la voix,
// gestes des bras, regard vers l'interlocuteur.

const Scene3D = (() => {
    let promesse = null;
    // Charge la bibliothèque 3D seulement quand on ouvre une vidéo
    function charger() {
        if (window.THREE) return Promise.resolve();
        if (!promesse) promesse = new Promise((ok, ko) => {
            const s = document.createElement("script");
            s.src = "lib/three.min.js";
            s.onload = ok; s.onerror = () => { promesse = null; ko(new Error("3D non chargée")); };
            document.head.appendChild(s);
        });
        return promesse;
    }

    function webglDisponible() {
        try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
        catch { return false; }
    }

    // ---------- Fusion des pièces fixes de même matière (moins d'appels de dessin) ----------
    function fusionnerMailles(T, groupe, garder = () => false) {
        const parMat = new Map();
        for (const o of groupe.children) {
            if (!o.isMesh || !o.visible || garder(o) || Array.isArray(o.material) || !o.geometry.index || o.userData.anime) continue;
            const g = o.geometry;
            if (!g.attributes.normal || !g.attributes.uv || g.attributes.position.isInterleavedBufferAttribute) continue;
            if (!parMat.has(o.material)) parMat.set(o.material, []);
            parMat.get(o.material).push(o);
        }
        parMat.forEach((liste, m) => {
            if (liste.length < 2) return;
            let nbV = 0, nbI = 0;
            liste.forEach(o => { nbV += o.geometry.attributes.position.count; nbI += o.geometry.index.count; });
            const pos = new Float32Array(nbV * 3), nor = new Float32Array(nbV * 3), uv = new Float32Array(nbV * 2);
            const idx = nbV > 65535 ? new Uint32Array(nbI) : new Uint16Array(nbI);
            let v = 0, i = 0, ombre = false;
            liste.forEach(o => {
                o.updateMatrix();
                const g = o.geometry.clone(); g.applyMatrix4(o.matrix);
                pos.set(g.attributes.position.array, v * 3); nor.set(g.attributes.normal.array, v * 3); uv.set(g.attributes.uv.array, v * 2);
                const gi = g.index.array; for (let k = 0; k < gi.length; k++) idx[i + k] = gi[k] + v;
                v += g.attributes.position.count; i += gi.length;
                ombre = ombre || o.castShadow;
                g.dispose(); o.geometry.dispose(); groupe.remove(o);
            });
            const geo = new T.BufferGeometry();
            geo.setAttribute("position", new T.BufferAttribute(pos, 3));
            geo.setAttribute("normal", new T.BufferAttribute(nor, 3));
            geo.setAttribute("uv", new T.BufferAttribute(uv, 2));
            geo.setIndex(new T.BufferAttribute(idx, 1));
            geo.computeBoundingSphere();
            const mesh = new T.Mesh(geo, m); mesh.castShadow = ombre; mesh.receiveShadow = true;
            groupe.add(mesh);
        });
    }

    // ---------- Construction d'un avatar (proportions humaines) ----------
    // opts.voix : hauteur de voix du personnage (> 1 : silhouette plus fine)
    function creerAvatar(T, cfg, opts = {}) {
        const mat = (couleur, rugosite = .6, extra = {}) => new T.MeshStandardMaterial({ color: couleur, roughness: rugosite, ...extra });
        const femme = opts.femme !== undefined ? opts.femme : (cfg.coiffure === "long" || cfg.coiffure === "chignon" || (opts.voix || 1) > 1.05);
        const peau = mat(cfg.peau || "#f1c27d", .5, { emissive: cfg.peau || "#f1c27d", emissiveIntensity: .07 });
        const cheveux = mat(cfg.cheveux || "#2b1b12", .75);
        const haut = mat(cfg.haut || "#3b82f6", .75);
        const bas = mat(cfg.bas || "#2d3142", .85);
        const chaussures = mat(cfg.chaussures || "#2a1f19", .45);
        const blanc = mat("#ffffff", .3);
        const noir = mat("#111111", .3);
        const levresCouleur = cfg.levres || "#" + new T.Color(cfg.peau || "#f1c27d").lerp(new T.Color("#9e3b3b"), .45).getHexString();
        const ombre = o => { o.castShadow = true; o.receiveShadow = true; return o; };
        const maille = (geo, m, x = 0, y = 0, z = 0) => { const o = ombre(new T.Mesh(geo, m)); o.position.set(x, y, z); return o; };
        const groupe = (parent, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); parent.add(g); return g; };
        const V = (x, y) => new T.Vector2(x, y);

        const racine = new T.Group();
        const corps = groupe(racine); // se balance pendant la marche

        // ----- Bassin et jambes (hanche → genou → pied) -----
        const bassin = groupe(corps, 0, .92, 0);
        const pelvis = maille(new T.SphereGeometry(.15, 20, 14), bas, 0, .02, 0);
        pelvis.scale.set(femme ? 1.04 : .96, .55, .7);
        bassin.add(pelvis);
        const jambes = [], genoux = [];
        [-1, 1].forEach(c => {
            const hanche = groupe(bassin, c * .088, 0, 0);
            hanche.add(maille(new T.CapsuleGeometry(.066, .3, 6, 14), bas, 0, -.2, 0));
            const genou = groupe(hanche, 0, -.43, 0);
            genou.add(maille(new T.CapsuleGeometry(.05, .31, 6, 14), bas, 0, -.2, 0));
            const pied = groupe(genou, 0, -.43, 0);
            const ch = maille(new T.SphereGeometry(.055, 16, 12), chaussures, 0, -.022, .04);
            ch.scale.set(1, .6, 1.95);
            pied.add(ch);
            jambes.push(hanche); genoux.push(genou);
        });

        // ----- Buste (torse en volume de révolution) -----
        const buste = groupe(corps, 0, .92, 0);
        const profil = femme
            ? [V(.13, 0), V(.118, .08), V(.124, .18), V(.152, .3), V(.16, .37), V(.158, .44), V(.14, .5), V(.085, .54), V(.045, .555), V(0, .558)]
            : [V(.135, 0), V(.14, .08), V(.152, .2), V(.172, .32), V(.184, .41), V(.18, .47), V(.15, .515), V(.09, .545), V(.05, .56), V(0, .562)];
        const torse = maille(new T.LatheGeometry(profil, 28), haut);
        torse.scale.z = .64;
        buste.add(torse);
        if (cfg.blouse) { // blouse ouverte devant
            const pts = [V(.165, -.32), V(.158, -.1)].concat(profil.slice(1, -1).map(p => V(p.x * 1.08 + .004, p.y)));
            const b = maille(new T.LatheGeometry(pts, 28, .32, Math.PI * 2 - .64), mat(cfg.blouse, .55, { side: T.DoubleSide }));
            b.scale.z = .68;
            buste.add(b);
        }
        if (cfg.tablier) {
            const tm = mat(cfg.tablier, .8);
            buste.add(maille(new T.BoxGeometry(.25, .46, .008), tm, 0, .03, .102));
            buste.add(maille(new T.BoxGeometry(.16, .16, .008), tm, 0, .34, .108));
        }
        if (cfg.foulard) {
            const f = maille(new T.TorusGeometry(.056, .022, 10, 24), mat(cfg.foulard, .75), 0, .55, .005);
            f.rotation.x = Math.PI / 2;
            buste.add(f);
        }

        // ----- Bras (épaule → coude → main) -----
        const manche = cfg.blouse ? mat(cfg.blouse, .55) : haut;
        const epaule = femme ? .142 : .158;
        const bras = [], coudes = [];
        const epaules = maille(new T.CapsuleGeometry(.056, epaule * 2 - .02, 6, 16), manche, 0, .465, -.005);
        epaules.rotation.z = Math.PI / 2; epaules.scale.set(1, 1, .8);
        buste.add(epaules);
        [-1, 1].forEach(c => {
            const pivot = groupe(buste, c * epaule, .475, 0);
            const deltoide = maille(new T.SphereGeometry(.058, 16, 12), manche, c * .004, -.012, 0);
            deltoide.scale.set(1, 1.1, 1.05);
            pivot.add(deltoide);
            pivot.add(maille(new T.CapsuleGeometry(.042, .19, 6, 12), manche, 0, -.14, 0));
            const coude = groupe(pivot, 0, -.27, 0);
            coude.add(maille(new T.CapsuleGeometry(.035, .18, 6, 12), manche, 0, -.11, 0));
            const main = maille(new T.SphereGeometry(.037, 14, 12), peau, 0, -.255, .005);
            main.scale.set(.72, 1.2, .5);
            const pouce = maille(new T.CapsuleGeometry(.011, .025, 4, 8), peau, -c * .02, -.235, .018);
            pouce.rotation.z = c * .5;
            coude.add(main, pouce);
            pivot.rotation.z = c * .09;
            coude.rotation.x = -.12;
            bras.push(pivot); coudes.push(coude);
        });

        // ----- Cou et tête -----
        buste.add(maille(new T.CylinderGeometry(.04, .047, .13, 16), peau, 0, .6, 0));
        const tete = groupe(buste, 0, .705, 0);
        tete.scale.setScalar(1.1);
        const crane = maille(new T.SphereGeometry(.105, 32, 24), peau, 0, .02, 0);
        crane.scale.set(.94, 1.1, 1.05);
        const machoire = maille(new T.SphereGeometry(.078, 24, 18), peau, 0, -.043, .019);
        machoire.scale.set(femme ? .84 : .92, .82, .96);
        tete.add(crane, machoire);
        [-1, 1].forEach(c => { const o = maille(new T.SphereGeometry(.024, 12, 10), peau, c * .099, .005, -.005); o.scale.set(.42, 1, .75); tete.add(o); });
        const nez = maille(new T.SphereGeometry(.015, 14, 12), peau, 0, -.012, .106);
        nez.scale.set(.8, 1.45, 1.05); nez.rotation.x = -.3;
        const bout = maille(new T.SphereGeometry(.0122, 14, 12), peau, 0, -.03, .109);
        bout.scale.set(1.25, .9, 1);
        tete.add(nez, bout);

        // Yeux (le groupe s'aplatit pour cligner)
        const yeux = [-1, 1].map(c => {
            const g = groupe(tete, c * .037, .019, .089);
            const globe = new T.Mesh(new T.SphereGeometry(.0172, 18, 14), mat("#f6f3ee", .3));
            globe.scale.set(1.15, .92, .6);
            const iris = new T.Mesh(new T.SphereGeometry(.0094, 16, 12), mat(cfg.yeux || "#4a2c17", .25));
            iris.position.z = .0078; iris.scale.z = .5;
            const pupille = new T.Mesh(new T.SphereGeometry(.0047, 12, 10), noir);
            pupille.position.z = .0108; pupille.scale.z = .4;
            const reflet = new T.Mesh(new T.SphereGeometry(.0021, 8, 6), mat("#ffffff", 0, { emissive: "#ffffff", emissiveIntensity: .9 }));
            reflet.position.set(.003, .004, .0122);
            const paupiere = new T.Mesh(new T.SphereGeometry(.0184, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3.6), peau);
            paupiere.scale.set(1.15, .92, .66);
            paupiere.rotation.x = -.55;
            g.add(globe, iris, pupille, reflet, paupiere);
            if (femme) { // cils
                const cils = new T.Mesh(new T.BoxGeometry(.036, .0032, .004), noir);
                cils.position.set(c * .003, .0125, .009); cils.rotation.z = c * -.12;
                g.add(cils);
            }
            return g;
        });
        const SOURCIL_Y = .047;
        const sourcils = [-1, 1].map(c => {
            const s = maille(new T.BoxGeometry(.031, .0058, .008), cheveux, c * .038, SOURCIL_Y, .097);
            s.rotation.z = c * -.13;
            s.userData.anime = true;
            tete.add(s);
            return s;
        });

        // Bouche
        const bouche = groupe(tete, 0, -.057, .097);
        const interieur = new T.Mesh(new T.SphereGeometry(.019, 18, 12), mat("#4a1218", .6));
        interieur.scale.set(1.25, .14, .4);
        const dents = new T.Mesh(new T.BoxGeometry(.024, .0065, .004), blanc);
        dents.position.set(0, .0035, .005);
        const levres = new T.Mesh(new T.TorusGeometry(.019, .0055, 8, 24), mat(levresCouleur, .45));
        levres.scale.set(1.25, .33, 1);
        dents.userData.anime = levres.userData.anime = true;
        bouche.add(interieur, dents, levres);

        // ----- Cheveux et couvre-chefs -----
        const ajout = o => { tete.add(o); return o; };
        const calotte = (r = .113, couv = 1.85) => {
            const c = maille(new T.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / couv), cheveux, 0, .028, -.01);
            c.scale.set(.98, 1.1, 1.07);
            c.rotation.x = -.42;
            ajout(c);
            if (femme) { // volume sur les tempes
                [-1, 1].forEach(k => { const v = maille(new T.SphereGeometry(.05, 14, 10), cheveux, k * .082, .035, .02); v.scale.set(.55, 1.1, 1.1); ajout(v); });
            }
            return c;
        };
        const frange = () => { const f = maille(new T.SphereGeometry(.05, 16, 10), cheveux, -.025, .098, .074); f.scale.set(1.5, .42, .8); f.rotation.z = .35; ajout(f); };
        switch (cfg.coiffure) {
            case "long": {
                calotte(); frange();
                const dos = maille(new T.CapsuleGeometry(.088, .15, 8, 16), cheveux, 0, -.07, -.055);
                dos.scale.set(1.15, 1, .6);
                ajout(dos);
                [-1, 1].forEach(c => { const m = maille(new T.CapsuleGeometry(.028, .12, 6, 10), cheveux, c * .088, -.05, .005); ajout(m); });
                break;
            }
            case "chignon":
                calotte(); frange();
                ajout(maille(new T.SphereGeometry(.045, 16, 12), cheveux, 0, .085, -.1));
                break;
            case "boucles": {
                calotte(.11, 2.3);
                for (let i = 0; i < 24; i++) {
                    const a = i / 24 * Math.PI * 2, h = .04 + (i % 3) * .035;
                    if (Math.sin(a) > .7 && h < .09) continue;
                    ajout(maille(new T.SphereGeometry(.03, 10, 8), cheveux, Math.cos(a) * .092, h, Math.sin(a) * .095 - .01));
                }
                break;
            }
            case "chauve":
                [-1, 1].forEach(c => { const s = maille(new T.SphereGeometry(.045, 12, 10), cheveux, c * .094, .005, -.03); s.scale.set(.4, .9, 1.35); ajout(s); });
                break;
            case "casquette": {
                calotte(.112, 2.6);
                const cm = mat(cfg.chapeau || "#1f3a5f", .7);
                const cas = maille(new T.SphereGeometry(.118, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2.1), cm, 0, .038, 0);
                cas.scale.set(1, .82, 1.06);
                const visiere = maille(new T.CylinderGeometry(.075, .075, .008, 24, 1, false, -Math.PI / 2, Math.PI), cm, 0, .058, .1);
                ajout(cas); ajout(visiere);
                break;
            }
            case "toque": {
                calotte(.11, 2.8);
                ajout(maille(new T.CylinderGeometry(.088, .088, .07, 24), blanc, 0, .13, -.005));
                const puff = maille(new T.SphereGeometry(.105, 20, 14), blanc, 0, .19, -.005);
                puff.scale.y = .55;
                ajout(puff);
                break;
            }
            default: // court
                calotte(.112, 2.1); frange();
        }
        if (cfg.barbe) {
            const b = maille(new T.SphereGeometry(.084, 24, 12, 0, Math.PI * 2, Math.PI * .58, Math.PI * .42), cheveux, 0, -.048, .022);
            b.scale.set(.97, .86, 1.04);
            const cotes = maille(new T.SphereGeometry(.086, 24, 12, Math.PI / 2 + .75, Math.PI * 2 - 1.5, Math.PI * .42, Math.PI * .36), cheveux, 0, -.04, .018);
            cotes.scale.set(.98, .86, 1.02);
            ajout(b); ajout(cotes);
        }
        if (cfg.barbe || cfg.moustache) {
            [-1, 1].forEach(c => {
                const m = maille(new T.CapsuleGeometry(.0068, .024, 4, 8), cheveux, c * .014, -.042, .106);
                m.rotation.z = Math.PI / 2 + c * .28;
                ajout(m);
            });
        }
        if (cfg.lunettes) {
            const monture = mat(cfg.lunettes === true ? "#222222" : cfg.lunettes, .3, { metalness: .4 });
            [-1, 1].forEach(c => ajout(maille(new T.TorusGeometry(.021, .0028, 8, 24), monture, c * .038, .019, .108)));
            ajout(maille(new T.BoxGeometry(.03, .004, .004), monture, 0, .022, .11));
            [-1, 1].forEach(c => { const branche = maille(new T.BoxGeometry(.004, .004, .1), monture, c * .062, .022, .06); branche.rotation.y = c * -.12; ajout(branche); });
        }

        const groupes = []; racine.traverse(o => { if (o.isGroup) groupes.push(o); });
        groupes.forEach(g => fusionnerMailles(T, g));

        return {
            racine, corps, buste, bassin, tete, bras, coudes, jambes, genoux, yeux, sourcils, SOURCIL_Y,
            bouche: interieur, dents, levres,
            ouverture: 0, cible: 0,
            prochainClin: 1 + Math.random() * 3, finClin: 0,
            phase: Math.random() * 10, regard: 0, pas: 0
        };
    }

    // Anime la marche : vitesse de 0 (arrêt) à 1 (marche normale)
    function animerMarche(a, dt, vitesse) {
        a.pas += dt * 7.5 * Math.max(vitesse, .0001);
        const m = Math.min(1, vitesse), p = a.pas;
        a.jambes[0].rotation.x = -Math.sin(p) * .5 * m;
        a.jambes[1].rotation.x = Math.sin(p) * .5 * m;
        a.genoux[0].rotation.x = (Math.max(0, Math.sin(p + 1.4)) * .85) * m + .02;
        a.genoux[1].rotation.x = (Math.max(0, -Math.sin(p + 1.4)) * .85) * m + .02;
        a.bras[0].rotation.x = Math.sin(p) * .42 * m;
        a.bras[1].rotation.x = -Math.sin(p) * .42 * m;
        a.coudes[0].rotation.x = -.15 - Math.max(0, -Math.sin(p)) * .35 * m;
        a.coudes[1].rotation.x = -.15 - Math.max(0, Math.sin(p)) * .35 * m;
        a.corps.position.y = Math.abs(Math.cos(p)) * .028 * m;
        a.buste.rotation.y = Math.sin(p) * .07 * m;
        a.tete.rotation.y = -Math.sin(p) * .05 * m;
    }

    // Clignement des yeux, respiration
    function animerVie(a, t) {
        a.buste.scale.y = 1 + Math.sin(t * 2 + a.phase) * .008;
        if (t > a.prochainClin) { a.finClin = t + .12; a.prochainClin = t + 2 + Math.random() * 3.5; }
        const ferme = t < a.finClin ? .1 : 1;
        a.yeux.forEach(y => { y.scale.y += (ferme - y.scale.y) * .6; });
    }

    // ---------- Décors ----------
    function creerDecor(T, scene, type, couleurs) {
        const mat = (c, r = .7, extra = {}) => new T.MeshStandardMaterial({ color: c, roughness: r, ...extra });
        const ajout = (geo, m, x, y, z, ombre = true) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = ombre; o.receiveShadow = true; scene.add(o); return o; };
        const bois = mat("#8b5a2b", .6), bois2 = mat("#a0693a", .6);

        // Sol
        const sol = new T.Mesh(new T.CircleGeometry(9, 48), mat(couleurs.sol, .95));
        sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true;
        scene.add(sol);

        const comptoir = (couleur = "#e8e1d8", dessus = "#b9a48a") => {
            ajout(new T.BoxGeometry(2.6, 1.05, .6), mat(couleur, .6), 0, .525, -.85);
            ajout(new T.BoxGeometry(2.75, .06, .7), mat(dessus, .4), 0, 1.08, -.85);
        };
        const arbre = (x, z, s = 1) => {
            ajout(new T.CylinderGeometry(.1 * s, .14 * s, 1.4 * s, 10), bois, x, .7 * s, z);
            const f = ajout(new T.IcosahedronGeometry(.75 * s, 1), mat("#3f8f4f", .8, { flatShading: true }), x, 1.75 * s, z);
            f.scale.y = 1.15;
        };

        // Petits éléments réutilisés par les décors
        const mur = (c = couleurs.mur) => ajout(new T.BoxGeometry(6, 3.4, .1), mat(c, .9), 0, 1.7, -2.4, false);
        const fenetre = (x, y) => {
            ajout(new T.BoxGeometry(1.1, 1, .06), mat("#ffffff", .5), x, y, -2.33, false);
            ajout(new T.BoxGeometry(.95, .85, .02), mat("#a9d6f5", .1, { emissive: "#cfe8ff", emissiveIntensity: .35 }), x, y, -2.29, false);
            ajout(new T.BoxGeometry(.04, .85, .03), mat("#ffffff", .5), x, y, -2.28, false);
        };
        const tableau = (x, y, c) => {
            ajout(new T.BoxGeometry(.8, .6, .04), bois, x, y, -2.33, false);
            ajout(new T.BoxGeometry(.68, .48, .02), mat(c, .8), x, y, -2.3, false);
        };
        const plante = (x, y, z, s = 1) => {
            ajout(new T.CylinderGeometry(.14 * s, .11 * s, .3 * s, 14), mat("#c96f4a", .7), x, y + .15 * s, z);
            ajout(new T.IcosahedronGeometry(.25 * s, 1), mat("#3f8f4f", .8, { flatShading: true }), x, y + .45 * s, z);
        };
        const horloge = (x, y, z = -2.3) => {
            const h = ajout(new T.CylinderGeometry(.22, .22, .05, 28), mat("#ffffff", .4), x, y, z, false);
            h.rotation.x = Math.PI / 2;
            ajout(new T.BoxGeometry(.02, .15, .01), mat("#222"), x, y + .06, z + .04, false);
            ajout(new T.BoxGeometry(.1, .02, .01), mat("#222"), x + .04, y, z + .04, false);
        };
        const etagere = x => {
            ajout(new T.BoxGeometry(.9, 2, .35), bois2, x, 1, -2.1);
            ["#e63946", "#457b9d", "#e9c46a", "#2a9d8f", "#6d597a", "#f4a261"].forEach((c, i) =>
                ajout(new T.BoxGeometry(.1, .32, .25), mat(c, .7), x - .3 + (i % 3) * .14, .65 + Math.floor(i / 3) * .6, -1.98));
        };
        const valise = (x, h, c) => {
            ajout(new T.BoxGeometry(.45, h, .25), mat(c, .5), x, h / 2 + .05, -.6);
            ajout(new T.BoxGeometry(.2, .04, .04), mat("#222"), x, h + .1, -.6);
        };
        const theiere = (x, y, z) => {
            ajout(new T.CylinderGeometry(.11, .13, .18, 20), mat("#c0392b", .3, { metalness: .4 }), x - .12, y + .09, z);
            ajout(new T.CylinderGeometry(.08, .1, .12, 20), mat("#c0392b", .3, { metalness: .4 }), x - .12, y + .24, z);
            ajout(new T.CylinderGeometry(.05, .05, .015, 16), mat("#ffffff", .3), x + .15, y + .01, z + .05);
            ajout(new T.CylinderGeometry(.035, .028, .08, 16), mat("#b5421a", .1, { transparent: true, opacity: .85 }), x + .15, y + .05, z + .05).castShadow = false;
        };

        switch (type) {
            case "cafe": case "restaurant": {
                ajout(new T.CylinderGeometry(.5, .5, .05, 32), mat("#f5f5f5", .3), 0, .95, .35);
                ajout(new T.CylinderGeometry(.05, .08, .92, 12), mat("#444", .4, { metalness: .6 }), 0, .47, .35);
                if (type === "cafe") {
                    // verre de thé turc (forme de tulipe) sur soucoupe
                    ajout(new T.CylinderGeometry(.1, .1, .015, 20), mat("#c0392b", .3), .12, .985, .35);
                    const verre = ajout(new T.LatheGeometry([new T.Vector2(0, 0), new T.Vector2(.05, 0), new T.Vector2(.035, .07), new T.Vector2(.055, .15), new T.Vector2(.05, .16)], 20),
                        mat("#b5421a", .1, { transparent: true, opacity: .85 }), .12, .99, .35);
                    verre.castShadow = false;
                    const simit = ajout(new T.TorusGeometry(.1, .035, 10, 24), mat("#c8874a", .7), -.16, 1.0, .38);
                    simit.rotation.x = Math.PI / 2;
                } else {
                    ajout(new T.CylinderGeometry(.18, .14, .03, 24), mat("#ffffff", .3), 0, .99, .35);
                    const k = ajout(new T.CapsuleGeometry(.04, .25, 4, 8), mat("#7a3e1d", .7), 0, 1.04, .35);
                    k.rotation.z = Math.PI / 2;
                }
                // lampes suspendues
                [-1.4, 1.4].forEach(x => {
                    ajout(new T.CylinderGeometry(.005, .005, 1, 4), mat("#222"), x, 3.2, -1.5, false);
                    ajout(new T.ConeGeometry(.22, .25, 20, 1, true), mat("#e8a33d", .4, { side: T.DoubleSide, emissive: "#e8a33d", emissiveIntensity: .3 }), x, 2.65, -1.5, false);
                });
                ajout(new T.BoxGeometry(6, 3.4, .1), mat(couleurs.mur, .9), 0, 1.7, -2.4, false);
                break;
            }
            case "marche": {
                comptoir("#9c6b3c", "#6e4423");
                const rouge = mat("#e63946", .45);
                for (let i = 0; i < 14; i++) ajout(new T.SphereGeometry(.1, 14, 12), i % 4 ? rouge : mat("#f4a261", .5), -1.1 + (i % 7) * .18, 1.19 + Math.floor(i / 7) * .12, -.95 + Math.floor(i / 7) * -.1);
                for (let i = 0; i < 6; i++) ajout(new T.SphereGeometry(.09, 14, 12), mat("#52b788", .5), .5 + i * .15, 1.18, -.9);
                // auvent à rayures
                for (let i = 0; i < 8; i++) {
                    const b = ajout(new T.BoxGeometry(.36, .04, 1.1), mat(i % 2 ? "#ffffff" : "#e63946", .8), -1.26 + i * .36, 2.85, -.95, false);
                    b.rotation.x = .3;
                }
                [-1.4, 1.4].forEach(x => ajout(new T.CylinderGeometry(.04, .04, 2.9, 8), bois, x, 1.45, -1.4));
                break;
            }
            case "taxi": {
                const jaune = mat("#f7c531", .35, { metalness: .2 });
                ajout(new T.BoxGeometry(2.8, .55, 1.2), jaune, 0, .55, -1.3);
                ajout(new T.BoxGeometry(1.6, .5, 1.1), jaune, -.1, 1.05, -1.3);
                ajout(new T.BoxGeometry(1.45, .38, 1.12), mat("#9fd3f0", .1, { metalness: .5 }), -.1, 1.07, -1.3);
                ajout(new T.BoxGeometry(.5, .14, .2), mat("#222"), -.1, 1.36, -1.3);
                ajout(new T.BoxGeometry(2.82, .1, 1.22), mat("#222"), 0, .6, -1.3);
                [-.9, .9].forEach(x => { const r = ajout(new T.CylinderGeometry(.26, .26, 1.25, 20), mat("#1a1a1a", .8), x, .27, -1.3); r.rotation.x = Math.PI / 2; });
                arbre(-2.6, -2.6, 1.1); arbre(2.7, -2.8, 1.2);
                break;
            }
            case "hotel": {
                comptoir("#2b3a55", "#c9a227");
                const cloche = ajout(new T.SphereGeometry(.09, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat("#d4af37", .2, { metalness: .9 }), .7, 1.11, -.75);
                cloche.castShadow = true;
                ajout(new T.BoxGeometry(6, 3.4, .1), mat(couleurs.mur, .9), 0, 1.7, -2.4, false);
                for (let i = 0; i < 4; i++) ajout(new T.BoxGeometry(.3, .4, .05), mat("#6b4f2a", .5), -1.2 + i * .8, 2.2, -2.3, false);
                break;
            }
            case "pharmacie": {
                comptoir("#f1f5f4", "#9dd9c5");
                const vert = mat("#1fa463", .4, { emissive: "#1fa463", emissiveIntensity: .6 });
                ajout(new T.BoxGeometry(.5, .16, .06), vert, 0, 2.6, -2.3, false);
                ajout(new T.BoxGeometry(.16, .5, .06), vert, 0, 2.6, -2.3, false);
                ajout(new T.BoxGeometry(6, 3.4, .1), mat(couleurs.mur, .9), 0, 1.7, -2.4, false);
                for (let i = 0; i < 10; i++) ajout(new T.BoxGeometry(.18, .26, .14), mat(["#e76f51", "#2a9d8f", "#e9c46a", "#f4a261"][i % 4], .6), -1.5 + (i % 5) * .25 + (i > 4 ? 2 : 0), 1.25, -1.0);
                break;
            }
            case "magasin": {
                ajout(new T.BoxGeometry(6, 3.4, .1), mat(couleurs.mur, .9), 0, 1.7, -2.4, false);
                ajout(new T.CylinderGeometry(.02, .02, 2.2, 8), mat("#999", .3, { metalness: .8 }), 0, 2.2, -1.8, false).rotation.z = Math.PI / 2;
                ["#e63946", "#457b9d", "#2a9d8f", "#f4a261", "#6d597a"].forEach((c, i) => {
                    ajout(new T.BoxGeometry(.32, .7, .08), mat(c, .8), -.8 + i * .4, 1.75, -1.8);
                });
                const miroir = ajout(new T.BoxGeometry(.7, 1.6, .05), mat("#cfe7f5", .05, { metalness: .9 }), 2.1, 1.1, -1.6);
                miroir.rotation.y = -.5;
                break;
            }
            case "rue": {
                // silhouette de mosquée au loin
                const pierre = mat("#d9cbb3", .8);
                ajout(new T.BoxGeometry(3, 1.2, 1), pierre, 0, .6, -5);
                ajout(new T.SphereGeometry(.95, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), pierre, 0, 1.2, -5);
                [-1.7, 1.7].forEach(x => {
                    ajout(new T.CylinderGeometry(.09, .11, 3.2, 10), pierre, x, 1.6, -5);
                    ajout(new T.ConeGeometry(.12, .5, 10), mat("#5c6b7a", .5), x, 3.45, -5);
                });
                arbre(-2.4, -2, 1); arbre(2.5, -2.4, 1.15);
                break;
            }
            case "maison": {
                mur();
                fenetre(-1.6, 1.9);
                tableau(1.5, 2.1, "#e9c46a");
                // canapé
                const tissu = mat("#6d597a", .9);
                ajout(new T.BoxGeometry(2.4, .45, .75), tissu, 0, .25, -1.85);
                ajout(new T.BoxGeometry(2.4, .65, .2), tissu, 0, .75, -2.2);
                [-1.25, 1.25].forEach(x => ajout(new T.BoxGeometry(.2, .6, .75), tissu, x, .4, -1.85));
                [-.6, .6].forEach(x => ajout(new T.BoxGeometry(.5, .4, .14), mat("#f4a261", .9), x, .68, -2.02));
                // tapis et table basse avec théière
                const tapis = ajout(new T.CylinderGeometry(1.6, 1.6, .01, 40), mat("#b23a48", .95), 0, .006, -.3, false);
                tapis.receiveShadow = true;
                ajout(new T.CylinderGeometry(.45, .45, .05, 28), bois2, 0, .5, .3);
                ajout(new T.CylinderGeometry(.04, .04, .48, 8), bois, 0, .25, .3);
                theiere(0, .53, .3);
                break;
            }
            case "cuisine": {
                mur("#f7f3ea");
                // carrelage derrière le plan de travail
                for (let i = 0; i < 12; i++) ajout(new T.BoxGeometry(.48, .3, .02), mat(i % 2 ? "#9ad1d4" : "#ffffff", .3), -1.4 + (i % 6) * .5, 1.35 + Math.floor(i / 6) * .32, -2.33, false);
                comptoir("#d8c3a5", "#5b5b5b");
                ajout(new T.BoxGeometry(.8, .03, .5), mat("#1f1f1f", .3), -.6, 1.12, -.85);
                const casserole = ajout(new T.CylinderGeometry(.18, .16, .2, 20), mat("#b0b7bf", .25, { metalness: .8 }), -.6, 1.24, -.85);
                casserole.castShadow = true;
                for (let i = 0; i < 3; i++) ajout(new T.BoxGeometry(.7, .6, .35), mat("#e9d8a6", .6), -1.2 + i * .8, 2.6, -2.15, false);
                ajout(new T.BoxGeometry(.8, 2.1, .7), mat("#f1f1f1", .3, { metalness: .2 }), 2.3, 1.05, -1.7);
                ajout(new T.BoxGeometry(.04, .5, .04), mat("#999", .3, { metalness: .8 }), 1.97, 1.35, -1.34);
                ajout(new T.SphereGeometry(.09, 14, 12), mat("#e63946", .5), .6, 1.2, -.8);
                ajout(new T.SphereGeometry(.08, 14, 12), mat("#f4a261", .5), .8, 1.19, -.75);
                break;
            }
            case "bureau": {
                mur("#e8edf2");
                fenetre(1.7, 1.9);
                // bureau, écran et plante
                ajout(new T.BoxGeometry(2, .06, .8), mat("#ffffff", .4), 0, 1.0, -1.3);
                [-.9, .9].forEach(x => ajout(new T.BoxGeometry(.06, 1, .7), mat("#9aa5b1", .4, { metalness: .5 }), x, .5, -1.3));
                ajout(new T.BoxGeometry(.9, .55, .05), mat("#1f2933", .3), 0, 1.45, -1.55);
                ajout(new T.BoxGeometry(.82, .47, .01), mat("#4ea8de", .2, { emissive: "#4ea8de", emissiveIntensity: .5 }), 0, 1.45, -1.52, false);
                ajout(new T.BoxGeometry(.1, .3, .1), mat("#1f2933", .3), 0, 1.15, -1.55);
                plante(-.7, 1.03, -1.3, .6);
                etagere(-1.9);
                break;
            }
            case "classe": {
                mur("#f2e8cf");
                // tableau noir
                ajout(new T.BoxGeometry(2.6, 1.2, .08), bois, 0, 1.95, -2.3, false);
                ajout(new T.BoxGeometry(2.45, 1.05, .04), mat("#2f5d50", .9), 0, 1.95, -2.25, false);
                ["Merhaba", "Bonjour"].forEach((_, i) => ajout(new T.BoxGeometry(.9 - i * .2, .03, .01), mat("#f1f1f1", .9), -.5 + i * .3, 2.2 - i * .25, -2.22, false));
                // bureau du professeur, livres et globe
                ajout(new T.BoxGeometry(1.4, .06, .6), bois2, 1.6, .8, -1.4);
                ajout(new T.BoxGeometry(1.3, .8, .55), mat("#a0693a", .6), 1.6, .4, -1.4);
                ["#e63946", "#457b9d", "#2a9d8f"].forEach((c, i) => ajout(new T.BoxGeometry(.35, .07, .25), mat(c, .7), 1.3, .87 + i * .07, -1.4));
                ajout(new T.CylinderGeometry(.02, .02, .25, 8), mat("#555"), 1.95, .95, -1.4);
                ajout(new T.SphereGeometry(.17, 20, 16), mat("#4ea8de", .5), 1.95, 1.2, -1.4);
                horloge(-1.9, 2.6);
                break;
            }
            case "gare": {
                // quai, bande jaune et train
                ajout(new T.BoxGeometry(9, .04, .2), mat("#f7c531", .6), 0, .02, -1.4, false);
                const train = mat(couleurs.train || "#c1121f", .4, { metalness: .3 });
                ajout(new T.BoxGeometry(8, 1.9, 1.2), train, 0, 1.15, -2.6);
                ajout(new T.BoxGeometry(8, .25, 1.22), mat("#f1f1f1", .4), 0, .55, -2.6);
                for (let i = 0; i < 6; i++) ajout(new T.BoxGeometry(.8, .55, .02), mat("#bde0fe", .1, { metalness: .5 }), -3.2 + i * 1.3, 1.45, -1.99, false);
                // panneau d'affichage et horloge
                ajout(new T.CylinderGeometry(.04, .04, 1.2, 8), mat("#555"), 1.8, 2.9, -1.2, false);
                ajout(new T.BoxGeometry(1.5, .4, .08), mat("#111", .4), 1.8, 2.3, -1.2, false);
                for (let i = 0; i < 2; i++) ajout(new T.BoxGeometry(1.2, .05, .01), mat("#ffb703", .4, { emissive: "#ffb703", emissiveIntensity: .8 }), 1.8, 2.38 - i * .13, -1.15, false);
                horloge(-1.8, 2.6, -1.2);
                break;
            }
            case "aeroport": {
                mur("#e9eef3");
                // grande baie vitrée
                ajout(new T.BoxGeometry(5.4, 1.4, .03), mat("#a9d6f5", .05, { metalness: .4, transparent: true, opacity: .8 }), 0, 2.3, -2.33, false);
                comptoir("#8d99ae", "#edf2f4");
                // tableau des départs
                ajout(new T.BoxGeometry(1.6, .7, .06), mat("#111", .4), -1.5, 2.6, -2.25, false);
                for (let i = 0; i < 4; i++) ajout(new T.BoxGeometry(1.3, .05, .01), mat("#ffd166", .4, { emissive: "#ffd166", emissiveIntensity: .8 }), -1.5, 2.83 - i * .15, -2.21, false);
                // valises
                valise(1.6, .9, "#e63946"); valise(2.05, .7, "#2a9d8f");
                break;
            }
            case "bus": {
                const bleu = mat(couleurs.bus || "#1d6fb8", .35, { metalness: .2 });
                ajout(new T.BoxGeometry(4.6, 1.6, 1.3), bleu, 0, 1.15, -2.2);
                ajout(new T.BoxGeometry(4.3, .6, 1.32), mat("#bde0fe", .1, { metalness: .5 }), 0, 1.5, -2.2);
                ajout(new T.BoxGeometry(4.62, .12, 1.32), mat("#f1f1f1", .5), 0, .7, -2.2);
                [-1.5, 1.5].forEach(x => { const r = ajout(new T.CylinderGeometry(.3, .3, 1.35, 20), mat("#1a1a1a", .8), x, .32, -2.2); r.rotation.x = Math.PI / 2; });
                // arrêt de bus
                ajout(new T.CylinderGeometry(.04, .04, 2.6, 8), mat("#666", .4, { metalness: .6 }), 2.6, 1.3, -.9);
                ajout(new T.BoxGeometry(.5, .5, .05), mat("#2a9d8f", .5), 2.6, 2.4, -.9);
                arbre(-3, -3.4, 1.1);
                break;
            }
            case "plage": {
                // mer, soleil, parasol et serviette
                const mer = new T.Mesh(new T.PlaneGeometry(30, 8), mat("#2a9dcf", .2, { metalness: .2 }));
                mer.rotation.x = -Math.PI / 2; mer.position.set(0, .01, -7); scene.add(mer);
                ajout(new T.SphereGeometry(.6, 24, 16), mat("#ffd166", .4, { emissive: "#ffb703", emissiveIntensity: .9 }), 3, 4.2, -9, false);
                ajout(new T.CylinderGeometry(.03, .03, 2.4, 8), mat("#eeeeee", .4), -1.8, 1.2, -1.2);
                const parasol = ajout(new T.ConeGeometry(1.2, .5, 12, 1, true), mat("#e63946", .7, { side: T.DoubleSide }), -1.8, 2.4, -1.2);
                parasol.castShadow = true;
                const bande = ajout(new T.ConeGeometry(1.21, .5, 12, 1, true, 0, Math.PI / 3), mat("#ffffff", .7, { side: T.DoubleSide }), -1.8, 2.41, -1.2, false);
                bande.rotation.y = .3;
                ajout(new T.BoxGeometry(.8, .02, 1.6), mat("#ffb703", .9), 1.8, .02, -1.1);
                const ballon = ajout(new T.SphereGeometry(.18, 20, 16), mat("#2a9d8f", .5), 1.5, .18, .2);
                ballon.castShadow = true;
                break;
            }
            case "medecin": {
                mur("#eef6f8");
                // table d'examen, armoire et affiche
                ajout(new T.BoxGeometry(1.8, .12, .7), mat("#9dd9c5", .6), 1.5, .85, -1.6);
                ajout(new T.BoxGeometry(1.7, .8, .6), mat("#d9e2e7", .4), 1.5, .4, -1.6);
                ajout(new T.BoxGeometry(.45, .1, .5), mat("#ffffff", .8), 2.2, .96, -1.6);
                ajout(new T.BoxGeometry(.9, 1.8, .45), mat("#ffffff", .4), -1.9, .9, -2);
                ajout(new T.BoxGeometry(.7, .9, .03), mat("#cdeffd", .6), 0, 2.2, -2.33, false);
                ajout(new T.BoxGeometry(.4, .04, .01), mat("#e63946", .5), 0, 2.4, -2.31, false);
                plante(-1.2, 0, -2, 1);
                break;
            }
            case "banque": {
                mur("#eef0f2");
                comptoir("#495057", "#ced4da");
                ajout(new T.BoxGeometry(2.6, .9, .03), mat("#dff3ff", .05, { transparent: true, opacity: .35 }), 0, 1.55, -.9, false);
                ajout(new T.BoxGeometry(1.6, .35, .06), mat(couleurs.enseigne || "#0b5394", .4, { emissive: couleurs.enseigne || "#0b5394", emissiveIntensity: .4 }), 0, 2.7, -2.3, false);
                plante(2.3, 0, -1.6, 1);
                horloge(-1.9, 2.6);
                break;
            }
            case "boulangerie": {
                mur("#f6e7d0");
                comptoir("#8b5a2b", "#d9b38c");
                // pains, simits et étagères
                for (let i = 0; i < 5; i++) {
                    const s = ajout(new T.TorusGeometry(.1, .035, 10, 24), mat("#c8874a", .7), -1 + i * .25, 1.13, -.8);
                    s.rotation.x = Math.PI / 2;
                }
                for (let i = 0; i < 3; i++) { const p = ajout(new T.CapsuleGeometry(.07, .3, 4, 8), mat("#d4a373", .7), .5 + i * .22, 1.15, -.85); p.rotation.z = Math.PI / 2; }
                [1.4, 2.1].forEach((y, k) => {
                    ajout(new T.BoxGeometry(2.4, .05, .35), bois2, 0, y, -2.15, false);
                    for (let i = 0; i < 6; i++) { const p = ajout(new T.CapsuleGeometry(.08, .22, 4, 8), mat(k ? "#b5651d" : "#e0a96d", .7), -1 + i * .4, y + .1, -2.15, false); p.rotation.z = Math.PI / 2; }
                });
                break;
            }
            case "bateau": { // pont d'un ferry (vapur) ou d'un bateau-mouche
                const eau = new T.Mesh(new T.PlaneGeometry(40, 20), mat("#2b7bb9", .15, { metalness: .3 }));
                eau.rotation.x = -Math.PI / 2; eau.position.set(0, -.02, -8); scene.add(eau);
                ajout(new T.BoxGeometry(7, .1, 3.2), mat("#9c6b3c", .7), 0, 0, -.2, false);
                // rambarde
                ajout(new T.BoxGeometry(6.4, .05, .05), mat("#ffffff", .3, { metalness: .5 }), 0, 1.05, -1.7);
                ajout(new T.BoxGeometry(6.4, .05, .05), mat("#ffffff", .3, { metalness: .5 }), 0, .6, -1.7);
                for (let i = -3; i <= 3; i++) ajout(new T.CylinderGeometry(.03, .03, 1.05, 6), mat("#ffffff", .3, { metalness: .5 }), i, .52, -1.7);
                // banc et bouée
                ajout(new T.BoxGeometry(1.6, .08, .4), bois2, -2, .45, -1.2);
                const bouee = ajout(new T.TorusGeometry(.22, .07, 10, 24), mat("#e63946", .6), 2.4, .85, -1.62);
                bouee.castShadow = false;
                // rive au loin : silhouette de la ville
                const ville = couleurs.style === "paris"
                    ? [[-6, 1.2, "#d8cbb5"], [-4.5, 1.6, "#e4d7c1"], [-3, 1.3, "#d8cbb5"], [5, 1.4, "#e4d7c1"], [6.5, 1.1, "#d8cbb5"]]
                    : [[-6, 1, "#e9d8c4"], [-4.2, 1.4, "#f2e3cf"], [4, 1.2, "#e9d8c4"], [6, 1.6, "#f2e3cf"]];
                ville.forEach(([x, h, c]) => ajout(new T.BoxGeometry(1.6, h, .8), mat(c, .9), x, h / 2, -13, false));
                if (couleurs.style === "paris") {
                    ajout(new T.ConeGeometry(.6, 4, 4), mat("#6b5b4b", .6, { metalness: .4 }), 1.5, 2, -15, false);
                } else {
                    ajout(new T.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat("#b8c4cc", .6), -1, 1.2, -15, false);
                    ajout(new T.BoxGeometry(2.4, 1.2, 1.4), mat("#e9d8c4", .9), -1, .6, -15, false);
                    [-2.4, .4].forEach(x => ajout(new T.CylinderGeometry(.09, .12, 3.4, 10), mat("#f2e3cf", .8), x, 1.7, -15, false));
                }
                // mouettes
                [[-1.5, 3, -4], [1, 3.4, -5], [2.6, 2.8, -6]].forEach(([x, y, z]) => {
                    const a = ajout(new T.BoxGeometry(.35, .02, .08), mat("#ffffff", .5), x, y, z, false); a.rotation.z = .3;
                    const b = ajout(new T.BoxGeometry(.35, .02, .08), mat("#ffffff", .5), x + .3, y, z, false); b.rotation.z = -.3;
                });
                break;
            }
            case "musee": {
                mur(couleurs.mur || "#f1ece4");
                tableau(-1.8, 1.9, "#c97b3c"); tableau(0, 2.1, "#3d5a80"); tableau(1.8, 1.9, "#6a994e");
                // socle avec sculpture
                ajout(new T.BoxGeometry(.6, 1, .6), mat("#ffffff", .5), 2.4, .5, -1.2);
                ajout(new T.IcosahedronGeometry(.28, 0), mat("#d4af37", .3, { metalness: .7, flatShading: true }), 2.4, 1.3, -1.2);
                // cordons
                [-1.2, 1.2].forEach(x => {
                    ajout(new T.CylinderGeometry(.05, .12, .9, 12), mat("#c9a227", .3, { metalness: .8 }), x, .45, -1.7);
                });
                const corde = ajout(new T.CylinderGeometry(.025, .025, 2.4, 8), mat("#9b2226", .6), 0, .8, -1.7);
                corde.rotation.z = Math.PI / 2;
                ajout(new T.BoxGeometry(1.4, .06, .5), bois2, -2.3, .45, -.9);
                break;
            }
            case "monument": { // place devant une mosquée (Istanbul) ou la tour Eiffel (Paris)
                const pave = mat("#cdbfa8", .95);
                ajout(new T.BoxGeometry(12, .02, 6), pave, 0, .01, -3, false);
                if (couleurs.style === "paris") {
                    const fer = mat("#6b5b4b", .55, { metalness: .5 });
                    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
                        const p = ajout(new T.CylinderGeometry(.12, .25, 3, 6), fer, a * .9, 1.4, -7 + b * .9, false);
                        p.rotation.z = -a * .28; p.rotation.x = b * .28;
                    });
                    ajout(new T.BoxGeometry(2, .15, 2), fer, 0, 2.8, -7, false);
                    ajout(new T.CylinderGeometry(.2, .5, 3.2, 6), fer, 0, 4.4, -7, false);
                    ajout(new T.BoxGeometry(.9, .12, .9), fer, 0, 6, -7, false);
                    ajout(new T.CylinderGeometry(.05, .2, 2.6, 6), fer, 0, 7.3, -7, false);
                    arbre(-3, -3.5, 1.1); arbre(3.2, -3.8, 1);
                } else {
                    const pierre = mat("#e6dccb", .85), dome = mat("#9aa9b3", .5, { metalness: .3 });
                    ajout(new T.BoxGeometry(5, 2, 3), pierre, 0, 1, -8, false);
                    ajout(new T.SphereGeometry(1.6, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), dome, 0, 2, -8, false);
                    [-1.8, 1.8].forEach(x => ajout(new T.SphereGeometry(.7, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), dome, x, 2, -7.2, false));
                    [-3.2, 3.2].forEach(x => {
                        ajout(new T.CylinderGeometry(.16, .2, 5.5, 12), pierre, x, 2.75, -8, false);
                        ajout(new T.ConeGeometry(.2, .9, 12), dome, x, 5.95, -8, false);
                        ajout(new T.CylinderGeometry(.26, .26, .1, 12), pierre, x, 4.4, -8, false);
                    });
                    // fontaine aux pigeons
                    ajout(new T.CylinderGeometry(.7, .8, .4, 20), pierre, -2.3, .2, -2.2);
                    ajout(new T.CylinderGeometry(.6, .6, .05, 20), mat("#5aa9e6", .1), -2.3, .4, -2.2, false);
                }
                break;
            }
            default: { // parc
                arbre(-2.2, -2, 1.2); arbre(2.3, -2.5, 1); arbre(0, -3.6, 1.4);
                ajout(new T.BoxGeometry(1.4, .08, .4), bois2, 0, .45, -1.4);
                ajout(new T.BoxGeometry(1.4, .35, .06), bois2, 0, .7, -1.6);
            }
        }
    }

    // ---------- Création d'une scène complète ----------
    function creer(canvas, dialogue) {
        const T = window.THREE;
        const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
        renderer.outputColorSpace = T.SRGBColorSpace;
        renderer.toneMapping = T.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = T.PCFSoftShadowMap;

        const scene = new T.Scene();
        // Fond en dégradé
        const fondCanvas = document.createElement("canvas");
        fondCanvas.width = 2; fondCanvas.height = 256;
        const g = fondCanvas.getContext("2d"), grad = g.createLinearGradient(0, 0, 0, 256);
        grad.addColorStop(0, dialogue.fond[1]); grad.addColorStop(1, dialogue.fond[0]);
        g.fillStyle = grad; g.fillRect(0, 0, 2, 256);
        const fondTex = new T.CanvasTexture(fondCanvas);
        fondTex.colorSpace = T.SRGBColorSpace;
        scene.background = fondTex;
        scene.fog = new T.Fog(new T.Color(dialogue.fond[0]), 9, 18);

        // Lumières
        scene.add(new T.HemisphereLight("#ffffff", "#8a6a50", 1.1));
        const soleil = new T.DirectionalLight("#fff4e0", 2.2);
        soleil.position.set(2.5, 6, 4.5);
        soleil.castShadow = true;
        soleil.shadow.mapSize.set(1024, 1024);
        Object.assign(soleil.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2, near: 1, far: 15 });
        soleil.shadow.bias = -.0005;
        soleil.shadow.radius = 4;
        scene.add(soleil);
        const contre = new T.DirectionalLight("#bcd4ff", .9);
        contre.position.set(-3, 3, -4);
        scene.add(contre);

        creerDecor(T, scene, dialogue.decor3d, { sol: dialogue.sol || "#e9e2d6", mur: dialogue.mur || "#f3e9dc", train: dialogue.train, bus: dialogue.bus, enseigne: dialogue.enseigne, style: dialogue.style });

        // Les deux personnages, tournés l'un vers l'autre
        const persos = dialogue.persos.map((p, i) => {
            const a = creerAvatar(T, p.avatar || {}, { voix: p.voix });
            const cote = i === 0 ? -1 : 1;
            a.racine.position.set(cote * .45, 0, -.12);
            a.racine.rotation.y = -cote * .62;
            a.cote = cote;
            scene.add(a.racine);
            return a;
        });

        const camera = new T.PerspectiveCamera(30, 4 / 5, .1, 50);
        const camPos = new T.Vector3(0, 1.6, 3.6), camCible = new T.Vector3(0, 1.34, 0);
        camera.position.copy(camPos);
        const regardCam = camCible.clone();

        // Taille du rendu = taille de l'élément
        function redimensionner() {
            const w = canvas.clientWidth, h = canvas.clientHeight;
            if (!w || !h) return;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            // recule la caméra si l'image est étroite, pour garder les deux personnages
            camera.userData.recul = Math.max(0, (0.85 - camera.aspect) * 4.5);
            camera.updateProjectionMatrix();
        }
        const ro = new ResizeObserver(redimensionner);
        ro.observe(canvas);
        redimensionner();

        // ---------- Synchronisation de la bouche ----------
        let orateur = -1, texte = "", debut = 0, duree = 1, enCours = false;
        const VOYELLES = "aeıioöuüâîûAEIİOÖUÜ";
        function ouvertureCible(t) {
            if (orateur < 0 || !enCours) return 0;
            const p = (t - debut) / duree;
            if (p >= 1.05) return 0;
            const i = Math.max(0, Math.min(texte.length - 1, Math.floor(p * texte.length)));
            const c = texte[i];
            if (/[\s.,!?…]/.test(c)) return .03;
            if ("mbpMBP".includes(c)) return .05;
            if (VOYELLES.includes(c)) return ("oöuüOÖUÜ".includes(c) ? .55 : .8) + Math.sin(t * 30) * .08;
            return .3 + Math.sin(t * 25) * .08;
        }

        // ---------- Boucle d'animation ----------
        const horloge = new T.Clock();
        let anime = false, idRaf = 0;
        function boucle() {
            if (!anime) return;
            idRaf = requestAnimationFrame(boucle);
            const t = horloge.getElapsedTime();
            persos.forEach((a, i) => {
                const parle = i === orateur && enCours;
                animerVie(a, t);
                a.buste.rotation.z = Math.sin(t * .8 + a.phase) * .012;
                a.corps.rotation.y = Math.sin(t * .35 + a.phase) * .03; // poids d'une jambe sur l'autre
                // regard : vers l'autre personnage, ou vers la caméra par moments
                const versAutre = orateur >= 0 && orateur !== i ? .3 : .15;
                a.regard += (versAutre - a.regard) * .05;
                a.tete.rotation.y = -a.cote * a.regard + Math.sin(t * .6 + a.phase) * .06;
                a.tete.rotation.x = Math.sin(t * .9 + a.phase) * .03
                    + (parle ? Math.sin(t * 7) * .035 : 0)
                    + (orateur >= 0 && !parle ? Math.max(0, Math.sin(t * 2.4 + a.phase)) * .06 : 0); // l'autre acquiesce
                a.tete.rotation.z = Math.sin(t * .7 + a.phase) * .03 + (parle ? Math.sin(t * 3.1) * .03 : 0);
                // bras : gestes quand il parle (épaule + coude)
                const [bg, bd] = a.bras, [cg, cd] = a.coudes;
                const geste = parle ? 1 : 0;
                bd.rotation.x += ((-.35 - Math.sin(t * 3.2 + a.phase) * .25) * geste - bd.rotation.x) * .08;
                bd.rotation.z += (.09 + geste * .18 - bd.rotation.z) * .08;
                cd.rotation.x += ((-.12 - geste * (1.0 + Math.sin(t * 4.1) * .25)) - cd.rotation.x) * .08;
                bg.rotation.x += ((-.15 - Math.sin(t * 2.6) * .12) * geste - bg.rotation.x) * .06;
                cg.rotation.x += ((-.12 - geste * .5) - cg.rotation.x) * .06;
                // sourcils
                a.sourcils.forEach(s => { s.position.y = a.SOURCIL_Y + (parle ? Math.max(0, Math.sin(t * 4.5)) * .006 : 0); });
                // bouche
                a.cible = parle ? ouvertureCible(t) : 0;
                a.ouverture += (a.cible - a.ouverture) * .35;
                a.bouche.scale.y = .12 + a.ouverture * .85;
                a.dents.visible = a.ouverture > .25;
                a.levres.scale.y = .25 + a.ouverture * .8;
            });
            // caméra : se rapproche doucement de celui qui parle
            const recul = camera.userData.recul || 0;
            const cibleX = orateur >= 0 ? persos[orateur].cote * .22 : 0;
            camPos.set(cibleX * .9 + Math.sin(t * .2) * .06, 1.6, (orateur >= 0 ? 3.1 : 3.6) + recul);
            camera.position.lerp(camPos, .03);
            regardCam.lerp(new T.Vector3(cibleX, orateur >= 0 ? 1.42 : 1.36, 0), .04);
            camera.lookAt(regardCam);
            renderer.render(scene, camera);
        }

        return {
            demarrer() { if (anime) return; anime = true; horloge.start(); boucle(); },
            arreter() { anime = false; cancelAnimationFrame(idRaf); },
            // Fait parler un personnage : texte et durée estimée (ms)
            parler(i, phrase, dureeMs) {
                orateur = i; texte = phrase; duree = dureeMs / 1000; debut = horloge.getElapsedTime(); enCours = true;
            },
            // Recale la bouche sur la position réelle de la voix (événement « boundary »)
            caler(indexCaractere) {
                if (!enCours || !texte.length) return;
                const t = horloge.getElapsedTime();
                const p = indexCaractere / texte.length;
                // ajuste le début pour que la progression corresponde au mot prononcé
                debut = t - p * duree;
            },
            taire() { enCours = false; },
            ecouter(i) { orateur = i; enCours = false; },
            detruire() {
                this.arreter(); ro.disconnect();
                scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
                fondTex.dispose(); renderer.dispose();
            }
        };
    }

    return { charger, creer, webglDisponible, creerAvatar, animerMarche, animerVie, creerDecor, fusionnerMailles };
})();
