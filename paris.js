// =====================================================================
// Paris : scènes propres à la ville, scènes communes retournées en français,
// et carte interactive de Paris.
// Les scènes S(...) sont écrites comme dans l'app turque ([personnage, turc, français])
// puis converties : le français est dit à voix haute, le turc sert de sous-titre.
// =====================================================================

const SCENES_PARIS = [
  S("Bateau-mouche sur la Seine", "Seine'de tekne turu", "⛴️", "bateau", ["#0077b6", "#90e0ef"], ["guide", "mehmet"], "/seine", [
    [0, "Hoş geldiniz! Şimdi Seine nehrinde geziyoruz.", "Bienvenue à bord ! Nous naviguons maintenant sur la Seine."],
    [1, "Şu büyük kilise Notre-Dame mı?", "Cette grande église, c'est Notre-Dame ?"],
    [0, "Evet, Cité adasında. Sekiz yüz yıllık bir katedral.", "Oui, sur l'île de la Cité. C'est une cathédrale vieille de huit cents ans."],
    [1, "Paris'te kaç köprü var?", "Il y a combien de ponts à Paris ?"],
    [0, "Otuz yedi köprü var. En eskisi Pont Neuf.", "Il y a trente-sept ponts. Le plus ancien est le Pont-Neuf."],
    [1, "Adı \"yeni köprü\" ama en eskisi mi? Çok komik!", "Il s'appelle « pont neuf » mais c'est le plus vieux ? C'est drôle !"],
    [0, "Evet! Şimdi sağda Louvre Müzesi'ni görüyorsunuz.", "Oui ! Maintenant, à droite, vous voyez le musée du Louvre."],
    [1, "Muhteşem! Akşam ışıklarla daha da güzel olmalı.", "Magnifique ! Le soir, avec les lumières, ça doit être encore plus beau."]
  ]),
  S("À la tour Eiffel", "Eyfel Kulesi'nde", "🗼", "monument", ["#6b5b4b", "#ffd6a5"], ["guichet", "elif"], "/eiffel", [
    [1, "Merhaba, zirve için iki bilet lütfen.", "Bonjour, deux billets pour le sommet, s'il vous plaît."],
    [0, "Asansörle mi, merdivenle mi?", "Par l'ascenseur ou par l'escalier ?"],
    [1, "Asansörle. Merdiven kaç basamak?", "Par l'ascenseur. L'escalier, c'est combien de marches ?"],
    [0, "İkinci kata kadar yedi yüz basamak!", "Sept cents marches jusqu'au deuxième étage !"],
    [1, "Asansör daha iyi o zaman. Ne kadar?", "Alors l'ascenseur, c'est mieux. C'est combien ?"],
    [0, "Kişi başı otuz beş euro.", "Trente-cinq euros par personne."],
    [1, "Yukarıda ne kadar bekleyebiliriz?", "On peut rester combien de temps en haut ?"],
    [0, "İstediğiniz kadar. Gün batımında manzara harika!", "Autant que vous voulez. Au coucher du soleil, la vue est superbe !"]
  ]),
  S("Le 14 Juillet", "14 Temmuz", "🎆", "monument", ["#1d3557", "#e63946"], ["camille", "can"], "/eiffel", [
    [1, "Neden herkes burada toplanıyor?", "Pourquoi tout le monde se rassemble ici ?"],
    [0, "Bugün 14 Temmuz, Fransa'nın milli bayramı!", "Aujourd'hui, c'est le 14 Juillet, la fête nationale française !"],
    [1, "Ne kutlanıyor?", "Qu'est-ce qu'on fête ?"],
    [0, "1789'da Bastille'in alınmasını.", "La prise de la Bastille, en 1789."],
    [1, "Sabah gördüğüm uçaklar da bunun için miydi?", "Les avions que j'ai vus ce matin, c'était pour ça ?"],
    [0, "Evet, Champs-Élysées'de askeri geçit vardı.", "Oui, il y avait le défilé militaire sur les Champs-Élysées."],
    [1, "Havai fişek ne zaman başlıyor?", "Le feu d'artifice commence quand ?"],
    [0, "Saat on bir civarı. Kulenin üstünde olacak!", "Vers vingt-trois heures. Il sera au-dessus de la tour !"]
  ]),
  S("Au musée du Louvre", "Louvre Müzesi'nde", "🖼️", "musee", ["#c9a227", "#f1ece4"], ["agent", "deniz"], "/louvre", [
    [1, "Affedersiniz, Mona Lisa nerede?", "Excusez-moi, où est la Joconde ?"],
    [0, "Denon kanadında, birinci katta. Okları takip edin.", "Dans l'aile Denon, au premier étage. Suivez les flèches."],
    [1, "Çok kalabalık mı?", "Il y a beaucoup de monde ?"],
    [0, "Evet, öğleden sonra çok kalabalık. Sabah daha sakin.", "Oui, l'après-midi il y a foule. Le matin, c'est plus calme."],
    [1, "Müzeyi gezmek kaç saat sürer?", "Il faut combien d'heures pour visiter le musée ?"],
    [0, "Her şeyi görmek için günler lazım!", "Pour tout voir, il faudrait des jours !"],
    [1, "O zaman sadece en ünlü eserleri göreyim.", "Alors je vais voir seulement les œuvres les plus célèbres."],
    [0, "Sesli rehber alın, çok işinize yarar.", "Prenez un audioguide, il vous sera très utile."]
  ]),
  S("Au musée d'Orsay", "Orsay Müzesi'nde", "🎨", "musee", ["#7b2cbf", "#e0aaff"], ["guide", "kemal"], "/stgermain", [
    [0, "Bu müze eskiden bir tren garıydı.", "Ce musée était autrefois une gare."],
    [1, "Gerçekten mi? Bu yüzden büyük bir saat var!", "Vraiment ? C'est pour ça qu'il y a une grande horloge !"],
    [0, "Evet. Burada izlenimci ressamların tabloları var.", "Oui. Ici, il y a les tableaux des peintres impressionnistes."],
    [1, "Monet'nin tabloları hangi salonda?", "Les tableaux de Monet sont dans quelle salle ?"],
    [0, "Beşinci katta. Van Gogh da orada.", "Au cinquième étage. Van Gogh aussi."],
    [1, "Van Gogh'un otoportresini görmek istiyorum.", "Je veux voir l'autoportrait de Van Gogh."],
    [0, "Harika bir seçim. Saatin arkasından manzaraya da bakın.", "Excellent choix. Regardez aussi la vue derrière l'horloge."],
    [1, "Teşekkürler, çok bilgilisiniz.", "Merci, vous êtes très savante."]
  ]),
  S("Un portrait à Montmartre", "Montmartre'da portre", "👨‍🎨", "rue", ["#9d4edd", "#ffd166"], ["pierre", "zeynep"], "/montmartre", [
    [0, "Mademoiselle, portrenizi yapayım mı?", "Mademoiselle, je fais votre portrait ?"],
    [1, "Ne kadar sürer?", "Ça prend combien de temps ?"],
    [0, "On beş dakika. Kalemle ya da sulu boya.", "Quinze minutes. Au crayon ou à l'aquarelle."],
    [1, "Sulu boya olsun. Fiyatı ne?", "À l'aquarelle. C'est combien ?"],
    [0, "Kırk euro. Lütfen kıpırdamayın ve gülümseyin.", "Quarante euros. Ne bougez pas et souriez, s'il vous plaît."],
    [1, "Burada çok ressam var.", "Il y a beaucoup de peintres ici."],
    [0, "Evet, Picasso da bu mahallede yaşadı.", "Oui, Picasso aussi a vécu dans ce quartier."],
    [1, "Vay, harika olmuş! Bana çok benziyor.", "Waouh, c'est magnifique ! Ça me ressemble beaucoup."]
  ]),
  S("Une baguette, s'il vous plaît", "Bagetçide", "🥖", "boulangerie", ["#b5651d", "#ffe8c2"], ["vendeuse", "burak"], "/montmartre", [
    [1, "Bonjour! Bir baget lütfen.", "Bonjour ! Une baguette, s'il vous plaît."],
    [0, "Normal mi, geleneksel mi?", "Une classique ou une tradition ?"],
    [1, "Fark ne?", "Quelle est la différence ?"],
    [0, "Geleneksel olan daha çıtır ve daha lezzetli.", "La tradition est plus croustillante et plus savoureuse."],
    [1, "Geleneksel olsun. Bir de iki kruvasan.", "Une tradition, alors. Et deux croissants."],
    [0, "Pain au chocolat da ister misiniz? Yeni çıktı.", "Vous voulez aussi des pains au chocolat ? Ils sortent du four."],
    [1, "Evet, iki tane! Toplam ne kadar?", "Oui, deux ! Ça fait combien en tout ?"],
    [0, "Beş euro yirmi. Bonne journée!", "Cinq euros vingt. Bonne journée !"]
  ]),
  S("À la crêperie", "Krepçide", "🥞", "restaurant", ["#f4a261", "#ffe8d6"], ["serveuse", "ayse"], "/montparnasse", [
    [0, "Bonsoir! Menüye bakmak ister misiniz?", "Bonsoir ! Vous voulez voir la carte ?"],
    [1, "Evet. Galette ile krep arasındaki fark ne?", "Oui. Quelle est la différence entre une galette et une crêpe ?"],
    [0, "Galette karabuğday unundan ve tuzlu, krep tatlı.", "La galette est à la farine de sarrasin et salée, la crêpe est sucrée."],
    [1, "O zaman önce peynirli ve yumurtalı bir galette.", "Alors d'abord, une galette fromage et œuf."],
    [0, "İçecek olarak Bretanya'nın elma şarabını, cidre'i öneririm.", "Et comme boisson ? On conseille le cidre de Bretagne."],
    [1, "Alkolsüz bir şey var mı?", "Vous avez quelque chose sans alcool ?"],
    [0, "Elma suyu var.", "Il y a du jus de pomme."],
    [1, "Elma suyu lütfen. Tatlı olarak da çikolatalı krep!", "Un jus de pomme, s'il vous plaît. Et en dessert, une crêpe au chocolat !"]
  ]),
  S("À la brasserie", "Brasseride", "🍽️", "restaurant", ["#6a040f", "#ffba08"], ["serveur", "emre"], "/bastille", [
    [0, "Bugünün yemeği: patatesli dana bonfile.", "Le plat du jour : un steak-frites."],
    [1, "Menü fiyatı ne kadar?", "Combien coûte la formule ?"],
    [0, "Ana yemek ve tatlı on sekiz euro.", "Plat et dessert, dix-huit euros."],
    [1, "Tamam, bonfile alayım.", "D'accord, je prends le steak."],
    [0, "Pişme derecesi nasıl olsun? Az pişmiş mi?", "Quelle cuisson ? Saignant ?"],
    [1, "Hayır, iyi pişmiş lütfen.", "Non, bien cuit, s'il vous plaît."],
    [0, "Bir sürahi su ister misiniz?", "Vous voulez une carafe d'eau ?"],
    [1, "Evet, teşekkürler. Su ücretsiz mi?", "Oui, merci. L'eau est gratuite ?"],
    [0, "Evet, Fransa'da musluk suyu her zaman ücretsiz.", "Oui, en France, l'eau du robinet est toujours gratuite."]
  ]),
  S("À la fromagerie", "Peynircide", "🧀", "marche", ["#ffd60a", "#fff3b0"], ["vendeur", "selin"], "/marais", [
    [1, "Bonjour, burada kaç çeşit peynir var?", "Bonjour, il y a combien de fromages ici ?"],
    [0, "Yaklaşık iki yüz çeşit! Ne tür peynir seversiniz?", "Environ deux cents ! Quel genre de fromage aimez-vous ?"],
    [1, "Yumuşak ve çok sert olmayan bir şey.", "Quelque chose de doux, pas trop fort."],
    [0, "Bu camembert'i deneyin. Normandiya'dan.", "Goûtez ce camembert. Il vient de Normandie."],
    [1, "Çok lezzetli! Bir de keçi peyniri var mı?", "C'est délicieux ! Vous avez aussi du fromage de chèvre ?"],
    [0, "Tabii, bu küçük bir keçi peyniri.", "Bien sûr, voici un petit chèvre."],
    [1, "İkisini alayım. Uçakta götürebilir miyim?", "Je prends les deux. Je peux les emporter en avion ?"],
    [0, "Evet, vakumlu paketleyeyim.", "Oui, je vous les mets sous vide."]
  ]),
  S("Le passe Navigo", "Navigo kartı", "🎫", "gare", ["#118ab2", "#bde0fe"], ["guichet", "can"], "/garelyon", [
    [1, "Bonjour, bir haftalık ulaşım kartı istiyorum.", "Bonjour, je voudrais un abonnement de transport pour une semaine."],
    [0, "Navigo Easy mi, haftalık Navigo mu?", "Un passe Navigo Easy ou un Navigo semaine ?"],
    [1, "Her gün metroya biniyorum.", "Je prends le métro tous les jours."],
    [0, "O zaman haftalık Navigo. Bir fotoğraf lazım.", "Alors le Navigo semaine. Il faut une photo."],
    [1, "Fotoğrafım var. Otobüste de geçerli mi?", "J'ai une photo. Il marche aussi dans le bus ?"],
    [0, "Evet: metro, otobüs, tramvay ve RER.", "Oui : métro, bus, tramway et RER."],
    [1, "Havalimanına da gider mi?", "Il va jusqu'à l'aéroport aussi ?"],
    [0, "Evet, tüm bölgede geçerli.", "Oui, il est valable dans toute la région."]
  ]),
  S("RER vers l'aéroport", "Havalimanı treni", "🚆", "gare", ["#3a0ca3", "#4cc9f0"], ["agent", "mehmet"], "/cdg", [
    [1, "Affedersiniz, Charles-de-Gaulle'e hangi tren gidiyor?", "Excusez-moi, quel train va à Charles-de-Gaulle ?"],
    [0, "RER B, \"Aéroport Charles-de-Gaulle\" yönü.", "Le RER B, direction « Aéroport Charles-de-Gaulle »."],
    [1, "Ne kadar sürüyor?", "Combien de temps ça prend ?"],
    [0, "Yaklaşık otuz beş dakika.", "Environ trente-cinq minutes."],
    [1, "Hangi terminal Türk Hava Yolları?", "Quel terminal pour Turkish Airlines ?"],
    [0, "Terminal 1. Son durakta değil, ondan önce inin.", "Le terminal 1. Ne descendez pas au terminus, mais juste avant."],
    [1, "Bileti nereden alabilirim?", "Où est-ce que j'achète le billet ?"],
    [0, "Şu makinelerden. Kartla ödeyebilirsiniz.", "À ces machines. Vous pouvez payer par carte."]
  ]),
  S("Chez les bouquinistes", "Sahaflar", "📖", "marche", ["#386641", "#a7c957"], ["pierre", "deniz"], "/latin", [
    [0, "Bonjour! Eski kitaplar, kartpostallar, posterler...", "Bonjour ! Des livres anciens, des cartes postales, des affiches…"],
    [1, "Bu kitaplar çok eski mi?", "Ces livres sont très anciens ?"],
    [0, "Bazıları yüz yıllık. Bu bir Victor Hugo baskısı.", "Certains ont cent ans. Voici une édition de Victor Hugo."],
    [1, "\"Sefiller\"! Türkçesini okudum.", "« Les Misérables » ! Je l'ai lu en turc."],
    [0, "Şimdi Fransızcasını okuyun!", "Maintenant, lisez-le en français !"],
    [1, "Henüz çok zor... Çocuk kitabınız var mı?", "C'est encore trop difficile… Vous avez des livres pour enfants ?"],
    [0, "Küçük Prens! Öğrenmek için mükemmel.", "Le Petit Prince ! Parfait pour apprendre."],
    [1, "Harika, onu alıyorum!", "Super, je le prends !"]
  ]),
  S("À la préfecture", "Valilikte", "🗂️", "banque", ["#1d3557", "#e5e5e5"], ["agent", "kemal"], "/louvre", [
    [1, "Bonjour, oturma izni için randevum var.", "Bonjour, j'ai rendez-vous pour mon titre de séjour."],
    [0, "Randevu belgeniz ve pasaportunuz lütfen.", "Votre convocation et votre passeport, s'il vous plaît."],
    [1, "Buyurun. Bütün belgeleri getirdim.", "Voilà. J'ai apporté tous les documents."],
    [0, "Adres belgeniz var mı?", "Vous avez un justificatif de domicile ?"],
    [1, "Evet, elektrik faturası.", "Oui, une facture d'électricité."],
    [0, "Üç aydan eski olmamalı... Tamam, uygun.", "Elle ne doit pas dater de plus de trois mois… C'est bon, elle est valable."],
    [1, "Kartım ne zaman hazır olur?", "Quand ma carte sera-t-elle prête ?"],
    [0, "Size bir SMS göndereceğiz. Şimdilik bu belgeyi saklayın.", "Nous vous enverrons un SMS. En attendant, gardez ce récépissé."]
  ]),
  S("La carte Vitale", "Doktorda Vitale kartı", "💳", "medecin", ["#0096c7", "#caf0f8"], ["medecin", "ayse"], "/montparnasse", [
    [0, "Bonjour madame. Vitale kartınız var mı?", "Bonjour madame. Vous avez votre carte Vitale ?"],
    [1, "Evet, işte. Sağlık sigortası kartım.", "Oui, la voici. C'est ma carte d'assurance maladie."],
    [0, "Ne şikâyetiniz var?", "Qu'est-ce qui vous amène ?"],
    [1, "Üç gündür başım ağrıyor ve çok yorgunum.", "J'ai mal à la tête depuis trois jours et je suis très fatiguée."],
    [0, "Tansiyonunuzu ölçeyim... Normal.", "Je prends votre tension… Elle est normale."],
    [1, "İyi uyuyamıyorum, çok stresliyim.", "Je dors mal, je suis très stressée."],
    [0, "Dinlenmeniz lazım. Size kan tahlili yazıyorum.", "Il faut vous reposer. Je vous prescris une prise de sang."],
    [1, "Teşekkür ederim doktor.", "Merci, docteur."]
  ]),
  S("À La Poste", "Postanede", "✉️", "banque", ["#f2c200", "#fff3b0"], ["guichet", "elif"], "/marais", [
    [1, "Bonjour, bu mektubu Türkiye'ye göndermek istiyorum.", "Bonjour, je voudrais envoyer cette lettre en Turquie."],
    [0, "Normal mi, iadeli taahhütlü mü?", "En envoi simple ou en recommandé avec accusé de réception ?"],
    [1, "Taahhütlü lütfen, önemli bir belge.", "En recommandé, s'il vous plaît, c'est un document important."],
    [0, "Bu formu doldurun. Alıcının adresini buraya yazın.", "Remplissez ce formulaire. Écrivez l'adresse du destinataire ici."],
    [1, "Ne kadar sürer?", "Ça prend combien de temps ?"],
    [0, "Bir hafta kadar. Fiyatı on iki euro.", "Environ une semaine. Ça coûte douze euros."],
    [1, "Bir de kartpostal için pul alabilir miyim?", "Je peux aussi avoir un timbre pour une carte postale ?"],
    [0, "Tabii, uluslararası pul, buyurun.", "Bien sûr, un timbre international, voilà."]
  ]),
  S("Au jardin du Luxembourg", "Luxembourg Bahçesi", "⛲", "parc", ["#52b788", "#d8f3dc"], ["sophie", "burak"], "/stgermain", [
    [0, "Bu bahçe Paris'in en güzel parkı bence.", "Je trouve que ce jardin est le plus beau parc de Paris."],
    [1, "Şu büyük bina ne?", "Quel est ce grand bâtiment ?"],
    [0, "Luxembourg Sarayı. Şimdi Senato orada.", "Le palais du Luxembourg. Le Sénat s'y trouve aujourd'hui."],
    [1, "Çocuklar havuzda ne yapıyor?", "Que font les enfants au bassin ?"],
    [0, "Küçük yelkenli tekneler yüzdürüyorlar. Bir gelenek!", "Ils font naviguer des petits voiliers. C'est une tradition !"],
    [1, "Ne tatlı! Şu yeşil sandalyelere oturalım mı?", "C'est mignon ! On s'assoit sur ces chaises vertes ?"],
    [0, "Olur. Güneşte kitap okumak harika.", "D'accord. Lire au soleil, c'est merveilleux."],
    [1, "Burada akşama kadar kalabilirim!", "Je pourrais rester ici jusqu'au soir !"]
  ]),
  S("Le TGV à la gare de Lyon", "Gare de Lyon'da hızlı tren", "🚄", "gare", ["#7209b7", "#f72585"], ["guichet", "selin"], "/garelyon", [
    [1, "Bonjour, yarın için Marsilya'ya bir bilet lütfen.", "Bonjour, un billet pour Marseille pour demain, s'il vous plaît."],
    [0, "Sabah mı, öğleden sonra mı?", "Le matin ou l'après-midi ?"],
    [1, "Sabah, mümkünse erken.", "Le matin, le plus tôt possible."],
    [0, "Yedi kırk TGV var. Üç saat yirmi dakika.", "Il y a un TGV à sept heures quarante. Trois heures vingt de trajet."],
    [1, "Cam kenarı bir yer alabilir miyim?", "Je peux avoir une place côté fenêtre ?"],
    [0, "Evet, ikinci sınıf, yedinci vagon.", "Oui, en seconde classe, voiture sept."],
    [1, "Gençlik kartıyla indirim var mı?", "Il y a une réduction avec la carte Avantage Jeune ?"],
    [0, "Evet, yüzde otuz indirim. Peron kalkıştan yirmi dakika önce açıklanır.", "Oui, trente pour cent. Le quai est affiché vingt minutes avant le départ."]
  ]),
  S("Aux Galeries Lafayette", "Galeries Lafayette'de", "🛍️", "magasin", ["#ff006e", "#ffbe0b"], ["vendeuse", "zeynep"], "/champs", [
    [1, "Vay! Bu kubbe inanılmaz.", "Waouh ! Cette coupole est incroyable."],
    [0, "Bonjour! Size yardımcı olabilir miyim?", "Bonjour ! Je peux vous aider ?"],
    [1, "Annem için bir parfüm arıyorum.", "Je cherche un parfum pour ma mère."],
    [0, "Çiçeksi mi, odunsu mu seviyor?", "Elle aime les parfums floraux ou boisés ?"],
    [1, "Çiçeksi, hafif bir şey.", "Floral, quelque chose de léger."],
    [0, "Bunu deneyin: gül ve yasemin.", "Essayez celui-ci : rose et jasmin."],
    [1, "Çok güzel kokuyor! Turistlere vergi iadesi var mı?", "Il sent très bon ! Il y a une détaxe pour les touristes ?"],
    [0, "Evet, yüz euronun üzerinde. Pasaportunuzu getirin.", "Oui, à partir de cent euros. Apportez votre passeport."]
  ]),
  S("Au bord du canal Saint-Martin", "Saint-Martin Kanalı'nda", "🛶", "parc", ["#00b4d8", "#caffbf"], ["hugo", "deniz"], "/canal", [
    [0, "Burası Parislilerin akşam buluşma yeri.", "C'est ici que les Parisiens se retrouvent le soir."],
    [1, "Ne kadar güzel! Köprüler çok romantik.", "Que c'est beau ! Les passerelles sont très romantiques."],
    [0, "Bak, kilit açılıyor, tekne geçecek.", "Regarde, l'écluse s'ouvre, un bateau va passer."],
    [1, "Hiç böyle bir şey görmemiştim!", "Je n'avais jamais vu ça !"],
    [0, "Kanalın kenarında oturup bir şeyler içelim mi?", "On s'assoit au bord du canal pour boire un verre ?"],
    [1, "Olur! Ben limonata alayım.", "D'accord ! Moi, je prends une limonade."],
    [0, "Bu akşam bir arkadaşın doğum günü var, gelmek ister misin?", "Ce soir, c'est l'anniversaire d'un ami, tu veux venir ?"],
    [1, "Memnuniyetle! Paris'te yeni arkadaşlar edinmek güzel.", "Avec plaisir ! C'est bien de se faire de nouveaux amis à Paris."]
  ])
];

