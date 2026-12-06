// Vocabulaire turc -> français, classé par thème.
// tr : mot turc, fr : traduction(s) française(s) acceptées (la première est affichée),
// pron : aide à la prononciation pour un francophone.
const VOCABULAIRE = {
  "Salutations": [
    { tr: "Merhaba", fr: ["Bonjour", "Salut"], pron: "mèr-ha-ba" },
    { tr: "Günaydın", fr: ["Bonjour (le matin)", "Bonjour"], pron: "gu-naï-deunn" },
    { tr: "İyi akşamlar", fr: ["Bonsoir"], pron: "i-yi ak-cham-lar" },
    { tr: "İyi geceler", fr: ["Bonne nuit"], pron: "i-yi gué-djé-lèr" },
    { tr: "Hoşça kal", fr: ["Au revoir"], pron: "hoch-tcha kal" },
    { tr: "Güle güle", fr: ["Au revoir (à celui qui part)", "Au revoir"], pron: "gu-lé gu-lé" },
    { tr: "Teşekkür ederim", fr: ["Merci"], pron: "té-chèk-kur é-dé-rim" },
    { tr: "Lütfen", fr: ["S'il vous plaît", "S'il te plaît"], pron: "lut-fèn" },
    { tr: "Evet", fr: ["Oui"], pron: "é-vèt" },
    { tr: "Hayır", fr: ["Non"], pron: "ha-yeur" },
    { tr: "Nasılsın?", fr: ["Comment vas-tu ?", "Comment ça va ?"], pron: "na-seul-seunn" },
    { tr: "İyiyim", fr: ["Je vais bien"], pron: "i-yi-yim" },
    { tr: "Özür dilerim", fr: ["Je suis désolé", "Pardon"], pron: "eu-zur di-lé-rim" },
    { tr: "Hoş geldiniz", fr: ["Bienvenue"], pron: "hoch guèl-di-niz" }
  ],
  "Nombres": [
    { tr: "Bir", fr: ["Un"], pron: "bir" },
    { tr: "İki", fr: ["Deux"], pron: "i-ki" },
    { tr: "Üç", fr: ["Trois"], pron: "utch" },
    { tr: "Dört", fr: ["Quatre"], pron: "deurt" },
    { tr: "Beş", fr: ["Cinq"], pron: "bèch" },
    { tr: "Altı", fr: ["Six"], pron: "al-teu" },
    { tr: "Yedi", fr: ["Sept"], pron: "yé-di" },
    { tr: "Sekiz", fr: ["Huit"], pron: "sé-kiz" },
    { tr: "Dokuz", fr: ["Neuf"], pron: "do-kouz" },
    { tr: "On", fr: ["Dix"], pron: "onn" },
    { tr: "Yirmi", fr: ["Vingt"], pron: "yir-mi" },
    { tr: "Yüz", fr: ["Cent"], pron: "yuz" },
    { tr: "Bin", fr: ["Mille"], pron: "binn" }
  ],
  "Couleurs": [
    { tr: "Kırmızı", fr: ["Rouge"], pron: "keur-meu-zeu" },
    { tr: "Mavi", fr: ["Bleu"], pron: "ma-vi" },
    { tr: "Yeşil", fr: ["Vert"], pron: "yé-chil" },
    { tr: "Sarı", fr: ["Jaune"], pron: "sa-reu" },
    { tr: "Beyaz", fr: ["Blanc"], pron: "bé-yaz" },
    { tr: "Siyah", fr: ["Noir"], pron: "si-yah" },
    { tr: "Turuncu", fr: ["Orange"], pron: "tou-roun-djou" },
    { tr: "Mor", fr: ["Violet"], pron: "mor" },
    { tr: "Pembe", fr: ["Rose"], pron: "pèm-bé" },
    { tr: "Gri", fr: ["Gris"], pron: "gri" }
  ],
  "Famille": [
    { tr: "Anne", fr: ["Mère", "Maman"], pron: "an-né" },
    { tr: "Baba", fr: ["Père", "Papa"], pron: "ba-ba" },
    { tr: "Kardeş", fr: ["Frère ou sœur", "Frère", "Sœur"], pron: "kar-dèch" },
    { tr: "Abla", fr: ["Grande sœur"], pron: "ab-la" },
    { tr: "Ağabey", fr: ["Grand frère"], pron: "a-a-bèy" },
    { tr: "Çocuk", fr: ["Enfant"], pron: "tcho-djouk" },
    { tr: "Kız", fr: ["Fille"], pron: "keuz" },
    { tr: "Oğul", fr: ["Fils"], pron: "o-oul" },
    { tr: "Arkadaş", fr: ["Ami", "Amie"], pron: "ar-ka-dach" },
    { tr: "Aile", fr: ["Famille"], pron: "a-i-lé" }
  ],
  "Nourriture": [
    { tr: "Su", fr: ["Eau"], pron: "sou" },
    { tr: "Ekmek", fr: ["Pain"], pron: "èk-mèk" },
    { tr: "Çay", fr: ["Thé"], pron: "tchaï" },
    { tr: "Kahve", fr: ["Café"], pron: "kah-vé" },
    { tr: "Süt", fr: ["Lait"], pron: "sut" },
    { tr: "Peynir", fr: ["Fromage"], pron: "pèy-nir" },
    { tr: "Et", fr: ["Viande"], pron: "èt" },
    { tr: "Tavuk", fr: ["Poulet"], pron: "ta-vouk" },
    { tr: "Balık", fr: ["Poisson"], pron: "ba-leuk" },
    { tr: "Elma", fr: ["Pomme"], pron: "èl-ma" },
    { tr: "Yumurta", fr: ["Œuf"], pron: "you-mour-ta" },
    { tr: "Şeker", fr: ["Sucre"], pron: "ché-kèr" },
    { tr: "Hesap", fr: ["L'addition", "Addition"], pron: "hé-sap" }
  ],
  "Voyage": [
    { tr: "Havalimanı", fr: ["Aéroport"], pron: "ha-va-li-ma-neu" },
    { tr: "Otel", fr: ["Hôtel"], pron: "o-tèl" },
    { tr: "Otobüs", fr: ["Bus", "Autobus"], pron: "o-to-bus" },
    { tr: "Tren", fr: ["Train"], pron: "trènn" },
    { tr: "Bilet", fr: ["Billet", "Ticket"], pron: "bi-lèt" },
    { tr: "Plaj", fr: ["Plage"], pron: "plaj" },
    { tr: "Deniz", fr: ["Mer"], pron: "dé-niz" },
    { tr: "Cami", fr: ["Mosquée"], pron: "dja-mi" },
    { tr: "Çarşı", fr: ["Marché", "Bazar"], pron: "tchar-cheu" },
    { tr: "Sağ", fr: ["Droite"], pron: "sa" },
    { tr: "Sol", fr: ["Gauche"], pron: "sol" },
    { tr: "Düz", fr: ["Tout droit"], pron: "duz" },
    { tr: "Pasaport", fr: ["Passeport"], pron: "pa-sa-port" }
  ],
  "Jours": [
    { tr: "Pazartesi", fr: ["Lundi"], pron: "pa-zar-té-si" },
    { tr: "Salı", fr: ["Mardi"], pron: "sa-leu" },
    { tr: "Çarşamba", fr: ["Mercredi"], pron: "tchar-cham-ba" },
    { tr: "Perşembe", fr: ["Jeudi"], pron: "pèr-chèm-bé" },
    { tr: "Cuma", fr: ["Vendredi"], pron: "djou-ma" },
    { tr: "Cumartesi", fr: ["Samedi"], pron: "djou-mar-té-si" },
    { tr: "Pazar", fr: ["Dimanche"], pron: "pa-zar" },
    { tr: "Bugün", fr: ["Aujourd'hui"], pron: "bou-gunn" },
    { tr: "Yarın", fr: ["Demain"], pron: "ya-reunn" },
    { tr: "Dün", fr: ["Hier"], pron: "dunn" }
  ],
  "Verbes": [
    { tr: "Gelmek", fr: ["Venir"], pron: "guèl-mèk" },
    { tr: "Gitmek", fr: ["Aller"], pron: "guit-mèk" },
    { tr: "Yemek", fr: ["Manger"], pron: "yé-mèk" },
    { tr: "İçmek", fr: ["Boire"], pron: "itch-mèk" },
    { tr: "Konuşmak", fr: ["Parler"], pron: "ko-nouch-mak" },
    { tr: "Anlamak", fr: ["Comprendre"], pron: "an-la-mak" },
    { tr: "Sevmek", fr: ["Aimer"], pron: "sèv-mèk" },
    { tr: "Bilmek", fr: ["Savoir", "Connaître"], pron: "bil-mèk" },
    { tr: "Almak", fr: ["Prendre", "Acheter"], pron: "al-mak" },
    { tr: "Görmek", fr: ["Voir"], pron: "geur-mèk" },
    { tr: "Uyumak", fr: ["Dormir"], pron: "ou-you-mak" },
    { tr: "Okumak", fr: ["Lire"], pron: "o-kou-mak" }
  ],
  "Phrases utiles": [
    { tr: "Adın ne?", fr: ["Comment t'appelles-tu ?"], pron: "a-deunn né" },
    { tr: "Benim adım …", fr: ["Je m'appelle …"], pron: "bé-nim a-deum" },
    { tr: "Ne kadar?", fr: ["Combien ?", "C'est combien ?"], pron: "né ka-dar" },
    { tr: "Anlamıyorum", fr: ["Je ne comprends pas"], pron: "an-la-meu-yo-roum" },
    { tr: "Türkçe bilmiyorum", fr: ["Je ne parle pas turc"], pron: "turk-tché bil-mi-yo-roum" },
    { tr: "Tuvalet nerede?", fr: ["Où sont les toilettes ?"], pron: "tou-va-lèt né-ré-dé" },
    { tr: "Yardım edin!", fr: ["Aidez-moi !", "À l'aide !"], pron: "yar-deum é-dinn" },
    { tr: "Çok güzel", fr: ["Très beau", "C'est très beau"], pron: "tchok gu-zèl" },
    { tr: "Afiyet olsun", fr: ["Bon appétit"], pron: "a-fi-yèt ol-soun" },
    { tr: "Seni seviyorum", fr: ["Je t'aime"], pron: "sé-ni sé-vi-yo-roum" }
  ]
};

