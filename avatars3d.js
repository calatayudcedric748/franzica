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

    // ---------- Construction d'un avatar ----------
    function creerAvatar(T, cfg) {
        const mat = (couleur, rugosite = .6, extra = {}) => new T.MeshStandardMaterial({ color: couleur, roughness: rugosite, ...extra });
        const peau = mat(cfg.peau || "#f1c27d", .55);
        const cheveux = mat(cfg.cheveux || "#2b1b12", .8);
        const haut = mat(cfg.haut || "#3b82f6", .7);
        const bas = mat(cfg.bas || "#2d3142", .8);
        const blanc = mat("#ffffff", .3);
        const noir = mat("#111111", .3);
        const ombre = o => { o.castShadow = true; o.receiveShadow = true; return o; };
        const maille = (geo, m, x = 0, y = 0, z = 0) => { const o = ombre(new T.Mesh(geo, m)); o.position.set(x, y, z); return o; };

        const avatar = new T.Group();

        // Jambes et chaussures
        [-.16, .16].forEach(x => {
            avatar.add(maille(new T.CapsuleGeometry(.13, .42, 6, 12), bas, x, .38, 0));
            const chaussure = maille(new T.SphereGeometry(.15, 16, 12), mat(cfg.chaussures || "#3a2a20", .5), x, .07, .06);
            chaussure.scale.set(.95, .55, 1.4);
            avatar.add(chaussure);
        });

        // Buste (respire)
        const buste = new T.Group();
        buste.position.y = .62;
        avatar.add(buste);
        const torse = maille(new T.CapsuleGeometry(.36, .42, 8, 20), haut, 0, .38, 0);
        torse.scale.set(1.05, 1, .78);
        buste.add(torse);
        if (cfg.blouse) { // blouse ouverte (pharmacienne, chef)
            const b = maille(new T.CapsuleGeometry(.375, .44, 8, 20, ), mat(cfg.blouse, .5), 0, .34, -.01);
            b.scale.set(1.06, 1.02, .8);
            const dessous = maille(new T.BoxGeometry(.24, .62, .1), haut, 0, .45, .27);
            buste.add(b, dessous);
        }
        if (cfg.tablier) {
            const t = maille(new T.BoxGeometry(.5, .55, .04), mat(cfg.tablier, .8), 0, .2, .285);
            buste.add(t);
        }
        if (cfg.foulard) {
            const f = maille(new T.TorusGeometry(.17, .06, 8, 20), mat(cfg.foulard, .7), 0, .9, .02);
            f.rotation.x = Math.PI / 2;
            buste.add(f);
        }

        // Bras (pivot à l'épaule) avec mains
        const bras = [-1, 1].map(cote => {
            const pivot = new T.Group();
            pivot.position.set(cote * .43, .78, 0);
            const b = maille(new T.CapsuleGeometry(.105, .48, 6, 12), cfg.blouse ? mat(cfg.blouse, .5) : haut, 0, -.3, 0);
            const main = maille(new T.SphereGeometry(.1, 14, 12), peau, 0, -.62, .02);
            pivot.add(b, main);
            pivot.rotation.z = cote * .12;
            buste.add(pivot);
            return pivot;
        });

        // Cou et tête
        buste.add(maille(new T.CylinderGeometry(.11, .13, .2, 14), peau, 0, .9, 0));
        const tete = new T.Group();
        tete.position.y = 1.32;
        buste.add(tete);

        const crane = maille(new T.SphereGeometry(.42, 32, 24), peau);
        crane.scale.set(1, 1.08, .98);
        tete.add(crane);
        [-1, 1].forEach(c => { const o = maille(new T.SphereGeometry(.085, 12, 10), peau, c * .41, -.02, 0); o.scale.set(.6, 1, 1); tete.add(o); });
        const nez = maille(new T.SphereGeometry(.06, 14, 12), peau, 0, -.04, .41);
        nez.scale.set(.9, 1.1, 1);
        tete.add(nez);
        // Joues roses
        [-1, 1].forEach(c => {
            const j = new T.Mesh(new T.SphereGeometry(.07, 12, 10), mat("#ff8a8a", .8, { transparent: true, opacity: .35 }));
            j.position.set(c * .22, -.1, .35); j.scale.set(1, .6, .4);
            tete.add(j);
        });

        // Yeux (groupe qui se ferme pour cligner)
        const yeux = [-1, 1].map(c => {
            const g = new T.Group();
            g.position.set(c * .15, .06, .355);
            const globe = new T.Mesh(new T.SphereGeometry(.085, 20, 16), blanc);
            globe.scale.set(1, 1.1, .55);
            const iris = new T.Mesh(new T.SphereGeometry(.052, 16, 12), mat(cfg.yeux || "#4a2c17", .3));
            iris.position.z = .038; iris.scale.set(1, 1.1, .5);
            const pupille = new T.Mesh(new T.SphereGeometry(.026, 12, 10), noir);
            pupille.position.z = .058; pupille.scale.z = .4;
            const reflet = new T.Mesh(new T.SphereGeometry(.012, 8, 6), mat("#ffffff", 0, { emissive: "#ffffff", emissiveIntensity: .8 }));
            reflet.position.set(.018, .02, .066);
            g.add(globe, iris, pupille, reflet);
            tete.add(g);
            return g;
        });

        // Sourcils
        const sourcils = [-1, 1].map(c => {
            const s = maille(new T.CapsuleGeometry(.018, .1, 4, 8), cheveux, c * .15, .19, .37);
            s.rotation.z = Math.PI / 2 + c * .12;
            tete.add(s);
            return s;
        });

        // Bouche : intérieur sombre + dents, s'ouvre en parlant
        const bouche = new T.Group();
        bouche.position.set(0, -.19, .375);
        const interieur = new T.Mesh(new T.SphereGeometry(.075, 18, 12), mat("#5a1420", .6));
        interieur.scale.set(1.25, .12, .45);
        const dents = new T.Mesh(new T.BoxGeometry(.1, .025, .02), blanc);
        dents.position.set(0, .012, .02);
        const levres = new T.Mesh(new T.TorusGeometry(.075, .014, 8, 24), mat(cfg.levres || "#c75a5a", .5));
        levres.scale.set(1.25, .25, 1);
        bouche.add(interieur, dents, levres);
        tete.add(bouche);

        // Cheveux et couvre-chefs
        const ajout = (o) => { tete.add(o); return o; };
        const calotte = (r = .455, couv = 2.05) => {
            const c = maille(new T.SphereGeometry(r, 32, 16, 0, Math.PI * 2, 0, Math.PI / couv), cheveux, 0, .05, -.04);
            c.scale.set(1.03, 1.1, 1.05);
            c.rotation.x = -.5; // le bord avant remonte au-dessus des sourcils
            return ajout(c);
        };
        const frange = () => { const f = maille(new T.SphereGeometry(.2, 16, 10), cheveux, -.1, .33, .27); f.scale.set(1.5, .45, .8); f.rotation.z = .35; ajout(f); };
        switch (cfg.coiffure) {
            case "long": {
                calotte(); frange();
                const dos = maille(new T.CapsuleGeometry(.36, .55, 8, 16), cheveux, 0, -.3, -.17);
                dos.scale.set(1.12, 1, .55);
                ajout(dos);
                break;
            }
            case "chignon":
                calotte(); frange();
                ajout(maille(new T.SphereGeometry(.17, 16, 12), cheveux, 0, .42, -.22));
                break;
            case "boucles": {
                calotte(.44, 2.2);
                for (let i = 0; i < 22; i++) {
                    const a = i / 22 * Math.PI * 2, h = .18 + (i % 3) * .1;
                    const b = maille(new T.SphereGeometry(.11, 10, 8), cheveux, Math.cos(a) * .36, h, Math.sin(a) * .33 - .02);
                    if (Math.sin(a) > .75 && h < .3) continue;
                    ajout(b);
                }
                break;
            }
            case "chauve": {
                [-1, 1].forEach(c => { const s = maille(new T.SphereGeometry(.16, 12, 10), cheveux, c * .38, .02, -.1); s.scale.set(.5, 1, 1.4); ajout(s); });
                break;
            }
            case "casquette": {
                calotte(.45, 2.6);
                const cas = maille(new T.SphereGeometry(.46, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2.1), mat(cfg.chapeau || "#1f3a5f", .7), 0, .07, 0);
                cas.scale.set(1.03, .85, 1.05);
                const visiere = maille(new T.CylinderGeometry(.26, .26, .03, 24, 1, false, -Math.PI / 2, Math.PI), mat(cfg.chapeau || "#1f3a5f", .7), 0, .17, .3);
                visiere.scale.set(1, 1, 1.1);
                ajout(cas); ajout(visiere);
                break;
            }
            case "toque": {
                calotte(.45, 2.8);
                ajout(maille(new T.CylinderGeometry(.33, .33, .26, 24), blanc, 0, .45, -.02));
                const puff = maille(new T.SphereGeometry(.4, 20, 14), blanc, 0, .66, -.02);
                puff.scale.y = .55;
                ajout(puff);
                break;
            }
            default: // court
                calotte(.455, 2.3); frange();
        }
        if (cfg.barbe) {
            const b = maille(new T.TorusGeometry(.3, .1, 10, 24, Math.PI), cheveux, 0, -.12, .13);
            b.rotation.set(-.35, 0, Math.PI);
            b.scale.set(1.05, 1, 1.25);
            ajout(b);
        }
        if (cfg.barbe || cfg.moustache) {
            [-1, 1].forEach(c => {
                const m = maille(new T.CapsuleGeometry(.028, .09, 4, 8), cheveux, c * .065, -.125, .395);
                m.rotation.z = Math.PI / 2 + c * .3;
                ajout(m);
            });
        }
        if (cfg.lunettes) {
            const monture = mat(cfg.lunettes === true ? "#222222" : cfg.lunettes, .3, { metalness: .4 });
            [-1, 1].forEach(c => ajout(maille(new T.TorusGeometry(.1, .014, 8, 24), monture, c * .15, .06, .41)));
            ajout(maille(new T.BoxGeometry(.1, .016, .016), monture, 0, .07, .42));
            [-1, 1].forEach(c => { const branche = maille(new T.BoxGeometry(.016, .016, .38), monture, c * .25, .07, .24); branche.rotation.y = c * -.15; ajout(branche); });
        }

        return {
            racine: avatar, buste, tete, bras, yeux, sourcils, bouche: interieur, dents, levres,
            ouverture: 0, cible: 0,
            prochainClin: 1 + Math.random() * 3, finClin: 0,
            phase: Math.random() * 10, regard: 0
        };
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

        creerDecor(T, scene, dialogue.decor3d, { sol: dialogue.sol || "#e9e2d6", mur: dialogue.mur || "#f3e9dc" });

        // Les deux personnages, tournés l'un vers l'autre
        const persos = dialogue.persos.map((p, i) => {
            const a = creerAvatar(T, p.avatar || {});
            const cote = i === 0 ? -1 : 1;
            a.racine.position.set(cote * .72, 0, 0);
            a.racine.rotation.y = -cote * .38;
            a.cote = cote;
            scene.add(a.racine);
            return a;
        });

        const camera = new T.PerspectiveCamera(30, 4 / 5, .1, 50);
        const camPos = new T.Vector3(0, 1.8, 7.6), camCible = new T.Vector3(0, 1.45, 0);
        camera.position.copy(camPos);
        const regardCam = camCible.clone();

        // Taille du rendu = taille de l'élément
        function redimensionner() {
            const w = canvas.clientWidth, h = canvas.clientHeight;
            if (!w || !h) return;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            // recule la caméra si l'image est étroite, pour garder les deux personnages
            camera.userData.recul = Math.max(0, (0.85 - camera.aspect) * 9);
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
                // respiration et balancement
                a.buste.scale.y = 1 + Math.sin(t * 2 + a.phase) * .012;
                a.buste.rotation.z = Math.sin(t * .8 + a.phase) * .015;
                // regard : vers l'autre personnage, ou vers la caméra par moments
                const versAutre = orateur >= 0 && orateur !== i ? .25 : .12;
                a.regard += (versAutre - a.regard) * .05;
                a.tete.rotation.y = -a.cote * a.regard + Math.sin(t * .6 + a.phase) * .06;
                a.tete.rotation.x = Math.sin(t * .9 + a.phase) * .03
                    + (parle ? Math.sin(t * 7) * .035 : 0)
                    + (orateur >= 0 && !parle ? Math.max(0, Math.sin(t * 2.4 + a.phase)) * .05 : 0); // l'autre acquiesce
                a.tete.rotation.z = Math.sin(t * .7 + a.phase) * .03 + (parle ? Math.sin(t * 3.1) * .03 : 0);
                // bras : gestes quand il parle
                const [bg, bd] = a.bras;
                const geste = parle ? 1 : 0;
                bd.rotation.x += ((-.55 - Math.sin(t * 3.2 + a.phase) * .35) * geste - bd.rotation.x) * .08;
                bd.rotation.z += ((a.cote > 0 ? .12 : .12) + geste * .25 - bd.rotation.z) * .08;
                bg.rotation.x += ((-.2 - Math.sin(t * 2.6) * .15) * geste - bg.rotation.x) * .06;
                // sourcils
                a.sourcils.forEach(s => { s.position.y = .19 + (parle ? Math.max(0, Math.sin(t * 4.5)) * .025 : 0); });
                // clignement des yeux
                if (t > a.prochainClin) { a.finClin = t + .13; a.prochainClin = t + 2 + Math.random() * 3.5; }
                const ferme = t < a.finClin ? .08 : 1;
                a.yeux.forEach(y => { y.scale.y += (ferme - y.scale.y) * .6; });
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
            camPos.set(cibleX * .8 + Math.sin(t * .2) * .12, 1.8, (orateur >= 0 ? 7.0 : 7.6) + recul);
            camera.position.lerp(camPos, .03);
            regardCam.lerp(new T.Vector3(cibleX, 1.5, 0), .04);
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

    return { charger, creer, webglDisponible };
})();