// ---------- Construction de la liste des scènes de l'app française ----------
function versFrancais(s) {
  return Object.assign({}, s, {
    titre: s.tr, tr: s.titre, lieu: s.par, style: "paris",
    lignes: s.lignes.map(([q, tr, fr]) => [q, fr, tr]),
    persos: s.persos.map(p => Object.assign({}, p, { nom: p.nomTr || p.nom }))
  });
}
const LIEUX_DEPART_PAR = {
  "Au café": "stgermain", "Se présenter": "latin", "Au marché": "bastille", "En taxi": "garelyon", "À l'hôtel": "montmartre",
  "Demander son chemin": "eiffel", "Au restaurant": "marais", "Acheter des vêtements": "champs", "À la pharmacie": "montparnasse"
};
DIALOGUES.forEach(d => { d.lieu = LIEUX_DEPART_PAR[d.tr] || "louvre"; d.style = "paris"; });
DIALOGUES.push(...[...SCENES_PLUS.filter(s => s.par), ...SCENES_COMMUNES, ...SCENES_PARIS].map(versFrancais));

const CARTE = {
  ville: "Paris",
  cle: "fr-rencontres-v1",
  textes: {
    titre: "Paris haritası", sousTitre: "Şehirde gezin, Parislilerle tanışın ve Fransızca konuşun",
    carte: "🗺️ Harita", liste: "📋 Tüm sahneler", rencontres: "tanışma", toi: "Sen",
    choisir: "Kimlerle tanışabileceğini görmek için bir semte dokun.", avec: "Kimlerle:", vue: "✓ İzlendi", nouvelle: "Yeni",
    termine: "Semt tamamlandı!",
    balade: "Gezintiye çık:", baladeAide: "3D sokak: yürü ve mahalle sakinleriyle konuş", retour: "← Harita",
    parler: "Konuş:", astuce: "Yürümek için joystick'i (ya da ok tuşlarını) kullan. Biriyle konuşmak için ona dokun.",
    chargement: "Semt hazırlanıyor…"
  },
  style: "paris",
  joueur: { voix: 1, avatar: { peau: "#e0ac69", cheveux: "#1b1209", coiffure: "court", haut: "#1d4ed8", bas: "#2b2d42", yeux: "#2b1a10" } },
  eau: "#8ecdf0",
  svg: `
    <rect width="400" height="600" fill="#ebe4d6"/><g transform="translate(0 60)">
    <ellipse cx="205" cy="290" rx="178" ry="175" fill="#f7f2e8" stroke="#d6cbb8" stroke-width="4"/>
    <path d="M10,250 C30,230 70,240 75,280 C80,330 60,360 30,360 C5,355 -5,300 10,250 Z" fill="#cfe5b5"/>
    <path d="M350,400 C380,385 400,400 400,440 C400,470 370,480 350,465 C335,450 335,415 350,400 Z" fill="#cfe5b5"/>
    <circle cx="335" cy="170" r="20" fill="#cfe5b5"/><rect x="200" y="350" width="30" height="24" rx="8" fill="#cfe5b5"/>
    <rect x="92" y="380" width="22" height="34" rx="6" fill="#cfe5b5" transform="rotate(-30 103 397)"/>
    <line x1="90" y1="225" x2="170" y2="258" stroke="#e2d6bf" stroke-width="6" stroke-linecap="round"/>
    <circle cx="88" cy="224" r="6" fill="#d9c9a8"/>
    <path d="M300,345 C298,300 305,260 308,200" fill="none" stroke="var(--eau)" stroke-width="4"/>
    <path d="M400,440 C352,420 322,392 292,352 C266,318 240,300 205,292 C170,285 140,290 115,315 C95,335 82,362 58,372 C38,380 22,350 26,300 C30,250 18,220 0,205" fill="none" stroke="var(--eau)" stroke-width="13" stroke-linecap="round"/>
    <ellipse cx="236" cy="303" rx="17" ry="5" fill="#f7f2e8" transform="rotate(20 236 303)"/>
    <ellipse cx="260" cy="317" rx="9" ry="4" fill="#f7f2e8" transform="rotate(30 260 317)"/>
    <g class="carte-etiquette-mer"><text x="40" y="430" transform="rotate(-62 40 430)">LA SEINE</text></g>
    <g class="carte-etiquette-continent"><text x="120" y="500">RIVE GAUCHE</text></g></g>
    <g class="carte-etiquette-continent"><text x="150" y="42">RIVE DROITE</text></g>`,
  quartiers: [
    { id: "cdg", nom: "Roissy CDG", emoji: "✈️", x: 300, y: 115 },
    { id: "defense", nom: "La Défense", emoji: "🏙️", x: 48, y: 210 },
    { id: "montmartre", nom: "Montmartre", emoji: "⛪", x: 205, y: 195 },
    { id: "belleville", nom: "Belleville", emoji: "🎨", x: 350, y: 300 },
    { id: "canal", nom: "Canal St-Martin", emoji: "🛶", x: 268, y: 260 },
    { id: "champs", nom: "Champs-Élysées", emoji: "🛍️", x: 128, y: 280 },
    { id: "louvre", nom: "Louvre", emoji: "🖼️", x: 200, y: 318 },
    { id: "marais", nom: "Le Marais", emoji: "🧀", x: 262, y: 322 },
    { id: "bastille", nom: "Bastille", emoji: "🎭", x: 318, y: 365 },
    { id: "seine", nom: "Bateaux", emoji: "⛴️", x: 140, y: 355 },
    { id: "garelyon", nom: "Gare de Lyon", emoji: "🚄", x: 345, y: 420 },
    { id: "eiffel", nom: "Tour Eiffel", emoji: "🗼", x: 100, y: 425 },
    { id: "stgermain", nom: "St-Germain", emoji: "🥐", x: 195, y: 395 },
    { id: "latin", nom: "Quartier latin", emoji: "📚", x: 248, y: 412 },
    { id: "montparnasse", nom: "Montparnasse", emoji: "🥞", x: 172, y: 472 }
  ]
};