// Petit guide de prononciation de l'alphabet turc.
const ALPHABET = [
  ["c", "dj", "comme « djinn »"],
  ["ç", "tch", "comme « tchèque »"],
  ["ğ", "—", "muet, allonge la voyelle précédente"],
  ["ı", "eu", "« i » sans point, entre « eu » et « i »"],
  ["i", "i", "comme en français"],
  ["ö", "eu", "comme « feu »"],
  ["ş", "ch", "comme « chat »"],
  ["ü", "u", "comme « tu »"],
  ["u", "ou", "comme « loup »"],
  ["e", "è", "comme « mer »"],
  ["g", "gu", "toujours dur, comme « gare »"],
  ["h", "h", "toujours expiré"],
  ["j", "j", "comme « jour »"],
  ["r", "r", "roulé"],
  ["s", "s", "toujours « ss », jamais « z »"],
  ["y", "y", "comme « yaourt »"]
];

// ===== AJOUTS DE VOCABULAIRE =====
// m("mot turc", "traduction|autre traduction acceptée", "prononciation")
const m = (tr, fr, pron) => ({ tr, fr: fr.split("|"), pron });

VOCABULAIRE["Salutations"].push(
  m("Memnun oldum", "Enchanté|Enchantée", "mèm-noun ol-doum"),
  m("Görüşürüz", "À bientôt|À plus tard", "geu-ru-chu-ruz"),
  m("Rica ederim", "De rien|Je vous en prie", "ri-dja é-dé-rim"),
  m("Çok teşekkürler", "Merci beaucoup", "tchok té-chèk-kur-lèr"),
  m("Affedersiniz", "Excusez-moi", "af-fé-dèr-si-niz"),
  m("Tamam", "D'accord", "ta-mam"),
  m("İyi günler", "Bonne journée|Bonjour", "i-yi gun-lèr")
);

