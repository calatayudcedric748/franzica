// Scènes vidéo (Fransızca Öğren) : dialogues de la vie courante en France joués par des avatars 3D.
// Même format que l'application turque, mais :
//   titre = titre turc affiché, tr = titre français
//   lignes : [indice du personnage, texte FRANÇAIS dit à voix haute, sous-titre TURC]
// decor3d : cafe, restaurant, marche, taxi, hotel, pharmacie, magasin, rue, parc
const DIALOGUES = [
  {
    titre: "Kafede", tr: "Au café", decor: "☕", decor3d: "cafe", fond: ["#8d5524", "#e0a96d"], sol: "#c9a27e", mur: "#f1dcc0",
    persos: [
      { nom: "Garson", voix: 0.8, avatar: { peau: "#f1c9a5", cheveux: "#1b1209", coiffure: "court", haut: "#ffffff", tablier: "#2b2b2b", moustache: true, bas: "#222" } },
      { nom: "Müşteri", voix: 1.25, avatar: { peau: "#e8b98f", cheveux: "#120c08", coiffure: "long", haut: "#e5677d", yeux: "#2b1a10", bas: "#3d405b" } }
    ],
    lignes: [
      [0, "Bonjour madame ! Qu'est-ce que je vous sers ?", "Merhaba hanımefendi! Size ne getireyim?"],
      [1, "Bonjour ! Un café crème, s'il vous plaît.", "Merhaba! Bir sütlü kahve lütfen."],
      [0, "Avec ceci ?", "Başka bir şey?"],
      [1, "Un croissant aussi, s'il vous plaît.", "Bir de kruvasan lütfen."],
      [0, "Très bien. Sur place ou à emporter ?", "Çok iyi. Burada mı, paket mi?"],
      [1, "Sur place, merci.", "Burada, teşekkürler."],
      [0, "Voilà. Bon appétit !", "Buyurun. Afiyet olsun!"],
      [1, "L'addition, s'il vous plaît. C'est combien ?", "Hesap lütfen. Ne kadar?"],
      [0, "Ça fait cinq euros cinquante.", "Beş euro elli sent ediyor."],
      [1, "Voilà. Merci, bonne journée !", "Buyurun. Teşekkürler, iyi günler!"]
    ]
  },
  {
    titre: "Tanışma", tr: "Se présenter", decor: "🤝", decor3d: "parc", fond: ["#1e6091", "#9ad1d4"], sol: "#8cc084",
    persos: [
      { nom: "Lucas", voix: 0.85, avatar: { peau: "#f6d7bd", cheveux: "#c9a227", coiffure: "court", haut: "#3a86ff", lunettes: "#333", yeux: "#3b6ea5", bas: "#495057" } },
      { nom: "Ayşe", voix: 1.25, avatar: { peau: "#e8b98f", cheveux: "#120c08", coiffure: "chignon", haut: "#e63946", yeux: "#2b1a10", bas: "#1d3557" } }
    ],
    lignes: [
      [0, "Salut ! Je m'appelle Lucas. Et toi, comment tu t'appelles ?", "Selam! Benim adım Lucas. Ya senin adın ne?"],
      [1, "Salut Lucas ! Je m'appelle Ayşe.", "Selam Lucas! Benim adım Ayşe."],
      [0, "Enchanté ! Tu viens d'où ?", "Memnun oldum! Nerelisin?"],
      [1, "Je suis turque. Je viens d'Istanbul.", "Türküm. İstanbul'dan geliyorum."],
      [0, "C'est génial ! Tu parles bien français.", "Harika! İyi Fransızca konuşuyorsun."],
      [1, "Merci, j'apprends depuis six mois.", "Teşekkürler, altı aydır öğreniyorum."],
      [0, "Bravo ! Tu habites à Paris ?", "Bravo! Paris'te mi yaşıyorsun?"],
      [1, "Oui, j'étudie à l'université.", "Evet, üniversitede okuyorum."],
      [0, "Super ! À bientôt alors !", "Süper! O zaman görüşürüz!"]
    ]
  },
  {
    titre: "Pazarda", tr: "Au marché", decor: "🍅", decor3d: "marche", fond: ["#2d6a4f", "#b7e4c7"], sol: "#cdb38f",
    persos: [
      { nom: "Satıcı", voix: 0.8, avatar: { peau: "#e0ac69", cheveux: "#2a1a0e", coiffure: "casquette", chapeau: "#2a9d8f", haut: "#f1faee", tablier: "#2a9d8f", moustache: true } },
      { nom: "Müşteri", voix: 1.2, avatar: { peau: "#f1c27d", cheveux: "#b5401f", coiffure: "long", haut: "#ffb703", yeux: "#5a3e2b" } }
    ],
    lignes: [
      [0, "Bonjour madame, qu'est-ce qu'il vous faut ?", "Merhaba hanımefendi, neye ihtiyacınız var?"],
      [1, "Bonjour ! Elles sont à combien, les tomates ?", "Merhaba! Domatesler kaç para?"],
      [0, "Trois euros le kilo.", "Kilosu üç euro."],
      [1, "C'est un peu cher ! Vous faites un prix ?", "Biraz pahalı! İndirim yapar mısınız?"],
      [0, "Pour vous, deux euros cinquante.", "Size iki euro elli olsun."],
      [1, "D'accord, j'en prends deux kilos.", "Tamam, iki kilo alıyorum."],
      [0, "Et avec ça ?", "Başka bir şey?"],
      [1, "Non, ce sera tout. Merci !", "Hayır, bu kadar. Teşekkürler!"]
    ]
  },
  {
    titre: "Takside", tr: "En taxi", decor: "🚕", decor3d: "taxi", fond: ["#f4a261", "#ffe8a3"], sol: "#8d99ae",
    persos: [
      { nom: "Şoför", voix: 0.75, avatar: { peau: "#d4a373", cheveux: "#3b2f2f", coiffure: "casquette", chapeau: "#264653", haut: "#6c757d", barbe: true } },
      { nom: "Yolcu", voix: 1.1, avatar: { peau: "#8d5524", cheveux: "#0d0d0d", coiffure: "boucles", haut: "#fb8500", yeux: "#2b1a10", bas: "#264653" } }
    ],
    lignes: [
      [0, "Bonjour ! Où est-ce que je vous emmène ?", "Merhaba! Sizi nereye götüreyim?"],
      [1, "À la tour Eiffel, s'il vous plaît.", "Eyfel Kulesi'ne lütfen."],
      [0, "Très bien. Vous êtes en vacances ?", "Çok iyi. Tatilde misiniz?"],
      [1, "Oui, c'est ma première fois à Paris.", "Evet, Paris'e ilk gelişim."],
      [0, "Il y a beaucoup de circulation aujourd'hui.", "Bugün trafik çok yoğun."],
      [1, "Ce n'est pas grave, je ne suis pas pressé.", "Önemli değil, acelem yok."],
      [0, "Nous sommes arrivés. Ça fait vingt euros.", "Geldik. Yirmi euro tutuyor."],
      [1, "Voilà. Je peux avoir un reçu ?", "Buyurun. Fiş alabilir miyim?"],
      [0, "Bien sûr. Bonne visite !", "Tabii. İyi geziler!"]
    ]
  },
  {
    titre: "Otelde", tr: "À l'hôtel", decor: "🏨", decor3d: "hotel", fond: ["#3c096c", "#c77dff"], sol: "#d6c7b0", mur: "#e9dfd0",
    persos: [
      { nom: "Resepsiyonist", voix: 1.2, avatar: { peau: "#f2d0b1", cheveux: "#e0c068", coiffure: "chignon", haut: "#1d3557", foulard: "#e63946", yeux: "#3b6ea5" } },
      { nom: "Müşteri", voix: 0.85, avatar: { peau: "#c58c5c", cheveux: "#1a1a1a", coiffure: "court", haut: "#d4a373", lunettes: "#6b4f2a", barbe: true } }
    ],
    lignes: [
      [0, "Bonsoir monsieur, bienvenue ! Je peux vous aider ?", "İyi akşamlar efendim, hoş geldiniz! Yardımcı olabilir miyim?"],
      [1, "Bonsoir ! J'ai une réservation au nom de Yılmaz.", "İyi akşamlar! Yılmaz adına bir rezervasyonum var."],
      [0, "Oui, une chambre pour trois nuits.", "Evet, üç gecelik bir oda."],
      [1, "C'est ça. Le petit-déjeuner est compris ?", "Doğru. Kahvaltı dahil mi?"],
      [0, "Oui, il est servi de sept heures à dix heures.", "Evet, saat yediden ona kadar servis ediliyor."],
      [1, "Parfait. Il y a le wifi dans la chambre ?", "Mükemmel. Odada wifi var mı?"],
      [0, "Oui, voici le mot de passe et votre clé.", "Evet, işte şifre ve anahtarınız."],
      [1, "Merci beaucoup. Bonne soirée !", "Çok teşekkürler. İyi akşamlar!"]
    ]
  },
  {
    titre: "Yol sormak", tr: "Demander son chemin", decor: "🗼", decor3d: "rue", fond: ["#023e8a", "#90e0ef"], sol: "#cbbfa9",
    persos: [
      { nom: "Turist", voix: 1.1, avatar: { peau: "#e8b98f", cheveux: "#2b1a10", coiffure: "long", haut: "#2a9d8f", yeux: "#3a2a1a" } },
      { nom: "Yoldan geçen", voix: 0.75, avatar: { peau: "#f3d2b8", cheveux: "#d9d9d9", coiffure: "chauve", haut: "#7f5539", moustache: true, lunettes: "#444" } }
    ],
    lignes: [
      [0, "Excusez-moi monsieur, où est le musée du Louvre ?", "Affedersiniz beyefendi, Louvre Müzesi nerede?"],
      [1, "Allez tout droit, puis tournez à gauche.", "Dümdüz gidin, sonra sola dönün."],
      [0, "C'est loin d'ici ?", "Buradan uzak mı?"],
      [1, "Non, c'est à dix minutes à pied.", "Hayır, yürüyerek on dakika."],
      [0, "Et la station de métro, s'il vous plaît ?", "Peki metro istasyonu nerede?"],
      [1, "Elle est juste à côté du musée.", "Müzenin hemen yanında."],
      [0, "Merci beaucoup, monsieur !", "Çok teşekkürler, beyefendi!"],
      [1, "Je vous en prie. Bonne journée !", "Rica ederim. İyi günler!"]
    ]
  },
  {
    titre: "Lokantada", tr: "Au restaurant", decor: "🍽️", decor3d: "restaurant", fond: ["#9d0208", "#f48c06"], sol: "#a47148", mur: "#f2e2c4",
    persos: [
      { nom: "Garson", voix: 0.85, avatar: { peau: "#f1c9a5", cheveux: "#2b1d14", coiffure: "toque", haut: "#ffffff", barbe: true, bas: "#222" } },
      { nom: "Müşteri", voix: 1.2, avatar: { peau: "#f5d5c0", cheveux: "#2e1a12", coiffure: "boucles", haut: "#7b2cbf", lunettes: "#c1121f" } }
    ],
    lignes: [
      [0, "Bonsoir ! Vous avez réservé ?", "İyi akşamlar! Rezervasyonunuz var mı?"],
      [1, "Non. Vous avez une table pour deux ?", "Hayır. İki kişilik masanız var mı?"],
      [0, "Oui, suivez-moi. Voici la carte.", "Evet, beni takip edin. İşte menü."],
      [1, "Qu'est-ce que vous me conseillez ?", "Bana ne tavsiye edersiniz?"],
      [0, "Le plat du jour : un poulet rôti avec des frites.", "Günün yemeği: patates kızartmalı fırın tavuk."],
      [1, "Très bien, je prends ça. Et une carafe d'eau.", "Çok iyi, onu alıyorum. Bir de sürahi su."],
      [0, "Vous voulez un dessert ?", "Tatlı ister misiniz?"],
      [1, "Oui, une crème brûlée, s'il vous plaît.", "Evet, bir krem brüle lütfen."],
      [0, "Très bon choix !", "Çok iyi bir seçim!"],
      [1, "C'était délicieux. L'addition, s'il vous plaît.", "Çok lezzetliydi. Hesap lütfen."]
    ]
  },
  {
    titre: "Mağazada", tr: "Acheter des vêtements", decor: "👕", decor3d: "magasin", fond: ["#6d597a", "#e5c1d0"], sol: "#d8d0c8", mur: "#f7ede2",
    persos: [
      { nom: "Satıcı", voix: 1.2, avatar: { peau: "#f2d0b1", cheveux: "#3d2314", coiffure: "long", haut: "#2b2d42", foulard: "#ffb4a2" } },
      { nom: "Müşteri", voix: 0.9, avatar: { peau: "#e0ac69", cheveux: "#5c3d2e", coiffure: "court", haut: "#90be6d", yeux: "#4a2c17" } }
    ],
    lignes: [
      [0, "Bonjour ! Je peux vous aider ?", "Merhaba! Yardımcı olabilir miyim?"],
      [1, "Oui, je cherche une veste.", "Evet, bir ceket arıyorum."],
      [0, "Quelle taille faites-vous ?", "Hangi bedeni giyiyorsunuz?"],
      [1, "Je fais du M.", "M beden giyiyorum."],
      [0, "Voici une veste bleue. Vous voulez l'essayer ?", "İşte mavi bir ceket. Denemek ister misiniz?"],
      [1, "Oui. Où sont les cabines d'essayage ?", "Evet. Deneme kabinleri nerede?"],
      [0, "Au fond, à droite.", "En arkada, sağda."],
      [1, "Elle me va bien. Elle coûte combien ?", "Bana iyi oldu. Ne kadar?"],
      [0, "Quarante-cinq euros.", "Kırk beş euro."],
      [1, "Je la prends. Je peux payer par carte ?", "Alıyorum. Kartla ödeyebilir miyim?"]
    ]
  },
  {
    titre: "Eczanede", tr: "À la pharmacie", decor: "💊", decor3d: "pharmacie", fond: ["#0b6e4f", "#a7e8bd"], sol: "#e2e8e4", mur: "#eef6f2",
    persos: [
      { nom: "Eczacı", voix: 1.15, avatar: { peau: "#f1c9a5", cheveux: "#0f0a06", coiffure: "long", haut: "#48cae4", blouse: "#ffffff", lunettes: "#555" } },
      { nom: "Müşteri", voix: 0.9, avatar: { peau: "#d9a066", cheveux: "#7a4b2a", coiffure: "boucles", haut: "#d62828" } }
    ],
    lignes: [
      [0, "Bonjour, qu'est-ce qui ne va pas ?", "Merhaba, neyiniz var?"],
      [1, "J'ai mal à la tête et j'ai de la fièvre.", "Başım ağrıyor ve ateşim var."],
      [0, "Depuis quand ?", "Ne zamandan beri?"],
      [1, "Depuis hier soir.", "Dün akşamdan beri."],
      [0, "Prenez ce médicament trois fois par jour.", "Bu ilacı günde üç kez alın."],
      [1, "Avant ou après les repas ?", "Yemekten önce mi, sonra mı?"],
      [0, "Après les repas. Et buvez beaucoup d'eau.", "Yemekten sonra. Ve bol su için."],
      [1, "Merci beaucoup. Au revoir !", "Çok teşekkürler. Hoşça kalın!"],
      [0, "Au revoir, et bon rétablissement !", "Hoşça kalın, geçmiş olsun!"]
    ]
  }
];
