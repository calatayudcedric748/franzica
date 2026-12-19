// =====================================================================
// Balade 3D : chaque quartier est modélisé (rue, façades, boutiques, monument)
// et on s'y promène avec un joystick pour aller parler aux habitants.
// Utilise Scene3D.creerAvatar (avatars3d.js) et Three.js.
// =====================================================================
const Balade3D = (() => {
    // ---------- Caractère de chaque quartier ----------
    const THEMES = {
        // Istanbul
        havalimani: { repere: "aeroport", moderne: true },
        sariyer: { repere: "foret", eau: "droite", arbres: 3 },
        levent: { repere: "tours", moderne: true },
        nisantasi: { repere: "mosquee-petite", arbres: 2 },
        ortakoy: { repere: "pont", eau: "droite" },
        besiktas: { repere: "palais", eau: "droite" },
        taksim: { repere: "taksim", tram: true },
        galata: { repere: "galata" },
        balat: { repere: "ecole-rouge", vif: true },
        kapalicarsi: { repere: "porte-bazar", couvert: true },
        eminonu: { repere: "mosquee", eau: "gauche" },
        sultanahmet: { repere: "mosquee-bleue", arbres: 1 },
        bogaz: { repere: "vapur", eau: "gauche" },
        uskudar: { repere: "kizkulesi", eau: "gauche" },
        kadikoy: { repere: "vapur-fond", vif: true },
        adalar: { repere: "iles", eau: "droite", bois: true, arbres: 2 },
        rumelihisari: { repere: "forteresse", eau: "droite", arbres: 2 },
        bebek: { repere: "mosquee-petite", eau: "droite", arbres: 2, bois: true },
        eyup: { repere: "teleferik", eau: "gauche", arbres: 3 },
        beylerbeyi: { repere: "palais", eau: "gauche", arbres: 1 },
        camlica: { repere: "camlica", arbres: 3 },
        moda: { repere: "iskele", eau: "gauche", arbres: 3, vif: true },
        bagdat: { repere: "kiosque", arbres: 3, moderne: true },
        // Paris
        cdg: { repere: "aeroport", moderne: true },
        defense: { repere: "grande-arche", moderne: true },
        montmartre: { repere: "sacre-coeur", arbres: 1 },
        belleville: { repere: "buttes", murals: true },
        canal: { repere: "passerelle", eau: "gauche", arbres: 2 },
        champs: { repere: "arc", arbres: 3 },
        louvre: { repere: "pyramide" },
        marais: { repere: "hotel-ville" },
        bastille: { repere: "colonne" },
        seine: { repere: "eiffel-loin", eau: "droite", arbres: 2 },
        garelyon: { repere: "horloge" },
        eiffel: { repere: "eiffel", arbres: 2 },
        stgermain: { repere: "eglise", arbres: 1 },
        latin: { repere: "pantheon", arbres: 1 },
        montparnasse: { repere: "tour-montparnasse" },
        opera: { repere: "opera" },
        boulogne: { repere: "foret", eau: "droite", arbres: 3 },
        trocadero: { repere: "chaillot", arbres: 2 },
        buttes: { repere: "buttes", eau: "gauche", arbres: 3 },
        bercy: { repere: "bercy", eau: "droite", arbres: 2 },
        italie: { repere: "fontaine", murals: true, arbres: 1 },
        versailles: { repere: "chateau", arbres: 3 }
    };

    // Enseignes selon le contexte de la rencontre : [Istanbul, Paris]
    const ENSEIGNES_EMOJI = {
        "✉️": ["PTT", "LA POSTE"], "💇": ["KUAFÖR", "COIFFEUR"], "🧀": ["PEYNİRCİ", "FROMAGERIE"], "🦷": ["DİŞ KLİNİĞİ", "DENTISTE"],
        "🐱": ["VETERİNER", "VÉTÉRINAIRE"], "👓": ["OPTİK", "OPTICIEN"], "🛒": ["MARKET", "SUPERMARCHÉ"], "📱": ["TELEFON", "TÉLÉPHONIE"],
        "🍕": ["PİZZA", "PIZZERIA"], "🎬": ["SİNEMA", "CINÉMA"], "📚": ["KÜTÜPHANE", "BIBLIOTHÈQUE"], "📖": ["SAHAF", "LIBRAIRIE"],
        "🏋️": ["SPOR SALONU", "SALLE DE SPORT"], "🧺": ["ÇAMAŞIRHANE", "LAVERIE"], "💐": ["ÇİÇEKÇİ", "FLEURISTE"], "🐟": ["BALIKÇI", "POISSONNERIE"],
        "🥫": ["BAKKAL", "ÉPICERIE"], "🥞": ["KREP", "CRÊPERIE"], "🍽️": ["LOKANTA", "BRASSERIE"], "👮": ["POLİS", "POLICE"],
        "ℹ️": ["TURİZM DANIŞMA", "OFFICE DE TOURISME"], "🗂️": ["VALİLİK", "PRÉFECTURE"], "🍕 ": ["PİZZA", "PIZZERIA"], "🧶": ["HALICI", "TAPIS"],
        "🏺": ["ANTİKACI", "ANTIQUAIRE"], "🥖": ["FIRIN", "BOULANGERIE"], "🛍️": ["MAĞAZA", "GALERIES"], "🎸": ["CANLI MÜZİK", "CONCERT"],
        "👟": ["AYAKKABI", "CHAUSSURES"], "🏷️": ["İNDİRİM", "SOLDES"], "🔄": ["MAĞAZA", "BOUTIQUE"], "🎨": ["SANAT", "MUSÉE"]
    };
    const ENSEIGNES_DECOR = {
        cafe: ["KAHVECİ", "CAFÉ"], restaurant: ["LOKANTA", "BRASSERIE"], hotel: ["OTEL", "HÔTEL"], pharmacie: ["ECZANE", "PHARMACIE"],
        magasin: ["MAĞAZA", "BOUTIQUE"], bureau: ["OFİS", "BUREAUX"], classe: ["OKUL", "ÉCOLE"], medecin: ["KLİNİK", "CABINET MÉDICAL"],
        banque: ["BANKA", "BANQUE"], boulangerie: ["FIRIN", "BOULANGERIE"], musee: ["MÜZE", "MUSÉE"], gare: ["İSTASYON", "GARE"],
        maison: ["", ""], cuisine: ["", ""]
    };
    const ENSEIGNES_FOND = [
        ["BAKKAL", "ÇAY EVİ", "SİMİT", "BÜFE", "TERZİ", "KUYUMCU", "KİTAPÇI", "LOKUM", "BALIK", "ŞARKÜTERİ", "BERBER", "KASAP"],
        ["BISTROT", "TABAC", "LIBRAIRIE", "PRESSING", "CAVE", "BIJOUTERIE", "FLEURS", "TRAITEUR", "CHOCOLATIER", "BOUCHERIE", "PÂTISSERIE", "PRIMEUR"]
    ];

    function hasard(graine) { // générateur pseudo-aléatoire reproductible
        let a = graine >>> 0;
        return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    }
    const graineDe = txt => [...txt].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

    // =================================================================
    function creer(canvas, cfg) {
        const T = window.THREE;
        const paris = cfg.style === "paris", V = paris ? 1 : 0;
        const theme = THEMES[cfg.quartier.id] || {};
        const R = hasard(graineDe(cfg.quartier.id));
        const pick = l => l[Math.floor(R() * l.length)];
        const jetables = []; // géométries, matériaux et textures à libérer

        const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6));
        renderer.outputColorSpace = T.SRGBColorSpace;
        renderer.toneMapping = T.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.1;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = T.PCFSoftShadowMap;

        const scene = new T.Scene();
        const ciel = paris ? ["#8fbbe6", "#eef1f4"] : ["#78b4ec", "#f6e8d2"];
        const fondC = document.createElement("canvas"); fondC.width = 2; fondC.height = 256;
        const fg = fondC.getContext("2d"), gr = fg.createLinearGradient(0, 0, 0, 256);
        gr.addColorStop(0, ciel[0]); gr.addColorStop(1, ciel[1]); fg.fillStyle = gr; fg.fillRect(0, 0, 2, 256);
        const fondTex = new T.CanvasTexture(fondC); fondTex.colorSpace = T.SRGBColorSpace; jetables.push(fondTex);
        scene.background = fondTex;
        scene.fog = new T.Fog(ciel[1], 45, 190);

        scene.add(new T.HemisphereLight("#ffffff", paris ? "#9a8f80" : "#a8876a", 1.15));
        const soleil = new T.DirectionalLight(paris ? "#fff6ea" : "#ffe9c9", 2.4);
        soleil.castShadow = true;
        soleil.shadow.mapSize.set(1024, 1024);
        Object.assign(soleil.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 });
        soleil.shadow.bias = -.0006;
        scene.add(soleil, soleil.target);

        // ---------- Outils ----------
        const cacheMat = {};
        const mat = (c, r = .8, extra = {}) => {
            const cle = c + r + JSON.stringify(extra);
            if (!extra.map && cacheMat[cle]) return cacheMat[cle];
            const m = new T.MeshStandardMaterial({ color: c, roughness: r, ...extra });
            jetables.push(m);
            if (!extra.map) cacheMat[cle] = m;
            return m;
        };
        const ajout = (geo, m, x, y, z, ombre = true, parent = scene) => {
            const o = new T.Mesh(geo, m); o.position.set(x, y, z);
            o.castShadow = ombre; o.receiveShadow = true;
            parent.add(o); jetables.push(geo); return o;
        };
        const boite = (w, h, d, m, x, y, z, ombre) => ajout(new T.BoxGeometry(w, h, d), m, x, y, z, ombre);
        const cyl = (rt, rb, h, m, x, y, z, seg = 20, ombre = true) => ajout(new T.CylinderGeometry(rt, rb, h, seg), m, x, y, z, ombre);
        const sphere = (r, m, x, y, z, ombre = true) => ajout(new T.SphereGeometry(r, 20, 14), m, x, y, z, ombre);
        const dome = (r, m, x, y, z, haut = 1) => { const d = ajout(new T.SphereGeometry(r, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), m, x, y, z); d.scale.y = haut; return d; };
        const texture = (w, h, dessin) => {
            const c = document.createElement("canvas"); c.width = w; c.height = h;
            dessin(c.getContext("2d"), w, h);
            const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
            jetables.push(t); return t;
        };

        // ---------- Plan de la rue ----------
        const pnj = cfg.pnj;
        const ESP = 5.6, L = 12 + pnj.length * ESP; // longueur de la rue
        const eauG = theme.eau === "gauche", eauD = theme.eau === "droite";
        const placesPnj = pnj.map((p, k) => {
            let cote = k % 2 ? 1 : -1;
            if (eauG) cote = 1; if (eauD) cote = -1;
            if ((eauG || eauD) && k % 2) cote = -cote * .55; // certains se tiennent au bord de l'eau
            return { x: cote * 2.75, z: -4 - k * ESP, cote: Math.sign(cote) };
        });

        // ---------- Sol, chaussée, trottoirs ----------
        const sol = ajout(new T.PlaneGeometry(500, 500), mat(paris ? "#bdb5a6" : "#c9b99c", .95), 0, 0, 0, false);
        sol.rotation.x = -Math.PI / 2;
        const texRoute = texture(256, 256, (g, w, h) => {
            if (paris) {
                g.fillStyle = "#56575c"; g.fillRect(0, 0, w, h);
                for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${R() * .05})`; g.fillRect(R() * w, R() * h, 2, 2); }
                g.fillStyle = "#e8e8e8"; g.fillRect(w / 2 - 3, 0, 6, h / 2);
            } else { // pavés
                g.fillStyle = "#7d7368"; g.fillRect(0, 0, w, h);
                for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
                    const l = 95 + Math.floor(R() * 40);
                    g.fillStyle = `rgb(${l + 20},${l + 10},${l})`;
                    g.beginPath(); g.roundRect((x + (y % 2) * .5) * 16 + 1, y * 16 + 1, 14, 14, 4); g.fill();
                }
            }
        });
        texRoute.wrapS = texRoute.wrapT = T.RepeatWrapping; texRoute.repeat.set(2, (L + 40) / 4);
        const route = ajout(new T.PlaneGeometry(4.2, L + 40), mat("#ffffff", .9, { map: texRoute }), 0, .01, -L / 2 + 6, false);
        route.rotation.x = -Math.PI / 2;
        const texTrottoir = texture(128, 128, (g, w, h) => {
            g.fillStyle = paris ? "#c9c2b6" : "#d8c9ad"; g.fillRect(0, 0, w, h);
            g.strokeStyle = "rgba(0,0,0,.12)"; g.lineWidth = 2;
            for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); }
        });
        texTrottoir.wrapS = texTrottoir.wrapT = T.RepeatWrapping; texTrottoir.repeat.set(1.2, (L + 40) / 2);
        [-1, 1].forEach(c => {
            if ((c < 0 && eauG) || (c > 0 && eauD)) return;
            const t = ajout(new T.PlaneGeometry(2.4, L + 40), mat("#ffffff", .9, { map: texTrottoir }), c * 3.3, .02, -L / 2 + 6, false);
            t.rotation.x = -Math.PI / 2;
            boite(.15, .12, L + 40, mat("#a8a196", .8), c * 2.1, .06, -L / 2 + 6, false);
        });
        // place au bout de la rue
        const place = ajout(new T.CircleGeometry(12, 40), mat(paris ? "#d6cfc2" : "#d9c7a6", .95), 0, .015, -L - 6, false);
        place.rotation.x = -Math.PI / 2;
        if (!paris && !theme.couvert) for (let z = -6; z > -L; z -= 18) { // passages piétons
            for (let i = 0; i < 6; i++) boite(.4, .01, 1.6, mat("#f4f4f4", .7), -1.75 + i * .7, .02, z, false);
        }
        if (theme.tram) [-.55, .55].forEach(x => boite(.08, .03, L + 40, mat("#8d8d8d", .3, { metalness: .8 }), x, .03, -L / 2 + 6, false));

        // ---------- Eau (Bosphore, Seine, canal) ----------
        let eau = null;
        const bateaux = [];
        if (eauG || eauD || theme.repere === "vapur-fond") {
            eau = ajout(new T.PlaneGeometry(300, 300), mat(paris ? "#4e7f8f" : "#2f7fb5", .18, { metalness: .35 }), 0, .025, 0, false);
            eau.rotation.x = -Math.PI / 2;
            const c = eauG ? -1 : 1;
            if (eauG || eauD) {
                eau.position.x = c * (150 + 2.4);
                boite(.25, .5, L + 40, mat(paris ? "#cbbfa8" : "#bfb3a0", .9), c * 2.35, .1, -L / 2 + 6, false); // quai
                for (let z = 4; z > -L - 4; z -= 2.2) cyl(.04, .04, 1, mat(paris ? "#2f3a2f" : "#3a3a3a", .4, { metalness: .6 }), c * 2.3, .7, z, 6, false);
                boite(.06, .06, L + 40, mat(paris ? "#2f3a2f" : "#3a3a3a", .4, { metalness: .6 }), c * 2.3, 1.18, -L / 2 + 6, false);
                // rive d'en face
                const loin = c * (paris ? 26 : 70);
                for (let z = 20; z > -L - 80; z -= 6 + R() * 6) {
                    const h = 3 + R() * (paris ? 14 : 9);
                    boite(5 + R() * 4, h, 6, mat(pick(paris ? ["#e6dccb", "#d9cfbf", "#efe6d6"] : ["#efe0c9", "#e4d2bb", "#f4ece0", "#d9c6b0"]), .9), loin + c * 4, h / 2, z, false);
                }
                if (!paris) for (let z = 0; z > -L - 60; z -= 25) dome(3, mat("#9aa9b3", .6), loin + c * 3, 6 + R() * 3, z - 8);
            } else { eau.position.z = -L - 165; }
            // bateaux qui passent
            const nb = paris ? 2 : 3;
            for (let i = 0; i < nb; i++) {
                const b = new T.Group();
                const coque = new T.Mesh(new T.BoxGeometry(2.6, .8, 8), mat(paris ? "#f2f2f2" : "#ffffff", .5)); coque.position.y = .2;
                const bande = new T.Mesh(new T.BoxGeometry(2.62, .2, 8.02), mat(paris ? "#1d3557" : "#c1121f", .5)); bande.position.y = .45;
                const cabine = new T.Mesh(new T.BoxGeometry(2.1, 1.1, 5), mat(paris ? "#bfe1f2" : "#f6f6f6", .3)); cabine.position.y = 1.15;
                const toit = new T.Mesh(new T.BoxGeometry(2.3, .12, 5.4), mat(paris ? "#333" : "#e0e0e0", .5)); toit.position.y = 1.76;
                b.add(coque, bande, cabine, toit);
                if (!paris) { const ch = new T.Mesh(new T.CylinderGeometry(.25, .3, 1, 12), mat("#e63946", .5)); ch.position.set(0, 2.2, 1.5); b.add(ch); }
                [coque, bande, cabine, toit].forEach(o => { jetables.push(o.geometry); o.castShadow = true; });
                const x = eauG || eauD ? c * (paris ? 8 + i * 6 : 14 + i * 16) : -20 + i * 18;
                b.position.set(x, -.1, -10 - i * 25);
                b.userData = { v: (i % 2 ? 1 : -1) * (1.5 + R()), x0: x };
                if (!(eauG || eauD)) { b.rotation.y = Math.PI / 2; b.position.z = -L - 30 - i * 15; }
                scene.add(b); bateaux.push(b);
            }
        }

        // ---------- Façades ----------
        const couleursIst = theme.vif ? ["#e76f51", "#2a9d8f", "#e9c46a", "#f4a261", "#8ab17d", "#d62828", "#4895ef", "#f28482", "#b5838d"]
            : ["#efe0c9", "#e9c9a8", "#d8b4a0", "#f1dcc9", "#cbd5c0", "#e3c4a8", "#f2d0a4", "#c9b8a6", "#e8d6c0"];
        const couleursPar = theme.murals ? ["#e9dfcf", "#d8cbb5", "#ece3d3", "#cfc2ac"] : ["#eadfcb", "#e4d7bf", "#efe6d4", "#ddd0b8", "#e8dcc5"];
        const bandeauxPar = ["#1f3a2e", "#5a1a1f", "#14213d", "#222222", "#3c2a1e", "#2a4b5f", "#7a1f1f"];
        const bandeauxIst = ["#c1121f", "#1d3557", "#2a9d8f", "#6a040f", "#283618", "#3a0ca3", "#bc6c25", "#003049"];

        function texFacade(w, h, etages, couleur, enseigne, bandeau, opts = {}) {
            const px = 40, W = Math.round(w * px), H = Math.min(2048, Math.round(h * px));
            return texture(W, H, (g) => {
                const fh = H / h; // pixels par unité
                g.fillStyle = couleur; g.fillRect(0, 0, W, H);
                // grain de la pierre / de l'enduit
                for (let i = 0; i < W * H / 60; i++) { g.fillStyle = `rgba(${R() < .5 ? "0,0,0" : "255,255,255"},${R() * .045})`; g.fillRect(R() * W, R() * H, 3, 3); }
                if (opts.mural) { // fresque de street art
                    for (let i = 0; i < 9; i++) {
                        g.fillStyle = pick(["#ff006e", "#ffbe0b", "#3a86ff", "#8338ec", "#06d6a0", "#fb5607"]);
                        g.globalAlpha = .85; g.beginPath(); g.arc(R() * W, H - R() * H * .55, 20 + R() * 70, 0, Math.PI * 2); g.fill();
                    }
                    g.globalAlpha = 1;
                }
                const hRdc = 3.4 * fh, etH = (H - hRdc - (paris ? 0 : 0)) / Math.max(1, etages - 1);
                const nbF = Math.max(2, Math.round(w / 1.55)), pas = W / nbF;
                for (let e = 1; e < etages; e++) {
                    const yBas = H - hRdc - (e - 1) * etH;
                    if (paris) { g.fillStyle = "rgba(0,0,0,.08)"; g.fillRect(0, yBas - 4, W, 6); } // corniche
                    for (let i = 0; i < nbF; i++) {
                        const fx = i * pas + pas * .24, fw = pas * .52, fhH = etH * (paris ? .66 : .55), fy = yBas - etH * .2 - fhH;
                        if (!paris) { g.fillStyle = pick(["#2d6a4f", "#6b4226", "#3d5a80", "#7f5539"]); g.fillRect(fx - fw * .32, fy, fw * .28, fhH); g.fillRect(fx + fw * 1.04, fy, fw * .28, fhH); }
                        g.fillStyle = "#f4f1ea"; g.fillRect(fx - 4, fy - 4, fw + 8, fhH + 8);
                        const v = g.createLinearGradient(0, fy, 0, fy + fhH);
                        v.addColorStop(0, "#5f7d99"); v.addColorStop(1, "#24384d");
                        g.fillStyle = v; g.fillRect(fx, fy, fw, fhH);
                        g.fillStyle = "#f4f1ea"; g.fillRect(fx + fw / 2 - 2, fy, 4, fhH); g.fillRect(fx, fy + fhH * .38, fw, 3);
                        if (R() < .25) { g.fillStyle = "rgba(255,226,170,.55)"; g.fillRect(fx + 2, fy + 2, fw / 2 - 4, fhH * .38 - 4); }
                        if (paris && (e === 1 || e === etages - 2 || R() < .35)) { // garde-corps en fer forgé
                            g.fillStyle = "#1b1b1b"; g.fillRect(fx - 6, fy + fhH * .62, fw + 12, 3);
                            for (let b = 0; b <= 8; b++) g.fillRect(fx - 6 + b * (fw + 12) / 8, fy + fhH * .62, 2, fhH * .38);
                        }
                    }
                    if (paris && (e === 1 || e === etages - 2)) { g.fillStyle = "#1b1b1b"; g.fillRect(0, yBas - etH * .2 - 2, W, 3); }
                }
                // rez-de-chaussée : vitrine, porte, enseigne
                const yR = H - hRdc;
                g.fillStyle = paris ? "rgba(0,0,0,.1)" : "rgba(0,0,0,.06)";
                for (let y = yR; y < H; y += fh * .5) g.fillRect(0, y, W, 2);
                if (enseigne !== null) {
                    g.fillStyle = bandeau; g.fillRect(W * .05, yR + fh * .25, W * .9, fh * .62);
                    g.fillStyle = paris ? "#e9c46a" : "#ffffff";
                    g.font = `bold ${Math.round(fh * .42)}px ${paris ? "Georgia, serif" : "Arial, sans-serif"}`;
                    g.textAlign = "center"; g.textBaseline = "middle";
                    if (enseigne) g.fillText(enseigne, W / 2, yR + fh * .57, W * .84);
                    const vitrine = g.createLinearGradient(0, yR + fh, 0, H);
                    vitrine.addColorStop(0, "#9cb7c9"); vitrine.addColorStop(1, "#2b3c4c");
                    g.fillStyle = bandeau; g.fillRect(W * .06, yR + fh * 1.05, W * .88, H - yR - fh * 1.05);
                    g.fillStyle = vitrine; g.fillRect(W * .09, yR + fh * 1.18, W * .52, H - yR - fh * 1.3);
                    g.fillRect(W * .68, yR + fh * 1.18, W * .23, H - yR - fh * 1.18);
                    g.fillStyle = "rgba(255,255,255,.25)"; g.beginPath(); g.moveTo(W * .12, H - fh * .3); g.lineTo(W * .3, yR + fh * 1.3); g.lineTo(W * .36, yR + fh * 1.3); g.lineTo(W * .18, H - fh * .3); g.fill();
                    if (R() < .6) { g.fillStyle = "rgba(255,214,150,.35)"; g.fillRect(W * .09, yR + fh * 1.18, W * .52, H - yR - fh * 1.3); }
                } else { // porte d'immeuble
                    g.fillStyle = paris ? "#1f3a2e" : "#6b4226"; g.fillRect(W * .4, yR + fh * .6, W * .2, H - yR - fh * .6);
                    g.fillStyle = "#c9a227"; g.fillRect(W * .55, yR + fh * 1.9, 5, 5);
                    for (const fx of [W * .1, W * .7]) { g.fillStyle = "#3b4f63"; g.fillRect(fx, yR + fh * .9, W * .2, fh * 1.4); }
                }
            });
        }

        const facades = [];
        const enseigneDeScene = (d) => (ENSEIGNES_EMOJI[d.decor] || ENSEIGNES_DECOR[d.decor3d] || [null, null])[V];
        function batiment(cote, z0, z1) {
            const w = z0 - z1, d = 7, xF = cote * 4.5;
            const etages = paris ? (theme.moderne ? 12 : 6) : (theme.moderne ? 10 : theme.bois ? 3 : 3 + Math.floor(R() * 2));
            const h = theme.moderne ? 18 + R() * 30 : paris ? 3.4 + (etages - 1) * 2.9 : 3.4 + (etages - 1) * 2.8;
            const zc = (z0 + z1) / 2;
            // la rencontre devant ce bâtiment donne son enseigne
            const ici = placesPnj.findIndex((p, k) => p.cote === cote && p.z <= z0 + .5 && p.z >= z1 - .5);
            let ens = ici >= 0 ? enseigneDeScene(pnj[ici]) : (R() < .65 ? pick(ENSEIGNES_FOND[V]) : null);
            if (ens === "") ens = null;
            const couleur = theme.moderne ? pick(["#9fb7c9", "#b9c6cf", "#c7d3db", "#8aa1b1"]) : theme.bois ? pick(["#f4ece0", "#e8d8c3", "#d6c2a8", "#fff6e9"]) : pick(paris ? couleursPar : couleursIst);
            const bandeau = pick(paris ? bandeauxPar : bandeauxIst);
            const tex = theme.moderne ? null : texFacade(w, h, etages, couleur, ens, bandeau, { mural: theme.murals && R() < .5 });
            const m = theme.moderne ? mat(couleur, .15, { metalness: .55 }) : mat("#ffffff", .9, { map: tex });
            const cotes = mat(couleur, .9);
            const mats = [cotes, cotes, mat("#8f8a80", .9), cotes, cotes, cotes];
            mats[cote < 0 ? 0 : 1] = m;
            const geo = new T.BoxGeometry(d, h, w); jetables.push(geo);
            const b = new T.Mesh(geo, mats);
            b.position.set(xF + cote * d / 2, h / 2, zc); b.castShadow = true; b.receiveShadow = true;
            scene.add(b);
            if (theme.moderne) { // lignes de fenêtres des immeubles de bureaux
                for (let y = 3.2; y < h - 1; y += 3) boite(.05, .12, w * .98, mat("#5c6f7c", .4, { metalness: .5 }), xF - cote * .02, y, zc, false);
                if (ens) enseigneSeule(cote, zc, ens, bandeau);
            } else if (paris) { // toit mansardé en zinc, lucarnes, cheminées
                const g = new T.CylinderGeometry(.42, .707, 1, 4, 1); g.rotateY(Math.PI / 4); jetables.push(g);
                const toit = new T.Mesh(g, mat("#6f7780", .5, { metalness: .4 }));
                toit.scale.set(d, 3, w); toit.position.set(xF + cote * d / 2, h + 1.5, zc); toit.castShadow = true; scene.add(toit);
                for (let i = 0; i < Math.max(1, Math.round(w / 2.4)); i++) {
                    const lz = z0 - (i + .5) * w / Math.max(1, Math.round(w / 2.4));
                    boite(.9, 1.1, .8, mat("#ece3d3", .8), xF + cote * .9, h + 1.2, lz);
                    boite(.05, .7, .5, mat("#2b3c4c", .3), xF + cote * .43, h + 1.15, lz, false);
                }
                boite(.8, 1.4, .5, mat("#c7854f", .8), xF + cote * 4, h + 3.3, zc + R() * 2);
                if (ens) store(cote, zc, w, bandeau, ici >= 0 && /CAF|BRASS|BISTRO|CRÊP/.test(ens));
            } else { // toit de tuiles, oriels (cumba) en bois
                const g = new T.CylinderGeometry(.12, .74, 1, 4, 1); g.rotateY(Math.PI / 4); jetables.push(g);
                const toit = new T.Mesh(g, mat("#b5563a", .8));
                toit.scale.set(d + .6, 1.8, w + .4); toit.position.set(xF + cote * d / 2, h + .9, zc); toit.castShadow = true; scene.add(toit);
                if (h > 8 && R() < .75) {
                    const cw = Math.min(2.6, w * .5), ch = (h - 3.4) * .55;
                    boite(.9, ch, cw, mat(theme.bois ? "#fff6e9" : couleur, .85), xF - cote * .45, 3.6 + ch / 2 + .3, zc);
                    for (let k = 0; k < 2; k++) boite(.02, ch * .4, cw * .35, mat("#2c3e50", .3), xF - cote * .91, 3.6 + ch * (.3 + k * .4) + .3, zc - cw * .22 + k * cw * .44, false);
                }
                if (ens) store(cote, zc, w, bandeau, false);
                if (R() < .12) drapeau(cote, h - 2, zc);
            }
            facades.push(b);
        }
        // enseigne pour les tours de verre
        function enseigneSeule(cote, z, txt, couleur) {
            const t = texture(256, 64, (g, w, h) => { g.fillStyle = couleur; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = "bold 34px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, w / 2, h / 2, w * .9); });
            const p = ajout(new T.PlaneGeometry(3, .75), mat("#fff", .6, { map: t }), cote * 4.48, 3, z, false);
            p.rotation.y = -cote * Math.PI / 2;
        }
        // store (auvent) au-dessus des vitrines, avec terrasse pour les cafés
        function store(cote, z, w, couleur, terrasse) {
            const s = boite(1.3, .08, Math.min(w * .85, 4.6), mat(couleur, .9), cote * 3.85, 3.05, z);
            s.rotation.z = cote * .32;
            if (terrasse) for (let i = -1; i <= 1; i += 2) {
                const tz = z + i * 1.1;
                cyl(.32, .32, .04, mat("#3a3a3a", .4, { metalness: .6 }), cote * 3.3, .74, tz, 18);
                cyl(.03, .03, .72, mat("#3a3a3a", .4, { metalness: .6 }), cote * 3.3, .37, tz, 8);
                [-1, 1].forEach(k => { boite(.38, .05, .38, mat("#b5893b", .8), cote * 3.3 + k * .5, .45, tz); boite(.38, .45, .05, mat("#b5893b", .8), cote * 3.3 + k * .68, .7, tz); });
            }
        }
        function drapeau(cote, y, z) {
            const t = texture(96, 64, (g, w, h) => {
                g.fillStyle = "#e30a17"; g.fillRect(0, 0, w, h);
                g.fillStyle = "#fff"; g.beginPath(); g.arc(36, 32, 16, 0, Math.PI * 2); g.fill();
                g.fillStyle = "#e30a17"; g.beginPath(); g.arc(41, 32, 13, 0, Math.PI * 2); g.fill();
                g.fillStyle = "#fff"; g.beginPath();
                for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 2.6 : 6.5; g.lineTo(58 + Math.cos(a) * r, 32 + Math.sin(a) * r); }
                g.fill();
            });
            cyl(.03, .03, 2, mat("#ddd", .4), cote * 4.2, y, z, 6, false).rotation.z = cote * .9;
            const d = ajout(new T.PlaneGeometry(1.5, 1), mat("#fff", .8, { map: t, side: T.DoubleSide }), cote * 3.35, y + .3, z, false);
            d.rotation.y = Math.PI / 2;
        }

        // Rangées de bâtiments des deux côtés
        [-1, 1].forEach(c => {
            if ((c < 0 && eauG) || (c > 0 && eauD)) return;
            let z = 8;
            while (z > -L) { const w = theme.moderne ? 9 + R() * 6 : 4.2 + R() * 2.6; batiment(c, z, z - w); z -= w; }
        });

        // Bazar couvert : voûtes et lampes
        if (theme.couvert) {
            const voute = mat("#e8d5b0", .9), arc = mat("#b5563a", .8);
            for (let z = 6; z > -L; z -= 4) {
                const v = ajout(new T.CylinderGeometry(4.5, 4.5, 4, 24, 1, true, Math.PI / 2, Math.PI), voute, 0, 7, z, false);
                v.rotation.z = Math.PI / 2; v.rotation.y = Math.PI / 2; v.material.side = T.DoubleSide;
                const a = ajout(new T.TorusGeometry(4.5, .18, 8, 24, Math.PI), arc, 0, 7, z - 2, false);
                for (let k = 0; k < 2; k++) sphere(.18, mat(pick(["#e63946", "#2a9d8f", "#e9c46a", "#4361ee"]), .3, { emissive: "#ffb347", emissiveIntensity: .7 }), (k ? 1 : -1) * 1.2, 5.2, z, false);
            }
            // tapis suspendus
            for (let z = 0; z > -L; z -= 3.5) [-1, 1].forEach(c => {
                const tt = texture(64, 96, (g, w, h) => { g.fillStyle = pick(["#9d0208", "#6a040f", "#1d3557", "#bc6c25"]); g.fillRect(0, 0, w, h); g.strokeStyle = "#e9c46a"; g.lineWidth = 4; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = "#f4a261"; g.beginPath(); g.moveTo(w / 2, 20); g.lineTo(w - 16, h / 2); g.lineTo(w / 2, h - 20); g.lineTo(16, h / 2); g.fill(); });
                const p = ajout(new T.PlaneGeometry(1, 1.5), mat("#fff", .9, { map: tt, side: T.DoubleSide }), c * 4.4, 3.9, z, false);
                p.rotation.y = -c * Math.PI / 2;
            });
        }

        // ---------- Mobilier urbain ----------
        const metalVert = mat(paris ? "#1f3a2e" : "#2b2b2b", .5, { metalness: .5 });
        function lampadaire(x, z) {
            cyl(.05, .08, 3.6, metalVert, x, 1.8, z, 10);
            if (paris) {
                boite(.32, .45, .32, mat("#fff4d6", .3, { emissive: "#ffd98a", emissiveIntensity: .5 }), x, 3.75, z, false);
                const c = ajout(new T.ConeGeometry(.3, .25, 4), metalVert, x, 4.1, z, false); c.rotation.y = Math.PI / 4;
            } else {
                sphere(.22, mat("#fff8e7", .2, { emissive: "#ffe0a3", emissiveIntensity: .6 }), x, 3.8, z, false);
            }
        }
        function arbre(x, z, s = 1) {
            cyl(.12 * s, .17 * s, 2.6 * s, mat("#7a6048", .9), x, 1.3 * s, z, 8);
            const f = mat(pick(["#4f8a3c", "#5d9b48", "#3f7a33"]), .85, { flatShading: true });
            for (let i = 0; i < 3; i++) ajout(new T.IcosahedronGeometry((1 + R() * .4) * s, 1), f, x + (R() - .5) * s, (3 + R() * .8) * s, z + (R() - .5) * s);
        }
        function banc(x, z, cote) {
            const b = mat(paris ? "#2f5d3a" : "#8b5a2b", .7);
            boite(.45, .06, 1.6, b, x, .46, z); boite(.06, .45, 1.6, b, x + cote * .22, .72, z);
            [-.65, .65].forEach(dz => boite(.4, .44, .06, metalVert, x, .22, z + dz));
        }
        for (let z = 2; z > -L; z -= 7.5) [-1, 1].forEach(c => {
            if ((c < 0 && eauG) || (c > 0 && eauD)) { if ((z | 0) % 2 === 0) lampadaire(c * 2.1, z); return; }
            lampadaire(c * 2.35, z);
            if ((theme.arbres || 0) > 0 && !theme.couvert && R() < .35 + theme.arbres * .2) arbre(c * 2.6, z - 3.4, .9 + R() * .3);
        });
        // accessoires de chaque ville
        if (paris) {
            const morris = z => { cyl(.42, .42, 2.4, mat("#1f3a2e", .5), -3.4, 1.2, z); cyl(.44, .44, 1.4, mat(pick(["#f4a261", "#e9c46a", "#e5e5e5"]), .8), -3.4, 1.4, z); dome(.45, mat("#1f3a2e", .5), -3.4, 2.4, z, .7); };
            morris(-L * .45);
            if (!theme.moderne) { // bouche de métro
                const mz = -L * .7;
                [-1, 1].forEach(k => boite(.05, .9, 2, metalVert, 3.2 + k * .6, .45, mz));
                cyl(.04, .04, 2.6, metalVert, 3.2, 1.3, mz + 1.1, 8);
                const t = texture(64, 64, (g, w, h) => { g.fillStyle = "#ffcd00"; g.beginPath(); g.arc(32, 32, 30, 0, Math.PI * 2); g.fill(); g.fillStyle = "#222"; g.font = "bold 40px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("M", 32, 34); });
                const sgn = ajout(new T.PlaneGeometry(.6, .6), mat("#fff", .5, { map: t, side: T.DoubleSide }), 3.2, 2.7, mz + 1.1, false);
                sgn.rotation.y = Math.PI / 2;
            }
        } else if (!theme.moderne) {
            // chariot de simit
            const sz = -L * .5;
            boite(1, .7, .6, mat("#c1121f", .6), 3.3, .75, sz); boite(1.05, .45, .65, mat("#f4f1ea", .3, { transparent: true, opacity: .5 }), 3.3, 1.35, sz, false);
            for (let i = 0; i < 4; i++) { const s = ajout(new T.TorusGeometry(.1, .035, 8, 18), mat("#c8874a", .7), 3.05 + i * .17, 1.15, sz, false); s.rotation.x = Math.PI / 2; }
            [-.35, .35].forEach(dz => { const r = cyl(.18, .18, .05, mat("#222", .6), 3.3, .18, sz + dz, 16); r.rotation.x = Math.PI / 2; });
        }

        // Chats d'Istanbul et pigeons de Paris
        const animaux = [];
        for (let i = 0; i < 3; i++) {
            const g = new T.Group();
            const couleur = paris ? "#8d8f99" : pick(["#e09f3e", "#2b2b2b", "#f4f1ea", "#9e9e9e"]);
            const m = mat(couleur, .9);
            const piece = (geo, x, y, z) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); jetables.push(geo); return o; };
            if (paris) {
                piece(new T.SphereGeometry(.1, 12, 10), 0, .1, 0).scale.set(.8, .8, 1.2);
                piece(new T.SphereGeometry(.055, 10, 8), 0, .2, .09);
            } else {
                piece(new T.CapsuleGeometry(.09, .25, 4, 10), 0, .16, 0).rotation.x = Math.PI / 2;
                piece(new T.SphereGeometry(.085, 12, 10), 0, .26, .19);
                [-1, 1].forEach(k => piece(new T.ConeGeometry(.03, .07, 6), k * .045, .34, .19));
                const q = piece(new T.CapsuleGeometry(.02, .22, 4, 6), 0, .25, -.22); q.rotation.x = -.6;
            }
            g.position.set((i % 2 ? 1 : -1) * (3 + R() * .8), 0, -5 - R() * (L - 8));
            g.rotation.y = R() * 6;
            g.userData = { t0: R() * 10 };
            scene.add(g); animaux.push(g);
        }

        // ---------- Monument au bout de la rue ----------
        const pierre = mat(paris ? "#e9e0cf" : "#e6dccb", .85);
        const zM = -L - 22;
        function minaret(x, z, h = 22) {
            cyl(.45, .55, h, pierre, x, h / 2, z, 14);
            cyl(.75, .75, .3, pierre, x, h * .72, z, 14);
            cyl(.75, .75, .3, pierre, x, h * .88, z, 14);
            ajout(new T.ConeGeometry(.5, 3, 14), mat("#8796a0", .5, { metalness: .3 }), x, h + 1.5, z);
        }
        function mosquee(x, z, s = 1, nbMinarets = 4) {
            const plomb = mat("#8796a0", .5, { metalness: .3 });
            boite(18 * s, 9 * s, 18 * s, pierre, x, 4.5 * s, z);
            cyl(6 * s, 6.3 * s, 3 * s, pierre, x, 10.5 * s, z, 28);
            dome(6.2 * s, plomb, x, 12 * s, z, .9);
            [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([a, b]) => dome(3.6 * s, plomb, x + a * 6.5 * s, 9 * s, z + b * 6.5 * s, .8));
            [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => dome(2 * s, plomb, x + a * 7 * s, 9 * s, z + b * 7 * s, .8));
            const pos = nbMinarets === 6 ? [[-11, 11], [11, 11], [-11, -11], [11, -11], [-16, 2], [16, 2]] : nbMinarets === 2 ? [[-11, 9], [11, 9]] : [[-11, 11], [11, 11], [-11, -11], [11, -11]];
            pos.forEach(([a, b]) => minaret(x + a * s, z + b * s, 24 * s));
        }
        function tourGlace(x, z, w, h, d, c = "#8fb3c9") { boite(w, h, d, mat(c, .12, { metalness: .65 }), x, h / 2, z); }
        function eiffel(x, z, s = 1) {
            const fer = mat("#6b5848", .6, { metalness: .4 });
            [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
                const p = ajout(new T.BoxGeometry(1.4 * s, 20 * s, 1.4 * s), fer, x + a * 5.5 * s, 9 * s, z + b * 5.5 * s);
                p.rotation.z = a * .3; p.rotation.x = -b * .3;
            });
            boite(13 * s, .8 * s, 13 * s, fer, x, 17 * s, z);
            const c = ajout(new T.CylinderGeometry(1.6 * s, 4.6 * s, 20 * s, 4), fer, x, 27 * s, z); c.rotation.y = Math.PI / 4;
            boite(5 * s, .6 * s, 5 * s, fer, x, 37 * s, z);
            const h = ajout(new T.CylinderGeometry(.35 * s, 1.6 * s, 18 * s, 4), fer, x, 46 * s, z); h.rotation.y = Math.PI / 4;
            cyl(.08 * s, .2 * s, 5 * s, fer, x, 57 * s, z, 6);
            // arches sous le premier étage
            [0, Math.PI / 2].forEach(r => { const a = ajout(new T.TorusGeometry(4 * s, .35 * s, 6, 20, Math.PI), fer, x, 12.2 * s, z); a.rotation.y = r; });
        }
        function arc(x, z, s = 1, couleur = pierre) {
            [-1, 1].forEach(k => boite(5 * s, 22 * s, 7 * s, couleur, x + k * 5.5 * s, 11 * s, z));
            boite(16 * s, 7 * s, 7 * s, couleur, x, 25.5 * s, z);
            boite(16.6 * s, .8 * s, 7.4 * s, couleur, x, 29 * s, z);
            const a = ajout(new T.TorusGeometry(3 * s, .6 * s, 8, 20, Math.PI), couleur, x, 19 * s, z + 3.5 * s);
        }
        function coupole(x, y, z, r, couleur) { cyl(r * .8, r * .85, r * .9, pierre, x, y + r * .45, z, 24); const d = dome(r * .82, couleur, x, y + r * .9, z, 1.25); return d; }
        function batimentClassique(x, z, w, h, d, couleur = pierre, toit = true) {
            boite(w, h, d, couleur, x, h / 2, z);
            for (let i = 0; i < Math.floor(w / 2.2); i++) boite(.9, h * .45, .1, mat("#3b4f63", .3), x - w / 2 + 1.2 + i * 2.2, h * .55, z + d / 2 + .02, false);
            if (toit) { const g = new T.CylinderGeometry(.42, .707, 1, 4, 1); g.rotateY(Math.PI / 4); jetables.push(g); const t = new T.Mesh(g, mat("#6f7780", .5, { metalness: .4 })); t.scale.set(w, 3.5, d); t.position.set(x, h + 1.75, z); scene.add(t); }
        }
        switch (theme.repere) {
            case "mosquee": mosquee(0, zM - 6, 1, 4); break;
            case "mosquee-bleue": mosquee(0, zM - 8, 1.15, 6); break;
            case "mosquee-petite": mosquee(0, zM, .55, 2); break;
            case "galata": {
                cyl(4, 4.3, 26, mat("#c9b79c", .9), 0, 13, zM, 32);
                cyl(4.6, 4.6, .6, mat("#a99a82", .8), 0, 21, zM, 32);
                for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; boite(.6, 1.6, .2, mat("#2c3e50", .3), Math.sin(a) * 4.05, 23, zM + Math.cos(a) * 4.05, false).rotation.y = a; }
                ajout(new T.ConeGeometry(4.6, 8, 32), mat("#5b6b78", .5, { metalness: .3 }), 0, 30, zM);
                break;
            }
            case "tours": case "grande-arche": case "tour-montparnasse": {
                for (let i = 0; i < 6; i++) tourGlace((i % 2 ? 1 : -1) * (14 + R() * 10), zM - R() * 30, 7 + R() * 5, 30 + R() * 45, 7 + R() * 5, pick(["#8fb3c9", "#a7bfcc", "#6f8fa6", "#b7c7d1"]));
                if (theme.repere === "grande-arche") {
                    const bl = mat("#f3f3f0", .4);
                    [-1, 1].forEach(k => boite(4, 34, 10, bl, k * 15, 17, zM));
                    boite(34, 4, 10, bl, 0, 36, zM); boite(34, 3, 10, bl, 0, 1.5, zM);
                } else if (theme.repere === "tour-montparnasse") tourGlace(0, zM - 6, 14, 70, 9, "#3a3f47");
                else tourGlace(0, zM - 6, 10, 75, 10, "#5f8db0");
                break;
            }
            case "aeroport": {
                boite(60, 9, 18, mat("#d9dee3", .5), 0, 4.5, zM - 10);
                const toit = ajout(new T.CylinderGeometry(30, 30, 20, 40, 1, false, -.5, 1), mat("#c0c8cf", .4, { metalness: .4 }), 0, -18, zM - 10);
                toit.rotation.z = Math.PI / 2;
                boite(58, 6, .2, mat("#9cc3dc", .1, { metalness: .5 }), 0, 4, zM - 0.9, false);
                const av = new T.Group(); av.position.set(14, 0, zM + 6); av.rotation.y = -.6; scene.add(av);
                const blanc = mat("#f6f6f6", .4);
                const f = new T.Mesh(new T.CapsuleGeometry(1.6, 18, 8, 16), blanc); f.rotation.x = Math.PI / 2; f.position.y = 3; av.add(f);
                const ail = new T.Mesh(new T.BoxGeometry(24, .3, 4), blanc); ail.position.set(0, 2.6, 0); av.add(ail);
                const der = new T.Mesh(new T.BoxGeometry(.3, 5, 3), mat(paris ? "#1d3557" : "#c1121f", .5)); der.position.set(0, 6, -9); av.add(der);
                [f, ail, der].forEach(o => { jetables.push(o.geometry); o.castShadow = true; });
                break;
            }
            case "foret": for (let i = 0; i < 26; i++) arbre(-13 - R() * 25, -R() * (L + 30), 1.6 + R()); break;
            case "pont": case "palais": {
                if (theme.repere === "palais") {
                    const bl = mat("#f4f1ea", .6);
                    boite(50, 12, 10, bl, 20, 6, zM + 4);
                    for (let i = 0; i < 16; i++) cyl(.35, .35, 10, bl, -3 + i * 3, 5, zM + 9.2, 12);
                    boite(8, 16, 8, bl, 20, 8, zM + 4);
                } else mosquee(9, zM + 6, .45, 2);
                const tablier = mat("#c0392b", .5), z = zM - 20;
                boite(160, 1.2, 4, tablier, 70, 14, z);
                [20, 110].forEach(x => { [-1.6, 1.6].forEach(dz => boite(1.4, 40, 1.4, tablier, x, 20, z + dz)); boite(1.6, 1.6, 4.6, tablier, x, 39, z); });
                const cable = new T.CatmullRomCurve3([new T.Vector3(-20, 14, z), new T.Vector3(20, 40, z), new T.Vector3(65, 16, z), new T.Vector3(110, 40, z), new T.Vector3(150, 14, z)]);
                ajout(new T.TubeGeometry(cable, 80, .25, 6), tablier, 0, 0, 0, false);
                break;
            }
            case "taksim": {
                boite(9, 3, 6, pierre, 0, 1.5, zM + 6);
                boite(5, 9, 2.5, mat("#d7cfc2", .8), 0, 7.5, zM + 6);
                cyl(.15, .15, 22, mat("#ddd", .3, { metalness: .6 }), 9, 11, zM + 2, 8);
                drapeauGeant(9, 18, zM + 2);
                // tramway rouge
                const tram = mat("#c1121f", .5);
                boite(2.2, 2.6, 9, tram, 0, 1.6, -L * .35);
                boite(2.25, 1, 8.4, mat("#dbe7ee", .1, { metalness: .5 }), 0, 2.1, -L * .35, false);
                boite(2.3, .2, 9.1, mat("#f4f1ea", .5), 0, 2.95, -L * .35);
                break;
            }
            case "ecole-rouge": {
                const brique = mat("#a4302a", .8);
                boite(30, 14, 12, brique, 0, 7, zM);
                coupole(0, 14, zM, 5, mat("#6d7b85", .5, { metalness: .3 }));
                break;
            }
            case "porte-bazar": {
                [-1, 1].forEach(k => boite(4, 10, 3, pierre, k * 5, 5, -L - 2));
                boite(14, 3, 3, pierre, 0, 11.5, -L - 2);
                ajout(new T.TorusGeometry(3, .6, 8, 20, Math.PI), mat("#b5563a", .8), 0, 7.2, -L - .4);
                mosquee(0, zM - 14, .7, 2);
                break;
            }
            case "vapur": case "vapur-fond": {
                // embarcadère
                const iskele = mat("#f4f1ea", .7);
                boite(12, 5, 6, iskele, theme.repere === "vapur" ? -9 : 0, 2.5, zM + 8);
                const toit = ajout(new T.ConeGeometry(5, 3, 4), mat("#5b6b78", .5), theme.repere === "vapur" ? -9 : 0, 6.5, zM + 8);
                toit.rotation.y = Math.PI / 4;
                if (theme.repere === "vapur-fond") mosquee(28, zM - 70, .8, 4);
                else mosquee(-60, zM - 40, .9, 4);
                break;
            }
            case "kizkulesi": {
                const ilot = ajout(new T.CylinderGeometry(4, 5, 2, 18), mat("#9b8f7d", .9), -24, 0, -L * .5);
                cyl(1.6, 1.8, 10, mat("#f4f1ea", .7), -24, 6, -L * .5, 18);
                ajout(new T.ConeGeometry(1.9, 3, 18), mat("#5b6b78", .5), -24, 12.5, -L * .5);
                boite(5, 3, 4, mat("#f4f1ea", .7), -24, 2.5, -L * .5 + 2.5);
                mosquee(0, zM - 4, .7, 2);
                break;
            }
            case "iles": {
                for (let i = 0; i < 3; i++) { const il = dome(10 + R() * 8, mat("#6f9a5a", .9), 40 + i * 30, -2, -L * .3 - i * 40, .35); }
                for (let i = 0; i < 6; i++) arbre(-3.4, -3 - i * (L / 6), 1 + R() * .3);
                break;
            }
            case "sacre-coeur": {
                const colline = dome(30, mat("#7fa36b", .9), 0, -3, zM - 14, .5);
                const blanc = mat("#f6f4ee", .6);
                const y0 = 11;
                boite(16, 10, 14, blanc, 0, y0 + 5, zM - 14);
                coupole(0, y0 + 10, zM - 14, 5.5, blanc);
                [-1, 1].forEach(k => coupole(k * 6, y0 + 10, zM - 8, 2.2, blanc));
                boite(4, 20, 4, blanc, 0, y0 + 10, zM - 24); coupole(0, y0 + 20, zM - 24, 2, blanc);
                for (let i = 0; i < 8; i++) boite(14, .4, 1.2, pierre, 0, i * 1.3 + .2, zM + 8 - i * 1.7); // escaliers
                break;
            }
            case "buttes": {
                dome(18, mat("#6f9a5a", .9), 0, -2, zM - 8, .55);
                const bl = mat("#f4f1ea", .6);
                for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; cyl(.2, .2, 3, bl, Math.cos(a) * 1.6, 9.5, zM - 8 + Math.sin(a) * 1.6, 10); }
                dome(2, bl, 0, 11, zM - 8, .8);
                for (let i = 0; i < 10; i++) arbre((R() - .5) * 30, zM - 4 - R() * 14, 1.3);
                break;
            }
            case "passerelle": {
                const vert = mat("#2f5d3a", .5, { metalness: .4 });
                for (const z of [-L * .3, -L * .75]) {
                    const p = ajout(new T.TorusGeometry(5, .25, 8, 24, Math.PI), vert, -7, 0, z, true);
                    p.rotation.y = Math.PI / 2;
                    boite(10, .2, 1.8, vert, -7, 3.6, z);
                }
                break;
            }
            case "arc": arc(0, zM - 10, 1); for (let z = -4; z > -L; z -= 6) [-1, 1].forEach(c => arbre(c * 2.7, z, 1)); break;
            case "pyramide": {
                batimentClassique(0, zM - 22, 60, 14, 12);
                [-1, 1].forEach(k => { const b = boite(12, 14, 40, pierre, k * 30, 7, zM - 2); });
                const p = ajout(new T.ConeGeometry(11, 13, 4), mat("#bcd6e4", .05, { metalness: .6, transparent: true, opacity: .75 }), 0, 6.5, zM);
                p.rotation.y = Math.PI / 4;
                break;
            }
            case "hotel-ville": {
                batimentClassique(0, zM - 4, 46, 14, 14);
                boite(7, 24, 7, pierre, 0, 12, zM + 2);
                const t = texture(64, 64, (g, w, h) => { g.fillStyle = "#f8f5ec"; g.beginPath(); g.arc(32, 32, 30, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#222"; g.lineWidth = 4; g.beginPath(); g.moveTo(32, 32); g.lineTo(32, 10); g.moveTo(32, 32); g.lineTo(46, 36); g.stroke(); });
                ajout(new T.CircleGeometry(1.6, 24), mat("#fff", .5, { map: t }), 0, 19, zM + 5.55, false);
                break;
            }
            case "colonne": {
                boite(8, 3, 8, pierre, 0, 1.5, zM);
                cyl(1.1, 1.3, 26, mat("#4f6b5c", .4, { metalness: .6 }), 0, 16, zM, 24);
                sphere(1, mat("#d4af37", .2, { metalness: .9 }), 0, 30, zM);
                ajout(new T.ConeGeometry(.6, 2.4, 10), mat("#d4af37", .2, { metalness: .9 }), 0, 32, zM);
                break;
            }
            case "forteresse": {
                const mur = mat("#b9a98e", .95);
                const tour = (x, z, r, h) => { cyl(r, r * 1.05, h, mur, x, h / 2, z, 20); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; boite(.9, 1.2, .9, mur, x + Math.cos(a) * r * .92, h + .6, z + Math.sin(a) * r * .92); } };
                tour(-8, zM, 5, 22); tour(12, zM - 14, 4, 18); tour(-2, zM - 34, 6, 30);
                const ajoutMur = (x1, z1, x2, z2) => { const l = Math.hypot(x2 - x1, z2 - z1); const m = boite(1.6, 9, l, mur, (x1 + x2) / 2, 4.5, (z1 + z2) / 2); m.rotation.y = Math.atan2(x2 - x1, z2 - z1); };
                ajoutMur(-8, zM, 12, zM - 14); ajoutMur(12, zM - 14, -2, zM - 34); ajoutMur(-2, zM - 34, -24, zM - 10);
                const tablier = mat("#c0392b", .5), z = zM - 50;
                boite(170, 1.2, 4, tablier, 70, 16, z);
                [30, 120].forEach(x => { [-1.6, 1.6].forEach(dz => boite(1.4, 42, 1.4, tablier, x, 21, z + dz)); boite(1.6, 1.6, 4.6, tablier, x, 41, z); });
                break;
            }
            case "teleferik": {
                dome(34, mat("#6f9a5a", .9), 18, -6, zM - 10, .55);
                for (let i = 0; i < 12; i++) boite(.35, .9 + R() * .5, .15, mat("#e9e4d8", .8), 6 + R() * 22, 1.4 + R() * 6, zM + 4 - R() * 18);
                boite(8, 4, 6, mat("#f4f1ea", .7), 22, 14, zM - 16);
                const cable = mat("#333", .5);
                const c1 = new T.Vector3(-4, 3, -L * .15), c2 = new T.Vector3(22, 17, zM - 14);
                const dir = c2.clone().sub(c1), lg = dir.length();
                const fil = ajout(new T.CylinderGeometry(.04, .04, lg, 4), cable, (c1.x + c2.x) / 2, (c1.y + c2.y) / 2, (c1.z + c2.z) / 2, false);
                fil.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.clone().normalize());
                [.3, .6].forEach(k => { const p = c1.clone().lerp(c2, k); boite(1.2, 1.1, 1.2, mat(k < .5 ? "#e63946" : "#ffb703", .5), p.x, p.y - .9, p.z); });
                break;
            }
            case "camlica": {
                dome(40, mat("#6f9a5a", .9), 0, -8, zM - 20, .5);
                mosquee(-12, zM - 30, 1.1, 6);
                cyl(1.6, 2.6, 60, mat("#d9dee3", .4), 26, 30, zM - 26, 16);
                cyl(4, 4, 6, mat("#9cc3dc", .1, { metalness: .6 }), 26, 50, zM - 26, 20);
                cyl(.2, .4, 14, mat("#d9dee3", .4), 26, 67, zM - 26, 8);
                break;
            }
            case "iskele": {
                const bl = mat("#f4f1ea", .6);
                boite(4, .5, 16, mat("#8b5a2b", .8), -9, .6, -L * .55);
                boite(6, 3, 5, bl, -9, 2.3, -L * .55 - 9);
                const t = ajout(new T.ConeGeometry(4.6, 2.4, 4), mat("#b5563a", .7), -9, 5, -L * .55 - 9); t.rotation.y = Math.PI / 4;
                cyl(.8, 1, 9, bl, 6, 4.5, zM, 16); cyl(1.2, 1.2, 1.6, mat("#ffd166", .2, { emissive: "#ffb703", emissiveIntensity: .6 }), 6, 9.8, zM, 16);
                ajout(new T.ConeGeometry(1.3, 1.6, 16), mat("#c1121f", .5), 6, 11.4, zM);
                for (let i = 0; i < 3; i++) { const il = dome(8 + R() * 6, mat("#6f9a5a", .9), -40 - i * 25, -2, zM - 40 - i * 25, .35); }
                break;
            }
            case "kiosque": case "fontaine": {
                const bl = mat(theme.repere === "kiosque" ? "#f4f1ea" : "#e6dccb", .6);
                cyl(6, 6.4, .9, bl, 0, .45, zM + 10, 32);
                const eauM = mat("#5fb3d9", .1, { transparent: true, opacity: .8 });
                cyl(5.6, 5.6, .2, eauM, 0, .85, zM + 10, 32, false);
                if (theme.repere === "kiosque") {
                    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; cyl(.15, .15, 4, bl, Math.cos(a) * 3, 2.8, zM + 10 + Math.sin(a) * 3, 8); }
                    const tt = ajout(new T.ConeGeometry(4, 2.2, 8), mat("#2f5d3a", .5), 0, 5.9, zM + 10);
                } else {
                    cyl(.5, .9, 3, bl, 0, 2, zM + 10, 16); cyl(.15, .3, 3, eauM, 0, 4.8, zM + 10, 8, false);
                    for (let i = 0; i < 5; i++) tourGlace((i % 2 ? 1 : -1) * (16 + R() * 14), zM - 20 - R() * 30, 8, 26 + R() * 30, 8, pick(["#c9c3b5", "#b7c7d1", "#d6cfc2"]));
                }
                for (let i = 0; i < 8; i++) arbre((i % 2 ? 1 : -1) * (9 + R() * 6), zM + 14 - i * 4, 1.2);
                break;
            }
            case "opera": {
                const or = mat("#d4af37", .25, { metalness: .8 });
                batimentClassique(0, zM - 6, 40, 18, 24, pierre, false);
                for (let i = 0; i < 7; i++) cyl(.6, .6, 8, pierre, -12 + i * 4, 12, zM + 6.4, 12);
                coupole(0, 18, zM - 10, 7, mat("#5e8c74", .4, { metalness: .3 }));
                boite(22, 5, 4, mat("#5e8c74", .4, { metalness: .3 }), 0, 22, zM - 20);
                [-1, 1].forEach(k => { boite(1.4, 3, 1.4, or, k * 18, 20, zM + 5); sphere(.9, or, k * 18, 22.3, zM + 5); });
                sphere(1, or, 0, 32, zM - 10);
                break;
            }
            case "chaillot": {
                [-1, 1].forEach(k => { const a = boite(28, 12, 9, pierre, k * 24, 6, zM + 4); a.rotation.y = k * .35; });
                for (let i = 0; i < 6; i++) boite(14, .5, 1.4, pierre, 0, i * .5 + .25, zM - 2 - i * 1.3);
                eiffel(0, zM - 90, 1.3);
                break;
            }
            case "bercy": {
                const herbe = mat("#6fa35a", .9);
                const p = ajout(new T.CylinderGeometry(10, 28, 18, 4, 1), herbe, -6, 9, zM - 14); p.rotation.y = Math.PI / 4;
                boite(18, 8, 18, mat("#9aa4ad", .3, { metalness: .4 }), -6, 21, zM - 14);
                [[30, -30], [52, -30], [30, -55], [52, -55]].forEach(([x, z]) => { boite(10, 40, 3, mat("#9cc3dc", .1, { metalness: .6 }), x, 20, zM + z); boite(3, 40, 10, mat("#9cc3dc", .1, { metalness: .6 }), x - 3.5, 20, zM + z + 3.5); });
                break;
            }
            case "chateau": {
                const or = mat("#d4af37", .25, { metalness: .8 }), brique = mat("#c97b5a", .8);
                batimentClassique(0, zM - 20, 70, 14, 14, pierre);
                [-1, 1].forEach(k => batimentClassique(k * 26, zM - 2, 14, 12, 26, brique));
                for (let i = 0; i < 24; i++) cyl(.12, .12, 4, or, -24 + i * 2.1, 2, zM + 16, 6);
                boite(52, .4, .3, or, 0, 4, zM + 16);
                [-1, 1].forEach(k => boite(1.2, 6, 1.2, pierre, k * 3, 3, zM + 16));
                for (let i = 0; i < 12; i++) { const c = ajout(new T.ConeGeometry(.9, 3, 8), mat("#2f5d3a", .8), (i % 2 ? 1 : -1) * (8 + (i >> 1) * 1), 1.5, zM + 28 - (i >> 1) * 4); }
                break;
            }
            case "eiffel": eiffel(0, zM - 30, 1.3); for (let i = 0; i < 6; i++) arbre((i % 2 ? 1 : -1) * (8 + R() * 6), zM + 6 - i * 5, 1.2); break;
            case "eiffel-loin": eiffel(-28, zM - 70, 1.3); break;
            case "horloge": {
                batimentClassique(-12, zM, 34, 14, 14);
                boite(6, 34, 6, pierre, 10, 17, zM + 4);
                const t = texture(64, 64, (g) => { g.fillStyle = "#f8f5ec"; g.beginPath(); g.arc(32, 32, 30, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#222"; g.lineWidth = 4; g.beginPath(); g.moveTo(32, 32); g.lineTo(32, 8); g.moveTo(32, 32); g.lineTo(50, 32); g.stroke(); });
                ajout(new T.CircleGeometry(2.2, 24), mat("#fff", .5, { map: t }), 10, 29, zM + 7.05, false);
                const c = ajout(new T.ConeGeometry(4, 5, 4), mat("#6f7780", .5, { metalness: .4 }), 10, 36.5, zM + 4); c.rotation.y = Math.PI / 4;
                break;
            }
            case "eglise": {
                boite(10, 10, 24, pierre, 0, 5, zM - 10);
                boite(6, 22, 6, pierre, 0, 11, zM + 2);
                const c = ajout(new T.ConeGeometry(4.2, 9, 4), mat("#6f7780", .5, { metalness: .3 }), 0, 26.5, zM + 2); c.rotation.y = Math.PI / 4;
                break;
            }
            case "pantheon": {
                boite(26, 16, 30, pierre, 0, 8, zM - 12);
                for (let i = 0; i < 8; i++) cyl(.7, .7, 14, pierre, -10.5 + i * 3, 7, zM + 4, 14);
                const fronton = ajout(new T.CylinderGeometry(14, 14, 3, 3, 1), pierre, 0, 15.5, zM + 4);
                fronton.rotation.set(Math.PI / 2, 0, Math.PI / 2); fronton.scale.set(.35, 1, 1);
                coupole(0, 16, zM - 12, 8, mat("#cfd4d6", .5));
                break;
            }
        }
        function drapeauGeant(x, y, z) {
            const t = texture(192, 128, (g, w, h) => {
                g.fillStyle = "#e30a17"; g.fillRect(0, 0, w, h);
                g.fillStyle = "#fff"; g.beginPath(); g.arc(72, 64, 32, 0, Math.PI * 2); g.fill();
                g.fillStyle = "#e30a17"; g.beginPath(); g.arc(82, 64, 26, 0, Math.PI * 2); g.fill();
                g.fillStyle = "#fff"; g.beginPath();
                for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 5 : 13; g.lineTo(116 + Math.cos(a) * r, 64 + Math.sin(a) * r); }
                g.fill();
            });
            ajout(new T.PlaneGeometry(9, 6), mat("#fff", .8, { map: t, side: T.DoubleSide }), x + 4.6, y + 1, z, false);
        }

        // fusionne le décor fixe (lampadaires, toits, mobilier…)
        Scene3D.fusionnerMailles(T, scene, o => o === sol || o === eau || o === route);

        // ---------- Personnages ----------
        const SA = Scene3D;
        const habitants = pnj.map((p, k) => {
            const a = SA.creerAvatar(T, p.avatar || {}, { voix: p.voix });
            const pl = placesPnj[k];
            a.racine.position.set(pl.x, 0, pl.z);
            a.angleRepos = pl.cote > 0 ? -Math.PI / 2 + .5 : Math.PI / 2 - .5;
            a.racine.rotation.y = a.angleRepos;
            scene.add(a.racine);
            // étiquette au-dessus de la tête
            const etiquette = texture(320, 120, (g, w, h) => {
                g.fillStyle = p.vue ? "rgba(22,163,74,.95)" : "rgba(255,255,255,.95)";
                g.beginPath(); g.roundRect(6, 6, w - 12, 76, 22); g.fill();
                g.beginPath(); g.moveTo(w / 2 - 14, 80); g.lineTo(w / 2, 100); g.lineTo(w / 2 + 14, 80); g.fill();
                g.fillStyle = p.vue ? "#fff" : "#1d1d22";
                g.font = "bold 32px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
                g.fillText((p.vue ? "✓ " : "💬 ") + p.nom, w / 2, 32, w - 30);
                g.font = "22px system-ui, sans-serif"; g.globalAlpha = .8;
                g.fillText(p.decor + " " + p.titre, w / 2, 62, w - 30);
            });
            const sm = new T.SpriteMaterial({ map: etiquette, depthTest: true, transparent: true }); jetables.push(sm);
            const sp = new T.Sprite(sm); sp.scale.set(2.1, .79, 1); sp.position.set(pl.x, 2.5, pl.z); scene.add(sp);
            a.etiquette = sp;
            // zone de toucher invisible
            const zone = new T.Mesh(new T.CylinderGeometry(.45, .45, 2.2, 8), new T.MeshBasicMaterial({ visible: false }));
            zone.position.set(pl.x, 1.1, pl.z); zone.userData.pnj = k; scene.add(zone); jetables.push(zone.geometry, zone.material);
            a.zone = zone;
            return a;
        });

        // Passants qui se promènent
        const tenues = ["#e63946", "#457b9d", "#2a9d8f", "#f4a261", "#6d597a", "#264653", "#bc6c25", "#8338ec", "#ffb703", "#3a86ff"];
        const peaux = ["#f6d7bd", "#e8b98f", "#d9a066", "#c68642", "#f2d0b1", "#8d5524", "#e0ac69"];
        const coiffures = ["court", "long", "chignon", "boucles", "court", "chauve", "casquette"];
        const passants = [];
        for (let i = 0; i < 4; i++) {
            const coiffure = pick(coiffures);
            const cfgA = { peau: pick(peaux), cheveux: pick(["#1b1209", "#3d2314", "#6b3e26", "#c9a227", "#7a7a7a"]), coiffure, haut: pick(tenues), bas: pick(["#22223b", "#3d405b", "#14213d", "#5c4033", "#495057"]), lunettes: R() < .25 ? "#222" : undefined, chapeau: pick(tenues) };
            const a = SA.creerAvatar(T, cfgA, { voix: coiffure === "long" || coiffure === "chignon" ? 1.2 : .9 });
            const voie = (i % 2 ? 1 : -1) * (1.1 + R() * .5);
            a.racine.position.set(voie, 0, -R() * L);
            a.sens = i % 2 ? 1 : -1; a.vitesse = .9 + R() * .5;
            scene.add(a.racine); passants.push(a);
        }

        // Le joueur
        const joueur = SA.creerAvatar(T, cfg.joueur.avatar, { voix: cfg.joueur.voix });
        const depart = cfg.position || { x: 0, z: 3 };
        joueur.racine.position.set(depart.x, 0, depart.z);
        joueur.racine.rotation.y = Math.PI;
        scene.add(joueur.racine);
        const ombreJoueur = ajout(new T.CircleGeometry(.6, 24), new T.MeshBasicMaterial({ color: "#000", transparent: true, opacity: .18 }), 0, .03, 0, false);
        ombreJoueur.rotation.x = -Math.PI / 2;

        // ---------- Caméra ----------
        const camera = new T.PerspectiveCamera(52, 1, .1, 400);
        const camPos = new T.Vector3(), camVise = new T.Vector3();
        function placerCamera(instant) {
            const p = joueur.racine.position;
            camPos.set(p.x * .55, 3.1, p.z + 5.6);
            camVise.set(p.x * .7, 1.4, p.z - 3.5);
            if (instant) camera.position.copy(camPos); else camera.position.lerp(camPos, .08);
            camera.lookAt(camVise);
        }
        placerCamera(true);
        function redimensionner() {
            const w = canvas.clientWidth, h = canvas.clientHeight;
            if (!w || !h) return;
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.fov = w / h < .8 ? 62 : 52;
            camera.updateProjectionMatrix();
        }
        const ro = new ResizeObserver(redimensionner); ro.observe(canvas); redimensionner();

        // ---------- Commandes ----------
        const entree = { x: 0, z: 0 };
        let cible = null, pnjVise = -1, proche = -1;
        const clavier = new Set();
        const touche = e => {
            if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "z", "q", "s", "d", "w", "a"].includes(e.key)) return;
            e.preventDefault();
            e.type === "keydown" ? clavier.add(e.key) : clavier.delete(e.key);
            cible = null;
        };
        window.addEventListener("keydown", touche); window.addEventListener("keyup", touche);
        const ray = new T.Raycaster(), souris = new T.Vector2();
        let appui = null;
        canvas.addEventListener("pointerdown", e => { appui = { x: e.clientX, y: e.clientY }; });
        canvas.addEventListener("pointerup", e => {
            if (!appui || Math.hypot(e.clientX - appui.x, e.clientY - appui.y) > 10) return;
            const r = canvas.getBoundingClientRect();
            souris.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
            ray.setFromCamera(souris, camera);
            const touche = ray.intersectObjects(habitants.map(h => h.zone))[0];
            if (touche) { pnjVise = touche.object.userData.pnj; const h = habitants[pnjVise].racine.position; cible = new T.Vector3(h.x - Math.sign(h.x) * .9, 0, h.z + .3); return; }
            const s = ray.intersectObject(sol)[0] || (eau && ray.intersectObject(eau)[0]);
            if (s) { pnjVise = -1; cible = new T.Vector3(s.point.x, 0, s.point.z); }
        });

        const XMAX = 3.9, ZMAX = 4, ZMIN = -L - 5;
        function bornerX(x) {
            const g = eauG ? -2.05 : -XMAX, d = eauD ? 2.05 : XMAX;
            return Math.max(g, Math.min(d, x));
        }

        // ---------- Boucle ----------
        const horloge = new T.Clock();
        let anime = false, idRaf = 0, tPrec = 0;
        function boucle() {
            if (!anime) return;
            idRaf = requestAnimationFrame(boucle);
            const t = horloge.getElapsedTime(), dt = Math.min(.05, t - tPrec); tPrec = t;
            const p = joueur.racine.position;

            // direction : joystick, clavier ou point visé
            let dx = entree.x, dz = entree.z;
            if (clavier.size) {
                dx = (clavier.has("ArrowRight") || clavier.has("d") ? 1 : 0) - (clavier.has("ArrowLeft") || clavier.has("q") || clavier.has("a") ? 1 : 0);
                dz = (clavier.has("ArrowDown") || clavier.has("s") ? 1 : 0) - (clavier.has("ArrowUp") || clavier.has("z") || clavier.has("w") ? 1 : 0);
            }
            if (dx || dz) cible = null;
            else if (cible) {
                const vx = cible.x - p.x, vz = cible.z - p.z, dist = Math.hypot(vx, vz);
                if (dist < .15) { cible = null; if (pnjVise >= 0) { const h = habitants[pnjVise].racine.position; joueur.racine.rotation.y = Math.atan2(h.x - p.x, h.z - p.z); } }
                else { dx = vx / dist; dz = vz / dist; }
            }
            const n = Math.hypot(dx, dz), vitesse = Math.min(1, n);
            if (n > .05) {
                const v = 3.2 * vitesse * dt;
                let nx = p.x + dx / n * v, nz = p.z + dz / n * v;
                nx = bornerX(nx); nz = Math.max(ZMIN, Math.min(ZMAX, nz));
                // ne pas traverser les habitants
                habitants.forEach(h => {
                    const hp = h.racine.position, ex = nx - hp.x, ez = nz - hp.z, d = Math.hypot(ex, ez);
                    if (d < .55) { nx = hp.x + ex / d * .55; nz = hp.z + ez / d * .55; }
                });
                p.x = nx; p.z = nz;
                const angle = Math.atan2(dx, dz);
                let diff = angle - joueur.racine.rotation.y;
                diff = Math.atan2(Math.sin(diff), Math.cos(diff));
                joueur.racine.rotation.y += diff * Math.min(1, dt * 12);
            }
            SA.animerMarche(joueur, dt, n > .05 ? vitesse : 0);
            SA.animerVie(joueur, t);
            ombreJoueur.position.set(p.x, .03, p.z);

            // habitant le plus proche
            let meilleur = -1, dMin = 1.9;
            habitants.forEach((h, k) => { const d = h.racine.position.distanceTo(p); if (d < dMin) { dMin = d; meilleur = k; } });
            if (meilleur !== proche) { proche = meilleur; cfg.surProximite && cfg.surProximite(proche); }

            habitants.forEach((h, k) => {
                SA.animerVie(h, t);
                SA.animerMarche(h, dt, 0);
                const hp = h.racine.position;
                let vise = h.angleRepos;
                if (k === proche) vise = Math.atan2(p.x - hp.x, p.z - hp.z);
                let diff = vise - h.racine.rotation.y; diff = Math.atan2(Math.sin(diff), Math.cos(diff));
                h.racine.rotation.y += diff * .08;
                // salue quand on arrive
                const salut = k === proche ? 1 : 0;
                h.bras[1].rotation.x += ((salut ? -2.6 : 0) - h.bras[1].rotation.x) * .1;
                h.bras[1].rotation.z += ((salut ? .35 + Math.sin(t * 9) * .3 : .09) - h.bras[1].rotation.z) * .15;
                h.coudes[1].rotation.x += ((salut ? -.4 : -.12) - h.coudes[1].rotation.x) * .1;
                h.tete.rotation.x = Math.sin(t * .9 + h.phase) * .04;
                h.etiquette.position.y = 2.5 + Math.sin(t * 2 + k) * .05;
            });
            passants.forEach(a => {
                const ap = a.racine.position;
                ap.z += a.sens * a.vitesse * 1.3 * dt;
                if (ap.z < ZMIN + 2) a.sens = 1; if (ap.z > ZMAX + 6) a.sens = -1;
                a.racine.rotation.y = a.sens > 0 ? 0 : Math.PI;
                SA.animerMarche(a, dt, a.vitesse * .9);
                SA.animerVie(a, t);
            });
            animaux.forEach(a => { a.children.forEach((o, i) => { if (i === 1) o.rotation.y = Math.sin(t + a.userData.t0) * .4; }); });
            bateaux.forEach(b => {
                const u = b.userData;
                if (eauG || eauD) { b.position.z += u.v * dt; if (b.position.z < -L - 60) b.position.z = 30; if (b.position.z > 30) b.position.z = -L - 60; b.rotation.y = u.v > 0 ? 0 : Math.PI; }
                else { b.position.x += u.v * dt; if (Math.abs(b.position.x) > 60) b.position.x = -Math.sign(b.position.x) * 60; b.rotation.y = u.v > 0 ? Math.PI / 2 : -Math.PI / 2; }
                b.position.y = -.1 + Math.sin(t * 1.5 + u.x0) * .06;
            });
            // le soleil suit le joueur (ombres nettes autour de lui)
            soleil.position.set(p.x + 8, 18, p.z + 10); soleil.target.position.set(p.x, 0, p.z - 4);
            placerCamera(false);
            renderer.render(scene, camera);
        }

        return {
            demarrer() { if (anime) return; anime = true; horloge.start(); tPrec = 0; boucle(); },
            arreter() { anime = false; cancelAnimationFrame(idRaf); },
            joystick(x, z) { entree.x = x; entree.z = z; },
            position() { const p = joueur.racine.position; return { x: p.x, z: p.z }; },
            info() { return { ...renderer.info.render, objets: renderer.info.memory }; },
            aller(k) { // marcher jusqu'à un habitant
                pnjVise = k; const h = habitants[k].racine.position;
                cible = new T.Vector3(h.x - Math.sign(h.x || 1) * .9, 0, h.z + .3);
            },
            detruire() {
                this.arreter(); ro.disconnect();
                window.removeEventListener("keydown", touche); window.removeEventListener("keyup", touche);
                scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (m.map) m.map.dispose(); m.dispose(); }); });
                jetables.forEach(j => j.dispose && j.dispose());
                renderer.dispose();
            }
        };
    }

    return { creer };
})();