VOCABULAIRE["Nombres"].push(
  m("Sıfır", "Zéro", "seu-feur"),
  m("On bir", "Onze", "onn bir"),
  m("On iki", "Douze", "onn i-ki"),
  m("Otuz", "Trente", "o-touz"),
  m("Kırk", "Quarante", "keurk"),
  m("Elli", "Cinquante", "èl-li"),
  m("Altmış", "Soixante", "alt-meuch"),
  m("Yetmiş", "Soixante-dix", "yèt-mich"),
  m("Seksen", "Quatre-vingts", "sèk-sèn"),
  m("Doksan", "Quatre-vingt-dix", "dok-sann"),
  m("Milyon", "Million", "mil-yonn")
);

VOCABULAIRE["Couleurs"].push(
  m("Kahverengi", "Marron", "kah-vé-rèn-gui"),
  m("Lacivert", "Bleu marine", "la-dji-vèrt"),
  m("Bej", "Beige", "bèj")
);

VOCABULAIRE["Famille"].push(
  m("Dede", "Grand-père", "dé-dé"),
  m("Büyükanne", "Grand-mère", "bu-yuk-an-né"),
  m("Eş", "Époux|Épouse|Conjoint", "èch"),
  m("Amca", "Oncle (paternel)|Oncle", "am-dja"),
  m("Teyze", "Tante (maternelle)|Tante", "tèy-zé"),
  m("Bebek", "Bébé", "bé-bèk"),
  m("Erkek", "Homme|Garçon", "èr-kèk"),
  m("Kadın", "Femme", "ka-deunn")
);

VOCABULAIRE["Nourriture"].push(
  m("Pirinç", "Riz", "pi-rintch"),
  m("Makarna", "Pâtes", "ma-kar-na"),
  m("Çorba", "Soupe", "tchor-ba"),
  m("Salata", "Salade", "sa-la-ta"),
  m("Domates", "Tomate", "do-ma-tès"),
  m("Patates", "Pomme de terre", "pa-ta-tès"),
  m("Soğan", "Oignon", "so-ann"),
  m("Muz", "Banane", "mouz"),
  m("Portakal", "Orange (fruit)|Orange", "por-ta-kal"),
  m("Üzüm", "Raisin", "u-zum"),
  m("Karpuz", "Pastèque", "kar-pouz"),
  m("Tuz", "Sel", "touz"),
  m("Bal", "Miel", "bal"),
  m("Tereyağı", "Beurre", "té-ré-ya-eu"),
  m("Meyve", "Fruit", "mèy-vé"),
  m("Sebze", "Légume", "sèb-zé"),
  m("Meyve suyu", "Jus de fruit", "mèy-vé sou-you"),
  m("Kahvaltı", "Petit-déjeuner", "kah-val-teu"),
  m("Akşam yemeği", "Dîner", "ak-cham yé-mé-i"),
  m("Simit", "Simit (pain au sésame)|Simit", "si-mit")
);

