// Scènes vidéo supplémentaires (même format que dialogues.js) :
// lignes : [indice du personnage, texte turc, sous-titre français]
// Nouveaux décors 3D : maison, cuisine, bureau, classe, gare, aeroport, bus, plage, medecin, banque, boulangerie
const SCENES_PLUS = [
  {
    titre: "En famille", tr: "Ailece çay", decor: "🫖", decor3d: "maison", fond: ["#6d597a", "#f2cc8f"], sol: "#d9c2a7", mur: "#f4e3c9",
    persos: [
      { nom: "Fatma teyze", voix: 1.15, avatar: { peau: "#e8b98f", cheveux: "#7a7a7a", coiffure: "chignon", haut: "#9d4edd", foulard: "#f4a261", lunettes: "#6b4f2a" } },
      { nom: "Léa", voix: 1.25, avatar: { peau: "#f6d7bd", cheveux: "#c9a227", coiffure: "long", haut: "#2a9d8f", yeux: "#3b6ea5" } }
    ],
    lignes: [
      [0, "Hoş geldin kızım! Buyur, otur.", "Bienvenue ma fille ! Je t'en prie, assieds-toi."],
      [1, "Hoş bulduk teyze. Eviniz çok güzel.", "Merci, tata. Votre maison est très belle."],
      [0, "Teşekkür ederim. Çay içer misin?", "Merci. Tu bois un thé ?"],
      [1, "Evet, çok severim. Az şekerli lütfen.", "Oui, j'adore ça. Peu sucré, s'il vous plaît."],
      [0, "Kurabiye de yaptım. Afiyet olsun!", "J'ai aussi fait des biscuits. Bon appétit !"],
      [1, "Çok lezzetli! Ellerinize sağlık.", "C'est délicieux ! Bravo pour ce que vous avez préparé."],
      [0, "Afiyet olsun. Ailen nasıl?", "Bon appétit. Comment va ta famille ?"],
      [1, "İyiler, size selam söylediler.", "Ils vont bien, ils vous passent le bonjour."]
    ]
  },
  {
    titre: "Louer un appartement", tr: "Ev kiralamak", decor: "🔑", decor3d: "maison", fond: ["#264653", "#e9c46a"], sol: "#cbb89d", mur: "#eef0eb",
    persos: [
      { nom: "Propriétaire", voix: 0.8, avatar: { peau: "#d9a066", cheveux: "#3b2f2f", coiffure: "court", haut: "#577590", moustache: true, lunettes: "#333" } },
      { nom: "Locataire", voix: 1.1, avatar: { peau: "#f3cfb3", cheveux: "#6b3e26", coiffure: "boucles", haut: "#f8961e", yeux: "#3a6b35" } }
    ],
    lignes: [
      [1, "Merhaba, ilan için aradım. Daire hâlâ boş mu?", "Bonjour, j'ai appelé pour l'annonce. L'appartement est toujours libre ?"],
      [0, "Evet, boş. İki oda bir salon.", "Oui, il est libre. Deux chambres et un salon."],
      [1, "Kirası ne kadar?", "Le loyer est de combien ?"],
      [0, "Aylık on beş bin lira. Depozito da var.", "Quinze mille livres par mois. Il y a aussi une caution."],
      [1, "Aidat kiraya dahil mi?", "Les charges sont comprises dans le loyer ?"],
      [0, "Hayır, aidat ayrı. Ama daire çok aydınlık.", "Non, les charges sont à part. Mais l'appartement est très lumineux."],
      [1, "Metroya yakın mı?", "C'est près du métro ?"],
      [0, "Evet, yürüyerek beş dakika.", "Oui, à cinq minutes à pied."],
      [1, "Harika. Yarın gelip görebilir miyim?", "Super. Je peux venir le voir demain ?"],
      [0, "Tabii, saat on birde bekliyorum.", "Bien sûr, je vous attends à onze heures."]
    ]
  },
  {
    titre: "Un anniversaire", tr: "Doğum günü", decor: "🎂", decor3d: "maison", fond: ["#ff006e", "#ffbe0b"], sol: "#e0cdb5", mur: "#fdebd3",
    persos: [
      { nom: "Can", voix: 0.9, avatar: { peau: "#e0ac69", cheveux: "#1b1209", coiffure: "court", haut: "#3a86ff", yeux: "#2b1a10" } },
      { nom: "Zeynep", voix: 1.25, avatar: { peau: "#e8b98f", cheveux: "#2e1a12", coiffure: "long", haut: "#ff006e", yeux: "#2b1a10" } }
    ],
    lignes: [
      [0, "İyi ki doğdun Zeynep! Doğum günün kutlu olsun!", "Joyeux anniversaire Zeynep !"],
      [1, "Çok teşekkürler Can! Gelmene çok sevindim.", "Merci beaucoup Can ! Je suis très contente que tu sois venu."],
      [0, "Bu hediye senin için.", "Ce cadeau est pour toi."],
      [1, "Ne güzel! Açabilir miyim?", "Comme c'est gentil ! Je peux l'ouvrir ?"],
      [0, "Tabii, umarım beğenirsin.", "Bien sûr, j'espère qu'il te plaira."],
      [1, "Bir kitap! Çok beğendim, sağ ol.", "Un livre ! Il me plaît beaucoup, merci."],
      [0, "Kaç yaşına girdin?", "Tu as quel âge maintenant ?"],
      [1, "Yirmi beş. Hadi, pastayı keselim!", "Vingt-cinq ans. Allez, coupons le gâteau !"]
    ]
  },
  {
    titre: "En cuisine", tr: "Mutfakta", decor: "🍳", decor3d: "cuisine", fond: ["#bc4749", "#f2e8cf"], sol: "#cfc6b8", mur: "#f7f3ea",
    persos: [
      { nom: "Anne", voix: 1.15, avatar: { peau: "#d9a066", cheveux: "#2a1a0e", coiffure: "chignon", haut: "#386641", tablier: "#f2e8cf" } },
      { nom: "Emre", voix: 0.95, avatar: { peau: "#e0ac69", cheveux: "#120c08", coiffure: "boucles", haut: "#f4a261" } }
    ],
    lignes: [
      [1, "Anne, bugün ne pişiriyoruz?", "Maman, qu'est-ce qu'on cuisine aujourd'hui ?"],
      [0, "Mercimek çorbası yapalım. Bana yardım eder misin?", "Faisons une soupe de lentilles. Tu m'aides ?"],
      [1, "Tabii! Ne yapayım?", "Bien sûr ! Qu'est-ce que je fais ?"],
      [0, "Önce soğanı ve havucu doğra.", "D'abord, coupe l'oignon et la carotte."],
      [1, "Tamam. Sonra ne yapacağız?", "D'accord. Et ensuite ?"],
      [0, "Mercimeği yıka, tencereye koy, su ekle.", "Lave les lentilles, mets-les dans la casserole, ajoute de l'eau."],
      [1, "Ne kadar pişecek?", "Ça cuit combien de temps ?"],
      [0, "Yarım saat. Sonra tuz ve limon ekleriz.", "Une demi-heure. Ensuite, on ajoute du sel et du citron."],
      [1, "Kokusu çok güzel!", "Ça sent très bon !"]
    ]
  },
  {
    titre: "Entretien d'embauche", tr: "İş görüşmesi", decor: "💼", decor3d: "bureau", fond: ["#1d3557", "#a8dadc"], sol: "#b8c0c8", mur: "#e8edf2",
    persos: [
      { nom: "Directrice", voix: 1.1, avatar: { peau: "#f2d0b1", cheveux: "#3d2314", coiffure: "chignon", haut: "#1d3557", lunettes: "#222" } },
      { nom: "Candidat", voix: 0.9, avatar: { peau: "#c68642", cheveux: "#0d0d0d", coiffure: "court", haut: "#ffffff", barbe: true } }
    ],
    lignes: [
      [0, "Hoş geldiniz. Biraz kendinizden bahseder misiniz?", "Bienvenue. Pouvez-vous nous parler un peu de vous ?"],
      [1, "Tabii. Adım Mehmet, otuz yaşındayım. Mühendisim.", "Bien sûr. Je m'appelle Mehmet, j'ai trente ans. Je suis ingénieur."],
      [0, "Kaç yıllık deneyiminiz var?", "Combien d'années d'expérience avez-vous ?"],
      [1, "Beş yıl bir yazılım şirketinde çalıştım.", "J'ai travaillé cinq ans dans une entreprise de logiciels."],
      [0, "Neden bu işi istiyorsunuz?", "Pourquoi voulez-vous ce poste ?"],
      [1, "Yeni şeyler öğrenmek ve ekipte çalışmak istiyorum.", "Je veux apprendre de nouvelles choses et travailler en équipe."],
      [0, "Hangi dilleri konuşuyorsunuz?", "Quelles langues parlez-vous ?"],
      [1, "Türkçe, İngilizce ve biraz Fransızca.", "Turc, anglais et un peu de français."],
      [0, "Çok iyi. Size en kısa sürede dönüş yapacağız.", "Très bien. Nous vous répondrons dans les plus brefs délais."],
      [1, "Teşekkür ederim, iyi günler.", "Merci, bonne journée."]
    ]
  },
  {
    titre: "Au bureau", tr: "Ofiste", decor: "🖥️", decor3d: "bureau", fond: ["#3d5a80", "#e0fbfc"], sol: "#c5ccd3", mur: "#eef2f6",
    persos: [
      { nom: "Selin", voix: 1.2, avatar: { peau: "#e8b98f", cheveux: "#5a3e2b", coiffure: "long", haut: "#ee6c4d", lunettes: "#c1121f" } },
      { nom: "Thomas", voix: 0.9, avatar: { peau: "#f6d7bd", cheveux: "#8d5524", coiffure: "court", haut: "#98c1d9", yeux: "#3b6ea5" } }
    ],
    lignes: [
      [0, "Günaydın Thomas! Hafta sonun nasıl geçti?", "Bonjour Thomas ! Comment s'est passé ton week-end ?"],
      [1, "Günaydın! Çok iyiydi, ailemle denize gittik.", "Bonjour ! Très bien, je suis allé à la mer avec ma famille."],
      [0, "Ne güzel! Bugün saat ikide toplantı var, unutma.", "Super ! Il y a une réunion à quatorze heures aujourd'hui, n'oublie pas."],
      [1, "Teşekkürler. Raporu bitirmem lazım.", "Merci. Je dois finir le rapport."],
      [0, "Yardım ister misin?", "Tu veux de l'aide ?"],
      [1, "Evet, sunumu birlikte hazırlayalım mı?", "Oui, on prépare la présentation ensemble ?"],
      [0, "Olur. Öğle yemeğinden sonra bakalım.", "D'accord. Regardons ça après le déjeuner."],
      [1, "Anlaştık. Kahve ister misin?", "Ça marche. Tu veux un café ?"],
      [0, "Evet, lütfen. Sütlü olsun.", "Oui, s'il te plaît. Avec du lait."]
    ]
  },
  {
    titre: "À l'école", tr: "Okulda", decor: "🏫", decor3d: "classe", fond: ["#606c38", "#fefae0"], sol: "#c8b6a6", mur: "#f2e8cf",
    persos: [
      { nom: "Öğretmen", voix: 1.15, avatar: { peau: "#f2d0b1", cheveux: "#7a4b2a", coiffure: "chignon", haut: "#bc6c25", lunettes: "#333" } },
      { nom: "Ali", voix: 1.3, avatar: { peau: "#e0ac69", cheveux: "#1b1209", coiffure: "court", haut: "#219ebc", yeux: "#2b1a10" } }
    ],
    lignes: [
      [0, "Günaydın çocuklar! Ödevlerinizi yaptınız mı?", "Bonjour les enfants ! Vous avez fait vos devoirs ?"],
      [1, "Evet öğretmenim, yaptım.", "Oui, maîtresse, je les ai faits."],
      [0, "Aferin Ali! Bugün hayvanları öğreneceğiz.", "Bravo Ali ! Aujourd'hui, nous allons apprendre les animaux."],
      [1, "Öğretmenim, bir sorum var.", "Maîtresse, j'ai une question."],
      [0, "Tabii, sor bakalım.", "Bien sûr, vas-y."],
      [1, "Kedi ve köpek İngilizcede nasıl söylenir?", "Comment on dit chat et chien en anglais ?"],
      [0, "Kedi \"cat\", köpek \"dog\" demek.", "Chat se dit « cat » et chien « dog »."],
      [1, "Teşekkürler! Teneffüs ne zaman?", "Merci ! C'est quand la récréation ?"],
      [0, "On dakika sonra. Önce kitabı açalım.", "Dans dix minutes. D'abord, ouvrons le livre."]
    ]
  },
  {
    titre: "Cours de turc", tr: "Türkçe dersi", decor: "📚", decor3d: "classe", fond: ["#9c6644", "#ede0d4"], sol: "#c9b79c", mur: "#efe6d8",
    persos: [
      { nom: "Hoca", voix: 0.85, avatar: { peau: "#d4a373", cheveux: "#d9d9d9", coiffure: "court", haut: "#6c757d", lunettes: "#444", barbe: true } },
      { nom: "Camille", voix: 1.25, avatar: { peau: "#fbe0d0", cheveux: "#c1440e", coiffure: "boucles", haut: "#90be6d", yeux: "#3a6b35" } }
    ],
    lignes: [
      [0, "Merhaba Camille. Bugün geçmiş zamanı çalışacağız.", "Bonjour Camille. Aujourd'hui, nous allons travailler le passé."],
      [1, "Tamam hocam. Biraz zor ama seviyorum.", "D'accord, professeur. C'est un peu difficile mais j'aime ça."],
      [0, "Dün ne yaptın? Türkçe söyle.", "Qu'as-tu fait hier ? Dis-le en turc."],
      [1, "Dün sinemaya gittim ve film izledim.", "Hier, je suis allée au cinéma et j'ai regardé un film."],
      [0, "Mükemmel! \"Gittim\" ve \"izledim\" doğru.", "Parfait ! « Gittim » et « izledim » sont corrects."],
      [1, "Peki \"gidiyorum\" ne demek?", "Et « gidiyorum », ça veut dire quoi ?"],
      [0, "\"Gidiyorum\" şimdiki zaman: je vais.", "« Gidiyorum », c'est le présent : je vais."],
      [1, "Anladım. Bir daha tekrar eder misiniz?", "J'ai compris. Vous pouvez répéter encore une fois ?"],
      [0, "Tabii. Yavaş yavaş, acele yok.", "Bien sûr. Doucement, rien ne presse."]
    ]
  },
  {
    titre: "Chez le médecin", tr: "Doktorda", decor: "🩺", decor3d: "medecin", fond: ["#0077b6", "#caf0f8"], sol: "#dde5e8", mur: "#eef6f8",
    persos: [
      { nom: "Doktor", voix: 0.85, avatar: { peau: "#e0ac69", cheveux: "#3b2f2f", coiffure: "court", haut: "#48cae4", blouse: "#ffffff", lunettes: "#555" } },
      { nom: "Hasta", voix: 1.15, avatar: { peau: "#f3cfb3", cheveux: "#120c08", coiffure: "long", haut: "#e5677d" } }
    ],
    lignes: [
      [0, "Buyurun, şikâyetiniz nedir?", "Je vous écoute, qu'est-ce qui ne va pas ?"],
      [1, "Üç gündür boğazım ağrıyor ve öksürüyorum.", "J'ai mal à la gorge depuis trois jours et je tousse."],
      [0, "Ateşiniz var mı?", "Vous avez de la fièvre ?"],
      [1, "Evet, dün gece biraz vardı.", "Oui, un peu hier soir."],
      [0, "Ağzınızı açın lütfen... Boğazınız kırmızı.", "Ouvrez la bouche, s'il vous plaît… Votre gorge est rouge."],
      [1, "Ciddi bir şey mi?", "C'est grave ?"],
      [0, "Hayır, soğuk algınlığı. Size ilaç yazıyorum.", "Non, c'est un rhume. Je vous prescris un médicament."],
      [1, "Ne kadar dinlenmem lazım?", "Combien de temps dois-je me reposer ?"],
      [0, "İki gün evde kalın ve bol su için.", "Restez deux jours à la maison et buvez beaucoup d'eau."],
      [1, "Teşekkür ederim doktor bey.", "Merci, docteur."]
    ]
  },
  {
    titre: "À la banque", tr: "Bankada", decor: "🏦", decor3d: "banque", fond: ["#003049", "#a8dadc"], sol: "#cfd4d8", mur: "#eef0f2", enseigne: "#0b5394",
    persos: [
      { nom: "Banquière", voix: 1.15, avatar: { peau: "#f2d0b1", cheveux: "#3d2314", coiffure: "chignon", haut: "#003049", foulard: "#c1121f" } },
      { nom: "Client", voix: 0.9, avatar: { peau: "#d9a679", cheveux: "#5c3d2e", coiffure: "court", haut: "#669bbc", lunettes: "#333" } }
    ],
    lignes: [
      [0, "Hoş geldiniz, size nasıl yardımcı olabilirim?", "Bienvenue, comment puis-je vous aider ?"],
      [1, "Hesap açmak istiyorum.", "Je voudrais ouvrir un compte."],
      [0, "Kimliğiniz yanınızda mı?", "Vous avez votre pièce d'identité ?"],
      [1, "Evet, işte pasaportum.", "Oui, voici mon passeport."],
      [0, "Teşekkürler. Bir de adresinizi yazar mısınız?", "Merci. Pouvez-vous aussi écrire votre adresse ?"],
      [1, "Tabii. Kredi kartı da alabilir miyim?", "Bien sûr. Je peux aussi avoir une carte bancaire ?"],
      [0, "Evet, kartınız bir hafta içinde gelir.", "Oui, votre carte arrivera d'ici une semaine."],
      [1, "Döviz bozdurmak da istiyorum. Euro kuru ne kadar?", "Je veux aussi changer des devises. Quel est le cours de l'euro ?"],
      [0, "Bugün bir euro otuz beş lira.", "Aujourd'hui, un euro vaut trente-cinq livres."],
      [1, "Tamam, iki yüz euro bozdurayım.", "D'accord, je change deux cents euros."]
    ]
  },
  {
    titre: "À la poste", tr: "Postanede", decor: "✉️", decor3d: "banque", fond: ["#e9c46a", "#fff3b0"], sol: "#d6ccc2", mur: "#f5efe6", enseigne: "#f2c200",
    persos: [
      { nom: "Postier", voix: 0.8, avatar: { peau: "#c68642", cheveux: "#2a1a0e", coiffure: "casquette", chapeau: "#f2c200", haut: "#1d3557", moustache: true } },
      { nom: "Cliente", voix: 1.2, avatar: { peau: "#f6d7bd", cheveux: "#b5401f", coiffure: "long", haut: "#8338ec" } }
    ],
    lignes: [
      [1, "Merhaba, bu paketi Fransa'ya göndermek istiyorum.", "Bonjour, je voudrais envoyer ce colis en France."],
      [0, "Tartıya koyar mısınız? İki kilo.", "Vous pouvez le mettre sur la balance ? Deux kilos."],
      [1, "Ne kadar tutar?", "Combien ça coûte ?"],
      [0, "Normal gönderi altı yüz lira, hızlı gönderi bin lira.", "L'envoi normal fait six cents livres, l'envoi express mille livres."],
      [1, "Normal gönderi ne kadar sürer?", "L'envoi normal prend combien de temps ?"],
      [0, "Yaklaşık on gün.", "Environ dix jours."],
      [1, "Tamam, normal olsun. Bir de pul alabilir miyim?", "D'accord, en normal. Je peux aussi avoir des timbres ?"],
      [0, "Tabii, kaç tane?", "Bien sûr, combien ?"],
      [1, "Beş tane lütfen.", "Cinq, s'il vous plaît."]
    ]
  },
  {
    titre: "À la boulangerie", tr: "Fırında", decor: "🥖", decor3d: "boulangerie", fond: ["#b5651d", "#ffe8c2"], sol: "#d2b48c", mur: "#f6e7d0",
    persos: [
      { nom: "Fırıncı", voix: 0.85, avatar: { peau: "#e0ac69", cheveux: "#2b1d14", coiffure: "toque", haut: "#ffffff", tablier: "#b5651d", moustache: true } },
      { nom: "Müşteri", voix: 1.2, avatar: { peau: "#e8b98f", cheveux: "#120c08", coiffure: "chignon", haut: "#2a9d8f" } }
    ],
    lignes: [
      [0, "Günaydın! Ekmekler sıcacık, yeni çıktı.", "Bonjour ! Le pain est tout chaud, il vient de sortir."],
      [1, "Günaydın! İki ekmek ve üç simit lütfen.", "Bonjour ! Deux pains et trois simits, s'il vous plaît."],
      [0, "Poğaça da ister misiniz? Peynirli var.", "Vous voulez aussi des poğaças ? Il y en a au fromage."],
      [1, "Evet, dört tane peynirli poğaça alayım.", "Oui, je vais prendre quatre poğaças au fromage."],
      [0, "Başka bir şey?", "Autre chose ?"],
      [1, "Hayır, teşekkürler. Toplam ne kadar?", "Non, merci. Ça fait combien en tout ?"],
      [0, "Yüz elli lira.", "Cent cinquante livres."],
      [1, "Buyurun. Kolay gelsin!", "Tenez. Bon courage !"],
      [0, "Sağ olun, afiyet olsun!", "Merci, bon appétit !"]
    ]
  },
  {
    titre: "À la gare", tr: "Tren garında", decor: "🚆", decor3d: "gare", fond: ["#3a0ca3", "#bde0fe"], sol: "#a9a9a9", train: "#c1121f",
    persos: [
      { nom: "Guichetier", voix: 0.85, avatar: { peau: "#d4a373", cheveux: "#1a1a1a", coiffure: "casquette", chapeau: "#c1121f", haut: "#1d3557" } },
      { nom: "Voyageuse", voix: 1.2, avatar: { peau: "#fbe0d0", cheveux: "#c9a227", coiffure: "long", haut: "#e76f51", yeux: "#3b6ea5" } }
    ],
    lignes: [
      [1, "Merhaba, Ankara'ya bir bilet istiyorum.", "Bonjour, je voudrais un billet pour Ankara."],
      [0, "Hızlı trenle mi? Saat kaçta?", "En train rapide ? À quelle heure ?"],
      [1, "Evet, yarın sabah için.", "Oui, pour demain matin."],
      [0, "Saat sekiz buçukta bir tren var.", "Il y a un train à huit heures et demie."],
      [1, "Yolculuk kaç saat sürüyor?", "Le voyage dure combien d'heures ?"],
      [0, "Yaklaşık dört saat.", "Environ quatre heures."],
      [1, "Gidiş dönüş ne kadar?", "Combien coûte l'aller-retour ?"],
      [0, "Bin iki yüz lira. Öğrenci misiniz?", "Mille deux cents livres. Vous êtes étudiante ?"],
      [1, "Evet, işte öğrenci kartım.", "Oui, voici ma carte d'étudiante."],
      [0, "O zaman indirimli: sekiz yüz lira. İyi yolculuklar!", "Alors c'est à prix réduit : huit cents livres. Bon voyage !"]
    ]
  },
  {
    titre: "À l'aéroport", tr: "Havalimanında", decor: "✈️", decor3d: "aeroport", fond: ["#023047", "#8ecae6"], sol: "#d9dee3", mur: "#e9eef3",
    persos: [
      { nom: "Hôtesse", voix: 1.2, avatar: { peau: "#f2d0b1", cheveux: "#2e1a12", coiffure: "chignon", haut: "#c1121f", foulard: "#ffffff" } },
      { nom: "Passager", voix: 0.9, avatar: { peau: "#f6d7bd", cheveux: "#5c3d2e", coiffure: "court", haut: "#264653", lunettes: "#333" } }
    ],
    lignes: [
      [0, "İyi günler. Pasaportunuz ve biletiniz lütfen.", "Bonjour. Votre passeport et votre billet, s'il vous plaît."],
      [1, "Buyurun. Paris uçuşu için.", "Voilà. C'est pour le vol de Paris."],
      [0, "Kaç bavulunuz var?", "Combien de valises avez-vous ?"],
      [1, "Bir bavul ve bir el çantası.", "Une valise et un bagage à main."],
      [0, "Cam kenarı mı, koridor mu istersiniz?", "Vous préférez côté hublot ou côté couloir ?"],
      [1, "Cam kenarı lütfen.", "Côté hublot, s'il vous plaît."],
      [0, "İşte biniş kartınız. Kapı on iki.", "Voici votre carte d'embarquement. Porte douze."],
      [1, "Uçak saat kaçta kalkıyor?", "L'avion décolle à quelle heure ?"],
      [0, "On dörtte. Biniş on üç otuzda başlıyor.", "À quatorze heures. L'embarquement commence à treize heures trente."],
      [1, "Teşekkürler, iyi günler!", "Merci, bonne journée !"]
    ]
  },
  {
    titre: "Dans le bus", tr: "Otobüste", decor: "🚌", decor3d: "bus", fond: ["#1d6fb8", "#cdeafe"], sol: "#9aa0a6", bus: "#1d6fb8",
    persos: [
      { nom: "Yolcu", voix: 1.15, avatar: { peau: "#e8b98f", cheveux: "#120c08", coiffure: "long", haut: "#ffb703" } },
      { nom: "Amca", voix: 0.75, avatar: { peau: "#d9a679", cheveux: "#d9d9d9", coiffure: "chauve", haut: "#6c757d", moustache: true } }
    ],
    lignes: [
      [0, "Affedersiniz, bu otobüs Taksim'e gidiyor mu?", "Excusez-moi, ce bus va à Taksim ?"],
      [1, "Evet kızım, gidiyor.", "Oui ma fille, il y va."],
      [0, "Kaç durak var?", "Il y a combien d'arrêts ?"],
      [1, "Altı durak. Yaklaşık yirmi dakika.", "Six arrêts. Environ vingt minutes."],
      [0, "İstanbulkart ile ödeyebilir miyim?", "Je peux payer avec l'Istanbulkart ?"],
      [1, "Evet, kartı makineye okut.", "Oui, passe ta carte devant la machine."],
      [0, "Taksim'e gelince bana söyler misiniz?", "Vous pouvez me prévenir quand on arrive à Taksim ?"],
      [1, "Tabii, merak etme.", "Bien sûr, ne t'inquiète pas."],
      [1, "İşte, bir sonraki durak Taksim.", "Voilà, le prochain arrêt, c'est Taksim."],
      [0, "Çok teşekkürler, iyi günler!", "Merci beaucoup, bonne journée !"]
    ]
  },
  {
    titre: "À la plage", tr: "Plajda", decor: "🏖️", decor3d: "plage", fond: ["#00b4d8", "#ffe5b4"], sol: "#f1d9a7",
    persos: [
      { nom: "Deniz", voix: 0.95, avatar: { peau: "#c68642", cheveux: "#1b1209", coiffure: "boucles", haut: "#06d6a0" } },
      { nom: "Elif", voix: 1.25, avatar: { peau: "#e0ac69", cheveux: "#3d2314", coiffure: "long", haut: "#ef476f", lunettes: "#111" } }
    ],
    lignes: [
      [0, "Hava çok sıcak! Denize girelim mi?", "Il fait très chaud ! On va se baigner ?"],
      [1, "Evet, ama önce güneş kremi süreyim.", "Oui, mais d'abord je mets de la crème solaire."],
      [0, "Su soğuk mu acaba?", "L'eau est froide, à ton avis ?"],
      [1, "Hayır, Antalya'da deniz hep ılık.", "Non, à Antalya la mer est toujours tiède."],
      [0, "Sonra dondurma yiyelim mi?", "Après, on mange une glace ?"],
      [1, "Olur! Ben çikolatalı istiyorum.", "D'accord ! Moi, je veux une glace au chocolat."],
      [0, "Ben de limonlu. Akşam ne yapalım?", "Et moi au citron. Qu'est-ce qu'on fait ce soir ?"],
      [1, "Sahilde yürüyüş yapalım ve gün batımını izleyelim.", "Promenons-nous sur la plage et regardons le coucher du soleil."]
    ]
  },
  {
    titre: "Au Grand Bazar", tr: "Kapalıçarşı'da", decor: "🧿", decor3d: "marche", fond: ["#7f5539", "#ffd6a5"], sol: "#c2a27a",
    persos: [
      { nom: "Esnaf", voix: 0.8, avatar: { peau: "#d4a373", cheveux: "#2a1a0e", coiffure: "court", haut: "#7f5539", moustache: true, barbe: true } },
      { nom: "Turist", voix: 1.15, avatar: { peau: "#fbe0d0", cheveux: "#c9a227", coiffure: "chignon", haut: "#4361ee", lunettes: "#333" } }
    ],
    lignes: [
      [0, "Buyurun, bakmak bedava! Halı, nazar boncuğu, seramik...", "Je vous en prie, regarder c'est gratuit ! Tapis, œils contre le mauvais œil, céramiques…"],
      [1, "Bu tabak çok güzel. Fiyatı ne?", "Cette assiette est très belle. Quel est son prix ?"],
      [0, "Sekiz yüz lira. El yapımı.", "Huit cents livres. C'est fait main."],
      [1, "Biraz pahalı. Beş yüz olur mu?", "C'est un peu cher. Cinq cents, ça va ?"],
      [0, "Olmaz abla, yedi yüz olsun.", "Impossible madame, disons sept cents."],
      [1, "Altı yüz? İki tane alırım.", "Six cents ? J'en prends deux."],
      [0, "Tamam, sizin için iki tane bin iki yüz lira.", "D'accord, pour vous, les deux pour mille deux cents livres."],
      [1, "Anlaştık! Kartla ödeyebilir miyim?", "Marché conclu ! Je peux payer par carte ?"],
      [0, "Tabii. Bir de nazar boncuğu hediye!", "Bien sûr. Et un œil porte-bonheur en cadeau !"]
    ]
  },
  {
    titre: "Parler de la météo", tr: "Hava durumu", decor: "🌦️", decor3d: "parc", fond: ["#577590", "#d9ed92"], sol: "#90be6d",
    persos: [
      { nom: "Komşu", voix: 0.85, avatar: { peau: "#e0ac69", cheveux: "#7a7a7a", coiffure: "casquette", chapeau: "#606c38", haut: "#bc6c25", moustache: true } },
      { nom: "Julie", voix: 1.2, avatar: { peau: "#f6d7bd", cheveux: "#6b3e26", coiffure: "boucles", haut: "#e9c46a" } }
    ],
    lignes: [
      [0, "Günaydın komşu! Bugün hava ne güzel!", "Bonjour, voisine ! Quel beau temps aujourd'hui !"],
      [1, "Evet, güneşli ve ılık. Dün çok yağmur yağdı.", "Oui, il fait beau et doux. Hier, il a beaucoup plu."],
      [0, "Yarın da kar yağacakmış.", "Il paraît qu'il va neiger demain."],
      [1, "Gerçekten mi? Çok soğuk olacak!", "Vraiment ? Il va faire très froid !"],
      [0, "Evet, sıfırın altında beş derece.", "Oui, moins cinq degrés."],
      [1, "O zaman kalın mont giymem lazım.", "Alors je dois mettre une grosse doudoune."],
      [0, "Fransa'da kış nasıl?", "Comment est l'hiver en France ?"],
      [1, "Paris'te soğuk ama az kar yağar.", "À Paris il fait froid, mais il neige peu."]
    ]
  },
  {
    titre: "Les loisirs", tr: "Hobiler", decor: "⚽", decor3d: "parc", fond: ["#2b9348", "#eeef20"], sol: "#80b918",
    persos: [
      { nom: "Burak", voix: 0.9, avatar: { peau: "#c68642", cheveux: "#0d0d0d", coiffure: "court", haut: "#d00000" } },
      { nom: "Hugo", voix: 0.95, avatar: { peau: "#f6d7bd", cheveux: "#c9a227", coiffure: "boucles", haut: "#023e8a", yeux: "#3b6ea5" } }
    ],
    lignes: [
      [0, "Boş zamanlarında ne yapmayı seversin?", "Qu'est-ce que tu aimes faire pendant ton temps libre ?"],
      [1, "Futbol oynamayı ve kitap okumayı severim.", "J'aime jouer au foot et lire des livres."],
      [0, "Ben de futbolu çok severim! Hangi takımı tutuyorsun?", "Moi aussi, j'adore le foot ! Tu supportes quelle équipe ?"],
      [1, "Paris'i tutuyorum. Sen?", "Je supporte Paris. Et toi ?"],
      [0, "Ben Galatasaray'lıyım. Maçlara gitmeyi severim.", "Moi, je suis pour Galatasaray. J'aime aller aux matchs."],
      [1, "Başka hobin var mı?", "Tu as d'autres passe-temps ?"],
      [0, "Gitar çalıyorum ve fotoğraf çekiyorum.", "Je joue de la guitare et je fais de la photo."],
      [1, "Harika! Cumartesi birlikte maç izleyelim mi?", "Super ! On regarde un match ensemble samedi ?"],
      [0, "Olur, bizim evde izleriz!", "D'accord, on le regarde chez nous !"]
    ]
  },
  {
    titre: "Chez le coiffeur", tr: "Kuaförde", decor: "💇", decor3d: "magasin", fond: ["#b5179e", "#ffd6ff"], sol: "#e5dcd3", mur: "#fbeef8",
    persos: [
      { nom: "Kuaför", voix: 0.95, avatar: { peau: "#e0ac69", cheveux: "#1b1209", coiffure: "boucles", haut: "#2b2d42", barbe: true } },
      { nom: "Cliente", voix: 1.2, avatar: { peau: "#f3cfb3", cheveux: "#6b3e26", coiffure: "long", haut: "#f72585" } }
    ],
    lignes: [
      [0, "Hoş geldiniz! Nasıl bir kesim istersiniz?", "Bienvenue ! Quelle coupe voulez-vous ?"],
      [1, "Sadece uçlarını alın lütfen. Çok kısa olmasın.", "Coupez seulement les pointes, s'il vous plaît. Pas trop court."],
      [0, "Tamam. Boya da ister misiniz?", "D'accord. Voulez-vous aussi une coloration ?"],
      [1, "Hayır, bugün sadece kesim ve fön.", "Non, aujourd'hui seulement une coupe et un brushing."],
      [0, "Su sıcaklığı iyi mi?", "La température de l'eau vous convient ?"],
      [1, "Evet, çok iyi.", "Oui, très bien."],
      [0, "İşte, nasıl oldu? Beğendiniz mi?", "Voilà, qu'en pensez-vous ? Ça vous plaît ?"],
      [1, "Çok güzel olmuş, ellerinize sağlık!", "C'est très réussi, merci beaucoup !"]
    ]
  },
  {
    titre: "Au téléphone", tr: "Telefonda", decor: "📱", decor3d: "bureau", fond: ["#4361ee", "#e0e7ff"], sol: "#c5ccd3", mur: "#eef1fb",
    persos: [
      { nom: "Sekreter", voix: 1.2, avatar: { peau: "#e8b98f", cheveux: "#2e1a12", coiffure: "chignon", haut: "#4361ee", lunettes: "#555" } },
      { nom: "Arayan", voix: 0.9, avatar: { peau: "#f6d7bd", cheveux: "#7a4b2a", coiffure: "court", haut: "#4cc9f0" } }
    ],
    lignes: [
      [0, "Alo, Güneş Diş Kliniği, buyurun.", "Allô, clinique dentaire Güneş, je vous écoute."],
      [1, "Merhaba, randevu almak istiyorum.", "Bonjour, je voudrais prendre rendez-vous."],
      [0, "Hangi gün sizin için uygun?", "Quel jour vous convient ?"],
      [1, "Perşembe öğleden sonra olabilir mi?", "Jeudi après-midi, c'est possible ?"],
      [0, "Perşembe saat üçte boş yer var.", "Jeudi, il y a une place libre à quinze heures."],
      [1, "Çok iyi, o saati alayım.", "Très bien, je prends cet horaire."],
      [0, "Adınızı ve telefon numaranızı alabilir miyim?", "Puis-je avoir votre nom et votre numéro de téléphone ?"],
      [1, "Adım Pierre Martin. Numaram sıfır beş yüz otuz iki...", "Je m'appelle Pierre Martin. Mon numéro est le zéro cinq cent trente-deux…"],
      [0, "Teşekkürler. Perşembe görüşmek üzere!", "Merci. À jeudi !"]
    ]
  }
];

