// =====================================================================
// Scènes communes aux deux applications (Türkçe ↔ Français)
// Écrites dans le format de l'application turque :
//   titre = titre français, tr = titre turc, lignes : [personnage, turc, français]
// L'application française (Fransızca) les retourne automatiquement.
// ist = quartier d'Istanbul, par = quartier de Paris (pour les cartes interactives)
// =====================================================================

// ---------- Distribution : personnages récurrents ----------
// nom : [nom affiché dans l'app turque (en français), nom affiché dans l'app française (en turc)]
const ACTEURS = {
  ayse:   { nom: "Ayşe",   voix: 1.2,  avatar: { peau: "#e8b98f", cheveux: "#120c08", coiffure: "long", haut: "#e63946", bas: "#1d3557", yeux: "#2b1a10" } },
  mehmet: { nom: "Mehmet", voix: 0.85, avatar: { peau: "#d9a066", cheveux: "#1b1209", coiffure: "court", haut: "#457b9d", bas: "#333", moustache: true, yeux: "#2b1a10" } },
  elif:   { nom: "Elif",   voix: 1.25, avatar: { peau: "#f1c9a5", cheveux: "#5a3e2b", coiffure: "boucles", haut: "#ffb703", bas: "#264653" } },
  can:    { nom: "Can",    voix: 0.95, avatar: { peau: "#e0ac69", cheveux: "#0d0d0d", coiffure: "court", haut: "#2a9d8f", bas: "#3d405b" } },
  zeynep: { nom: "Zeynep", voix: 1.2,  avatar: { peau: "#e8b98f", cheveux: "#2e1a12", coiffure: "chignon", haut: "#9d4edd", bas: "#22223b", lunettes: "#6b4f2a" } },
  emre:   { nom: "Emre",   voix: 0.9,  avatar: { peau: "#c68642", cheveux: "#120c08", coiffure: "boucles", haut: "#f4a261", bas: "#2b2d42", barbe: true } },
  selin:  { nom: "Selin",  voix: 1.2,  avatar: { peau: "#f6d7bd", cheveux: "#8d5524", coiffure: "long", haut: "#06d6a0", bas: "#073b4c", lunettes: "#c1121f" } },
  burak:  { nom: "Burak",  voix: 0.85, avatar: { peau: "#d4a373", cheveux: "#1a1a1a", coiffure: "court", haut: "#d00000", bas: "#212529", barbe: true } },
  fatma:  { nom: "Fatma",  voix: 1.1,  avatar: { peau: "#e8b98f", cheveux: "#7a7a7a", coiffure: "chignon", haut: "#6d597a", foulard: "#f4a261", bas: "#3d405b", lunettes: "#6b4f2a" } },
  hasan:  { nom: "Hasan",  voix: 0.75, avatar: { peau: "#d9a679", cheveux: "#d9d9d9", coiffure: "chauve", haut: "#6c757d", bas: "#343a40", moustache: true } },
  deniz:  { nom: "Deniz",  voix: 1.15, avatar: { peau: "#f3cfb3", cheveux: "#3d2314", coiffure: "chignon", haut: "#4361ee", bas: "#14213d" } },
  kemal:  { nom: "Kemal",  voix: 0.8,  avatar: { peau: "#e0ac69", cheveux: "#4a4a4a", coiffure: "court", haut: "#386641", bas: "#333", lunettes: "#222", barbe: true } },
  julie:  { nom: "Julie",  voix: 1.2,  avatar: { peau: "#fbe0d0", cheveux: "#c9a227", coiffure: "long", haut: "#ff006e", bas: "#3a0ca3", yeux: "#3b6ea5" } },
  thomas: { nom: "Thomas", voix: 0.9,  avatar: { peau: "#f6d7bd", cheveux: "#8d5524", coiffure: "court", haut: "#98c1d9", bas: "#293241", yeux: "#3b6ea5" } },
  camille:{ nom: "Camille",voix: 1.25, avatar: { peau: "#fbe0d0", cheveux: "#c1440e", coiffure: "boucles", haut: "#90be6d", bas: "#344e41", yeux: "#3a6b35" } },
  hugo:   { nom: "Hugo",   voix: 0.95, avatar: { peau: "#f6d7bd", cheveux: "#c9a227", coiffure: "boucles", haut: "#023e8a", bas: "#212529", yeux: "#3b6ea5" } },
  pierre: { nom: "Pierre", voix: 0.8,  avatar: { peau: "#f2d0b1", cheveux: "#bdbdbd", coiffure: "court", haut: "#7f5539", bas: "#333", lunettes: "#444", moustache: true } },
  sophie: { nom: "Sophie", voix: 1.15, avatar: { peau: "#f2d0b1", cheveux: "#3d2314", coiffure: "chignon", haut: "#bc4749", bas: "#2b2d42" } },
  karim:  { nom: "Karim",  voix: 0.85, avatar: { peau: "#c68642", cheveux: "#0d0d0d", coiffure: "court", haut: "#ffffff", bas: "#264653", barbe: true } },
  ines:   { nom: "Inès",   voix: 1.2,  avatar: { peau: "#d4a373", cheveux: "#1b1209", coiffure: "boucles", haut: "#f77f00", bas: "#003049" } },
  // rôles
  serveur:   { nom: ["Serveur", "Garson"],           voix: 0.85, avatar: { peau: "#d9a066", cheveux: "#1b1209", coiffure: "court", haut: "#ffffff", tablier: "#2b2b2b", bas: "#222", moustache: true } },
  serveuse:  { nom: ["Serveuse", "Garson"],          voix: 1.2,  avatar: { peau: "#f3cfb3", cheveux: "#6b3e26", coiffure: "chignon", haut: "#ffffff", tablier: "#9b2226", bas: "#222" } },
  vendeur:   { nom: ["Vendeur", "Satıcı"],           voix: 0.9,  avatar: { peau: "#e0ac69", cheveux: "#2a1a0e", coiffure: "court", haut: "#0077b6", bas: "#333", barbe: true } },
  vendeuse:  { nom: ["Vendeuse", "Satıcı"],          voix: 1.2,  avatar: { peau: "#e8b98f", cheveux: "#2e1a12", coiffure: "long", haut: "#ef476f", bas: "#22223b" } },
  medecin:   { nom: ["Médecin", "Doktor"],           voix: 1.1,  avatar: { peau: "#f2d0b1", cheveux: "#3d2314", coiffure: "chignon", haut: "#48cae4", blouse: "#ffffff", lunettes: "#555" } },
  dentiste:  { nom: ["Dentiste", "Diş hekimi"],      voix: 0.85, avatar: { peau: "#e0ac69", cheveux: "#3b2f2f", coiffure: "court", haut: "#90e0ef", blouse: "#ffffff", lunettes: "#333" } },
  veto:      { nom: ["Vétérinaire", "Veteriner"],    voix: 1.15, avatar: { peau: "#d4a373", cheveux: "#1b1209", coiffure: "boucles", haut: "#52b788", blouse: "#ffffff" } },
  pharma:    { nom: ["Pharmacien", "Eczacı"],        voix: 0.85, avatar: { peau: "#f2d0b1", cheveux: "#5c3d2e", coiffure: "court", haut: "#2d6a4f", blouse: "#ffffff", lunettes: "#333" } },
  accueil:   { nom: ["Réceptionniste", "Resepsiyonist"], voix: 1.2, avatar: { peau: "#e8b98f", cheveux: "#120c08", coiffure: "chignon", haut: "#1d3557", foulard: "#e9c46a" } },
  guichet:   { nom: ["Guichetier", "Gişe görevlisi"], voix: 0.85, avatar: { peau: "#d4a373", cheveux: "#1a1a1a", coiffure: "casquette", chapeau: "#1d3557", haut: "#1d3557", moustache: true } },
  policier:  { nom: ["Policier", "Polis"],           voix: 0.8,  avatar: { peau: "#e0ac69", cheveux: "#1a1a1a", coiffure: "casquette", chapeau: "#14213d", haut: "#14213d", bas: "#14213d" } },
  agent:     { nom: ["Agente", "Görevli"],           voix: 1.15, avatar: { peau: "#f2d0b1", cheveux: "#2e1a12", coiffure: "chignon", haut: "#c1121f", foulard: "#ffffff", bas: "#222" } },
  prof:      { nom: ["Professeure", "Öğretmen"],     voix: 1.15, avatar: { peau: "#f2d0b1", cheveux: "#7a4b2a", coiffure: "chignon", haut: "#bc6c25", lunettes: "#333", bas: "#283618" } },
  chef:      { nom: ["Responsable", "Müdür"],        voix: 0.8,  avatar: { peau: "#d9a679", cheveux: "#4a4a4a", coiffure: "court", haut: "#22223b", lunettes: "#222", barbe: true } },
  guide:     { nom: ["Guide", "Rehber"],             voix: 1.2,  avatar: { peau: "#e8b98f", cheveux: "#5a3e2b", coiffure: "long", haut: "#2a9d8f", foulard: "#e76f51", bas: "#264653" } },
  chauffeur: { nom: ["Chauffeur", "Şoför"],          voix: 0.75, avatar: { peau: "#c68642", cheveux: "#2a1a0e", coiffure: "casquette", chapeau: "#333", haut: "#6c757d", moustache: true } },
  voisin:    { nom: ["Voisin", "Komşu"],             voix: 0.8,  avatar: { peau: "#e0ac69", cheveux: "#9e9e9e", coiffure: "casquette", chapeau: "#606c38", haut: "#bc6c25", moustache: true } },
  voisine:   { nom: ["Voisine", "Komşu"],            voix: 1.1,  avatar: { peau: "#f2d0b1", cheveux: "#9e9e9e", coiffure: "chignon", haut: "#b5838d", lunettes: "#6b4f2a" } },
  technicien:{ nom: ["Technicien", "Teknisyen"],     voix: 0.85, avatar: { peau: "#d4a373", cheveux: "#1a1a1a", coiffure: "casquette", chapeau: "#f77f00", haut: "#f77f00", bas: "#1d3557" } },
  coach:     { nom: ["Coach", "Antrenör"],           voix: 0.9,  avatar: { peau: "#c68642", cheveux: "#0d0d0d", coiffure: "court", haut: "#ffbe0b", bas: "#000000" } },
  biblio:    { nom: ["Bibliothécaire", "Kütüphaneci"], voix: 1.1, avatar: { peau: "#fbe0d0", cheveux: "#9e9e9e", coiffure: "chignon", haut: "#6d597a", lunettes: "#333" } },
  banquier:  { nom: ["Conseiller", "Banka görevlisi"], voix: 0.85, avatar: { peau: "#d9a679", cheveux: "#5c3d2e", coiffure: "court", haut: "#003049", lunettes: "#333" } },
  fleuriste: { nom: ["Fleuriste", "Çiçekçi"],        voix: 1.2,  avatar: { peau: "#f3cfb3", cheveux: "#c1440e", coiffure: "long", haut: "#ffafcc", tablier: "#588157" } },
  poisson:   { nom: ["Poissonnier", "Balıkçı"],      voix: 0.75, avatar: { peau: "#d9a066", cheveux: "#1b1209", coiffure: "casquette", chapeau: "#023e8a", haut: "#ffffff", tablier: "#023e8a", moustache: true } },
  opticien:  { nom: ["Opticienne", "Optisyen"],      voix: 1.15, avatar: { peau: "#e8b98f", cheveux: "#2e1a12", coiffure: "long", haut: "#8338ec", lunettes: "#111" } },
  cuisinier: { nom: ["Cuisinier", "Aşçı"],           voix: 0.85, avatar: { peau: "#e0ac69", cheveux: "#2b1d14", coiffure: "toque", haut: "#ffffff", tablier: "#e9ecef", moustache: true } }
};