VOCABULAIRE["Voyage"].push(
  m("Taksi", "Taxi", "tak-si"),
  m("Araba", "Voiture", "a-ra-ba"),
  m("Uçak", "Avion", "ou-tchak"),
  m("Gemi", "Bateau", "gué-mi"),
  m("Durak", "Arrêt", "dou-rak"),
  m("İstasyon", "Gare|Station", "is-tas-yonn"),
  m("Harita", "Carte (plan)|Plan|Carte", "ha-ri-ta"),
  m("Sokak", "Rue", "so-kak"),
  m("Köprü", "Pont", "keup-ru"),
  m("Müze", "Musée", "mu-zé"),
  m("Hastane", "Hôpital", "has-ta-né"),
  m("Eczane", "Pharmacie", "èdj-za-né"),
  m("Banka", "Banque", "ban-ka"),
  m("Para", "Argent", "pa-ra"),
  m("Bavul", "Valise", "ba-voul"),
  m("Rezervasyon", "Réservation", "ré-zèr-vas-yonn"),
  m("Oda", "Chambre|Pièce", "o-da")
);

VOCABULAIRE["Jours"].push(
  m("Saat", "Heure|Montre", "sa-at"),
  m("Dakika", "Minute", "da-ki-ka"),
  m("Gün", "Jour", "gunn"),
  m("Hafta", "Semaine", "haf-ta"),
  m("Yıl", "Année|An", "yeul"),
  m("Sabah", "Matin", "sa-bah"),
  m("Öğle", "Midi", "eu-lé"),
  m("Akşam", "Soir", "ak-cham"),
  m("Gece", "Nuit", "gué-djé"),
  m("Şimdi", "Maintenant", "chim-di"),
  m("Sonra", "Après|Plus tard", "sonn-ra"),
  m("Önce", "Avant", "eunn-djé"),
  m("Her zaman", "Toujours", "hèr za-mann"),
  m("Bazen", "Parfois", "ba-zèn")
);

VOCABULAIRE["Verbes"].push(
  m("Yapmak", "Faire", "yap-mak"),
  m("Olmak", "Être|Devenir", "ol-mak"),
  m("Vermek", "Donner", "vèr-mèk"),
  m("Söylemek", "Dire", "seuy-lé-mèk"),
  m("Yazmak", "Écrire", "yaz-mak"),
  m("Dinlemek", "Écouter", "dinn-lé-mèk"),
  m("Bakmak", "Regarder", "bak-mak"),
  m("Çalışmak", "Travailler", "tcha-leuch-mak"),
  m("Oturmak", "S'asseoir|Habiter", "o-tour-mak"),
  m("Beklemek", "Attendre", "bèk-lé-mèk"),
  m("Açmak", "Ouvrir", "atch-mak"),
  m("Kapatmak", "Fermer", "ka-pat-mak"),
  m("Ödemek", "Payer", "eu-dé-mèk"),
  m("Yüzmek", "Nager", "yuz-mèk"),
  m("Koşmak", "Courir", "koch-mak"),
  m("Öğrenmek", "Apprendre", "eu-rèn-mèk"),
  m("İstemek", "Vouloir", "is-té-mèk"),
  m("Sormak", "Demander (une question)|Demander", "sor-mak"),
  m("Bulmak", "Trouver", "boul-mak"),
  m("Başlamak", "Commencer", "bach-la-mak"),
  m("Bitirmek", "Finir|Terminer", "bi-tir-mèk")
);

VOCABULAIRE["Phrases utiles"].push(
  m("Saat kaç?", "Quelle heure est-il ?", "sa-at katch"),
  m("Hesap lütfen", "L'addition s'il vous plaît", "hé-sap lut-fèn"),
  m("Bir çay lütfen", "Un thé s'il vous plaît", "bir tchaï lut-fèn"),
  m("Kolay gelsin", "Bon courage", "ko-laï guèl-sinn"),
  m("Ne demek?", "Qu'est-ce que ça veut dire ?", "né dé-mèk"),
  m("Tekrar eder misiniz?", "Pouvez-vous répéter ?", "tèk-rar é-dèr mi-si-niz"),
  m("Yavaş konuşur musunuz?", "Pouvez-vous parler lentement ?", "ya-vach ko-nou-chour mou-sou-nouz"),
  m("İngilizce biliyor musunuz?", "Parlez-vous anglais ?", "inn-gui-liz-djé bi-li-yor mou-sou-nouz"),
  m("Fransa'dan geliyorum", "Je viens de France", "fran-sa-dann gué-li-yo-roum"),
  m("Kaç yaşındasın?", "Quel âge as-tu ?", "katch ya-cheunn-da-seunn"),
  m("İndirim var mı?", "Il y a une réduction ?", "inn-di-rim var meu"),
  m("Geçmiş olsun", "Prompt rétablissement", "guètch-mich ol-soun"),
  m("İyi yolculuklar", "Bon voyage", "i-yi yol-djou-louk-lar")
);