// Lieux sur les cartes : [quartier d'Istanbul, quartier de Paris si la scène sert aussi dans l'app française]
const LIEUX_PLUS = {
  "En famille": ["uskudar", "belleville"], "Louer un appartement": ["kadikoy"], "Un anniversaire": ["besiktas", "marais"],
  "En cuisine": ["balat", "belleville"], "Entretien d'embauche": ["levent", "defense"], "Au bureau": ["levent", "defense"],
  "À l'école": ["uskudar", "montparnasse"], "Cours de turc": ["galata"], "Chez le médecin": ["nisantasi", "stgermain"],
  "À la banque": ["taksim"], "À la poste": ["kadikoy"], "À la boulangerie": ["kadikoy"], "À la gare": ["eminonu"],
  "À l'aéroport": ["havalimani"], "Dans le bus": ["taksim"], "À la plage": ["adalar"], "Au Grand Bazar": ["kapalicarsi"],
  "Parler de la météo": ["sultanahmet"], "Les loisirs": ["besiktas", "belleville"], "Chez le coiffeur": ["nisantasi", "marais"],
  "Au téléphone": ["ortakoy"]
};
// Noms des rôles en turc pour l'app française
const NOMS_TR = { "Directrice": "Müdür", "Candidat": "Aday", "Cliente": "Müşteri", "Propriétaire": "Ev sahibi", "Locataire": "Kiracı" };
SCENES_PLUS.forEach(s => {
  const [ist, par] = LIEUX_PLUS[s.titre] || [];
  s.ist = ist; if (par) s.par = par;
  s.persos.forEach(p => { p.nomTr = NOMS_TR[p.nom] || p.nom; });
});