function acteur(id) {
  const a = ACTEURS[id];
  const [nom, nomTr] = Array.isArray(a.nom) ? a.nom : [a.nom, a.nom];
  return { nom, nomTr, voix: a.voix, avatar: a.avatar };
}

const SOL_PAR_DECOR = { parc: "#8cc084", plage: "#f1d9a7", rue: "#bdb6ab", marche: "#c2a27a", gare: "#a9a9a9", bus: "#9aa0a6", taxi: "#9aa0a6", monument: "#cdbfa8", bateau: "#2b7bb9" };

// S(titre fr, titre tr, emoji, décor 3D, [couleur 1, couleur 2], [personnages], "quartier Istanbul/quartier Paris", lignes, options)
function S(titre, tr, decor, decor3d, fond, ids, lieux, lignes, extra = {}) {
  const [ist, par] = lieux.split("/");
  return Object.assign({ titre, tr, decor, decor3d, fond, sol: SOL_PAR_DECOR[decor3d], persos: ids.map(acteur), ist, par, lignes }, extra);
}

const SCENES_COMMUNES = [
  // ===================== Santé =====================
  S("Chez le dentiste", "Diş hekiminde", "🦷", "medecin", ["#0096c7", "#caf0f8"], ["dentiste", "emre"], "nisantasi/stgermain", [
    [0, "Merhaba, nereniz ağrıyor?", "Bonjour, où avez-vous mal ?"],
    [1, "Sol tarafta bir dişim çok ağrıyor.", "J'ai très mal à une dent du côté gauche."],
    [0, "Ne zamandan beri?", "Depuis quand ?"],
    [1, "Bir haftadır. Soğuk su içince daha kötü oluyor.", "Depuis une semaine. C'est pire quand je bois de l'eau froide."],
    [0, "Bakalım... Bir çürük var. Dolgu yapmamız lazım.", "Voyons… Il y a une carie. Il faut faire un plombage."],
    [1, "Acıyacak mı?", "Est-ce que ça va faire mal ?"],
    [0, "Hayır, merak etmeyin. Önce uyuşturacağım.", "Non, ne vous inquiétez pas. Je vais d'abord vous anesthésier."],
    [1, "Tamam, hazırım.", "D'accord, je suis prêt."]
  ]),
  S("Aux urgences", "Acil serviste", "🚑", "medecin", ["#d00000", "#ffccd5"], ["medecin", "can"], "besiktas/bastille", [
    [0, "Ne oldu? Anlatın lütfen.", "Que s'est-il passé ? Racontez-moi, s'il vous plaît."],
    [1, "Merdivenden düştüm. Bileğim çok ağrıyor.", "Je suis tombé dans l'escalier. J'ai très mal au poignet."],
    [0, "Elinizi oynatabiliyor musunuz?", "Vous pouvez bouger la main ?"],
    [1, "Biraz, ama çok zor.", "Un peu, mais c'est très difficile."],
    [0, "Röntgen çekelim. Kırık olabilir.", "Faisons une radio. C'est peut-être cassé."],
    [1, "Uzun sürer mi?", "Ça va prendre longtemps ?"],
    [0, "Yarım saat kadar. Şimdi size bir ağrı kesici vereyim.", "Une demi-heure environ. Je vais vous donner un antidouleur."],
    [1, "Teşekkür ederim, çok iyisiniz.", "Merci, vous êtes très gentille."]
  ]),
  S("Allergie à la pharmacie", "Alerji", "🤧", "pharmacie", ["#2d6a4f", "#d8f3dc"], ["pharma", "julie"], "ortakoy/marais", [
    [1, "Merhaba, gözlerim kaşınıyor ve sürekli hapşırıyorum.", "Bonjour, j'ai les yeux qui piquent et j'éternue sans arrêt."],
    [0, "Bahar alerjisi olabilir. Başka bir ilacınız var mı?", "C'est peut-être une allergie au pollen. Vous prenez d'autres médicaments ?"],
    [1, "Hayır, hiçbir ilaç kullanmıyorum.", "Non, je ne prends aucun médicament."],
    [0, "Bu alerji hapını günde bir kez alın.", "Prenez ce comprimé contre l'allergie une fois par jour."],
    [1, "Uyku yapar mı?", "Est-ce qu'il fait dormir ?"],
    [0, "Hayır, yapmaz. Bir de göz damlası vereyim.", "Non. Je vous donne aussi un collyre."],
    [1, "Çok teşekkürler. Geçmezse ne yapayım?", "Merci beaucoup. Et si ça ne passe pas ?"],
    [0, "Üç gün sonra doktora gidin.", "Allez voir un médecin dans trois jours."]
  ]),
  S("Chez le vétérinaire", "Veterinerde", "🐱", "medecin", ["#52b788", "#e9f5db"], ["veto", "selin"], "besiktas/belleville", [
    [0, "Merhaba! Bu tatlı kedinin adı ne?", "Bonjour ! Comment s'appelle ce joli chat ?"],
    [1, "Adı Pamuk. İki gündür hiç yemek yemiyor.", "Il s'appelle Pamuk. Il ne mange plus rien depuis deux jours."],
    [0, "Kaç yaşında?", "Quel âge a-t-il ?"],
    [1, "Üç yaşında. Aşıları tam.", "Il a trois ans. Ses vaccins sont à jour."],
    [0, "Ateşi biraz yüksek. Bir enfeksiyon var.", "Il a un peu de fièvre. Il y a une infection."],
    [1, "Ciddi mi? Çok korktum.", "C'est grave ? J'ai eu très peur."],
    [0, "Hayır, bir hafta antibiyotik yeterli.", "Non, une semaine d'antibiotiques suffira."],
    [1, "Oh, çok rahatladım. Teşekkürler!", "Oh, je suis soulagée. Merci !"]
  ]),
  S("Chez l'opticien", "Optisyende", "👓", "magasin", ["#8338ec", "#e0c3fc"], ["opticien", "pierre"], "nisantasi/stgermain", [
    [1, "Merhaba, yeni gözlük yaptırmak istiyorum.", "Bonjour, je voudrais faire faire de nouvelles lunettes."],
    [0, "Reçeteniz var mı?", "Vous avez une ordonnance ?"],
    [1, "Evet, işte. Uzağı iyi göremiyorum.", "Oui, la voici. Je ne vois pas bien de loin."],
    [0, "Bu çerçeveleri deneyin. Hangisini beğendiniz?", "Essayez ces montures. Laquelle vous plaît ?"],
    [1, "Siyah olanı. Bana yakıştı mı?", "La noire. Elle me va bien ?"],
    [0, "Çok yakıştı! Daha genç gösteriyor.", "Elle vous va très bien ! Elle vous rajeunit."],
    [1, "Ne zaman hazır olur?", "Quand seront-elles prêtes ?"],
    [0, "Üç gün sonra gelebilirsiniz.", "Vous pouvez revenir dans trois jours."]
  ]),

  // ===================== Maison et voisins =====================
  S("Les nouveaux voisins", "Yeni komşular", "🏠", "maison", ["#b5838d", "#ffe5d9"], ["voisine", "thomas"], "uskudar/montmartre", [
    [0, "Merhaba! Yeni mi taşındınız?", "Bonjour ! Vous venez d'emménager ?"],
    [1, "Evet, dün taşındık. Ben Thomas.", "Oui, nous avons emménagé hier. Je suis Thomas."],
    [0, "Hoş geldiniz! Ben üst kattaki komşunuzum.", "Bienvenue ! Je suis votre voisine du dessus."],
    [1, "Memnun oldum. Bina çok sessiz, değil mi?", "Enchanté. L'immeuble est très calme, n'est-ce pas ?"],
    [0, "Evet. Çöpler salı ve cuma toplanıyor.", "Oui. Les poubelles sont ramassées le mardi et le vendredi."],
    [1, "Bilgi için teşekkürler.", "Merci pour l'information."],
    [0, "Bir şeye ihtiyacınız olursa kapımı çalın.", "Si vous avez besoin de quelque chose, frappez à ma porte."],
    [1, "Çok naziksiniz. Bir gün kahveye buyurun.", "Vous êtes très gentille. Venez prendre un café un de ces jours."]
  ]),
  S("Une fuite d'eau", "Su kaçağı", "🔧", "cuisine", ["#0077b6", "#ade8f4"], ["technicien", "fatma"], "balat/bastille", [
    [1, "Hoş geldiniz usta. Mutfakta su akıyor.", "Bienvenue, monsieur. Il y a de l'eau qui coule dans la cuisine."],
    [0, "Gösterin bakalım. Ha, lavabonun altından.", "Montrez-moi. Ah, c'est sous l'évier."],
    [1, "Dün akşamdan beri böyle.", "C'est comme ça depuis hier soir."],
    [0, "Boru eskimiş. Değiştirmem lazım.", "Le tuyau est usé. Je dois le changer."],
    [1, "Ne kadar sürer?", "Ça prendra combien de temps ?"],
    [0, "Bir saat kadar. Ana vanayı kapattınız mı?", "Environ une heure. Vous avez fermé le robinet principal ?"],
    [1, "Evet, kapattım.", "Oui, je l'ai fermé."],
    [0, "Çok iyi. Hemen başlıyorum.", "Très bien. Je commence tout de suite."]
  ]),
  S("Le déménagement", "Taşınma", "📦", "maison", ["#ddb892", "#ede0d4"], ["can", "hugo"], "uskudar/belleville", [
    [0, "Hugo, kutuları taşımama yardım eder misin?", "Hugo, tu peux m'aider à porter les cartons ?"],
    [1, "Tabii! Bu kutu çok ağır, içinde ne var?", "Bien sûr ! Ce carton est très lourd, qu'est-ce qu'il y a dedans ?"],
    [0, "Kitaplar. Dikkat et, yavaş!", "Des livres. Attention, doucement !"],
    [1, "Kanepeyi nereye koyalım?", "On met le canapé où ?"],
    [0, "Salona, pencerenin önüne.", "Dans le salon, devant la fenêtre."],
    [1, "Yeni evin çok güzel. Balkon da var!", "Ta nouvelle maison est très belle. Il y a même un balcon !"],
    [0, "Evet, manzarası harika. Bitince pizza ısmarlayayım.", "Oui, la vue est superbe. Quand on aura fini, je t'offre une pizza."],
    [1, "Anlaştık!", "Marché conclu !"]
  ]),
  S("Colocation", "Ev arkadaşları", "🧹", "cuisine", ["#ffafcc", "#cdb4db"], ["elif", "camille"], "kadikoy/latin", [
    [0, "Camille, ev işlerini paylaşalım mı?", "Camille, on se partage les tâches ménagères ?"],
    [1, "İyi fikir. Ben bulaşıkları yıkarım.", "Bonne idée. Moi, je fais la vaisselle."],
    [0, "Ben de süpürge yaparım ve çöpü atarım.", "Moi, je passe l'aspirateur et je sors la poubelle."],
    [1, "Banyoyu kim temizleyecek?", "Qui va nettoyer la salle de bain ?"],
    [0, "Her hafta sırayla yapalım.", "Faisons-le à tour de rôle chaque semaine."],
    [1, "Tamam. Market alışverişini de birlikte yapalım.", "D'accord. Faisons aussi les courses ensemble."],
    [0, "Süper. Buzdolabına bir liste asarım.", "Super. Je vais accrocher une liste sur le frigo."],
    [1, "Harika bir ev arkadaşısın!", "Tu es une colocataire géniale !"]
  ]),
  S("Le petit-déjeuner", "Kahvaltı", "🍳", "cuisine", ["#ffb703", "#fff3b0"], ["fatma", "julie"], "uskudar/montmartre", [
    [0, "Günaydın! Kahvaltı hazır, gel otur.", "Bonjour ! Le petit-déjeuner est prêt, viens t'asseoir."],
    [1, "Günaydın! Vay, masa çok dolu!", "Bonjour ! Waouh, la table est bien remplie !"],
    [0, "Peynir, zeytin, domates, salatalık, bal ve yumurta var.", "Il y a du fromage, des olives, des tomates, du concombre, du miel et des œufs."],
    [1, "Bu kırmızı şey ne?", "C'est quoi, ce truc rouge ?"],
    [0, "Menemen. Yumurta, domates ve biberle yapılıyor.", "C'est du menemen. On le fait avec des œufs, des tomates et des poivrons."],
    [1, "Çok lezzetli! Ekmek uzatır mısın?", "C'est délicieux ! Tu me passes le pain ?"],
    [0, "Buyur. Çay mı kahve mi?", "Tiens. Thé ou café ?"],
    [1, "Çay lütfen. Kahvaltı en sevdiğim öğün!", "Du thé, s'il te plaît. Le petit-déjeuner, c'est mon repas préféré !"]
  ]),
  S("Une recette entre amis", "Tarif", "🥘", "cuisine", ["#e76f51", "#f4a261"], ["emre", "sophie"], "balat/marais", [
    [1, "Emre, bu yemeğin tarifini verir misin?", "Emre, tu me donnes la recette de ce plat ?"],
    [0, "Tabii, çok kolay. Önce patlıcanları kızart.", "Bien sûr, c'est très facile. D'abord, fais frire les aubergines."],
    [1, "Sonra?", "Et après ?"],
    [0, "Kıymayı soğanla pişir, domates ekle.", "Fais cuire la viande hachée avec l'oignon, ajoute des tomates."],
    [1, "Hangi baharatları kullanıyorsun?", "Quelles épices tu utilises ?"],
    [0, "Tuz, karabiber ve biraz pul biber.", "Du sel, du poivre noir et un peu de piment en flocons."],
    [1, "Fırında ne kadar kalıyor?", "Ça reste combien de temps au four ?"],
    [0, "Yirmi dakika. Pilavla servis et!", "Vingt minutes. Sers-le avec du riz !"]
  ]),
  S("Invitation à dîner", "Akşam yemeği daveti", "🍷", "maison", ["#6a040f", "#ffccd5"], ["zeynep", "thomas"], "nisantasi/stgermain", [
    [1, "İyi akşamlar! Size küçük bir hediye getirdim.", "Bonsoir ! Je vous ai apporté un petit cadeau."],
    [0, "Hiç gerek yoktu, çok teşekkürler! Buyurun, içeri gelin.", "Il ne fallait pas, merci beaucoup ! Entrez, je vous en prie."],
    [1, "Ayakkabılarımı çıkarayım mı?", "J'enlève mes chaussures ?"],
    [0, "İsterseniz, işte terlikler.", "Si vous voulez, voici des chaussons."],
    [1, "Ne güzel kokuyor!", "Ça sent très bon !"],
    [0, "Sizin için mantı yaptım.", "Je vous ai préparé des mantı."],
    [1, "Hiç yemedim ama merak ediyorum.", "Je n'en ai jamais mangé, mais je suis curieux."],
    [0, "Yoğurtla yeniyor. Afiyet olsun!", "Ça se mange avec du yaourt. Bon appétit !"]
  ]),
  S("Garder les enfants", "Çocuk bakıcısı", "🧸", "maison", ["#ffc8dd", "#bde0fe"], ["deniz", "ines"], "uskudar/montparnasse", [
    [0, "İnès, geldiğin için teşekkürler. Çocuklar salonda.", "Inès, merci d'être venue. Les enfants sont dans le salon."],
    [1, "Rica ederim. Saat kaçta yatıyorlar?", "Je vous en prie. À quelle heure se couchent-ils ?"],
    [0, "Saat dokuzda. Önce dişlerini fırçalasınlar.", "À neuf heures. Qu'ils se brossent les dents avant."],
    [1, "Akşam yemeğinde ne yiyecekler?", "Qu'est-ce qu'ils mangent au dîner ?"],
    [0, "Buzdolabında makarna var. Sadece ısıt.", "Il y a des pâtes dans le frigo. Réchauffe-les seulement."],
    [1, "Tamam. Televizyon izleyebilirler mi?", "D'accord. Ils peuvent regarder la télé ?"],
    [0, "Bir saat, daha fazla değil. Sorun olursa beni ara.", "Une heure, pas plus. S'il y a un problème, appelle-moi."],
    [1, "Merak etmeyin, iyi eğlenceler!", "Ne vous inquiétez pas, amusez-vous bien !"]
  ]),
  S("Match à la télé", "Televizyonda maç", "⚽", "maison", ["#d00000", "#ffd60a"], ["burak", "karim"], "besiktas/belleville", [
    [0, "Çabuk gel, maç başlıyor!", "Viens vite, le match commence !"],
    [1, "Geldim! Cipsleri getirdim.", "J'arrive ! J'ai apporté les chips."],
    [0, "Hadi, hadi... Gooool!", "Allez, allez… Buuut !"],
    [1, "İnanılmaz bir gol! Kim attı?", "Quel but incroyable ! Qui l'a marqué ?"],
    [0, "On numara. Sezonun en iyi oyuncusu.", "Le numéro dix. C'est le meilleur joueur de la saison."],
    [1, "Hakem neden düdük çaldı?", "Pourquoi l'arbitre a sifflé ?"],
    [0, "Ofsayt! Olamaz, gol sayılmadı.", "Hors-jeu ! C'est pas possible, le but est refusé."],
    [1, "Sakin ol, daha ikinci yarı var.", "Calme-toi, il reste la deuxième mi-temps."]
  ]),

  // ===================== Courses et magasins =====================
  S("Au supermarché", "Süpermarkette", "🛒", "magasin", ["#2a9d8f", "#e9f5db"], ["vendeuse", "hugo"], "kadikoy/belleville", [
    [1, "Affedersiniz, süt nerede?", "Excusez-moi, où est le lait ?"],
    [0, "Üçüncü reyonda, yoğurtların yanında.", "Au troisième rayon, à côté des yaourts."],
    [1, "Yumurta da arıyorum.", "Je cherche aussi des œufs."],
    [0, "Yumurtalar kasanın yanında.", "Les œufs sont à côté de la caisse."],
    [1, "Poşet ücretli mi?", "Les sacs sont payants ?"],
    [0, "Evet, ama bez çanta da satıyoruz.", "Oui, mais nous vendons aussi des sacs en tissu."],
    [1, "Bir bez çanta alayım. Kartla ödeyebilir miyim?", "Je vais prendre un sac en tissu. Je peux payer par carte ?"],
    [0, "Tabii, kartınızı buraya okutun.", "Bien sûr, passez votre carte ici."]
  ]),
  S("Acheter un téléphone", "Telefon almak", "📱", "magasin", ["#3a0ca3", "#cdb4db"], ["vendeur", "zeynep"], "levent/defense", [
    [1, "Merhaba, yeni bir telefon bakıyorum.", "Bonjour, je cherche un nouveau téléphone."],
    [0, "Neye kullanacaksınız? Fotoğraf mı, oyun mu?", "Pour quel usage ? La photo, les jeux ?"],
    [1, "Çoğunlukla fotoğraf çekiyorum.", "Je prends surtout des photos."],
    [0, "Bu modelin kamerası çok iyi, şarjı da uzun gidiyor.", "Ce modèle a un très bon appareil photo et une bonne batterie."],
    [1, "Hafızası ne kadar?", "Il a combien de mémoire ?"],
    [0, "Yüz yirmi sekiz gigabayt.", "Cent vingt-huit gigaoctets."],
    [1, "Garantisi var mı?", "Il y a une garantie ?"],
    [0, "İki yıl garantili. Kılıf da hediye!", "Il est garanti deux ans. Et la coque est offerte !"]
  ]),
  S("Échanger un article", "Değişim", "🔄", "magasin", ["#ef476f", "#ffd6e0"], ["vendeuse", "mehmet"], "nisantasi/champs", [
    [1, "Merhaba, bu gömleği dün aldım ama küçük geldi.", "Bonjour, j'ai acheté cette chemise hier mais elle est trop petite."],
    [0, "Fişiniz yanınızda mı?", "Vous avez votre ticket de caisse ?"],
    [1, "Evet, işte.", "Oui, le voici."],
    [0, "Bir beden büyüğünü ister misiniz?", "Vous voulez la taille au-dessus ?"],
    [1, "Evet, büyük beden lütfen.", "Oui, en L, s'il vous plaît."],
    [0, "Maalesef mavisi kalmadı. Beyazı var.", "Malheureusement, il n'y en a plus en bleu. Il y a la blanche."],
    [1, "O zaman para iadesi alabilir miyim?", "Alors, je peux être remboursé ?"],
    [0, "Tabii, parayı kartınıza iade ediyorum.", "Bien sûr, je vous rembourse sur votre carte."]
  ]),
  S("Les soldes", "İndirim", "🏷️", "magasin", ["#f72585", "#ffd6ff"], ["elif", "julie"], "taksim/champs", [
    [0, "Bak, her şey yüzde elli indirimde!", "Regarde, tout est à moins cinquante pour cent !"],
    [1, "Bu elbise çok güzel. Rengi bana uyar mı?", "Cette robe est très belle. La couleur me va ?"],
    [0, "Kırmızı sana çok yakışır. Dene!", "Le rouge te va très bien. Essaie-la !"],
    [1, "Soyunma odası nerede?", "Où sont les cabines d'essayage ?"],
    [0, "Şurada, sağda. Ben de bu ceketi deneyeceğim.", "Là-bas, à droite. Moi, je vais essayer cette veste."],
    [1, "Nasıl oldum?", "Alors, ça me va ?"],
    [0, "Harika! Kesinlikle almalısın.", "Super ! Tu dois absolument la prendre."],
    [1, "Tamam, alıyorum. Ama başka bir şey almıyorum!", "D'accord, je la prends. Mais je n'achète rien d'autre !"]
  ]),
  S("Acheter des chaussures", "Ayakkabı almak", "👟", "magasin", ["#fb8500", "#ffe8d6"], ["vendeur", "camille"], "nisantasi/champs", [
    [1, "Merhaba, bu spor ayakkabının otuz sekiz numarası var mı?", "Bonjour, vous avez ces baskets en trente-huit ?"],
    [0, "Bakayım... Evet, beyaz ve siyah var.", "Je regarde… Oui, il y a en blanc et en noir."],
    [1, "Beyazı deneyebilir miyim?", "Je peux essayer les blanches ?"],
    [0, "Buyurun. Nasıl, rahat mı?", "Tenez. Alors, elles sont confortables ?"],
    [1, "Biraz dar. Bir büyük numara var mı?", "Un peu serrées. Vous avez la pointure au-dessus ?"],
    [0, "Otuz dokuz numara, buyurun.", "Du trente-neuf, voilà."],
    [1, "Bu tam oldu. Bunları alıyorum.", "Celles-ci sont parfaites. Je les prends."],
    [0, "Güle güle giyin!", "Portez-les bien !"]
  ]),
  S("Chez le fleuriste", "Çiçekçide", "💐", "marche", ["#ff8fab", "#ffe5ec"], ["fleuriste", "kemal"], "kadikoy/montmartre", [
    [1, "Merhaba, eşim için çiçek almak istiyorum.", "Bonjour, je voudrais acheter des fleurs pour ma femme."],
    [0, "Özel bir gün mü?", "C'est pour une occasion spéciale ?"],
    [1, "Evet, evlilik yıl dönümümüz.", "Oui, c'est notre anniversaire de mariage."],
    [0, "O zaman kırmızı güller olsun mu?", "Alors, des roses rouges ?"],
    [1, "Güzel fikir. Biraz da beyaz lale ekleyin.", "Bonne idée. Ajoutez aussi quelques tulipes blanches."],
    [0, "Kart yazmak ister misiniz?", "Vous voulez écrire une carte ?"],
    [1, "Evet: \"Seni seviyorum.\"", "Oui : « Je t'aime. »"],
    [0, "Çok romantik! Eşiniz çok mutlu olacak.", "Très romantique ! Votre femme sera très heureuse."]
  ]),
  S("Chez le poissonnier", "Balıkçıda", "🐟", "marche", ["#023e8a", "#90e0ef"], ["poisson", "sophie"], "besiktas/bastille", [
    [0, "Taze balık! Bugün sabah tutuldu!", "Poisson frais ! Pêché ce matin !"],
    [1, "Hangi balık daha iyi?", "Quel poisson est le meilleur ?"],
    [0, "Levrek ve çipura çok taze. Hamsi de var.", "Le bar et la dorade sont très frais. Il y a aussi des anchois."],
    [1, "İki çipura alayım.", "Je vais prendre deux dorades."],
    [0, "Temizleyeyim mi?", "Je vous les vide ?"],
    [1, "Evet, lütfen. Nasıl pişireyim?", "Oui, s'il vous plaît. Comment je les cuisine ?"],
    [0, "Izgarada, biraz limon ve zeytinyağıyla.", "Au grill, avec un peu de citron et d'huile d'olive."],
    [1, "Teşekkürler, akşama hazırım!", "Merci, je suis prête pour ce soir !"]
  ]),
  S("L'épicerie du quartier", "Bakkalda", "🥫", "magasin", ["#bc6c25", "#fefae0"], ["hasan", "camille"], "balat/belleville", [
    [0, "Hoş geldin kızım! Ne lazım?", "Bienvenue ma fille ! Qu'est-ce qu'il te faut ?"],
    [1, "Bir ekmek, bir litre süt ve şeker lütfen.", "Un pain, un litre de lait et du sucre, s'il vous plaît."],
    [0, "Şeker bitti, maalesef. Yarın gelir.", "Il n'y a plus de sucre, malheureusement. Il arrive demain."],
    [1, "Sorun değil. Bir de su alayım.", "Ce n'est pas grave. Je vais aussi prendre de l'eau."],
    [0, "Küçük mü, büyük mü?", "Petite ou grande bouteille ?"],
    [1, "Büyük. Bu mahallede yeniyim.", "Grande. Je suis nouvelle dans le quartier."],
    [0, "Hoş geldin! Bir şey olursa bana sor, herkesi tanırım.", "Bienvenue ! Si besoin, demande-moi, je connais tout le monde."],
    [1, "Çok teşekkürler, iyi akşamlar!", "Merci beaucoup, bonne soirée !"]
  ]),
  S("À la laverie", "Çamaşırhanede", "🧺", "magasin", ["#48cae4", "#e0fbfc"], ["can", "ines"], "kadikoy/latin", [
    [0, "Affedersin, bu makine nasıl çalışıyor?", "Excuse-moi, comment marche cette machine ?"],
    [1, "Önce jetonu al, sonra programı seç.", "D'abord, prends un jeton, puis choisis le programme."],
    [0, "Deterjan koymam lazım mı?", "Je dois mettre de la lessive ?"],
    [1, "Evet, şu küçük bölmeye koy.", "Oui, mets-la dans ce petit compartiment."],
    [0, "Kırk derece yeterli mi?", "Quarante degrés, ça suffit ?"],
    [1, "Renkliler için evet. Beyazlar için altmış.", "Pour les couleurs, oui. Pour le blanc, soixante."],
    [0, "Ne kadar sürüyor?", "Ça dure combien de temps ?"],
    [1, "Kırk beş dakika. Sonra kurutma makinesi.", "Quarante-cinq minutes. Ensuite, le sèche-linge."]
  ]),

  // ===================== Sorties et loisirs =====================
  S("Réserver une table", "Masa ayırtmak", "📞", "restaurant", ["#9b2226", "#fae1dd"], ["serveur", "selin"], "ortakoy/marais", [
    [0, "Alo, iyi akşamlar, buyurun.", "Allô, bonsoir, je vous écoute."],
    [1, "Merhaba, cumartesi akşamı için masa ayırtmak istiyorum.", "Bonjour, je voudrais réserver une table pour samedi soir."],
    [0, "Kaç kişi olacaksınız?", "Vous serez combien ?"],
    [1, "Dört kişi. Saat sekizde.", "Quatre personnes. À vingt heures."],
    [0, "İçeride mi, terasta mı?", "À l'intérieur ou en terrasse ?"],
    [1, "Terasta, deniz manzaralı olursa çok iyi olur.", "En terrasse ; avec vue sur l'eau, ce serait parfait."],
    [0, "Tamam. Hangi isme?", "D'accord. À quel nom ?"],
    [1, "Selin Kaya. Teşekkürler!", "Selin Kaya. Merci !"]
  ]),
  S("Commander une pizza", "Pizza siparişi", "🍕", "restaurant", ["#e63946", "#f1faee"], ["serveur", "hugo"], "taksim/bastille", [
    [0, "Hoş geldiniz! Ne alırsınız?", "Bienvenue ! Qu'est-ce que vous prenez ?"],
    [1, "Bir büyük karışık pizza lütfen.", "Une grande pizza mixte, s'il vous plaît."],
    [0, "Ekstra peynir ister misiniz?", "Vous voulez un supplément fromage ?"],
    [1, "Evet, ama mantar olmasın.", "Oui, mais sans champignons."],
    [0, "İçecek olarak ne alırsınız?", "Et comme boisson ?"],
    [1, "Bir ayran lütfen.", "Un ayran, s'il vous plaît."],
    [0, "Burada mı yiyeceksiniz, paket mi?", "Sur place ou à emporter ?"],
    [1, "Paket olsun. Ne kadar sürer?", "À emporter. Ça prend combien de temps ?"],
    [0, "On beş dakika.", "Quinze minutes."]
  ]),
  S("Au cinéma", "Sinemada", "🎬", "rue", ["#14213d", "#fca311"], ["deniz", "thomas"], "taksim/champs", [
    [0, "Hangi filmi izleyelim?", "Quel film on regarde ?"],
    [1, "Bir komedi var, bir de korku filmi.", "Il y a une comédie et un film d'horreur."],
    [0, "Korku filmi olmaz, çok korkarım!", "Pas de film d'horreur, j'ai trop peur !"],
    [1, "Tamam, komedi olsun. Seans saat kaçta?", "D'accord, la comédie. La séance est à quelle heure ?"],
    [0, "Dokuzda. Altyazılı mı, dublajlı mı?", "À vingt et une heures. En version originale ou doublée ?"],
    [1, "Altyazılı. Dil öğrenmek için daha iyi.", "En version sous-titrée. C'est mieux pour apprendre la langue."],
    [0, "Patlamış mısır da alalım!", "Prenons aussi du pop-corn !"],
    [1, "Büyük boy, ikimiz için.", "Un grand, pour nous deux."]
  ]),
  S("Un concert ce soir", "Konser", "🎸", "rue", ["#7209b7", "#f72585"], ["emre", "julie"], "taksim/bastille", [
    [0, "Bu akşam bir konser var, gelmek ister misin?", "Il y a un concert ce soir, tu veux venir ?"],
    [1, "Hangi grup?", "Quel groupe ?"],
    [0, "Bir rock grubu. Çok iyi çalıyorlar.", "Un groupe de rock. Ils jouent très bien."],
    [1, "Biletler pahalı mı?", "Les billets sont chers ?"],
    [0, "Hayır, öğrencilere indirim var.", "Non, il y a une réduction pour les étudiants."],
    [1, "Saat kaçta başlıyor?", "Ça commence à quelle heure ?"],
    [0, "On buçukta. Önce yemek yiyelim mi?", "À vingt-deux heures trente. On mange avant ?"],
    [1, "Olur! Dokuzda kapıda buluşalım.", "D'accord ! Rendez-vous à vingt et une heures devant l'entrée."]
  ]),
  S("Premier rendez-vous", "İlk buluşma", "💕", "cafe", ["#ff4d6d", "#ffccd5"], ["can", "camille"], "ortakoy/canal", [
    [0, "Merhaba! Seni beklettim mi?", "Salut ! Je t'ai fait attendre ?"],
    [1, "Hayır, ben de yeni geldim.", "Non, je viens d'arriver aussi."],
    [0, "Çok güzel görünüyorsun.", "Tu es très jolie."],
    [1, "Teşekkürler, sen de çok şıksın.", "Merci, tu es très élégant aussi."],
    [0, "Neler yapmayı seversin?", "Qu'est-ce que tu aimes faire ?"],
    [1, "Seyahat etmeyi, resim yapmayı ve dans etmeyi.", "Voyager, peindre et danser."],
    [0, "Ben de seyahati çok severim. Bir gün birlikte gidelim mi?", "Moi aussi, j'adore voyager. On partira ensemble un jour ?"],
    [1, "Belki... Önce bir kahve içelim!", "Peut-être… D'abord, buvons un café !"]
  ]),
  S("Croiser un ami", "Tesadüf", "👋", "rue", ["#06d6a0", "#e0fbfc"], ["burak", "hugo"], "taksim/marais", [
    [0, "Hugo? Sen misin? İnanamıyorum!", "Hugo ? C'est toi ? Je n'arrive pas à y croire !"],
    [1, "Burak! Ne tesadüf! Nasılsın?", "Burak ! Quelle coïncidence ! Comment vas-tu ?"],
    [0, "İyiyim, sen? Yıllardır görüşmedik!", "Bien, et toi ? On ne s'est pas vus depuis des années !"],
    [1, "Evet, beş yıl oldu. Şimdi burada mı yaşıyorsun?", "Oui, ça fait cinq ans. Tu habites ici maintenant ?"],
    [0, "Evet, iki yıldır. Burada çalışıyorum.", "Oui, depuis deux ans. Je travaille ici."],
    [1, "Ne güzel! Numaranı alabilir miyim?", "Super ! Je peux avoir ton numéro ?"],
    [0, "Tabii, telefonunu ver, yazayım.", "Bien sûr, donne-moi ton téléphone, je l'écris."],
    [1, "Bu hafta sonu bir şeyler yapalım!", "Faisons quelque chose ce week-end !"]
  ]),
  S("Parler de sa famille", "Ailemiz", "👨‍👩‍👧", "parc", ["#43aa8b", "#f9c74f"], ["ayse", "sophie"], "sultanahmet/eiffel", [
    [1, "Ayşe, kardeşin var mı?", "Ayşe, tu as des frères et sœurs ?"],
    [0, "Evet, bir ağabeyim ve bir kız kardeşim var.", "Oui, j'ai un grand frère et une petite sœur."],
    [1, "Ne iş yapıyorlar?", "Qu'est-ce qu'ils font comme travail ?"],
    [0, "Ağabeyim mühendis, kız kardeşim hâlâ öğrenci.", "Mon grand frère est ingénieur, ma petite sœur est encore étudiante."],
    [1, "Annenle baban nerede yaşıyor?", "Où habitent tes parents ?"],
    [0, "İzmir'de. Babam emekli, annem öğretmen.", "À Izmir. Mon père est retraité, ma mère est enseignante."],
    [1, "Ben tek çocuğum ama çok kuzenim var.", "Moi, je suis fille unique, mais j'ai beaucoup de cousins."],
    [0, "Büyük aile çok güzel, bayramlarda hep beraberiz.", "C'est bien une grande famille ; pendant les fêtes, on est toujours ensemble."]
  ]),
  S("Les projets du week-end", "Hafta sonu planı", "📅", "cafe", ["#4361ee", "#bde0fe"], ["selin", "karim"], "kadikoy/marais", [
    [0, "Hafta sonu ne yapıyorsun?", "Qu'est-ce que tu fais ce week-end ?"],
    [1, "Cumartesi müzeye gideceğim. Pazar henüz belli değil.", "Samedi, je vais au musée. Dimanche, je ne sais pas encore."],
    [0, "Pazar günü kahvaltıya gidelim mi?", "On va bruncher dimanche ?"],
    [1, "Harika fikir! Nerede?", "Super idée ! Où ça ?"],
    [0, "Sahilde güzel bir yer biliyorum.", "Je connais un bel endroit au bord de l'eau."],
    [1, "Saat kaçta?", "À quelle heure ?"],
    [0, "On birde, çok erken olmasın.", "À onze heures, pas trop tôt."],
    [1, "Mükemmel. Pazar görüşürüz!", "Parfait. À dimanche !"]
  ]),
  S("Pique-nique", "Piknik", "🧺", "parc", ["#80b918", "#eeef20"], ["elif", "thomas"], "sariyer/eiffel", [
    [0, "Burası piknik için harika bir yer!", "C'est un endroit parfait pour pique-niquer !"],
    [1, "Örtüyü şu ağacın altına serelim.", "Étalons la nappe sous cet arbre."],
    [0, "Ne getirdin?", "Qu'est-ce que tu as apporté ?"],
    [1, "Sandviç, meyve ve limonata.", "Des sandwichs, des fruits et de la limonade."],
    [0, "Ben de börek ve kurabiye yaptım.", "Moi, j'ai fait du börek et des biscuits."],
    [1, "Hava çok güzel, ne güneşli bir gün!", "Il fait très beau, quelle journée ensoleillée !"],
    [0, "Yemekten sonra yürüyüş yapalım mı?", "On se promène après le repas ?"],
    [1, "Olur, ama önce biraz dinlenelim.", "D'accord, mais d'abord reposons-nous un peu."]
  ]),
  S("Promener le chien", "Köpek gezdirmek", "🐕", "parc", ["#52796f", "#cad2c5"], ["kemal", "julie"], "kadikoy/canal", [
    [1, "Ne tatlı bir köpek! Sevebilir miyim?", "Quel chien adorable ! Je peux le caresser ?"],
    [0, "Tabii, çok uysaldır. Adı Karabaş.", "Bien sûr, il est très gentil. Il s'appelle Karabaş."],
    [1, "Kaç yaşında?", "Quel âge a-t-il ?"],
    [0, "Dört yaşında. Her sabah burada yürüyoruz.", "Quatre ans. On se promène ici tous les matins."],
    [1, "Benim de bir köpeğim var ama evde kaldı.", "Moi aussi j'ai un chien, mais il est resté à la maison."],
    [0, "Bir dahaki sefere getirin, birlikte oynasınlar!", "Amenez-le la prochaine fois, ils joueront ensemble !"],
    [1, "Çok iyi olur. Yarın sabah?", "Ce serait super. Demain matin ?"],
    [0, "Anlaştık, saat yedide buradayız.", "Ça marche, on est là à sept heures."]
  ]),
  S("Faire du jogging", "Koşu", "🏃", "parc", ["#38b000", "#ccff33"], ["coach", "zeynep"], "sariyer/latin", [
    [0, "Günaydın! Isınma hareketlerini yaptın mı?", "Bonjour ! Tu as fait tes échauffements ?"],
    [1, "Evet, hazırım. Bugün kaç kilometre koşacağız?", "Oui, je suis prête. On court combien de kilomètres aujourd'hui ?"],
    [0, "Beş kilometre, yavaş tempoda.", "Cinq kilomètres, à un rythme lent."],
    [1, "Geçen hafta üç kilometrede çok yoruldum.", "La semaine dernière, j'étais très fatiguée au bout de trois kilomètres."],
    [0, "Normal. Nefesine dikkat et, burnundan al.", "C'est normal. Fais attention à ta respiration, inspire par le nez."],
    [1, "Su içebilir miyim?", "Je peux boire de l'eau ?"],
    [0, "Tabii, ama az az iç.", "Bien sûr, mais bois par petites gorgées."],
    [1, "Bitti! Kendimi çok iyi hissediyorum!", "Terminé ! Je me sens très bien !"]
  ]),
  S("La salle de sport", "Spor salonunda", "🏋️", "bureau", ["#ffbe0b", "#fb5607"], ["coach", "ines"], "levent/montparnasse", [
    [1, "Merhaba, spor salonuna üye olmak istiyorum.", "Bonjour, je voudrais m'inscrire à la salle de sport."],
    [0, "Hoş geldiniz! Aylık mı, yıllık mı?", "Bienvenue ! Abonnement mensuel ou annuel ?"],
    [1, "Önce aylık deneyeyim.", "Je vais d'abord essayer au mois."],
    [0, "Grup derslerimiz de var: yoga, pilates, boks.", "Nous avons aussi des cours collectifs : yoga, pilates, boxe."],
    [1, "Yoga ne zaman?", "Le yoga, c'est quand ?"],
    [0, "Salı ve perşembe akşamları saat yedide.", "Le mardi et le jeudi soir à dix-neuf heures."],
    [1, "Harika. Bugün başlayabilir miyim?", "Super. Je peux commencer aujourd'hui ?"],
    [0, "Tabii! Önce size salonu gezdireyim.", "Bien sûr ! Je vais d'abord vous faire visiter la salle."]
  ]),
  S("Prendre une photo", "Fotoğraf çekmek", "📸", "rue", ["#00b4d8", "#caf0f8"], ["pierre", "ayse"], "galata/eiffel", [
    [0, "Affedersiniz, fotoğrafımızı çeker misiniz?", "Excusez-moi, vous pouvez nous prendre en photo ?"],
    [1, "Tabii! Hangi tuşa basayım?", "Bien sûr ! Sur quel bouton j'appuie ?"],
    [0, "Ortadaki büyük tuşa.", "Sur le gros bouton au milieu."],
    [1, "Biraz sola gelin... Tamam. Gülümseyin!", "Décalez-vous un peu à gauche… Voilà. Souriez !"],
    [0, "Bir tane daha çeker misiniz? Arkadaki kuleyle.", "Vous pouvez en prendre une autre ? Avec la tour derrière."],
    [1, "Tabii. Bakın, güzel oldu mu?", "Bien sûr. Regardez, elle est réussie ?"],
    [0, "Mükemmel, çok teşekkürler!", "Parfait, merci beaucoup !"],
    [1, "Rica ederim, iyi geziler!", "Je vous en prie, bonne visite !"]
  ]),
  S("Au mariage", "Düğünde", "💍", "parc", ["#ffafcc", "#fff0f3"], ["fatma", "pierre"], "sariyer/stgermain", [
    [0, "Hoş geldiniz! Gelin ve damat çok mutlu.", "Bienvenue ! Les mariés sont très heureux."],
    [1, "Tebrik ederim! Mutluluklar dilerim.", "Félicitations ! Je leur souhaite beaucoup de bonheur."],
    [0, "Siz damadın nesi oluyorsunuz?", "Vous êtes quoi pour le marié ?"],
    [1, "İş arkadaşıyım. Çok güzel bir düğün!", "Je suis son collègue. C'est un très beau mariage !"],
    [0, "Birazdan halay başlayacak, siz de katılın!", "Le halay va bientôt commencer, joignez-vous à nous !"],
    [1, "Halay nedir?", "C'est quoi, le halay ?"],
    [0, "Geleneksel bir dans. El ele tutuşup dans ediyoruz.", "Une danse traditionnelle. On danse en se tenant la main."],
    [1, "Çok eğlenceli görünüyor, hadi gidelim!", "Ça a l'air très amusant, allons-y !"]
  ]),
  S("Échange linguistique", "Dil değişimi", "🗣️", "cafe", ["#3a86ff", "#ffbe0b"], ["deniz", "hugo"], "galata/latin", [
    [0, "Merhaba Hugo! Bugün önce Türkçe konuşalım mı?", "Salut Hugo ! Aujourd'hui, on parle d'abord turc ?"],
    [1, "Tamam. Ama yavaş konuş lütfen.", "D'accord. Mais parle lentement, s'il te plaît."],
    [0, "Dün ne yaptın?", "Qu'est-ce que tu as fait hier ?"],
    [1, "Dün... arkadaşlarımla futbol oynadım.", "Hier… j'ai joué au foot avec mes amis."],
    [0, "Çok iyi! Telaffuzun gelişiyor.", "Très bien ! Ta prononciation s'améliore."],
    [1, "Teşekkürler. \"Ğ\" harfi hâlâ zor.", "Merci. La lettre « ğ » est encore difficile."],
    [0, "Merak etme, zamanla olur. Şimdi Fransızca!", "Ne t'inquiète pas, ça viendra avec le temps. Maintenant, en français !"],
    [1, "Tamam! Haftaya yine buluşalım mı?", "D'accord ! On se retrouve la semaine prochaine ?"]
  ]),

  // ===================== Études et travail =====================
  S("À l'université", "Üniversitede", "🎓", "classe", ["#5f0f40", "#fb8b24"], ["can", "julie"], "besiktas/latin", [
    [1, "Merhaba, burada yeni misin?", "Salut, tu es nouveau ici ?"],
    [0, "Evet, Erasmus öğrencisiyim. Bugün ilk günüm.", "Oui, je suis étudiant Erasmus. C'est mon premier jour."],
    [1, "Hangi bölümdesin?", "Tu es dans quel département ?"],
    [0, "Mimarlık. Sen?", "Architecture. Et toi ?"],
    [1, "Ben tarih okuyorum. Kütüphane nerede biliyor musun?", "Moi, j'étudie l'histoire. Tu sais où est la bibliothèque ?"],
    [0, "Hayır, bilmiyorum.", "Non, je ne sais pas."],
    [1, "Gel, birlikte gidelim. Sonra kantinde çay içeriz.", "Viens, allons-y ensemble. Après, on boira un thé à la cafétéria."],
    [0, "Çok iyisin, teşekkürler!", "Tu es super, merci !"]
  ]),
  S("L'examen", "Sınav", "📝", "classe", ["#003566", "#ffc300"], ["prof", "emre"], "besiktas/latin", [
    [0, "Telefonlarınızı kapatın lütfen. Sınav başlıyor.", "Éteignez vos téléphones, s'il vous plaît. L'examen commence."],
    [1, "Hocam, kaç dakika sürecek?", "Madame, combien de temps dure-t-il ?"],
    [0, "Doksan dakika. Sözlük kullanmak yasak.", "Quatre-vingt-dix minutes. Le dictionnaire est interdit."],
    [1, "Kurşun kalem kullanabilir miyiz?", "On peut utiliser un crayon à papier ?"],
    [0, "Hayır, sadece tükenmez kalem.", "Non, seulement un stylo à bille."],
    [1, "Bir sorum var: üçüncü soruyu anlamadım.", "J'ai une question : je n'ai pas compris la troisième question."],
    [0, "Dikkatlice tekrar oku. Cevap metinde.", "Relis attentivement. La réponse est dans le texte."],
    [1, "Tamam, teşekkürler.", "D'accord, merci."]
  ]),
  S("À la bibliothèque", "Kütüphanede", "📚", "classe", ["#6d597a", "#e5e5e5"], ["biblio", "selin"], "eminonu/latin", [
    [1, "Merhaba, üye olmak istiyorum.", "Bonjour, je voudrais m'inscrire."],
    [0, "Kimliğinizi alabilir miyim? Üyelik ücretsiz.", "Je peux avoir votre pièce d'identité ? L'inscription est gratuite."],
    [1, "Kaç kitap alabilirim?", "Je peux emprunter combien de livres ?"],
    [0, "Aynı anda beş kitap, üç haftalığına.", "Cinq livres à la fois, pour trois semaines."],
    [1, "Türk edebiyatı rafı nerede?", "Où est le rayon littérature turque ?"],
    [0, "İkinci katta. Lütfen sessiz olun.", "Au deuxième étage. Soyez silencieuse, s'il vous plaît."],
    [1, "İnternet de var mı?", "Il y a internet aussi ?"],
    [0, "Evet, şifre kartınızın arkasında.", "Oui, le mot de passe est au dos de votre carte."]
  ]),
  S("Réunion des parents", "Veli toplantısı", "🏫", "classe", ["#588157", "#dad7cd"], ["prof", "mehmet"], "uskudar/montparnasse", [
    [0, "Hoş geldiniz. Oğlunuz çok çalışkan bir öğrenci.", "Bienvenue. Votre fils est un élève très travailleur."],
    [1, "Sevindim. Hangi derste zorlanıyor?", "J'en suis ravi. Dans quelle matière a-t-il des difficultés ?"],
    [0, "Matematikte biraz zorlanıyor.", "Il a un peu de mal en mathématiques."],
    [1, "Evde ona nasıl yardım edebilirim?", "Comment puis-je l'aider à la maison ?"],
    [0, "Her akşam yirmi dakika alıştırma yapsın.", "Qu'il fasse vingt minutes d'exercices chaque soir."],
    [1, "Arkadaşlarıyla arası nasıl?", "Comment ça se passe avec ses camarades ?"],
    [0, "Çok iyi, herkes onu seviyor.", "Très bien, tout le monde l'aime."],
    [1, "Teşekkür ederim, çok rahatladım.", "Merci, me voilà rassuré."]
  ]),
  S("Parler de son travail", "Meslekler", "👩‍💼", "cafe", ["#264653", "#e9c46a"], ["zeynep", "karim"], "levent/defense", [
    [1, "Zeynep, ne iş yapıyorsun?", "Zeynep, qu'est-ce que tu fais comme travail ?"],
    [0, "Avukatım. Bir hukuk bürosunda çalışıyorum.", "Je suis avocate. Je travaille dans un cabinet d'avocats."],
    [1, "Zor bir iş mi?", "C'est un travail difficile ?"],
    [0, "Bazen çok yoğun ama seviyorum. Sen?", "Parfois très chargé, mais j'aime ça. Et toi ?"],
    [1, "Ben hemşireyim. Gece nöbetleri yorucu.", "Je suis infirmier. Les gardes de nuit sont fatigantes."],
    [0, "Kaç saat çalışıyorsun?", "Tu travailles combien d'heures ?"],
    [1, "Haftada kırk saat. Ama hastalara yardım etmek güzel.", "Quarante heures par semaine. Mais c'est beau d'aider les patients."],
    [0, "Çok önemli bir meslek, saygı duyuyorum.", "C'est un métier très important, je respecte ça."]
  ]),
  S("Réunion de travail", "Toplantı", "📊", "bureau", ["#1d3557", "#a8dadc"], ["chef", "selin"], "levent/defense", [
    [0, "Herkese günaydın. Toplantıya başlayalım.", "Bonjour à tous. Commençons la réunion."],
    [1, "Satış rakamlarını hazırladım.", "J'ai préparé les chiffres des ventes."],
    [0, "Harika. Bu ay nasıl geçti?", "Super. Comment s'est passé ce mois-ci ?"],
    [1, "Satışlar yüzde on arttı.", "Les ventes ont augmenté de dix pour cent."],
    [0, "Tebrikler! Yeni projede ne durumdayız?", "Félicitations ! Où en est le nouveau projet ?"],
    [1, "Biraz gecikme var. İki hafta daha lazım.", "Il y a un peu de retard. Il faut deux semaines de plus."],
    [0, "Tamam, ama son tarih ayın sonu.", "D'accord, mais la date limite est la fin du mois."],
    [1, "Anladım, yetiştireceğiz.", "Compris, nous serons dans les temps."]
  ]),
  S("Problème d'ordinateur", "Bilgisayar arızası", "💻", "bureau", ["#4cc9f0", "#e0fbfc"], ["technicien", "julie"], "levent/defense", [
    [1, "Bilgisayarım açılmıyor, yardım eder misiniz?", "Mon ordinateur ne s'allume pas, vous pouvez m'aider ?"],
    [0, "Tabii. Şarj kablosu takılı mı?", "Bien sûr. Le câble est branché ?"],
    [1, "Evet, takılı. Dün akşam çalışıyordu.", "Oui, il est branché. Il marchait hier soir."],
    [0, "Güç tuşuna on saniye basılı tutun.", "Maintenez le bouton d'alimentation appuyé dix secondes."],
    [1, "Tamam... Açıldı! Ama çok yavaş.", "D'accord… Il s'allume ! Mais il est très lent."],
    [0, "Güncelleme yapıyor. Biraz bekleyin.", "Il fait une mise à jour. Attendez un peu."],
    [1, "Dosyalarım kayboldu mu?", "Est-ce que j'ai perdu mes fichiers ?"],
    [0, "Hayır, hepsi bulutta kayıtlı. Merak etmeyin.", "Non, tout est sauvegardé dans le cloud. Ne vous inquiétez pas."]
  ]),
  S("Demander des congés", "İzin istemek", "🏖️", "bureau", ["#ffb703", "#8ecae6"], ["chef", "emre"], "levent/defense", [
    [1, "Müsait misiniz? Bir şey sormak istiyorum.", "Vous êtes disponible ? Je voudrais vous demander quelque chose."],
    [0, "Tabii, otur. Ne oldu?", "Bien sûr, assieds-toi. Qu'y a-t-il ?"],
    [1, "Gelecek ay iki hafta izin almak istiyorum.", "Je voudrais prendre deux semaines de congé le mois prochain."],
    [0, "Hangi tarihlerde?", "À quelles dates ?"],
    [1, "On beşinden otuzuna kadar.", "Du quinze au trente."],
    [0, "O tarihlerde büyük bir proje var...", "Il y a un gros projet à ces dates-là…"],
    [1, "İşlerimi önceden bitiririm, söz.", "Je finirai mon travail avant, c'est promis."],
    [0, "Tamam, o zaman onaylıyorum. İyi tatiller!", "Bon, alors j'accepte. Bonnes vacances !"]
  ]),

  // ===================== Banque, police, démarches =====================
  S("Carte bloquée", "Kart bloke oldu", "💳", "banque", ["#003049", "#669bbc"], ["banquier", "hugo"], "taksim/montparnasse", [
    [1, "Merhaba, kartım ATM'de kaldı.", "Bonjour, ma carte est restée bloquée dans le distributeur."],
    [0, "Geçmiş olsun. Şifreyi üç kez yanlış mı girdiniz?", "Désolé pour vous. Vous avez tapé le mauvais code trois fois ?"],
    [1, "Evet, maalesef. Şifremi unuttum.", "Oui, malheureusement. J'ai oublié mon code."],
    [0, "Kimliğinizi görebilir miyim?", "Je peux voir votre pièce d'identité ?"],
    [1, "Buyurun.", "Tenez."],
    [0, "Size yeni bir kart çıkaracağız. Bir hafta sürer.", "Nous allons vous faire une nouvelle carte. Ça prend une semaine."],
    [1, "Bu arada nasıl para çekerim?", "Et en attendant, comment je retire de l'argent ?"],
    [0, "Gişeden kimliğinizle çekebilirsiniz.", "Vous pouvez retirer au guichet avec votre pièce d'identité."]
  ]),
  S("Portefeuille perdu", "Cüzdanımı kaybettim", "👮", "banque", ["#14213d", "#e5e5e5"], ["policier", "camille"], "eminonu/louvre", [
    [1, "Merhaba, cüzdanımı kaybettim. Galiba çalındı.", "Bonjour, j'ai perdu mon portefeuille. Je crois qu'on me l'a volé."],
    [0, "Ne zaman ve nerede oldu?", "Quand et où est-ce arrivé ?"],
    [1, "Bir saat önce, kalabalık bir tramvayda.", "Il y a une heure, dans un tramway bondé."],
    [0, "İçinde neler vardı?", "Qu'est-ce qu'il y avait dedans ?"],
    [1, "Kimliğim, kredi kartım ve biraz para.", "Ma carte d'identité, ma carte bancaire et un peu d'argent."],
    [0, "Önce bankanızı arayıp kartı iptal ettirin.", "D'abord, appelez votre banque pour faire opposition sur la carte."],
    [1, "Tamam. Tutanak alabilir miyim?", "D'accord. Je peux avoir une déclaration de perte ?"],
    [0, "Evet, şu formu doldurun lütfen.", "Oui, remplissez ce formulaire, s'il vous plaît."]
  ]),
  S("À l'office de tourisme", "Turizm danışma", "ℹ️", "banque", ["#2a9d8f", "#e9f5db"], ["agent", "pierre"], "sultanahmet/louvre", [
    [1, "Merhaba, şehir haritası alabilir miyim?", "Bonjour, je peux avoir un plan de la ville ?"],
    [0, "Tabii, buyurun. Ücretsiz.", "Bien sûr, tenez. C'est gratuit."],
    [1, "İki günüm var. Neleri görmeliyim?", "J'ai deux jours. Qu'est-ce que je dois voir ?"],
    [0, "İlk gün tarihi yarımadayı gezin, ikinci gün bir tekne turu yapın.", "Le premier jour, visitez la vieille ville ; le second, faites un tour en bateau."],
    [1, "Müze kartı var mı?", "Il existe un pass musées ?"],
    [0, "Evet, birçok müzeye girebilirsiniz.", "Oui, il permet d'entrer dans de nombreux musées."],
    [1, "Akşam için iyi bir restoran önerir misiniz?", "Vous me conseillez un bon restaurant pour ce soir ?"],
    [0, "Haritada işaretleyeyim. Burası çok meşhur.", "Je vous le marque sur le plan. Celui-ci est très connu."]
  ]),

  // ===================== Hôtels et voyages =====================
  S("Problème dans la chambre", "Odada sorun var", "🛏️", "hotel", ["#6d6875", "#ffcdb2"], ["accueil", "kemal"], "sultanahmet/louvre", [
    [1, "İyi akşamlar, odamda klima çalışmıyor.", "Bonsoir, la climatisation ne marche pas dans ma chambre."],
    [0, "Çok özür dilerim. Oda numaranız kaç?", "Je suis vraiment désolée. Quel est votre numéro de chambre ?"],
    [1, "Üç yüz on iki. Bir de duşta sıcak su yok.", "Trois cent douze. Et il n'y a pas d'eau chaude dans la douche."],
    [0, "Hemen bir teknisyen gönderiyorum.", "J'envoie tout de suite un technicien."],
    [1, "Bu gece çok yorgunum, başka oda var mı?", "Ce soir, je suis très fatigué ; vous avez une autre chambre ?"],
    [0, "Evet, size deniz manzaralı bir oda verebilirim.", "Oui, je peux vous donner une chambre avec vue sur la mer."],
    [1, "Harika, çok teşekkürler.", "Super, merci beaucoup."],
    [0, "Rahatsızlık için kahvaltı bizden.", "Pour la gêne occasionnée, le petit-déjeuner est offert."]
  ]),
  S("Quitter l'hôtel", "Otelden çıkış", "🧳", "hotel", ["#457b9d", "#f1faee"], ["accueil", "sophie"], "galata/montmartre", [
    [1, "Günaydın, çıkış yapmak istiyorum.", "Bonjour, je voudrais régler ma note et partir."],
    [0, "Tabii. Konaklamanız nasıldı?", "Bien sûr. Votre séjour s'est bien passé ?"],
    [1, "Çok güzeldi, personel çok nazikti.", "Très bien, le personnel était très aimable."],
    [0, "Minibardan bir şey kullandınız mı?", "Avez-vous pris quelque chose dans le minibar ?"],
    [1, "Sadece iki su.", "Seulement deux bouteilles d'eau."],
    [0, "Tamam. Bavullarınızı burada bırakabilirsiniz.", "D'accord. Vous pouvez laisser vos valises ici."],
    [1, "Süper, uçağım akşam. Bana taksi çağırır mısınız?", "Super, mon avion est ce soir. Vous pouvez m'appeler un taxi ?"],
    [0, "Tabii, saat beşte kapıda olur.", "Bien sûr, il sera devant la porte à dix-sept heures."]
  ]),
  S("À l'auberge de jeunesse", "Hostelde", "🎒", "hotel", ["#ff9f1c", "#cbf3f0"], ["burak", "julie"], "sultanahmet/belleville", [
    [0, "Selam! Bu ranza boş mu?", "Salut ! Ce lit est libre ?"],
    [1, "Evet, boş. Nereden geliyorsun?", "Oui, il est libre. Tu viens d'où ?"],
    [0, "Ankara'dan. Sen?", "D'Ankara. Et toi ?"],
    [1, "Lyon'dan. Üç aydır dünyayı geziyorum.", "De Lyon. Je voyage autour du monde depuis trois mois."],
    [0, "Vay! En sevdiğin yer neresiydi?", "Waouh ! Quel endroit as-tu préféré ?"],
    [1, "Kapadokya. Balon turu inanılmazdı.", "La Cappadoce. Le tour en montgolfière était incroyable."],
    [0, "Bu akşam diğer gezginlerle yemeğe çıkıyoruz, gel!", "Ce soir, on sort dîner avec les autres voyageurs, viens !"],
    [1, "Memnuniyetle!", "Avec plaisir !"]
  ]),
  S("Valise perdue", "Kayıp bavul", "🧳", "aeroport", ["#023047", "#8ecae6"], ["agent", "thomas"], "havalimani/cdg", [
    [1, "Merhaba, bavulum gelmedi.", "Bonjour, ma valise n'est pas arrivée."],
    [0, "Uçuş numaranız ve bagaj etiketiniz var mı?", "Vous avez votre numéro de vol et votre étiquette bagage ?"],
    [1, "Evet, işte. Lyon'dan geldim.", "Oui, les voici. J'arrive de Lyon."],
    [0, "Bavulunuz nasıl? Rengi, büyüklüğü?", "Comment est votre valise ? Couleur, taille ?"],
    [1, "Büyük, kırmızı, tekerlekli.", "Grande, rouge, à roulettes."],
    [0, "Sistemde görünüyor; aktarmada kalmış.", "Elle apparaît dans le système ; elle est restée à la correspondance."],
    [1, "Ne zaman gelir?", "Quand arrivera-t-elle ?"],
    [0, "Yarın otelinize teslim ederiz. Adresinizi yazın lütfen.", "Nous la livrerons demain à votre hôtel. Écrivez votre adresse, s'il vous plaît."]
  ]),
  S("Contrôle des passeports", "Pasaport kontrolü", "🛂", "aeroport", ["#3d5a80", "#e0fbfc"], ["policier", "camille"], "havalimani/cdg", [
    [0, "Pasaportunuz lütfen.", "Votre passeport, s'il vous plaît."],
    [1, "Buyurun.", "Voilà."],
    [0, "Ziyaretinizin amacı nedir?", "Quel est le but de votre visite ?"],
    [1, "Turizm. Tatil için geldim.", "Le tourisme. Je viens en vacances."],
    [0, "Ne kadar kalacaksınız?", "Combien de temps allez-vous rester ?"],
    [1, "On gün.", "Dix jours."],
    [0, "Nerede kalacaksınız?", "Où allez-vous loger ?"],
    [1, "Bir otelde. İşte rezervasyonum.", "Dans un hôtel. Voici ma réservation."],
    [0, "Teşekkürler. İyi tatiller!", "Merci. Bonnes vacances !"]
  ]),
  S("Louer une voiture", "Araba kiralamak", "🚗", "aeroport", ["#e76f51", "#f4a261"], ["agent", "kemal"], "havalimani/cdg", [
    [1, "Merhaba, bir araba kiralamak istiyorum.", "Bonjour, je voudrais louer une voiture."],
    [0, "Kaç günlüğüne?", "Pour combien de jours ?"],
    [1, "Bir hafta. Küçük ve otomatik vites olsun.", "Une semaine. Une petite, avec boîte automatique."],
    [0, "Ehliyetinizi görebilir miyim?", "Je peux voir votre permis de conduire ?"],
    [1, "Buyurun. Sigorta dahil mi?", "Tenez. L'assurance est comprise ?"],
    [0, "Temel sigorta dahil. Tam sigorta ister misiniz?", "L'assurance de base est comprise. Vous voulez l'assurance tous risques ?"],
    [1, "Evet, lütfen. Depoyu dolu mu teslim edeyim?", "Oui, s'il vous plaît. Je dois rendre le réservoir plein ?"],
    [0, "Evet, dolu alıp dolu bırakıyorsunuz.", "Oui, vous la prenez pleine et la rendez pleine."]
  ]),
  S("Taxi pour l'aéroport", "Havalimanına taksi", "🚕", "taxi", ["#ffd60a", "#ffc300"], ["chauffeur", "ines"], "havalimani/cdg", [
    [1, "Havalimanına gitmek istiyorum. Ne kadar sürer?", "Je veux aller à l'aéroport. Combien de temps faut-il ?"],
    [0, "Trafik yoksa kırk dakika.", "Quarante minutes s'il n'y a pas de bouchons."],
    [1, "Uçağım iki saat sonra. Yetişir miyiz?", "Mon avion est dans deux heures. On sera à l'heure ?"],
    [0, "Merak etmeyin, otoyoldan gideriz.", "Ne vous inquiétez pas, on va prendre l'autoroute."],
    [1, "Bagajı açar mısınız?", "Vous pouvez ouvrir le coffre ?"],
    [0, "Tabii, bavulu ben koyarım.", "Bien sûr, je mets la valise."],
    [1, "Hangi terminale gideceğim bilmiyorum.", "Je ne sais pas à quel terminal aller."],
    [0, "Biletinize bakalım... Dış hatlar, A kapısı.", "Regardons votre billet… Vols internationaux, porte A."]
  ]),

  // ===================== Transports =====================
  S("Le train est en retard", "Tren gecikti", "⏰", "gare", ["#3a0ca3", "#bde0fe"], ["guichet", "zeynep"], "eminonu/garelyon", [
    [1, "Affedersiniz, saat ondaki tren neden gelmedi?", "Excusez-moi, pourquoi le train de dix heures n'est-il pas arrivé ?"],
    [0, "Teknik bir arıza var. Kırk dakika gecikmeli.", "Il y a une panne technique. Il a quarante minutes de retard."],
    [1, "Olamaz! Bağlantı trenimi kaçıracağım.", "Ce n'est pas possible ! Je vais rater ma correspondance."],
    [0, "Biletinizi bir sonraki trene ücretsiz değiştirebilirim.", "Je peux échanger gratuitement votre billet pour le train suivant."],
    [1, "O tren saat kaçta?", "Ce train-là est à quelle heure ?"],
    [0, "On ikide, üçüncü perondan.", "À midi, sur le quai numéro trois."],
    [1, "Tamam, değiştirin lütfen.", "D'accord, changez-le, s'il vous plaît."],
    [0, "Buyurun, yeni biletiniz. Kusura bakmayın.", "Voici votre nouveau billet. Toutes nos excuses."]
  ]),
  S("Ticket de métro", "Metro bileti", "🚇", "gare", ["#118ab2", "#ef476f"], ["guichet", "hugo"], "taksim/louvre", [
    [1, "Merhaba, metro kartı nereden alabilirim?", "Bonjour, où est-ce que je peux acheter une carte de métro ?"],
    [0, "Şu makineden veya buradan.", "À cette machine ou ici."],
    [1, "Bir kart alıp içine para yüklemek istiyorum.", "Je voudrais acheter une carte et la recharger."],
    [0, "Kart ve yükleme, buyurun.", "La carte et la recharge, voilà."],
    [1, "Müzeye gitmek için hangi hat?", "Quelle ligne pour aller au musée ?"],
    [0, "Kırmızı hat, yön kuzey. Üç durak sonra inin.", "La ligne rouge, direction nord. Descendez trois arrêts plus loin."],
    [1, "Aktarma gerekiyor mu?", "Il faut changer ?"],
    [0, "Hayır, direkt gidiyor.", "Non, c'est direct."]
  ]),
  S("Le mauvais bus", "Yanlış otobüs", "🚌", "bus", ["#e85d04", "#ffba08"], ["chauffeur", "thomas"], "uskudar/montparnasse", [
    [1, "Affedersiniz, bu otobüs müzeye gidiyor mu?", "Excusez-moi, ce bus va au musée ?"],
    [0, "Hayır, ters yöne gidiyorsunuz.", "Non, vous allez dans le sens inverse."],
    [1, "Eyvah! Ne yapmalıyım?", "Oh non ! Qu'est-ce que je dois faire ?"],
    [0, "Bir sonraki durakta inin, karşıya geçin.", "Descendez au prochain arrêt et traversez la rue."],
    [1, "Hangi numaralı otobüse bineyim?", "Quel numéro de bus je dois prendre ?"],
    [0, "On beş numara. Her on dakikada bir geçer.", "Le numéro quinze. Il passe toutes les dix minutes."],
    [1, "Çok teşekkür ederim, çok naziksiniz.", "Merci beaucoup, vous êtes très aimable."],
    [0, "Rica ederim, iyi günler!", "Je vous en prie, bonne journée !"]
  ]),
  S("Vélo en libre-service", "Kiralık bisiklet", "🚲", "rue", ["#2b9348", "#aacc00"], ["elif", "karim"], "kadikoy/canal", [
    [0, "Bu bisikletleri nasıl kiralıyoruz?", "Comment on loue ces vélos ?"],
    [1, "Uygulamayı indir, sonra karekodu okut.", "Télécharge l'application, puis scanne le QR code."],
    [0, "Tamam... Ödeme kartla mı?", "D'accord… On paie par carte ?"],
    [1, "Evet, ilk yarım saat çok ucuz.", "Oui, la première demi-heure est très bon marché."],
    [0, "Kask var mı?", "Il y a un casque ?"],
    [1, "Hayır, ama bisiklet yolu çok güvenli.", "Non, mais la piste cyclable est très sûre."],
    [0, "Nereye bırakacağız?", "Où est-ce qu'on le rend ?"],
    [1, "Herhangi bir istasyona. Hadi, sahile kadar gidelim!", "À n'importe quelle station. Allez, on va jusqu'au bord de l'eau !"]
  ]),
  S("Je suis en retard !", "Geç kaldım!", "⌚", "rue", ["#ff595e", "#ffca3a"], ["ayse", "pierre"], "galata/stgermain", [
    [0, "Affedersiniz, saat kaç?", "Excusez-moi, quelle heure est-il ?"],
    [1, "Dokuza beş var.", "Il est neuf heures moins cinq."],
    [0, "Eyvah, geç kaldım! Dokuzda toplantım var.", "Oh non, je suis en retard ! J'ai une réunion à neuf heures."],
    [1, "Nereye gidiyorsunuz?", "Où allez-vous ?"],
    [0, "Kültür merkezine. Uzak mı?", "Au centre culturel. C'est loin ?"],
    [1, "Hayır, şu köşeyi dönün, iki dakika.", "Non, tournez au coin de la rue, c'est à deux minutes."],
    [0, "Çok teşekkürler!", "Merci beaucoup !"],
    [1, "Koşun, yetişirsiniz!", "Courez, vous y arriverez !"]
  ]),
  S("Un taxi la nuit", "Gece taksisi", "🌙", "taxi", ["#10002b", "#5a189a"], ["chauffeur", "selin"], "taksim/montmartre", [
    [1, "İyi akşamlar, bu adrese gidebilir misiniz?", "Bonsoir, vous pouvez aller à cette adresse ?"],
    [0, "Tabii, binin. Taksimetre açık.", "Bien sûr, montez. Le compteur est en marche."],
    [1, "Gece tarifesi farklı mı?", "Le tarif de nuit est différent ?"],
    [0, "Evet, biraz daha pahalı.", "Oui, un peu plus cher."],
    [1, "Kartla ödeyebilir miyim?", "Je peux payer par carte ?"],
    [0, "Evet, makine var.", "Oui, il y a un terminal."],
    [1, "Şurada durabilirsiniz, yeşil kapının önünde.", "Vous pouvez vous arrêter là, devant la porte verte."],
    [0, "Buyurun, iyi geceler!", "Voilà, bonne nuit !"]
  ])
];