Object.assign(VOCABULAIRE, {
  "Corps": [
    m("Baş", "Tête", "bach"),
    m("Göz", "Œil|Yeux", "geuz"),
    m("Kulak", "Oreille", "kou-lak"),
    m("Burun", "Nez", "bou-roun"),
    m("Ağız", "Bouche", "a-euz"),
    m("Diş", "Dent", "dich"),
    m("Saç", "Cheveux", "satch"),
    m("El", "Main", "èl"),
    m("Parmak", "Doigt", "par-mak"),
    m("Kol", "Bras", "kol"),
    m("Bacak", "Jambe", "ba-djak"),
    m("Ayak", "Pied", "a-yak"),
    m("Sırt", "Dos", "seurt"),
    m("Kalp", "Cœur", "kalp"),
    m("Mide", "Estomac|Ventre", "mi-dé")
  ],
  "Maison": [
    m("Ev", "Maison", "èv"),
    m("Kapı", "Porte", "ka-peu"),
    m("Pencere", "Fenêtre", "pèn-djé-ré"),
    m("Masa", "Table", "ma-sa"),
    m("Sandalye", "Chaise", "san-dal-yé"),
    m("Yatak", "Lit", "ya-tak"),
    m("Mutfak", "Cuisine", "mout-fak"),
    m("Banyo", "Salle de bain", "ban-yo"),
    m("Anahtar", "Clé", "a-nah-tar"),
    m("Lamba", "Lampe", "lam-ba"),
    m("Buzdolabı", "Réfrigérateur|Frigo", "bouz-do-la-beu"),
    m("Televizyon", "Télévision", "té-lé-viz-yonn")
  ],
  "Animaux": [
    m("Kedi", "Chat", "ké-di"),
    m("Köpek", "Chien", "keu-pèk"),
    m("Kuş", "Oiseau", "kouch"),
    m("At", "Cheval", "at"),
    m("İnek", "Vache", "i-nèk"),
    m("Koyun", "Mouton", "ko-youn"),
    m("Tavşan", "Lapin", "tav-chann"),
    m("Fare", "Souris", "fa-ré"),
    m("Aslan", "Lion", "as-lann"),
    m("Ayı", "Ours", "a-yeu"),
    m("Arı", "Abeille", "a-reu"),
    m("Kelebek", "Papillon", "ké-lé-bèk")
  ],
  "Nature et météo": [
    m("Hava", "Temps (météo)|Temps|Air", "ha-va"),
    m("Güneş", "Soleil", "gu-nèch"),
    m("Yağmur", "Pluie", "ya-mour"),
    m("Kar", "Neige", "kar"),
    m("Rüzgâr", "Vent", "ruz-guiar"),
    m("Bulut", "Nuage", "bou-lout"),
    m("Sıcak", "Chaud", "seu-djak"),
    m("Soğuk", "Froid", "so-ouk"),
    m("Ağaç", "Arbre", "a-atch"),
    m("Çiçek", "Fleur", "tchi-tchèk"),
    m("Dağ", "Montagne", "da"),
    m("Göl", "Lac", "geul"),
    m("Gökyüzü", "Ciel", "geuk-yu-zu"),
    m("Ay", "Lune|Mois", "aï")
  ],
  "Vêtements": [
    m("Gömlek", "Chemise", "geum-lèk"),
    m("Pantolon", "Pantalon", "pann-to-lonn"),
    m("Elbise", "Robe", "èl-bi-sé"),
    m("Etek", "Jupe", "é-tèk"),
    m("Ayakkabı", "Chaussures|Chaussure", "a-yak-ka-beu"),
    m("Çorap", "Chaussette|Chaussettes", "tcho-rap"),
    m("Ceket", "Veste", "djé-kèt"),
    m("Kazak", "Pull", "ka-zak"),
    m("Mont", "Manteau", "monnt"),
    m("Şapka", "Chapeau", "chap-ka"),
    m("Gözlük", "Lunettes", "geuz-luk"),
    m("Çanta", "Sac", "tchann-ta")
  ],
  "Adjectifs": [
    m("Büyük", "Grand", "bu-yuk"),
    m("Küçük", "Petit", "ku-tchuk"),
    m("Güzel", "Beau|Belle|Joli", "gu-zèl"),
    m("Çirkin", "Laid|Moche", "tchir-kinn"),
    m("Yeni", "Nouveau|Neuf", "yé-ni"),
    m("Eski", "Vieux|Ancien", "ès-ki"),
    m("İyi", "Bon|Bien", "i-yi"),
    m("Kötü", "Mauvais", "keu-tu"),
    m("Ucuz", "Pas cher|Bon marché", "ou-djouz"),
    m("Pahalı", "Cher", "pa-ha-leu"),
    m("Hızlı", "Rapide", "heuz-leu"),
    m("Yavaş", "Lent|Lentement", "ya-vach"),
    m("Kolay", "Facile", "ko-laï"),
    m("Zor", "Difficile", "zor"),
    m("Uzun", "Long", "ou-zoun"),
    m("Kısa", "Court", "keu-sa"),
    m("Mutlu", "Heureux", "mout-lou"),
    m("Üzgün", "Triste", "uz-gunn"),
    m("Yorgun", "Fatigué", "yor-goun"),
    m("Hasta", "Malade", "has-ta")
  ],
  "Mois": [
    m("Ocak", "Janvier", "o-djak"),
    m("Şubat", "Février", "chou-bat"),
    m("Mart", "Mars", "mart"),
    m("Nisan", "Avril", "ni-sann"),
    m("Mayıs", "Mai", "ma-yeus"),
    m("Haziran", "Juin", "ha-zi-rann"),
    m("Temmuz", "Juillet", "tèm-mouz"),
    m("Ağustos", "Août", "a-ous-tos"),
    m("Eylül", "Septembre", "èy-lul"),
    m("Ekim", "Octobre", "é-kim"),
    m("Kasım", "Novembre", "ka-seum"),
    m("Aralık", "Décembre", "a-ra-leuk")
  ],
  "Métiers": [
    m("Öğretmen", "Professeur|Enseignant", "eu-rèt-mèn"),
    m("Doktor", "Médecin|Docteur", "dok-tor"),
    m("Hemşire", "Infirmière|Infirmier", "hèm-chi-ré"),
    m("Öğrenci", "Étudiant|Élève", "eu-rèn-dji"),
    m("Polis", "Policier|Police", "po-lis"),
    m("Aşçı", "Cuisinier", "ach-tcheu"),
    m("Garson", "Serveur", "gar-sonn"),
    m("Şoför", "Chauffeur", "cho-feur"),
    m("Mühendis", "Ingénieur", "mu-hèn-dis"),
    m("Avukat", "Avocat", "a-vou-kat"),
    m("Satıcı", "Vendeur", "sa-teu-djeu"),
    m("Çiftçi", "Agriculteur", "tchift-tchi")
  ],
  "Questions": [
    m("Ne?", "Quoi ?|Que ?", "né"),
    m("Kim?", "Qui ?", "kim"),
    m("Nerede?", "Où ?", "né-ré-dé"),
    m("Nereye?", "Où ? (direction)|Où ?", "né-ré-yé"),
    m("Nereden?", "D'où ?", "né-ré-dèn"),
    m("Ne zaman?", "Quand ?", "né za-mann"),
    m("Neden?", "Pourquoi ?", "né-dèn"),
    m("Nasıl?", "Comment ?", "na-seul"),
    m("Hangi?", "Quel ?|Lequel ?", "hann-gui"),
    m("Kaç?", "Combien ? (nombre)|Combien ?", "katch")
  ]
});

// ===== AJOUTS (2) =====
Object.assign(VOCABULAIRE, {
  "Pronoms": [
    m("Ben", "Je|Moi", "bèn"),
    m("Sen", "Tu|Toi", "sèn"),
    m("O", "Il|Elle", "o"),
    m("Biz", "Nous", "biz"),
    m("Siz", "Vous", "siz"),
    m("Onlar", "Ils|Elles", "onn-lar"),
    m("Benim", "Mon|Ma|À moi", "bé-nim"),
    m("Senin", "Ton|Ta|À toi", "sé-ninn"),
    m("Bu", "Ce|Ceci|Celui-ci", "bou"),
    m("Şu", "Cela|Celui-là", "chou"),
    m("Burada", "Ici", "bou-ra-da"),
    m("Orada", "Là-bas", "o-ra-da")
  ],
  "Émotions": [
    m("Sevinçli", "Joyeux", "sé-vinntch-li"),
    m("Kızgın", "En colère|Fâché", "keuz-geunn"),
    m("Korkmuş", "Effrayé|Apeuré", "kork-mouch"),
    m("Şaşkın", "Surpris|Étonné", "chach-keunn"),
    m("Heyecanlı", "Excité|Enthousiaste", "hé-yé-djann-leu"),
    m("Sakin", "Calme", "sa-kinn"),
    m("Endişeli", "Inquiet", "ènn-di-ché-li"),
    m("Utangaç", "Timide", "ou-tann-gatch"),
    m("Gururlu", "Fier", "gou-rour-lou"),
    m("Aşık", "Amoureux", "a-cheuk"),
    m("Sıkılmış", "Ennuyé|Qui s'ennuie", "seu-keul-meuch"),
    m("Rahat", "Détendu|À l'aise", "ra-hat")
  ],
  "Ville": [
    m("Şehir", "Ville", "ché-hir"),
    m("Köy", "Village", "keuy"),
    m("Mahalle", "Quartier", "ma-hal-lé"),
    m("Cadde", "Avenue", "djad-dé"),
    m("Meydan", "Place", "mèy-dann"),
    m("Park", "Parc", "park"),
    m("Okul", "École", "o-koul"),
    m("Postane", "Poste|Bureau de poste", "pos-ta-né"),
    m("Fırın", "Boulangerie|Four", "feu-reunn"),
    m("Lokanta", "Restaurant", "lo-kann-ta"),
    m("Mağaza", "Magasin", "ma-a-za"),
    m("Market", "Supérette|Épicerie", "mar-kèt"),
    m("Sinema", "Cinéma", "si-né-ma"),
    m("Kütüphane", "Bibliothèque", "ku-tu-pa-né"),
    m("Belediye", "Mairie", "bé-lé-di-yé"),
    m("Karakol", "Commissariat", "ka-ra-kol")
  ],
  "École": [
    m("Kitap", "Livre", "ki-tap"),
    m("Defter", "Cahier", "dèf-tèr"),
    m("Kalem", "Stylo|Crayon", "ka-lèm"),
    m("Silgi", "Gomme", "sil-gui"),
    m("Sınıf", "Classe", "seu-neuf"),
    m("Ders", "Cours|Leçon", "dèrs"),
    m("Sınav", "Examen", "seu-nav"),
    m("Ödev", "Devoir", "eu-dèv"),
    m("Soru", "Question", "so-rou"),
    m("Cevap", "Réponse", "djé-vap"),
    m("Kelime", "Mot", "ké-li-mé"),
    m("Cümle", "Phrase", "djum-lé"),
    m("Dil", "Langue", "dil"),
    m("Üniversite", "Université", "u-ni-vèr-si-té")
  ],
  "Loisirs et sport": [
    m("Futbol", "Football", "fout-bol"),
    m("Basketbol", "Basket", "bas-kèt-bol"),
    m("Yüzme", "Natation", "yuz-mé"),
    m("Müzik", "Musique", "mu-zik"),
    m("Şarkı", "Chanson", "char-keu"),
    m("Dans", "Danse", "danns"),
    m("Film", "Film", "film"),
    m("Oyun", "Jeu", "o-youn"),
    m("Resim", "Peinture|Image", "ré-sim"),
    m("Gezi", "Excursion|Balade", "gué-zi"),
    m("Tatil", "Vacances", "ta-til"),
    m("Maç", "Match", "match"),
    m("Takım", "Équipe", "ta-keum"),
    m("Kazanmak", "Gagner", "ka-zann-mak")
  ],
  "Cuisine turque": [
    m("Kebap", "Kebab|Brochette", "ké-bap"),
    m("Döner", "Döner", "deu-nèr"),
    m("Köfte", "Boulettes de viande|Köfte", "keuf-té"),
    m("Lahmacun", "Pizza turque|Lahmacun", "lah-ma-djoun"),
    m("Pide", "Pide (pain garni)|Pide", "pi-dé"),
    m("Börek", "Feuilleté|Börek", "beu-rèk"),
    m("Mantı", "Raviolis turcs|Mantı", "mann-teu"),
    m("Dolma", "Légumes farcis|Dolma", "dol-ma"),
    m("Menemen", "Œufs aux tomates|Menemen", "mé-né-mèn"),
    m("Ayran", "Boisson au yaourt|Ayran", "aï-rann"),
    m("Yoğurt", "Yaourt", "yo-ourt"),
    m("Baklava", "Baklava", "bak-la-va"),
    m("Lokum", "Loukoum", "lo-koum"),
    m("Künefe", "Künefe (dessert au fromage)|Künefe", "ku-né-fé"),
    m("Türk kahvesi", "Café turc", "turk kah-vé-si"),
    m("Acı", "Piquant|Épicé", "a-djeu"),
    m("Tatlı", "Sucré|Dessert", "tat-leu"),
    m("Lezzetli", "Délicieux", "lèz-zèt-li")
  ],
  "Technologie": [
    m("Telefon", "Téléphone", "té-lé-fonn"),
    m("Bilgisayar", "Ordinateur", "bil-gui-sa-yar"),
    m("İnternet", "Internet", "inn-tèr-nèt"),
    m("Şifre", "Mot de passe", "chif-ré"),
    m("Şarj", "Charge (batterie)|Charge", "charj"),
    m("Mesaj", "Message", "mé-saj"),
    m("Fotoğraf", "Photo", "fo-to-raf"),
    m("Uygulama", "Application", "ouy-gou-la-ma"),
    m("Ekran", "Écran", "èk-rann"),
    m("Arama", "Appel|Recherche", "a-ra-ma")
  ],
  "Directions": [
    m("Yukarı", "En haut", "you-ka-reu"),
    m("Aşağı", "En bas", "a-cha-eu"),
    m("İçeri", "Dedans|À l'intérieur", "i-tché-ri"),
    m("Dışarı", "Dehors", "deu-cha-reu"),
    m("Yanında", "À côté", "ya-neunn-da"),
    m("Önünde", "Devant", "eu-nunn-dé"),
    m("Arkasında", "Derrière", "ar-ka-seunn-da"),
    m("Üstünde", "Sur|Au-dessus", "us-tunn-dé"),
    m("Altında", "Sous|En dessous", "al-teunn-da"),
    m("Yakın", "Près|Proche", "ya-keunn"),
    m("Uzak", "Loin", "ou-zak"),
    m("Köşe", "Coin", "keu-ché")
  ],
  "Expressions": [
    m("İnşallah", "Si Dieu le veut|Espérons", "inn-chal-lah"),
    m("Maşallah", "Que Dieu le préserve (admiration)|Waouh", "ma-chal-lah"),
    m("Hadi!", "Allez !|Allons-y !", "ha-di"),
    m("Aman!", "Oh là là !", "a-mann"),
    m("Yok artık!", "C'est pas vrai !|Sérieux ?", "yok ar-teuk"),
    m("Sağ ol", "Merci (familier)|Merci", "sa ol"),
    m("Eline sağlık", "Merci pour le repas (bravo au cuisinier)", "é-li-né sa-leuk"),
    m("Ellerine sağlık", "Merci pour ce que tu as fait", "èl-lé-ri-né sa-leuk"),
    m("Çok yaşa", "À tes souhaits", "tchok ya-cha"),
    m("Sen de gör", "Toi aussi (réponse à « à tes souhaits »)", "sèn dé gueur"),
    m("Başın sağ olsun", "Toutes mes condoléances", "ba-cheunn sa ol-soun"),
    m("Hayırlı olsun", "Félicitations (pour un achat, un nouveau départ)", "ha-yeur-leu ol-soun"),
    m("Tebrikler", "Félicitations", "tèb-rik-lèr"),
    m("Doğum günün kutlu olsun", "Joyeux anniversaire", "do-oum gu-nunn kout-lou ol-soun"),
    m("İyi şanslar", "Bonne chance", "i-yi chanss-lar"),
    m("Boş ver", "Laisse tomber", "boch vèr")
  ]
});

VOCABULAIRE["Nourriture"].push(
  m("Kiraz", "Cerise", "ki-raz"),
  m("Çilek", "Fraise", "tchi-lèk"),
  m("Limon", "Citron", "li-monn"),
  m("Havuç", "Carotte", "ha-voutch"),
  m("Biber", "Poivron|Piment", "bi-bèr"),
  m("Sarımsak", "Ail", "sa-reum-sak"),
  m("Zeytin", "Olive", "zèy-tinn"),
  m("Zeytinyağı", "Huile d'olive", "zèy-tinn-ya-eu"),
  m("Fıstık", "Pistache|Cacahuète", "feus-teuk"),
  m("Ceviz", "Noix", "djé-viz"),
  m("Dondurma", "Glace", "donn-dour-ma"),
  m("Pasta", "Gâteau", "pas-ta"),
  m("Şişe", "Bouteille", "chi-ché"),
  m("Bardak", "Verre", "bar-dak"),
  m("Tabak", "Assiette", "ta-bak"),
  m("Çatal", "Fourchette", "tcha-tal"),
  m("Kaşık", "Cuillère", "ka-cheuk"),
  m("Bıçak", "Couteau", "beu-tchak")
);

VOCABULAIRE["Verbes"].push(
  m("Sevmemek", "Ne pas aimer", "sèv-mé-mèk"),
  m("Düşünmek", "Penser", "du-chunn-mèk"),
  m("Hatırlamak", "Se souvenir", "ha-teur-la-mak"),
  m("Unutmak", "Oublier", "ou-nout-mak"),
  m("Getirmek", "Apporter", "gué-tir-mèk"),
  m("Göndermek", "Envoyer", "geunn-dèr-mèk"),
  m("Yardım etmek", "Aider", "yar-deum èt-mèk"),
  m("Pişirmek", "Cuisiner|Faire cuire", "pi-chir-mèk"),
  m("Yıkamak", "Laver", "yeu-ka-mak"),
  m("Giymek", "S'habiller|Porter (un vêtement)", "guiy-mèk"),
  m("Uyanmak", "Se réveiller", "ou-yann-mak"),
  m("Gülmek", "Rire", "gul-mèk"),
  m("Ağlamak", "Pleurer", "a-la-mak"),
  m("Oynamak", "Jouer", "oy-na-mak"),
  m("Seyahat etmek", "Voyager", "sé-ya-hat èt-mèk"),
  m("Binmek", "Monter (dans un véhicule)", "binn-mèk"),
  m("İnmek", "Descendre", "inn-mèk"),
  m("Dönmek", "Tourner|Revenir", "deunn-mèk")
);

VOCABULAIRE["Animaux"].push(
  m("Balina", "Baleine", "ba-li-na"),
  m("Yunus", "Dauphin", "you-nous"),
  m("Tavuk", "Poule", "ta-vouk"),
  m("Ördek", "Canard", "eur-dèk"),
  m("Keçi", "Chèvre", "ké-tchi"),
  m("Eşek", "Âne", "é-chèk"),
  m("Kurt", "Loup", "kourt"),
  m("Tilki", "Renard", "til-ki"),
  m("Yılan", "Serpent", "yeu-lann"),
  m("Kaplumbağa", "Tortue", "kap-loum-ba-a")
);

// Emoji affiché pour chaque thème
const ICONES_THEMES = {
  "Tous": "✨", "Salutations": "👋", "Nombres": "🔢", "Couleurs": "🎨", "Famille": "👨‍👩‍👧",
  "Nourriture": "🍎", "Voyage": "✈️", "Jours": "🕐", "Verbes": "🏃", "Phrases utiles": "💬",
  "Corps": "🖐️", "Maison": "🏠", "Animaux": "🐱", "Nature et météo": "🌦️", "Vêtements": "👕",
  "Adjectifs": "📏", "Mois": "📅", "Métiers": "👩‍⚕️", "Questions": "❓", "Pronoms": "🙋",
  "Émotions": "😊", "Ville": "🏙️", "École": "🎒", "Loisirs et sport": "⚽", "Cuisine turque": "🥙",
  "Technologie": "📱", "Directions": "🧭", "Expressions": "🗣️"
};
