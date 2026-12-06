// ===== VOCABULAIRE ÉTENDU (plusieurs milliers de mots) =====
// Format compact : une ligne par mot  →  mot turc|traduction;autre traduction acceptée
// La prononciation est calculée automatiquement (le turc se lit comme il s'écrit).

// ---------- Prononciation automatique pour un francophone ----------
const VOYELLES_TR = "aeıioöuüâîû";
function prononciationAuto(mot) {
    return mot.toLocaleLowerCase("tr").split(/\s+/).map(prononcerMot).join(" ");
}
function prononcerMot(mot) {
    mot = mot.replace(/[^a-zçğıöşüâîû]/g, "");
    if (!mot) return "";
    // Découpage en syllabes : une voyelle par syllabe, la consonne qui précède une voyelle ouvre la syllabe
    const syllabes = [];
    let i = 0, courante = "";
    while (i < mot.length) {
        courante += mot[i];
        if (VOYELLES_TR.includes(mot[i])) {
            // consonnes jusqu'à la prochaine voyelle
            let j = i + 1;
            while (j < mot.length && !VOYELLES_TR.includes(mot[j])) j++;
            const consonnes = mot.slice(i + 1, j);
            if (j >= mot.length) { courante += consonnes; i = j; break; }
            // toutes sauf la dernière restent dans la syllabe courante
            courante += consonnes.slice(0, -1);
            syllabes.push(courante);
            courante = consonnes.slice(-1);
            i = j;
            continue;
        }
        i++;
    }
    if (courante) {
        if (syllabes.length && !/[aeıioöuüâîû]/.test(courante)) syllabes[syllabes.length - 1] += courante;
        else syllabes.push(courante);
    }
    return syllabes.map(transcrireSyllabe).filter(Boolean).join("-");
}
function transcrireSyllabe(s) {
    const fermee = !VOYELLES_TR.includes(s[s.length - 1]);
    let r = "";
    for (let k = 0; k < s.length; k++) {
        const c = s[k], suiv = s[k + 1] || "", fin = k === s.length - 1;
        switch (c) {
            case "c": r += "dj"; break;
            case "ç": r += "tch"; break;
            case "ş": r += "ch"; break;
            case "ğ": break; // muet : allonge la voyelle
            case "ı": r += "eu"; break;
            case "ö": r += "eu"; break;
            case "ü": r += "u"; break;
            case "u": case "û": r += "ou"; break;
            case "â": r += "a"; break;
            case "î": r += "i"; break;
            case "e": r += fermee ? "è" : "é"; break;
            case "g": r += "eiıö".includes(suiv) ? "gu" : "g"; break; // « g » toujours dur
            case "n": r += fin && /[aeiouèéy]$/.test(r) ? "nn" : "n"; break; // évite le son nasal (« an » → « ann »)
            default: r += c;
        }
    }
    return r;
}

// ---------- Ajout au vocabulaire (sans doublons) ----------
const _dejaVus = new Set();
for (const liste of Object.values(VOCABULAIRE)) liste.forEach(m => _dejaVus.add(m.tr.toLocaleLowerCase("tr")));

function ajouterMots(theme, texte) {
    if (!VOCABULAIRE[theme]) VOCABULAIRE[theme] = [];
    for (const ligne of texte.split("\n")) {
        const l = ligne.trim();
        if (!l || l.startsWith("#")) continue;
        const [tr, fr] = l.split("|");
        if (!tr || !fr) continue;
        const cle = tr.trim().toLocaleLowerCase("tr");
        if (_dejaVus.has(cle)) continue;
        _dejaVus.add(cle);
        const motTr = tr.trim();
        VOCABULAIRE[theme].push({
            tr: motTr.charAt(0).toLocaleUpperCase("tr") + motTr.slice(1),
            fr: fr.split(";").map(f => f.trim()).filter(Boolean).map(f => f.charAt(0).toUpperCase() + f.slice(1)),
            pron: prononciationAuto(motTr)
        });
    }
}

Object.assign(ICONES_THEMES, {
    "Santé": "🩺", "Travail et bureau": "💼", "Argent et commerce": "💰", "Transports": "🚆",
    "Géographie et pays": "🌍", "Société et politique": "🏛️", "Droit et justice": "⚖️",
    "Médias et communication": "📰", "Sciences": "🔬", "Arts et culture": "🎭",
    "Religion et traditions": "🕌", "Adverbes et liaisons": "🔗", "Mesures et formes": "📐",
    "Matériaux": "🧱", "Noms courants": "📦", "Agriculture": "🚜"
});

// ===== LOT 1 : NOMS COURANTS =====
ajouterMots("Noms courants", `
şey|chose
insan|être humain;personne
kişi|personne
hayat|vie
yaşam|vie
dünya|monde
zaman|temps
yer|endroit;lieu
iş|travail;affaire
yol|route;chemin
el|main
göz|œil
söz|parole;promesse
ad|nom;prénom
isim|nom
soyadı|nom de famille
fikir|idée
düşünce|pensée
sorun|problème
problem|problème
çözüm|solution
sebep|raison;cause
neden|raison
sonuç|résultat;conclusion
amaç|but;objectif
hedef|cible;objectif
plan|plan
karar|décision
seçim|choix;élection
fırsat|occasion;opportunité
şans|chance
risk|risque
tehlike|danger
güvenlik|sécurité
güven|confiance
gerçek|vérité;réalité
yalan|mensonge
doğru|vérité;juste
hata|erreur
yanlış|erreur;faux
fark|différence
benzerlik|ressemblance
değişiklik|changement
gelişme|développement;progrès
ilerleme|progrès
başarı|succès;réussite
başarısızlık|échec
deneyim|expérience
tecrübe|expérience
bilgi|information;connaissance
haber|nouvelle;information
konu|sujet
mesele|question;affaire
durum|situation
olay|événement
an|instant;moment
dönem|période
süre|durée
tarih|date;histoire
gelecek|avenir;futur
geçmiş|passé
şimdiki zaman|présent
başlangıç|début
son|fin
orta|milieu
kenar|bord
taraf|côté
yön|direction
parça|morceau;pièce
bölüm|partie;chapitre
kısım|partie
tüm|tout;totalité
yarım|moitié;demi
çeyrek|quart
miktar|quantité
sayı|nombre
numara|numéro
rakam|chiffre
ölçü|mesure
boyut|dimension;taille
şekil|forme
renk|couleur
ses|son;voix
koku|odeur
tat|goût
ışık|lumière
karanlık|obscurité
gölge|ombre
ateş|feu;fièvre
duman|fumée
toz|poussière
çamur|boue
taş|pierre
kum|sable
toprak|terre;sol
su|eau
hava|air;temps
enerji|énergie
güç|force;puissance
kuvvet|force
hız|vitesse
ağırlık|poids
sıcaklık|température;chaleur
soğukluk|froideur
düzen|ordre;organisation
kural|règle
yasa|loi
hak|droit
görev|devoir;mission
sorumluluk|responsabilité
izin|permission;congé
yardım|aide
destek|soutien
hizmet|service
ihtiyaç|besoin
istek|souhait;demande
dilek|vœu
umut|espoir
hayal|rêve;imagination
rüya|rêve
korku|peur
sevgi|amour;affection
aşk|amour
nefret|haine
öfke|colère
mutluluk|bonheur
üzüntü|tristesse
acı|douleur
zevk|plaisir;goût
eğlence|divertissement;fête
merak|curiosité
sabır|patience
cesaret|courage
saygı|respect
onur|honneur
gurur|fierté
utanç|honte
kıskançlık|jalousie
özlem|nostalgie;manque
anı|souvenir
hatıra|souvenir
unutkanlık|oubli
dikkat|attention
ilgi|intérêt
emek|effort;labeur
çaba|effort
yorgunluk|fatigue
dinlenme|repos
uyku|sommeil
rahatlık|confort
huzur|paix intérieure;sérénité
barış|paix
savaş|guerre
kavga|dispute;bagarre
tartışma|discussion;débat
anlaşma|accord
uzlaşma|compromis
ilişki|relation
bağ|lien
iletişim|communication
konuşma|conversation;discours
mektup|lettre
cevap|réponse
yanıt|réponse
soru|question
örnek|exemple
model|modèle
tür|type;genre
çeşit|sorte;variété
sınıf|classe;catégorie
grup|groupe
takım|équipe
toplum|société
halk|peuple
millet|nation
ülke|pays
devlet|État
şehir|ville
merkez|centre
bölge|région
alan|domaine;zone
sınır|frontière;limite
dış|extérieur
iç|intérieur
üst|dessus
alt|dessous
ön|devant
arka|arrière
yan|côté
ara|intervalle;pause
mesafe|distance
uzunluk|longueur
genişlik|largeur
yükseklik|hauteur
derinlik|profondeur
yaş|âge
doğum|naissance
ölüm|mort
sağlık|santé
hastalık|maladie
güzellik|beauté
temizlik|propreté;ménage
kirlilik|pollution;saleté
gürültü|bruit
sessizlik|silence
rahatsızlık|gêne;malaise
eksik|manque;défaut
fazla|excès;surplus
değer|valeur
fiyat|prix
ücret|salaire;tarif
maliyet|coût
kâr|bénéfice
zarar|dommage;perte
borç|dette
kredi|crédit
hesap|compte;calcul
liste|liste
tablo|tableau
belge|document
kâğıt|papier
dosya|dossier;fichier
not|note
işaret|signe;signal
sembol|symbole
anlam|sens;signification
dil|langue
kelime|mot
harf|lettre
cümle|phrase
metin|texte
hikâye|histoire;récit
masal|conte
şiir|poème
roman|roman
kitap|livre
dergi|magazine
gazete|journal
resim|image;peinture
fotoğraf|photo
oyun|jeu
spor|sport
müzik|musique
sanat|art
kültür|culture
gelenek|tradition
bayram|fête
düğün|mariage
nişan|fiançailles
tören|cérémonie
parti|fête;parti
hediye|cadeau
sürpriz|surprise
davet|invitation
misafir|invité
komşu|voisin
arkadaşlık|amitié
dostluk|amitié
yalnızlık|solitude
evlilik|mariage
boşanma|divorce
çocukluk|enfance
gençlik|jeunesse
yaşlılık|vieillesse
kadınlık|féminité
erkeklik|virilité
kimlik|identité
karakter|caractère
kişilik|personnalité
alışkanlık|habitude
davranış|comportement
tavır|attitude
hareket|mouvement
eylem|action
faaliyet|activité
etkinlik|activité;événement
deneme|essai
test|test
sınav|examen
araştırma|recherche
inceleme|examen;étude
keşif|découverte
icat|invention
yöntem|méthode
yol gösterici|guide
araç|outil;véhicule
alet|outil
makine|machine
cihaz|appareil
sistem|système
yapı|structure;construction
bina|bâtiment
kapı|porte
duvar|mur
çatı|toit
kat|étage
merdiven|escalier
asansör|ascenseur
köşe|coin
nokta|point
çizgi|ligne;trait
daire|cercle;appartement
kare|carré
üçgen|triangle
top|ballon;balle
kutu|boîte
torba|sac
paket|paquet
anahtar|clé
kilit|serrure;cadenas
zil|sonnette
saat|heure;montre
takvim|calendrier
gün|jour
hafta|semaine
ay|mois;lune
yıl|année
yüzyıl|siècle
asır|siècle
mevsim|saison
ilkbahar|printemps
yaz|été
sonbahar|automne
kış|hiver
sabah|matin
öğleden sonra|après-midi
akşam|soir
gece|nuit
gece yarısı|minuit
öğle|midi
hafta sonu|week-end
tatil|vacances
izin günü|jour de congé
doğum günü|anniversaire
yıldönümü|anniversaire (événement)
kutlama|célébration
mutfak|cuisine
yemek|repas;nourriture
içecek|boisson
kahvaltı|petit-déjeuner
öğle yemeği|déjeuner
akşam yemeği|dîner
tarif|recette
lezzet|saveur
koku alma|odorat
dokunma|toucher
görme|vue
işitme|ouïe
duygu|sentiment;émotion
his|sensation;sentiment
istek|envie
niyet|intention
irade|volonté
akıl|esprit;raison
zekâ|intelligence
bilinç|conscience
vicdan|conscience morale
ruh|âme
beden|corps
kalp|cœur
can|vie;âme
nefes|souffle;respiration
kan|sang
ter|sueur
gözyaşı|larme
gülümseme|sourire
kahkaha|éclat de rire
şaka|blague
espri|trait d'esprit
ses tonu|ton de voix
fısıltı|chuchotement
bağırış|cri
çığlık|hurlement
sır|secret
gizem|mystère
şüphe|doute
inanç|croyance
din|religion
tanrı|dieu
dua|prière
cennet|paradis
cehennem|enfer
melek|ange
şeytan|diable
kader|destin
mucize|miracle
büyü|magie
efsane|légende
kahraman|héros
düşman|ennemi
dost|ami
rakip|rival;adversaire
lider|leader
başkan|président
müdür|directeur
patron|patron
çalışan|employé
işçi|ouvrier
memur|fonctionnaire
uzman|expert;spécialiste
usta|maître;artisan
çırak|apprenti
yabancı|étranger
turist|touriste
yolcu|voyageur;passager
müşteri|client
kullanıcı|utilisateur
üye|membre
katılımcı|participant
seyirci|spectateur
dinleyici|auditeur
okuyucu|lecteur
yazar|auteur;écrivain
şair|poète
ressam|peintre
şarkıcı|chanteur
oyuncu|acteur;joueur
yönetmen|réalisateur
sahne|scène
perde|rideau
gösteri|spectacle
konser|concert
festival|festival
sergi|exposition
yarışma|concours;compétition
ödül|prix;récompense
madalya|médaille
kupa|coupe
rekor|record
puan|point;score
skor|score
galibiyet|victoire
zafer|victoire
yenilgi|défaite
beraberlik|match nul
`);

// ===== LOT 2 : VERBES =====
ajouterMots("Verbes", `
etmek|faire
eylemek|faire (littéraire)
kalmak|rester
çıkmak|sortir;monter
girmek|entrer
düşmek|tomber
kalkmak|se lever;partir (transport)
yatmak|se coucher
koymak|mettre;poser
taşımak|porter;transporter
çekmek|tirer
itmek|pousser
atmak|jeter
tutmak|tenir;attraper
yakalamak|attraper
bırakmak|laisser;lâcher
kaçmak|fuir;s'échapper
kovalamak|poursuivre
saklamak|cacher;garder
saklanmak|se cacher
aramak|chercher;appeler (téléphone)
seçmek|choisir
karar vermek|décider
denemek|essayer
çalmak|voler;sonner;jouer (instrument)
kazanmak|gagner
kaybolmak|se perdre;disparaître
yenmek|vaincre;battre
yenilmek|être vaincu
bitmek|se terminer
başlatmak|lancer;démarrer
durmak|s'arrêter
durdurmak|arrêter
devam etmek|continuer
beklenmek|être attendu
geç kalmak|être en retard
acele etmek|se dépêcher
yürümek|marcher
atlamak|sauter
tırmanmak|grimper
uçmak|voler (dans les airs)
dalmak|plonger
kaymak|glisser
dans etmek|danser
şarkı söylemek|chanter
çizmek|dessiner
boyamak|peindre;colorier
kesmek|couper
kırmak|casser
yırtmak|déchirer
bağlamak|attacher;relier
çözmek|résoudre;dénouer
toplamak|ramasser;additionner
çıkarmak|enlever;soustraire
bölmek|diviser
çarpmak|multiplier;heurter
saymak|compter;respecter
ölçmek|mesurer
tartmak|peser
hesaplamak|calculer
karşılaştırmak|comparer
ayırmak|séparer;réserver
birleştirmek|réunir;combiner
eklemek|ajouter
silmek|effacer;essuyer
temizlemek|nettoyer
süpürmek|balayer
ütülemek|repasser
dikmek|coudre;planter
örmek|tricoter
kurmak|installer;fonder;monter
yıkmak|démolir
inşa etmek|construire
tamir etmek|réparer
onarmak|réparer
bozmak|abîmer;casser
bozulmak|tomber en panne
çalıştırmak|faire fonctionner
kapamak|fermer
kilitlemek|verrouiller
doldurmak|remplir
boşaltmak|vider
dökmek|verser;renverser
karıştırmak|mélanger
kızartmak|frire
haşlamak|faire bouillir
fırınlamak|cuire au four
doğramak|hacher;couper en morceaux
soymak|éplucher;dévaliser
tatmak|goûter
koklamak|sentir (une odeur)
dokunmak|toucher
duymak|entendre
işitmek|entendre
izlemek|regarder;suivre
seyretmek|regarder (spectacle)
fark etmek|remarquer
tanımak|reconnaître;connaître
tanışmak|faire connaissance
anlatmak|raconter;expliquer
açıklamak|expliquer;annoncer
tarif etmek|décrire
sormak|demander
cevaplamak|répondre
yanıtlamak|répondre
cevap vermek|répondre
konuşulmak|être parlé
bağırmak|crier
fısıldamak|chuchoter
susmak|se taire
tartışmak|discuter;se disputer
kavga etmek|se battre;se disputer
barışmak|se réconcilier
anlaşmak|s'entendre;se mettre d'accord
kabul etmek|accepter
reddetmek|refuser
inkâr etmek|nier
itiraf etmek|avouer
söz vermek|promettre
yalan söylemek|mentir
inanmak|croire
güvenmek|faire confiance
şüphelenmek|soupçonner
korkmak|avoir peur
endişelenmek|s'inquiéter
sinirlenmek|s'énerver
kızmak|se fâcher
üzülmek|être triste;regretter
sevinmek|se réjouir
gülümsemek|sourire
şaşırmak|être surpris
utanmak|avoir honte
özlemek|regretter;manquer (qqn)
kıskanmak|être jaloux
nefret etmek|détester
beğenmek|apprécier;aimer bien
hoşlanmak|aimer bien
tercih etmek|préférer
dilemek|souhaiter
umut etmek|espérer
ummak|espérer
hayal etmek|imaginer;rêver
rüya görmek|rêver
merak etmek|se demander;être curieux
öğretilmek|être enseigné
okutmak|faire lire;enseigner
çalışılmak|être étudié
ezberlemek|apprendre par cœur
tekrarlamak|répéter
çevirmek|traduire;tourner
tercüme etmek|traduire
not almak|prendre des notes
imzalamak|signer
doğrulamak|vérifier;confirmer
kontrol etmek|contrôler;vérifier
düzeltmek|corriger
geliştirmek|développer;améliorer
iyileştirmek|améliorer
iyileşmek|guérir;s'améliorer
hastalanmak|tomber malade
ölmek|mourir
doğmak|naître
yaşamak|vivre;habiter
büyümek|grandir
yaşlanmak|vieillir
evlenmek|se marier
boşanmak|divorcer
taşınmak|déménager
yerleşmek|s'installer
kiralamak|louer
satmak|vendre
harcamak|dépenser
biriktirmek|économiser;accumuler
kazandırmak|faire gagner
ödünç almak|emprunter
ödünç vermek|prêter
borç almak|s'endetter;emprunter
sipariş etmek|commander
ısmarlamak|commander;offrir (à boire)
paylaşmak|partager
bölüşmek|partager
hediye etmek|offrir
teşekkür etmek|remercier
özür dilemek|s'excuser
affetmek|pardonner
selamlamak|saluer
davet etmek|inviter
ziyaret etmek|rendre visite
karşılamak|accueillir
uğurlamak|raccompagner;dire adieu
ağırlamak|recevoir (des invités)
eşlik etmek|accompagner
katılmak|participer;rejoindre
ayrılmak|quitter;se séparer
buluşmak|se retrouver
toplanmak|se réunir
dağılmak|se disperser
yetişmek|arriver à temps;grandir
kaçırmak|rater;enlever
yolculuk etmek|voyager
gezmek|se promener;visiter
dolaşmak|se balader
kaybetmek|perdre
düşürmek|faire tomber
geri dönmek|revenir
geri vermek|rendre
getirilmek|être apporté
göstermek|montrer
saklamak|conserver
hatırlatmak|rappeler
tanıtmak|présenter
önermek|proposer;suggérer
tavsiye etmek|recommander
istenmek|être voulu
emretmek|ordonner
yasaklamak|interdire
izin vermek|permettre
zorlamak|forcer
ikna etmek|convaincre
etkilemek|influencer
korumak|protéger
savunmak|défendre
saldırmak|attaquer
vurmak|frapper
öldürmek|tuer
kurtarmak|sauver
yardım istemek|demander de l'aide
kullanmak|utiliser
yararlanmak|profiter de;bénéficier
faydalanmak|profiter de
denetlemek|inspecter
yönetmek|diriger;gérer
planlamak|planifier
hazırlamak|préparer
hazırlanmak|se préparer
düzenlemek|organiser;arranger
sıralamak|classer;ranger
toparlamak|ranger
yerleştirmek|placer;installer
değiştirmek|changer;modifier
değişmek|changer (soi-même)
dönüşmek|se transformer
artmak|augmenter
artırmak|augmenter (qqch)
azalmak|diminuer
azaltmak|réduire
yükselmek|s'élever;monter
alçalmak|baisser;descendre
genişlemek|s'élargir
daralmak|se rétrécir
uzamak|s'allonger
kısalmak|raccourcir
ısınmak|se réchauffer
ısıtmak|chauffer
soğumak|refroidir
soğutmak|refroidir (qqch)
erimek|fondre
donmak|geler
kurumak|sécher
ıslanmak|se mouiller
yanmak|brûler
söndürmek|éteindre
yakmak|allumer;brûler
parlamak|briller
karartmak|assombrir
aydınlatmak|éclairer
kokmak|sentir (avoir une odeur)
titremek|trembler
terlemek|transpirer
üşümek|avoir froid
acıkmak|avoir faim
susamak|avoir soif
doymak|être rassasié
yorulmak|se fatiguer
dinlenmek|se reposer
esnemek|bâiller
uyuklamak|somnoler
horlamak|ronfler
öksürmek|tousser
hapşırmak|éternuer
kusmak|vomir
kanamak|saigner
ağrımak|faire mal
acımak|faire mal;avoir pitié
yaralanmak|se blesser
tedavi etmek|soigner
muayene etmek|examiner (médecin)
iyileştirilmek|être guéri
nefes almak|respirer
içmek|boire;fumer
sigara içmek|fumer
çiğnemek|mâcher
yutmak|avaler
ısırmak|mordre
emmek|sucer;téter
öpmek|embrasser
sarılmak|serrer dans ses bras
okşamak|caresser
tokalaşmak|se serrer la main
el sallamak|faire signe de la main
göz kırpmak|cligner de l'œil
bakılmak|être regardé
gözlemek|observer
benzemek|ressembler
uymak|convenir;obéir
yakışmak|aller bien (vêtement)
sığmak|tenir (dans un espace)
yetmek|suffire
gerekmek|falloir;être nécessaire
zorunda kalmak|être contraint
mecbur olmak|être obligé
denk gelmek|tomber sur;coïncider
rastlamak|rencontrer par hasard
karşılaşmak|se croiser;se rencontrer
çarpışmak|se percuter
kazaya uğramak|avoir un accident
batmak|couler;se coucher (soleil)
doğmak (güneş)|se lever (soleil)
akmak|couler (liquide)
esmek|souffler (vent)
yağmak|tomber (pluie, neige)
kar yağmak|neiger
yağmur yağmak|pleuvoir
gürlemek|tonner
şimşek çakmak|faire des éclairs
büyütmek|agrandir;élever (enfant)
beslemek|nourrir
emzirmek|allaiter
giydirmek|habiller
soyunmak|se déshabiller
yıkanmak|se laver
duş almak|prendre une douche
banyo yapmak|prendre un bain
taramak|peigner;scanner
tıraş olmak|se raser
makyaj yapmak|se maquiller
süslenmek|se faire beau
giyinmek|s'habiller
çıkarılmak|être enlevé
ayakkabı giymek|mettre ses chaussures
asmak|suspendre;accrocher
katlamak|plier
sarmak|envelopper;enrouler
açılmak|s'ouvrir
kapanmak|se fermer
dönmek|tourner;revenir
çevrilmek|être traduit;être tourné
yuvarlanmak|rouler (sur soi)
sallamak|secouer;balancer
sallanmak|se balancer
eğilmek|se pencher
oturtmak|faire asseoir
kaldırmak|lever;soulever;supprimer
indirmek|descendre (qqch);télécharger
yüklemek|charger;télécharger (envoyer)
kaydetmek|enregistrer
yazdırmak|imprimer;inscrire
basmak|appuyer;imprimer
tıklamak|cliquer
dokunulmak|être touché
paylaşılmak|être partagé
göndermek|envoyer
iletmek|transmettre
ulaşmak|atteindre;parvenir
varmak|arriver
erişmek|accéder
gelişmek|se développer
ilerlemek|avancer;progresser
gerilemek|reculer;régresser
geri çekilmek|se retirer
yaklaşmak|s'approcher
uzaklaşmak|s'éloigner
geçmek|passer;traverser
aşmak|dépasser;franchir
dolaşmak (etrafında)|faire le tour
izlenmek|être suivi
takip etmek|suivre
öncülük etmek|être pionnier
liderlik etmek|diriger
temsil etmek|représenter
seçilmek|être élu
oy vermek|voter
protesto etmek|protester
şikâyet etmek|se plaindre
eleştirmek|critiquer
övmek|louer;faire l'éloge
onaylamak|approuver
desteklemek|soutenir
karşı çıkmak|s'opposer
itiraz etmek|objecter;contester
tehdit etmek|menacer
uyarmak|avertir
haber vermek|informer;prévenir
bildirmek|signaler;notifier
duyurmak|annoncer
yayınlamak|publier;diffuser
yazılmak|être écrit;s'inscrire
kaydolmak|s'inscrire
mezun olmak|être diplômé
işe almak|embaucher
kovmak|chasser;renvoyer
istifa etmek|démissionner
emekli olmak|prendre sa retraite
çalıştırılmak|être employé
kazanç sağlamak|gagner de l'argent
yatırım yapmak|investir
ödenmek|être payé
fatura etmek|facturer
indirim yapmak|faire une réduction
pazarlık etmek|marchander
sunmak|présenter;offrir
servis etmek|servir
garanti etmek|garantir
denemek (giysi)|essayer (vêtement)
değerlendirmek|évaluer
puan vermek|noter
seçim yapmak|faire un choix
oy kullanmak|voter
ibadet etmek|prier;faire ses dévotions
dua etmek|prier
oruç tutmak|jeûner
kutlamak|célébrer;féliciter
tebrik etmek|féliciter
eğlenmek|s'amuser
sıkılmak|s'ennuyer
oyalanmak|traîner;s'occuper
vakit geçirmek|passer du temps
zaman kaybetmek|perdre du temps
acıktırmak|donner faim
güldürmek|faire rire
ağlatmak|faire pleurer
korkutmak|faire peur
şaşırtmak|surprendre
sevindirmek|réjouir
üzmek|attrister;faire de la peine
kızdırmak|mettre en colère
rahatsız etmek|déranger
rahatlamak|se détendre
sakinleşmek|se calmer
heyecanlanmak|s'enthousiasmer
utandırmak|faire honte
yalvarmak|supplier
ağlamaklı olmak|être au bord des larmes
özenmek|s'appliquer;envier
dikkat etmek|faire attention
odaklanmak|se concentrer
düşünülmek|être pensé
hatırlanmak|être rappelé
unutulmak|être oublié
öğrenilmek|être appris
bilinmek|être connu
anlaşılmak|être compris
görülmek|être vu
duyulmak|être entendu
söylenmek|être dit
yapılmak|être fait
verilmek|être donné
alınmak|être pris
satılmak|être vendu
kiralanmak|être loué
bulunmak|se trouver;être trouvé
kaybedilmek|être perdu
`);

// ===== LOT 3 : ADJECTIFS =====
ajouterMots("Adjectifs", `
genç|jeune
yaşlı|âgé;vieux
ihtiyar|vieux (personne)
şişman|gros
zayıf|maigre;faible
ince|mince;fin
kalın|épais
uzun boylu|grand (taille)
kısa boylu|petit (taille)
geniş|large
dar|étroit
derin|profond
sığ|peu profond
yüksek|haut;élevé
alçak|bas
ağır|lourd
hafif|léger
sert|dur
yumuşak|mou;doux
düz|plat;lisse;droit
pürüzlü|rugueux
keskin|tranchant;aiguisé
kör|aveugle;émoussé
dolu|plein
boş|vide;libre
açık|ouvert;clair
kapalı|fermé;couvert
temiz|propre
kirli|sale
ıslak|mouillé
kuru|sec
sıcak|chaud
ılık|tiède
serin|frais
taze|frais (aliment)
bayat|rassis;pas frais
çiğ|cru
pişmiş|cuit
olgun|mûr
ham|vert (pas mûr);brut
tatlı|sucré;mignon
ekşi|aigre;acide
tuzlu|salé
acı|piquant;amer
yağlı|gras
lezzetsiz|fade
aydınlık|lumineux
karanlık|sombre
parlak|brillant
mat|mat
renkli|coloré
koyu|foncé
açık renkli|clair (couleur)
sessiz|silencieux
gürültülü|bruyant
sakin|calme
kalabalık|bondé;foule
tenha|désert;isolé
yakın|proche
uzak|lointain
erken|tôt
geç|tard;en retard
eski|ancien;vieux
modern|moderne
çağdaş|contemporain
klasik|classique
basit|simple
karmaşık|compliqué
kolay|facile
zor|difficile
mümkün|possible
imkânsız|impossible
gerekli|nécessaire
önemli|important
önemsiz|sans importance
ciddi|sérieux
komik|drôle
eğlenceli|amusant
sıkıcı|ennuyeux
ilginç|intéressant
garip|bizarre
tuhaf|étrange
normal|normal
özel|spécial;privé
genel|général
resmi|officiel;formel
gayri resmi|informel
gizli|secret;caché
belli|évident;certain
açık seçik|clair et net
kesin|certain;sûr
belirsiz|incertain;vague
doğru|correct;vrai
yanlış|faux;incorrect
haklı|qui a raison
haksız|qui a tort;injuste
adil|juste;équitable
dürüst|honnête
yalancı|menteur
akıllı|intelligent
zeki|intelligent;malin
aptal|idiot;bête
cahil|ignorant
bilgili|savant;instruit
çalışkan|travailleur
tembel|paresseux
dikkatli|attentif;prudent
dikkatsiz|inattentif
sabırlı|patient
sabırsız|impatient
cesur|courageux
korkak|peureux
utangaç|timide
cömert|généreux
cimri|avare
nazik|gentil;poli
kaba|grossier
kibar|poli;raffiné
saygılı|respectueux
saygısız|irrespectueux
sevimli|mignon;sympathique
şirin|mignon
tatlı dilli|aimable
sinirli|nerveux;énervé
neşeli|gai;joyeux
mutsuz|malheureux
yalnız|seul
evli|marié
bekâr|célibataire
dul|veuf;veuve
hamile|enceinte
sağlıklı|en bonne santé
sağlam|solide;robuste
yaralı|blessé
ölü|mort
canlı|vivant
diri|vif;vivant
uyanık|éveillé
uykulu|endormi;somnolent
aç|affamé
tok|rassasié
susuz|assoiffé;sans eau
sarhoş|ivre
ayık|sobre
meşgul|occupé
serbest|libre
müsait|disponible
hazır|prêt
eksiksiz|complet
tamam|complet;d'accord
bitmiş|fini
yarım kalmış|inachevé
yeni doğmuş|nouveau-né
güvenli|sûr;sécurisé
tehlikeli|dangereux
zararlı|nuisible
yararlı|utile
faydalı|utile;bénéfique
kullanışlı|pratique
pratik|pratique
rahat|confortable
rahatsız|inconfortable;gêné
lüks|luxueux
ucuz|bon marché
pahalı|cher
zengin|riche
fakir|pauvre
yoksul|pauvre;démuni
bedava|gratuit
ücretsiz|gratuit
değerli|précieux
değersiz|sans valeur
nadir|rare
yaygın|répandu;courant
ünlü|célèbre
meşhur|célèbre
popüler|populaire
yerel|local
ulusal|national
uluslararası|international
yabancı|étranger
yerli|local;autochtone
köylü|villageois
şehirli|citadin
dinî|religieux
siyasi|politique
ekonomik|économique
sosyal|social
kültürel|culturel
tarihî|historique
doğal|naturel
yapay|artificiel
gerçekçi|réaliste
hayali|imaginaire
mantıklı|logique
saçma|absurde
akla yatkın|raisonnable
makul|raisonnable
aşırı|excessif
yeterli|suffisant
yetersiz|insuffisant
fazla|trop;en trop
eksik|manquant;incomplet
tam|complet;exact
yarı|demi;à moitié
çift|double;paire
tek|seul;unique;impair
ilk|premier
son|dernier
sonraki|suivant
önceki|précédent
gelecek|prochain
geçen|dernier (passé)
şimdiki|actuel
güncel|actuel;à jour
eskimiş|démodé;usé
kırık|cassé
bozuk|en panne;cassé
yırtık|déchiré
delik|troué
çürük|pourri
kokulu|parfumé;odorant
kokmuş|qui sent mauvais
pis|sale;dégoûtant
iğrenç|dégoûtant
harika|merveilleux
muhteşem|magnifique
mükemmel|parfait
berbat|horrible;nul
korkunç|terrible;effrayant
şaşırtıcı|surprenant
heyecan verici|passionnant
etkileyici|impressionnant
üzücü|triste (situation)
sevindirici|réjouissant
utanç verici|honteux
yorucu|fatigant
dinlendirici|reposant
rahatlatıcı|relaxant
sağlıksız|malsain
düzenli|ordonné;régulier
dağınık|en désordre
derli toplu|bien rangé
şık|chic;élégant
zarif|gracieux;élégant
yakışıklı|beau (homme)
çekici|attirant
çirkin|laid
sarışın|blond
esmer|brun;basané
kumral|châtain
kel|chauve
kıvırcık|frisé
düz saçlı|aux cheveux raides
mavi gözlü|aux yeux bleus
uzun saçlı|aux cheveux longs
güçlü|fort;puissant
güçsüz|faible
hızlı|rapide
yavaş|lent
sabit|fixe;stable
hareketli|animé;mobile
dengeli|équilibré
dengesiz|déséquilibré
eşit|égal
farklı|différent
benzer|semblable
aynı|même;identique
başka|autre
diğer|autre
çeşitli|divers;varié
bütün|entier;tout
tüm|tout;entier
her|chaque
bazı|certains
birkaç|quelques
çok sayıda|nombreux
az|peu
çok|beaucoup;très
kocaman|énorme
minik|minuscule
devasa|gigantesque
ufak|petit
orta|moyen
ortalama|moyen (statistique)
yuvarlak|rond
kare şeklinde|carré
üçgen biçiminde|triangulaire
dikdörtgen|rectangulaire
sivri|pointu
eğri|courbe;tordu
dik|raide;vertical
yatay|horizontal
dikey|vertical
paralel|parallèle
iç|intérieur
dış|extérieur
merkezi|central
kuzey|nord;du nord
güney|sud;du sud
doğu|est;de l'est
batı|ouest;de l'ouest
sol|gauche
sağ|droit;vivant
yaz|d'été
kışlık|d'hiver
günlük|quotidien
haftalık|hebdomadaire
aylık|mensuel
yıllık|annuel
geçici|temporaire
kalıcı|permanent
sürekli|continu;constant
ani|soudain
yavaş yavaş|petit à petit
olası|probable;possible
muhtemel|probable
gerçek|réel;vrai
sahte|faux;contrefait
orijinal|original
el yapımı|fait main
otomatik|automatique
elektrikli|électrique
dijital|numérique
kablosuz|sans fil
akıllıca|intelligent;astucieux
çılgın|fou
deli|fou
akıl sağlığı yerinde|sain d'esprit
sıradan|ordinaire
olağanüstü|extraordinaire
benzersiz|unique
tanıdık|familier
yabancı gelen|peu familier
gizemli|mystérieux
romantik|romantique
dindar|pieux
inançlı|croyant
özgür|libre
bağımsız|indépendant
bağımlı|dépendant
zorunlu|obligatoire
isteğe bağlı|facultatif
yasal|légal
yasadışı|illégal
suçlu|coupable
masum|innocent
haklı çıkmış|justifié
memnun|content;satisfait
memnuniyetsiz|insatisfait
minnettar|reconnaissant
pişman|qui regrette
umutlu|plein d'espoir
umutsuz|désespéré
iyimser|optimiste
kötümser|pessimiste
kararlı|déterminé
kararsız|indécis
emin|sûr
şüpheli|suspect;douteux
meraklı|curieux
ilgili|intéressé;concerné
ilgisiz|indifférent;sans rapport
hevesli|enthousiaste
istekli|volontaire;motivé
isteksiz|réticent
kızgın|en colère
öfkeli|furieux
şaşkın|étonné;perplexe
endişeli|inquiet
gergin|tendu
huzurlu|serein
mutlu|heureux
neşesiz|morose
bıkkın|las;dégoûté
yorgun argın|épuisé
bitkin|exténué
`);

// ===== LOT 4 : SANTÉ, TRAVAIL, ARGENT, TRANSPORTS =====
ajouterMots("Santé", `
hasta|malade;patient
ilaç|médicament
hap|comprimé;pilule
şurup|sirop
iğne|piqûre;aiguille
aşı|vaccin
reçete|ordonnance
tedavi|traitement
ameliyat|opération chirurgicale
muayene|consultation;examen médical
randevu|rendez-vous
acil servis|urgences
ambulans|ambulance
klinik|clinique
sağlık ocağı|centre de santé
diş hekimi|dentiste
cerrah|chirurgien
hasta bakıcı|aide-soignant
ağrı|douleur
baş ağrısı|mal de tête
diş ağrısı|mal de dents
karın ağrısı|mal de ventre
mide bulantısı|nausée
grip|grippe
nezle|rhume
soğuk algınlığı|refroidissement
öksürük|toux
ateşli|fiévreux
yara|blessure;plaie
kırık kemik|fracture
yanık|brûlure
kesik|coupure
morluk|bleu;hématome
şişlik|gonflement
kaşıntı|démangeaison
alerji|allergie
enfeksiyon|infection
mikrop|microbe
virüs|virus
bakteri|bactérie
kanser|cancer
şeker hastalığı|diabète
tansiyon|tension artérielle
kalp krizi|crise cardiaque
felç|paralysie;AVC
astım|asthme
depresyon|dépression
stres|stress
uykusuzluk|insomnie
baş dönmesi|vertige
bayılma|évanouissement
ishal|diarrhée
kabızlık|constipation
kusma|vomissement
nabız|pouls
ateş ölçer|thermomètre
termometre|thermomètre
bandaj|bandage
sargı bezi|gaze;pansement
yara bandı|pansement adhésif
merhem|pommade
damla|gouttes
kan tahlili|analyse de sang
röntgen|radiographie
sigorta|assurance
sağlık sigortası|assurance maladie
vitamin|vitamine
diyet|régime
egzersiz|exercice physique
gözlükçü|opticien
lens|lentille de contact
işitme cihazı|appareil auditif
tekerlekli sandalye|fauteuil roulant
koltuk değneği|béquille
engelli|handicapé
hamilelik|grossesse
doğum yapmak|accoucher
bebek bezi|couche (bébé)
iyileşme|guérison
nüks|rechute
salgın|épidémie
karantina|quarantaine
maske|masque
dezenfektan|désinfectant
sabun|savon
hijyen|hygiène
`);
ajouterMots("Travail et bureau", `
şirket|entreprise;société
firma|firme;entreprise
ofis|bureau
büro|bureau
fabrika|usine
atölye|atelier
mesai|heures de travail
fazla mesai|heures supplémentaires
maaş|salaire
zam|augmentation
prim|prime
sözleşme|contrat
iş ilanı|offre d'emploi
başvuru|candidature
özgeçmiş|CV
mülakat|entretien d'embauche
iş görüşmesi|entretien d'embauche
deneyimli|expérimenté
stajyer|stagiaire
staj|stage
meslek|métier;profession
kariyer|carrière
terfi|promotion
emeklilik|retraite
işsizlik|chômage
işsiz|chômeur
sendika|syndicat
grev|grève
patronluk|direction
yönetim|direction;gestion
yönetici|gestionnaire;cadre
müdür yardımcısı|directeur adjoint
sekreter|secrétaire
muhasebeci|comptable
muhasebe|comptabilité
insan kaynakları|ressources humaines
departman|département;service
toplantı|réunion
toplantı odası|salle de réunion
sunum|présentation
rapor|rapport
proje|projet
görev tanımı|fiche de poste
son tarih|date limite
takvim planı|calendrier;planning
e-posta|e-mail
yazıcı|imprimante
fotokopi|photocopie
fotokopi makinesi|photocopieuse
masa lambası|lampe de bureau
klasör|classeur
zımba|agrafeuse
ataş|trombone
makas|ciseaux
cetvel|règle (outil)
kalemtıraş|taille-crayon
yapıştırıcı|colle
bant|ruban adhésif
zarf|enveloppe
pul|timbre
mühür|cachet;sceau
imza|signature
kartvizit|carte de visite
müşteri hizmetleri|service client
satış|vente
pazarlama|marketing
reklam|publicité
üretim|production
ürün|produit
kalite|qualité
hizmet sektörü|secteur des services
iş yeri|lieu de travail
iş arkadaşı|collègue
meslektaş|collègue
ekip|équipe
iş birliği|coopération
ortak|associé;partenaire
yatırımcı|investisseur
girişimci|entrepreneur
şube|succursale;agence
merkez ofis|siège social
vardiya|équipe (horaire)
gece vardiyası|équipe de nuit
izin almak|prendre un congé
yıllık izin|congés annuels
hastalık izni|congé maladie
doğum izni|congé maternité
iş kazası|accident du travail
performans|performance
hedef kitle|public cible
bütçe|budget
gider|dépense
gelir|revenu
`);
ajouterMots("Argent et commerce", `
lira|livre turque
kuruş|kuruş (centime)
euro|euro
dolar|dollar
döviz|devise
döviz bürosu|bureau de change
kur|taux de change
nakit|espèces;liquide
bozuk para|petite monnaie
banknot|billet de banque
kredi kartı|carte de crédit
banka kartı|carte bancaire
şifre (kart)|code PIN
bankamatik|distributeur automatique
ATM|distributeur de billets
hesap numarası|numéro de compte
havale|virement
faiz|intérêt (bancaire)
tasarruf|épargne
yatırım|investissement
hisse senedi|action (bourse)
borsa|bourse
enflasyon|inflation
vergi|impôt;taxe
KDV|TVA
fatura|facture
fiş|ticket de caisse
makbuz|reçu
garanti|garantie
iade|remboursement;retour
indirim|réduction;soldes
kampanya|promotion;campagne
fiyat etiketi|étiquette de prix
kasa|caisse
kasiyer|caissier
sepet|panier
alışveriş|courses;shopping
alışveriş merkezi|centre commercial
dükkân|boutique
pazar|marché;dimanche
bakkal|épicerie
manav|marchand de fruits et légumes
kasap|boucher;boucherie
fırıncı|boulanger
kuyumcu|bijoutier
mağaza zinciri|chaîne de magasins
toptan|en gros
perakende|au détail
ihracat|exportation
ithalat|importation
ticaret|commerce
tüccar|commerçant;négociant
esnaf|artisans et commerçants
satıcı|vendeur
alıcı|acheteur
teklif|offre;proposition
talep|demande
arz|offre (économie)
stok|stock
sipariş|commande
kargo|livraison;colis
teslimat|livraison
adres|adresse
posta kodu|code postal
müşteri kartı|carte de fidélité
taksit|mensualité;versement
peşin|comptant
pahalılık|cherté
ucuzluk|bon marché;soldes
para üstü|monnaie (rendue)
bahşiş|pourboire
cüzdan|portefeuille
para kesesi|porte-monnaie
kumbara|tirelire
miras|héritage
servet|fortune
yoksulluk|pauvreté
zenginlik|richesse
`);
ajouterMots("Transports", `
otobüs durağı|arrêt de bus
metro|métro
tramvay|tramway
vapur|bateau (ferry)
feribot|ferry
dolmuş|minibus collectif
minibüs|minibus
kamyon|camion
kamyonet|camionnette
motosiklet|moto
bisiklet|vélo
scooter|scooter
helikopter|hélicoptère
tekne|bateau;barque
yat|yacht
liman|port
iskele|embarcadère;quai
gar|gare
peron|quai (gare)
otogar|gare routière
havaalanı|aéroport
uçuş|vol
kalkış|départ;décollage
iniş|atterrissage;arrivée
rötar|retard
bagaj|bagage
el bagajı|bagage à main
kemer|ceinture
emniyet kemeri|ceinture de sécurité
koltuk|siège;fauteuil
pencere kenarı|côté fenêtre
koridor|couloir
pilot|pilote
hostes|hôtesse de l'air
kaptan|capitaine
sürücü|conducteur
ehliyet|permis de conduire
trafik|circulation
trafik ışığı|feu de signalisation
kırmızı ışık|feu rouge
yaya|piéton
yaya geçidi|passage piéton
kavşak|carrefour
dönel kavşak|rond-point
otoyol|autoroute
otoban|autoroute
köprü|pont
tünel|tunnel
benzin|essence
mazot|gazole
benzin istasyonu|station-service
otopark|parking
park etmek|se garer
lastik|pneu
direksiyon|volant
fren|frein
motor|moteur
kaza|accident
ceza|amende;punition
hız sınırı|limitation de vitesse
gidiş|aller
dönüş|retour
gidiş dönüş|aller-retour
tek yön|sens unique;aller simple
bilet gişesi|guichet
tarife|horaires;tarif
sefer|trajet;voyage
aktarma|correspondance
istikamet|direction
varış|arrivée
yolculuk|voyage
seyahat|voyage
rehber|guide
tur|tour;circuit
harita uygulaması|application de cartes
GPS|GPS
kask|casque
`);

// ===== LOT 5 : GÉOGRAPHIE, SOCIÉTÉ, DROIT, MÉDIAS, SCIENCES =====
ajouterMots("Géographie et pays", `
Türkiye|Turquie
Fransa|France
Almanya|Allemagne
İngiltere|Angleterre
Birleşik Krallık|Royaume-Uni
İtalya|Italie
İspanya|Espagne
Portekiz|Portugal
Belçika|Belgique
İsviçre|Suisse
Hollanda|Pays-Bas
Avusturya|Autriche
Yunanistan|Grèce
Bulgaristan|Bulgarie
Romanya|Roumanie
Polonya|Pologne
Rusya|Russie
Ukrayna|Ukraine
Gürcistan|Géorgie
Azerbaycan|Azerbaïdjan
Ermenistan|Arménie
İran|Iran
Irak|Irak
Suriye|Syrie
Lübnan|Liban
Mısır|Égypte
Fas|Maroc
Cezayir|Algérie
Tunus|Tunisie
Suudi Arabistan|Arabie saoudite
Çin|Chine
Japonya|Japon
Kore|Corée
Hindistan|Inde
Amerika|Amérique
Amerika Birleşik Devletleri|États-Unis
Kanada|Canada
Meksika|Mexique
Brezilya|Brésil
Arjantin|Argentine
Avustralya|Australie
Afrika|Afrique
Avrupa|Europe
Asya|Asie
Orta Doğu|Moyen-Orient
Balkanlar|Balkans
Kıbrıs|Chypre
Ankara|Ankara
İstanbul|Istanbul
İzmir|Izmir
Kapadokya|Cappadoce
Karadeniz|mer Noire
Akdeniz|Méditerranée
Ege Denizi|mer Égée
Marmara Denizi|mer de Marmara
Boğaz|détroit;Bosphore
Anadolu|Anatolie
Trakya|Thrace
Fransız|Français (personne)
Türk|Turc (personne)
Alman|Allemand
İngiliz|Anglais
İtalyan|Italien
İspanyol|Espagnol
Rus|Russe
Arap|Arabe
Çinli|Chinois
Japon|Japonais
Amerikalı|Américain
Avrupalı|Européen
Fransızca|français (langue)
Türkçe|turc (langue)
İngilizce|anglais (langue)
Almanca|allemand (langue)
Arapça|arabe (langue)
İspanyolca|espagnol (langue)
İtalyanca|italien (langue)
Rusça|russe (langue)
kıta|continent
okyanus|océan
deniz|mer
ada|île
yarımada|péninsule
körfez|golfe;baie
kıyı|côte;rivage
sahil|côte;plage
nehir|fleuve;rivière
ırmak|rivière
dere|ruisseau
şelale|cascade
vadi|vallée
ova|plaine
tepe|colline
yayla|plateau;alpage
çöl|désert
orman|forêt
volkan|volcan
mağara|grotte
başkent|capitale
kasaba|bourg;petite ville
il|province
ilçe|district
nüfus|population
harita ölçeği|échelle (carte)
ekvator|équateur
kutup|pôle
iklim|climat
`);
ajouterMots("Société et politique", `
hükümet|gouvernement
cumhurbaşkanı|président de la République
başbakan|Premier ministre
bakan|ministre
bakanlık|ministère
meclis|assemblée;parlement
milletvekili|député
belediye başkanı|maire
vali|préfet;gouverneur
parti lideri|chef de parti
siyaset|politique
siyasetçi|homme politique
demokrasi|démocratie
cumhuriyet|république
krallık|royaume
kral|roi
kraliçe|reine
prens|prince
prenses|princesse
imparatorluk|empire
padişah|sultan
sultan|sultan
oy|voix;vote
sandık|urne;coffre
anayasa|constitution
reform|réforme
politika|politique (stratégie)
muhalefet|opposition
iktidar|pouvoir
özgürlük|liberté
eşitlik|égalité
kardeşlik|fraternité
adalet|justice
insan hakları|droits de l'homme
vatandaş|citoyen
vatandaşlık|citoyenneté
göçmen|immigré;migrant
göç|migration
mülteci|réfugié
azınlık|minorité
çoğunluk|majorité
nüfus sayımı|recensement
sınıf farkı|inégalité sociale
işçi sınıfı|classe ouvrière
orta sınıf|classe moyenne
emek piyasası|marché du travail
sosyal güvenlik|sécurité sociale
emekli|retraité
yardım kuruluşu|association caritative
dernek|association
vakıf|fondation
gönüllü|bénévole
kampanya yürütmek|mener une campagne
gösteri yürüyüşü|manifestation
protesto|protestation
miting|meeting
ordu|armée
asker|soldat
subay|officier
general|général
silah|arme
barış anlaşması|traité de paix
diplomasi|diplomatie
büyükelçi|ambassadeur
büyükelçilik|ambassade
konsolosluk|consulat
vize|visa
pasaport kontrolü|contrôle des passeports
gümrük|douane
sınır kapısı|poste-frontière
bayrak|drapeau
milli marş|hymne national
bağımsızlık|indépendance
devrim|révolution
kriz|crise
ekonomi|économie
kalkınma|développement
yolsuzluk|corruption
rüşvet|pot-de-vin
skandal|scandale
`);
ajouterMots("Droit et justice", `
mahkeme|tribunal
hâkim|juge
yargıç|juge
savcı|procureur
avukat|avocat
dava|procès;affaire
sanık|accusé
tanık|témoin
mağdur|victime
kurban|victime;sacrifice
suç|crime;délit
suçlu|criminel;coupable
hırsız|voleur
hırsızlık|vol
cinayet|meurtre
katil|meurtrier
dolandırıcılık|escroquerie
şiddet|violence
tutuklama|arrestation
gözaltı|garde à vue
hapis|prison;emprisonnement
cezaevi|prison
mahkûm|détenu
kefalet|caution
karar (mahkeme)|verdict
beraat|acquittement
temyiz|appel (justice)
kanıt|preuve
delil|preuve
ifade|déposition;expression
yemin|serment
şikâyet|plainte
dilekçe|requête;pétition
noter|notaire
vekâlet|procuration
tapu|titre de propriété
miras hukuku|droit des successions
kira sözleşmesi|bail
boşanma davası|procédure de divorce
nafaka|pension alimentaire
velayet|garde (des enfants)
hukuk|droit
kanun|loi
yönetmelik|règlement
madde|article;matière
polis memuru|agent de police
jandarma|gendarmerie
dedektif|détective
soruşturma|enquête
`);
ajouterMots("Médias et communication", `
televizyon kanalı|chaîne de télévision
radyo|radio
haber bülteni|journal télévisé
muhabir|reporter;correspondant
gazeteci|journaliste
spiker|présentateur
sunucu|présentateur;serveur (informatique)
röportaj|interview
manşet|gros titre
makale|article
köşe yazısı|chronique
yorum|commentaire
eleştiri|critique
basın|presse
medya|médias
yayın|diffusion;émission
canlı yayın|direct
program|émission;programme
dizi|série
belgesel|documentaire
reklam arası|pause publicitaire
abone|abonné
abonelik|abonnement
sosyal medya|réseaux sociaux
gönderi|publication;envoi
beğeni|like;mention j'aime
takipçi|abonné (réseaux sociaux)
paylaşım|partage
yorum yapmak|commenter
video|vidéo
podcast|podcast
blog|blog
web sitesi|site web
bağlantı|lien;connexion
telefon numarası|numéro de téléphone
cep telefonu|téléphone portable
akıllı telefon|smartphone
kısa mesaj|SMS
sesli mesaj|message vocal
görüntülü arama|appel vidéo
çağrı|appel
meşgul hattı|ligne occupée
posta|courrier;poste
koli|colis
kartpostal|carte postale
duyuru|annonce
ilan|annonce;affiche
afiş|affiche
broşür|brochure
dergi kapağı|couverture de magazine
söylenti|rumeur
dedikodu|commérage
`);
ajouterMots("Sciences", `
bilim|science
bilim insanı|scientifique
araştırmacı|chercheur
deney|expérience (science)
laboratuvar|laboratoire
teori|théorie
hipotez|hypothèse
kanıtlamak|prouver
matematik|mathématiques
fizik|physique
kimya|chimie
biyoloji|biologie
tıp|médecine
coğrafya|géographie
astronomi|astronomie
jeoloji|géologie
ekoloji|écologie
felsefe|philosophie
psikoloji|psychologie
sosyoloji|sociologie
tarih bilimi|histoire (science)
ekonomi bilimi|économie (science)
mühendislik|ingénierie
toplama|addition
çıkarma|soustraction
çarpma|multiplication
bölme|division
denklem|équation
formül|formule
kesir|fraction
yüzde|pourcentage
ortalama değer|moyenne
istatistik|statistique
grafik|graphique
geometri|géométrie
açı|angle
çap|diamètre
yarıçap|rayon (cercle)
çevre|périmètre;environnement
alan hesabı|calcul d'aire
hacim|volume
atom|atome
molekül|molécule
element|élément
hücre|cellule
gen|gène
evrim|évolution
türler|espèces
organizma|organisme
oksijen|oxygène
karbon|carbone
hidrojen|hydrogène
elektrik|électricité
mıknatıs|aimant
yerçekimi|gravité
dalga|onde;vague
frekans|fréquence
sıcaklık derecesi|degré de température
basınç|pression
gezegen|planète
yıldız|étoile
güneş sistemi|système solaire
evren|univers
galaksi|galaxie
uydu|satellite
uzay|espace
astronot|astronaute
roket|fusée
teleskop|télescope
mikroskop|microscope
dünya (gezegen)|Terre
Mars|Mars
Ay yüzeyi|surface de la Lune
`);

// ===== LOT 6 : CUISINE, MAISON, NATURE, ANIMAUX, AGRICULTURE =====
ajouterMots("Nourriture", `
un|farine
maya|levure
nişasta|amidon
irmik|semoule
bulgur|boulgour
mercimek|lentille
nohut|pois chiche
fasulye|haricot
bezelye|petit pois
mısır|maïs
yulaf|avoine
arpa|orge
buğday|blé
pirinç pilavı|riz pilaf
pilav|pilaf
makarna sosu|sauce pour pâtes
sos|sauce
ketçap|ketchup
mayonez|mayonnaise
hardal|moutarde
sirke|vinaigre
karabiber|poivre noir
pul biber|piment en flocons
kimyon|cumin
nane|menthe
maydanoz|persil
dereotu|aneth
fesleğen|basilic
kekik|thym
tarçın|cannelle
zencefil|gingembre
safran|safran
vanilya|vanille
baharat|épice
kuzu eti|agneau
dana eti|veau
sığır eti|bœuf
kıyma|viande hachée
sucuk|saucisse épicée
pastırma|bœuf séché
sosis|saucisse
jambon|jambon
hindi|dinde
ciğer|foie
somon|saumon
ton balığı|thon
hamsi|anchois
karides|crevette
midye|moule
ahtapot|poulpe
kalamar|calamar
beyaz peynir|fromage blanc (feta)
kaşar|fromage kaşar
krema|crème
kaymak|crème épaisse
süzme yoğurt|yaourt égoutté
lor|fromage frais
reçel|confiture
pekmez|mélasse de raisin
helva|halva
tahin|tahini
çikolata|chocolat
bisküvi|biscuit
kurabiye|petit gâteau sec
kek|cake
tart|tarte
puding|pudding
sütlaç|riz au lait
aşure|achoura (dessert)
lokma|beignet au sirop
gözleme|crêpe farcie
poğaça|petit pain fourré
açma|brioche salée
çörek|brioche
lavaş|pain lavash
yufka|pâte fine
ekmek kırıntısı|chapelure
sandviç|sandwich
tost|croque-monsieur
hamburger|hamburger
patates kızartması|frites
pizza|pizza
çiğ köfte|boulettes crues épicées
mercimek çorbası|soupe de lentilles
ezogelin çorbası|soupe ezogelin
iskender|kebab İskender
adana kebap|kebab Adana
şiş kebap|brochette
tavuk şiş|brochette de poulet
imam bayıldı|aubergines farcies
karnıyarık|aubergines à la viande
musakka|moussaka
türlü|ratatouille turque
cacık|tzatziki turc
humus|houmous
zeytinyağlı|plat à l'huile d'olive
salçalı|à la sauce tomate
fırında|au four
ızgara|grillé;gril
kızarmış|frit;rôti
haşlanmış|bouilli
buğulama|à l'étuvée
közlenmiş|grillé sur la braise
dolma biber|poivron farci
sarma|feuilles de vigne farcies
patlıcan|aubergine
kabak|courgette;citrouille
salatalık|concombre
hıyar|concombre
marul|laitue
lahana|chou
karnabahar|chou-fleur
brokoli|brocoli
ıspanak|épinards
pırasa|poireau
kereviz|céleri
turp|radis
pancar|betterave
enginar|artichaut
mantar|champignon
bamya|gombo
taze fasulye|haricots verts
elma suyu|jus de pomme
portakal suyu|jus d'orange
armut|poire
şeftali|pêche
kayısı|abricot
erik|prune
incir|figue
nar|grenade
ayva|coing
kavun|melon
ananas|ananas
mandalina|mandarine
greyfurt|pamplemousse
avokado|avocat (fruit)
hindistan cevizi|noix de coco
fındık|noisette
badem|amande
kestane|châtaigne
kuru üzüm|raisin sec
hurma|datte
dut|mûre
böğürtlen|mûre sauvage
ahududu|framboise
yaban mersini|myrtille
vişne|griotte
su bardağı|verre à eau
çay bardağı|verre à thé
fincan|tasse
kupa bardak|mug
sürahi|carafe
çaydanlık|théière
cezve|cafetière turque
tencere|casserole;marmite
tava|poêle
fırın tepsisi|plaque de four
kepçe|louche
spatula|spatule
rende|râpe
süzgeç|passoire
kesme tahtası|planche à découper
peçete|serviette en papier
masa örtüsü|nappe
kürdan|cure-dent
menü|menu
garson|serveur
şef|chef
rezervasyon yapmak|réserver
vejetaryen|végétarien
vegan|végan
helal|halal
glütensiz|sans gluten
şekersiz|sans sucre
sade|nature;simple
sütlü|au lait
buzlu|avec glaçons
gazlı su|eau gazeuse
maden suyu|eau minérale gazeuse
soda|soda
kola|cola
limonata|limonade
şalgam|jus de navet fermenté
rakı|raki
bira|bière
şarap|vin
salep|salep
boza|boza
`);
ajouterMots("Maison", `
apartman|immeuble
daire|appartement
müstakil ev|maison individuelle
villa|villa
yazlık|maison de vacances
oturma odası|salon
salon|salon
yatak odası|chambre à coucher
çocuk odası|chambre d'enfant
misafir odası|chambre d'amis
çalışma odası|bureau (pièce)
yemek odası|salle à manger
tuvalet|toilettes
balkon|balcon
teras|terrasse
bahçe|jardin
avlu|cour
garaj|garage
bodrum|sous-sol
çatı katı|grenier;combles
koridor|couloir
giriş|entrée
zemin|sol;rez-de-chaussée
tavan|plafond
taban|sol;plancher
parke|parquet
halı|tapis
kilim|kilim
perde|rideau
pencere pervazı|rebord de fenêtre
kanepe|canapé
koltuk takımı|ensemble de fauteuils
sehpa|table basse
dolap|armoire;placard
gardırop|garde-robe
kitaplık|bibliothèque (meuble)
raf|étagère
çekmece|tiroir
komodin|table de chevet
şifonyer|commode
ayna|miroir
yastık|oreiller;coussin
yorgan|couette
battaniye|couverture
çarşaf|drap
nevresim|housse de couette
havlu|serviette (de bain)
lavabo|lavabo
küvet|baignoire
duş|douche
musluk|robinet
sifon|chasse d'eau;siphon
tuvalet kâğıdı|papier toilette
diş fırçası|brosse à dents
diş macunu|dentifrice
şampuan|shampooing
saç kurutma makinesi|sèche-cheveux
tarak|peigne
fırça|brosse
çamaşır makinesi|lave-linge
bulaşık makinesi|lave-vaisselle
fırın (mutfak)|four
ocak|cuisinière;plaque de cuisson
mikrodalga|micro-ondes
derin dondurucu|congélateur
tost makinesi|grille-pain
su ısıtıcısı|bouilloire
blender|mixeur
elektrikli süpürge|aspirateur
ütü|fer à repasser
ütü masası|planche à repasser
çamaşır|linge
bulaşık|vaisselle (sale)
çöp|poubelle;ordures
çöp kutusu|poubelle
deterjan|lessive;détergent
süpürge|balai
faraş|pelle à poussière
paspas|serpillière;paillasson
kova|seau
klima|climatisation
kalorifer|chauffage central
soba|poêle (chauffage)
şömine|cheminée
priz|prise électrique
fiş (elektrik)|fiche électrique
ampul|ampoule
avize|lustre
abajur|abat-jour;lampe
anahtarlık|porte-clés
kapı zili|sonnette
posta kutusu|boîte aux lettres
çit|clôture
kapı kolu|poignée de porte
pencere camı|vitre
panjur|volet
tente|store;auvent
kira|loyer
kiracı|locataire
ev sahibi|propriétaire;hôte
emlakçı|agent immobilier
taşınma|déménagement
eşya|affaires;objets
mobilya|meubles
dekorasyon|décoration
vazo|vase
tablo (resim)|tableau (peinture)
çerçeve|cadre
saksı|pot de fleurs
mum|bougie
kibrit|allumette
çakmak|briquet
pil|pile
alet çantası|boîte à outils
çekiç|marteau
çivi|clou
vida|vis
tornavida|tournevis
pense|pince
matkap|perceuse
merdiven (seyyar)|escabeau
`);
ajouterMots("Nature et météo", `
doğa|nature
çevre kirliliği|pollution de l'environnement
iklim değişikliği|changement climatique
gökkuşağı|arc-en-ciel
şimşek|éclair
gök gürültüsü|tonnerre
fırtına|tempête
kasırga|ouragan
sis|brouillard
dolu|grêle
çiy|rosée
buz|glace
kırağı|givre
don|gel
sel|inondation
deprem|tremblement de terre
kuraklık|sécheresse
çığ|avalanche
heyelan|glissement de terrain
yangın|incendie
hava durumu|météo
hava tahmini|prévisions météo
derece|degré
nem|humidité
güneşli|ensoleillé
bulutlu|nuageux
yağmurlu|pluvieux
karlı|neigeux
rüzgârlı|venteux
sisli|brumeux
fırtınalı|orageux
gökyüzü mavisi|bleu du ciel
yıldızlı|étoilé
güneş doğuşu|lever du soleil
gün batımı|coucher du soleil
dolunay|pleine lune
hilal|croissant de lune
ufuk|horizon
manzara|paysage;vue
kaya|rocher
çakıl|gravier
kumsal|plage de sable
dalga sesi|bruit des vagues
gel-git|marée
akıntı|courant
kaynak|source
pınar|source
göl kenarı|bord du lac
bataklık|marécage
çayır|prairie
otlak|pâturage
çimen|gazon;herbe
ot|herbe
yaprak|feuille
dal|branche
kök|racine
gövde|tronc
tohum|graine
filiz|pousse
tomurcuk|bourgeon
çiçek açmak|fleurir
gül|rose
lale|tulipe
papatya|marguerite
menekşe|violette
karanfil|œillet
zambak|lys
ayçiçeği|tournesol
orkide|orchidée
yasemin|jasmin
lavanta|lavande
çam|pin
meşe|chêne
kavak|peuplier
söğüt|saule
çınar|platane
zeytin ağacı|olivier
palmiye|palmier
kaktüs|cactus
yosun|mousse;algue
orman yangını|feu de forêt
ekosistem|écosystème
geri dönüşüm|recyclage
atık|déchet
plastik|plastique
güneş enerjisi|énergie solaire
rüzgâr enerjisi|énergie éolienne
`);
ajouterMots("Animaux", `
hayvan|animal
evcil hayvan|animal domestique
yavru|petit (d'animal)
kedi yavrusu|chaton
köpek yavrusu|chiot
kuzu|agneau
buzağı|veau
tay|poulain
civciv|poussin
horoz|coq
kaz|oie
güvercin|pigeon
serçe|moineau
karga|corbeau
kartal|aigle
şahin|faucon
baykuş|hibou
leylek|cigogne
martı|mouette
papağan|perroquet
penguen|manchot
devekuşu|autruche
deve|chameau
eşek arısı|guêpe
sinek|mouche
sivrisinek|moustique
karınca|fourmi
örümcek|araignée
böcek|insecte
hamamböceği|cafard
uğur böceği|coccinelle
çekirge|sauterelle
solucan|ver de terre
salyangoz|escargot
kurbağa|grenouille
kertenkele|lézard
timsah|crocodile
köpekbalığı|requin
balık|poisson
yengeç|crabe
istakoz|homard
denizanası|méduse
fok|phoque
fil|éléphant
zürafa|girafe
zebra|zèbre
gergedan|rhinocéros
su aygırı|hippopotame
maymun|singe
goril|gorille
kaplan|tigre
leopar|léopard
çita|guépard
panda|panda
kanguru|kangourou
geyik|cerf
ceylan|gazelle
yaban domuzu|sanglier
sincap|écureuil
kirpi|hérisson
yarasa|chauve-souris
sıçan|rat
hamster|hamster
boğa|taureau
öküz|bœuf
manda|buffle
domuz|cochon
katır|mule
kanat|aile
tüy|plume;poil
kuyruk|queue
pençe|griffe;patte
gaga|bec
boynuz|corne
yuva|nid
kafes|cage
ahır|étable
kümes|poulailler
havlamak|aboyer
miyavlamak|miauler
ötmek|chanter (oiseau)
`);
ajouterMots("Agriculture", `
tarım|agriculture
çiftlik|ferme
tarla|champ
bağ|vigne;vignoble
bahçıvan|jardinier
çoban|berger
sürü|troupeau
hasat|récolte
ekin|culture;récolte
traktör|tracteur
saban|charrue
gübre|engrais
sulama|irrigation
kuyu|puits
ambar|grange
saman|paille
ekmek (tohum)|semer
biçmek|faucher;moissonner
toplamak (meyve)|cueillir
sağmak|traire
otlamak|paître
tavukçuluk|aviculture
arıcılık|apiculture
bal arısı|abeille à miel
kovan|ruche
sera|serre
fide|plant
budamak|tailler (arbre)
organik|biologique
tarım ilacı|pesticide
`);

// ===== LOT 7 =====
ajouterMots("Corps", `
vücut|corps
kafa|tête
alın|front
yanak|joue
çene|menton;mâchoire
dudak|lèvre
dil (organ)|langue (organe)
boğaz|gorge
boyun|cou
ense|nuque
omuz|épaule
göğüs|poitrine
karın|ventre
bel|taille;bas du dos
kalça|hanche
popo|fesses
dirsek|coude
bilek|poignet;cheville
avuç|paume;poignée
tırnak|ongle
başparmak|pouce
işaret parmağı|index
diz|genou
uyluk|cuisse
baldır|mollet
topuk|talon
ayak parmağı|orteil
deri|peau;cuir
cilt|peau
kemik|os
kas|muscle
sinir|nerf
damar|veine;vaisseau
beyin|cerveau
akciğer|poumon
böbrek|rein
bağırsak|intestin
kaburga|côte
omurga|colonne vertébrale
iskelet|squelette
kirpik|cil
kaş|sourcil
göz kapağı|paupière
bıyık|moustache
sakal|barbe
ben|grain de beauté
çil|tache de rousseur
kırışıklık|ride
yüz ifadesi|expression du visage
duruş|posture
boy|taille (hauteur)
kilo|poids;kilo
`);
ajouterMots("Vêtements", `
giysi|vêtement
kıyafet|tenue;vêtement
tişört|t-shirt
bluz|chemisier
hırka|gilet
kaban|caban;manteau
palto|manteau
yağmurluk|imperméable
takım elbise|costume
kravat|cravate
papyon|nœud papillon
kemer (giysi)|ceinture (vêtement)
kot pantolon|jean
şort|short
eşofman|survêtement
pijama|pyjama
gecelik|chemise de nuit
iç çamaşırı|sous-vêtements
külot|culotte
sütyen|soutien-gorge
mayo|maillot de bain
bikini|bikini
çizme|botte
bot|bottine
terlik|pantoufle;tong
sandalet|sandale
spor ayakkabı|basket (chaussure)
topuklu ayakkabı|chaussure à talons
eldiven|gant
atkı|écharpe
bere|bonnet
başörtüsü|foulard (de tête)
şemsiye|parapluie
cep|poche
düğme|bouton
fermuar|fermeture éclair
yaka|col
kol (giysi)|manche
beden (giysi)|taille (vêtement)
numara (ayakkabı)|pointure
kumaş|tissu
pamuk|coton
yün|laine
ipek|soie
deri ceket|veste en cuir
takı|bijou
yüzük|bague
kolye|collier
küpe|boucle d'oreille
bilezik|bracelet
kol saati|montre-bracelet
güneş gözlüğü|lunettes de soleil
cüzdan çanta|pochette
sırt çantası|sac à dos
valiz|valise
moda|mode
terzi|tailleur;couturier
`);
ajouterMots("Métiers", `
mimar|architecte
eczacı|pharmacien
veteriner|vétérinaire
diş doktoru|dentiste
psikolog|psychologue
bilgisayar mühendisi|ingénieur informatique
programcı|programmeur
yazılımcı|développeur
tasarımcı|designer
grafiker|graphiste
fotoğrafçı|photographe
kadın gazeteci|journaliste (femme)
çevirmen|traducteur
tercüman|interprète
rehber (turist)|guide touristique
kadın pilot|pilote (femme)
itfaiyeci|pompier
itfaiye|pompiers (service)
kadın asker|soldate
bekçi|gardien;veilleur
güvenlik görevlisi|agent de sécurité
kapıcı|concierge
temizlikçi|agent d'entretien
bulaşıkçı|plongeur (restaurant)
kasap dükkânı|boucherie
balıkçı|pêcheur;poissonnier
kadın çiftçi|agricultrice
inşaat işçisi|ouvrier du bâtiment
duvarcı|maçon
boyacı|peintre en bâtiment
marangoz|menuisier
tesisatçı|plombier
elektrikçi|électricien
tamirci|réparateur;mécanicien
oto tamircisi|garagiste
kuaför|coiffeur
berber|barbier
güzellik uzmanı|esthéticienne
dadı|nounou
bebek bakıcısı|baby-sitter
hizmetçi|domestique
postacı|facteur
kurye|coursier;livreur
taksici|chauffeur de taxi
kaptan pilot|commandant de bord
denizci|marin
madenci|mineur
kadın bilim insanı|scientifique (femme)
profesör|professeur (université)
öğretim görevlisi|maître de conférences
müdire|directrice
hemşirelik|métier d'infirmier
yazı işleri müdürü|rédacteur en chef
editör|éditeur;rédacteur
yayıncı|éditeur (maison d'édition)
kütüphaneci|bibliothécaire
müzisyen|musicien
besteci|compositeur
dansçı|danseur
heykeltıraş|sculpteur
sporcu|sportif
antrenör|entraîneur
hakem|arbitre
futbolcu|footballeur
pazarlamacı|commercial;vendeur
emlak danışmanı|conseiller immobilier
bankacı|banquier
ekonomist|économiste
politikacı|politicien
diplomat|diplomate
kadın hâkim|juge (femme)
kadın polis|policière
imam|imam
rahip|prêtre
`);
ajouterMots("Famille", `
anneanne|grand-mère maternelle
babaanne|grand-mère paternelle
büyükbaba|grand-père
torun|petit-enfant
dayı|oncle maternel
hala|tante paternelle
yeğen|neveu;nièce
kuzen|cousin
koca|mari
karı koca|mari et femme
nişanlı|fiancé
sevgili|petit ami;bien-aimé
kayınvalide|belle-mère
kayınpeder|beau-père
gelin|belle-fille;mariée
damat|gendre;marié
enişte|beau-frère (mari de la sœur)
yenge|belle-sœur (femme du frère)
görümce|belle-sœur (sœur du mari)
kayınbirader|beau-frère (frère de l'épouse)
üvey anne|belle-mère (marâtre)
üvey baba|beau-père (parâtre)
ikiz|jumeau
evlat|enfant (descendant)
ebeveyn|parent
anne baba|parents
akraba|parent (de la famille)
soy|lignée
nesil|génération
kuşak|génération
aile bireyi|membre de la famille
bebeklik|petite enfance
ergen|adolescent
yetişkin|adulte
erkek kardeş|frère
kız kardeş|sœur
küçük kardeş|petit frère;petite sœur
`);
ajouterMots("École", `
ilkokul|école primaire
ortaokul|collège
lise|lycée
anaokulu|école maternelle
kreş|crèche
fakülte|faculté
bölüm (üniversite)|département;filière
öğretmenler odası|salle des professeurs
müdür odası|bureau du directeur
teneffüs|récréation
zil sesi|sonnerie
karne|bulletin scolaire
not (okul)|note (scolaire)
diploma|diplôme
mezuniyet|remise des diplômes
burs|bourse d'études
okul ücreti|frais de scolarité
ders kitabı|manuel scolaire
sözlük|dictionnaire
ansiklopedi|encyclopédie
tahta|tableau;planche
tebeşir|craie
kurşun kalem|crayon à papier
tükenmez kalem|stylo à bille
boya kalemi|crayon de couleur
çanta (okul)|cartable
sıra|pupitre;rang;tour
öğrenci yurdu|résidence étudiante
kantin|cantine;cafétéria
spor salonu|salle de sport;gymnase
laboratuvar dersi|cours de laboratoire
dilbilgisi|grammaire
telaffuz|prononciation
yazım|orthographe
okuma|lecture
yazma|écriture
alıştırma|exercice
ödev yapmak|faire ses devoirs
sınava girmek|passer un examen
sınıfta kalmak|redoubler
geçmek (sınav)|réussir (examen)
öğretim|enseignement
eğitim|éducation;formation
öğrenim|études
ders programı|emploi du temps
dönem (okul)|semestre;trimestre
tatil (okul)|vacances scolaires
`);
ajouterMots("Ville", `
bulvar|boulevard
sokak lambası|réverbère
kaldırım|trottoir
semt|quartier
çarşı merkezi|centre commercial (bazar)
Kapalıçarşı|Grand Bazar
Mısır Çarşısı|Bazar égyptien
hamam|hammam
saray|palais
kale|château;forteresse
kule|tour
anıt|monument
heykel|statue
çeşme|fontaine
kilise|église
sinagog|synagogue
tiyatro|théâtre
opera|opéra
stadyum|stade
hayvanat bahçesi|zoo
akvaryum|aquarium
lunapark|parc d'attractions
otel odası|chambre d'hôtel
pansiyon|pension
hostel|auberge de jeunesse
kafe|café (lieu)
kahvehane|café traditionnel
pastane|pâtisserie
büfe|kiosque;snack
nöbetçi eczane|pharmacie de garde
polis karakolu|commissariat de police
itfaiye istasyonu|caserne de pompiers
belediye binası|hôtel de ville
adliye|palais de justice
nüfus müdürlüğü|état civil
vergi dairesi|centre des impôts
sanayi bölgesi|zone industrielle
gökdelen|gratte-ciel
site|résidence (complexe)
inşaat|chantier;construction
şantiye|chantier
çöp kamyonu|camion poubelle
trafik sıkışıklığı|embouteillage
toplu taşıma|transports en commun
bisiklet yolu|piste cyclable
oyun parkı|aire de jeux
mezarlık|cimetière
`);
ajouterMots("Arts et culture", `
müze rehberi|guide de musée
tablo sergisi|exposition de peinture
heykel sanatı|sculpture
mimari|architecture
edebiyat|littérature
öykü|nouvelle (récit)
deneme (yazı)|essai (littéraire)
destan|épopée
atasözü|proverbe
deyim|expression idiomatique
mizah|humour
karikatür|caricature
çizgi roman|bande dessinée
çizgi film|dessin animé
sinema filmi|film de cinéma
oyuncu kadın|actrice
senaryo|scénario
rol|rôle
kamera|caméra
fotoğraf makinesi|appareil photo
sahne ışığı|éclairage de scène
alkış|applaudissements
bilet fiyatı|prix du billet
koro|chœur
orkestra|orchestre
şef (orkestra)|chef d'orchestre
nota|note de musique
melodi|mélodie
ritim|rythme
şarkı sözü|paroles de chanson
albüm|album
enstrüman|instrument
çalgı|instrument de musique
piyano|piano
gitar|guitare
keman|violon
davul|tambour;batterie
flüt|flûte
bağlama|saz (luth turc)
saz|saz
ud|oud
ney|ney (flûte)
darbuka|darbouka
halk müziği|musique folklorique
klasik müzik|musique classique
caz|jazz
rock müzik|musique rock
pop müzik|musique pop
halk oyunu|danse folklorique
semazen|derviche tourneur
gölge oyunu|théâtre d'ombres
Karagöz|Karagöz (théâtre d'ombres)
ebru|papier marbré
hat sanatı|calligraphie
minyatür|miniature
seramik|céramique
çini|faïence
halıcılık|art du tapis
el sanatları|artisanat
zanaat|artisanat;métier
`);
ajouterMots("Religion et traditions", `
İslam|islam
Müslüman|musulman
Hristiyan|chrétien
Yahudi|juif
Allah|Dieu (Allah)
peygamber|prophète
Kuran|Coran
İncil|Évangile;Bible
namaz|prière rituelle
ezan|appel à la prière
abdest|ablutions
oruç|jeûne
Ramazan|ramadan
iftar|repas de rupture du jeûne
sahur|repas avant l'aube
Ramazan Bayramı|fête de fin du ramadan
Kurban Bayramı|fête du sacrifice
Şeker Bayramı|fête des bonbons (Aïd)
hac|pèlerinage
hacı|pèlerin
zekât|aumône
sadaka|aumône
türbe|mausolée
minare|minaret
kubbe|coupole
mihrap|mihrab
nazar boncuğu|œil bleu (amulette)
nazar|mauvais œil
uğur|porte-bonheur
kına gecesi|nuit du henné
sünnet|circoncision
mevlit|cérémonie religieuse (Mevlid)
kandil|nuit sainte
Nevruz|Nouvel An perse (Newroz)
Hıdırellez|fête du printemps
yılbaşı|Nouvel An
Noel|Noël
Paskalya|Pâques
cenaze|funérailles
taziye|condoléances
`);
ajouterMots("Loisirs et sport", `
voleybol|volley-ball
tenis|tennis
masa tenisi|tennis de table
hentbol|handball
güreş|lutte
yağlı güreş|lutte à l'huile
boks|boxe
judo|judo
karate|karaté
atletizm|athlétisme
koşu|course à pied
maraton|marathon
bisiklet sporu|cyclisme
kayak|ski
paten|patin
sörf|surf
dalış|plongée
yelken|voile
kürek|aviron;rame
tırmanış|escalade
dağcılık|alpinisme
yürüyüş|randonnée;marche
kamp|camping
çadır|tente
olta|canne à pêche
balık tutmak|pêcher
avcılık|chasse
satranç|échecs
tavla|backgammon
okey|okey (jeu de tuiles)
iskambil|cartes à jouer
bulmaca|mots croisés;puzzle
yapboz|puzzle
zar|dé
oyuncak|jouet
bebek (oyuncak)|poupée
uçurtma|cerf-volant
salıncak|balançoire
kaydırak|toboggan
hobi|passe-temps
koleksiyon|collection
bahçecilik|jardinage
yemek yapmak|cuisiner
el işi|travaux manuels
spor salonuna gitmek|aller à la salle de sport
antrenman|entraînement
maç izlemek|regarder un match
taraftar|supporter
stat|stade
gol|but
penaltı|penalty
şampiyon|champion
şampiyonluk|championnat;titre
lig|ligue
turnuva|tournoi
olimpiyat|jeux Olympiques
`);
ajouterMots("Technologie", `
tablet|tablette
dizüstü bilgisayar|ordinateur portable
masaüstü|bureau (écran)
klavye|clavier
fare (bilgisayar)|souris (ordinateur)
monitör|écran;moniteur
hoparlör|haut-parleur
kulaklık|écouteurs;casque
mikrofon|microphone
şarj aleti|chargeur
kablo|câble
USB bellek|clé USB
hafıza|mémoire
sabit disk|disque dur
yazılım|logiciel
donanım|matériel
işletim sistemi|système d'exploitation
program (bilgisayar)|programme
güncelleme|mise à jour
indirme|téléchargement
yükleme|chargement;téléversement
dosya adı|nom de fichier
klasör (bilgisayar)|dossier
kullanıcı adı|nom d'utilisateur
giriş yapmak|se connecter
çıkış yapmak|se déconnecter
hesap açmak|créer un compte
e-posta adresi|adresse e-mail
web tarayıcı|navigateur web
arama motoru|moteur de recherche
sayfa|page
ekran görüntüsü|capture d'écran
bildirim|notification
ayarlar|paramètres
pil ömrü|autonomie
kamera (telefon)|appareil photo (téléphone)
wi-fi|wifi
kablosuz ağ|réseau sans fil
veri|données
bulut|nuage;cloud
yapay zekâ|intelligence artificielle
robot|robot
oyun konsolu|console de jeux
bilgisayar oyunu|jeu vidéo
virüs (bilgisayar)|virus informatique
güvenlik duvarı|pare-feu
siber saldırı|cyberattaque
kodlama|programmation
uygulama mağazası|boutique d'applications
dokunmatik ekran|écran tactile
`);
ajouterMots("Émotions", `
duygusal|émotif
hassas|sensible
alıngan|susceptible
kıskanç|jaloux
inatçı|têtu
sabırlı olmak|être patient
şefkatli|affectueux;tendre
merhametli|compatissant
acımasız|impitoyable;cruel
kibirli|arrogant
mütevazı|modeste
kendine güvenen|sûr de soi
güvensiz|anxieux;peu sûr de soi
dışa dönük|extraverti
içe dönük|introverti
sosyal biri|personne sociable
konuşkan|bavard
suskun|taciturne
neşe|gaieté
keder|chagrin
hüzün|mélancolie
pişmanlık|regret
kaygı|anxiété
panik|panique
dehşet|horreur
şok|choc
hayal kırıklığı|déception
hayranlık|admiration
şükran|gratitude
minnet|reconnaissance
şefkat|tendresse
tutku|passion
arzu|désir
coşku|enthousiasme;exaltation
heyecan|excitation;émotion
gerginlik|tension
rahatlama|soulagement
can sıkıntısı|ennui
yalnız hissetmek|se sentir seul
mutlu olmak|être heureux
moral|moral
morali bozuk|démoralisé
keyifli|de bonne humeur
keyifsiz|de mauvaise humeur
`);
ajouterMots("Mesures et formes", `
metre|mètre
santimetre|centimètre
milimetre|millimètre
kilometre|kilomètre
gram|gramme
kilogram|kilogramme
ton|tonne
litre|litre
mililitre|millilitre
metrekare|mètre carré
saniye|seconde
derece (açı)|degré (angle)
yarım kilo|demi-kilo
düzine|douzaine
çift (ayakkabı)|paire
dilim|tranche
parça başı|à la pièce
ölçü birimi|unité de mesure
daire şekli|forme de cercle
küre|sphère
küp|cube
silindir|cylindre
koni|cône
piramit|pyramide
dikdörtgen şekli|rectangle
beşgen|pentagone
altıgen|hexagone
yıldız şekli|forme d'étoile
kalp şekli|forme de cœur
ok|flèche
çizgili|rayé
noktalı|à pois
kareli|à carreaux
desenli|à motifs
düz renk|uni
birinci|premier
ikinci|deuxième
üçüncü|troisième
dördüncü|quatrième
beşinci|cinquième
onuncu|dixième
yüzüncü|centième
milyar|milliard
yarısı|la moitié
üçte bir|un tiers
dörtte bir|un quart
iki katı|le double
üç katı|le triple
`);
ajouterMots("Matériaux", `
tahta (malzeme)|bois
odun|bois de chauffage
metal|métal
demir|fer
çelik|acier
bakır|cuivre
altın|or
gümüş|argent (métal)
alüminyum|aluminium
kurşun|plomb
cam|verre
porselen|porcelaine
kil|argile
tuğla|brique
beton|béton
çimento|ciment
mermer|marbre
granit|granit
kauçuk|caoutchouc
karton|carton
naylon|nylon
polyester|polyester
keten|lin
kadife|velours
kristal|cristal
elmas|diamant
inci|perle
yakut|rubis
zümrüt|émeraude
`);

// ===== LOT 8 : ADVERBES, LIAISONS, EXPRESSIONS, PHRASES =====
ajouterMots("Adverbes et liaisons", `
ve|et
veya|ou
ya da|ou bien
ama|mais
fakat|mais
ancak|cependant;seulement
lakin|mais (soutenu)
yine de|quand même
buna rağmen|malgré cela
çünkü|parce que
zira|car
bu yüzden|c'est pourquoi
bu nedenle|pour cette raison
dolayısıyla|par conséquent
o halde|dans ce cas
eğer|si
şayet|au cas où
ise|quant à;si
madem|puisque
gibi|comme
kadar|autant que;jusqu'à
için|pour
ile|avec
hem... hem|à la fois... et
ne... ne|ni... ni
ya... ya|soit... soit
de|aussi
da|aussi
bile|même
sadece|seulement
yalnızca|uniquement
özellikle|surtout;particulièrement
aslında|en fait
gerçekten|vraiment
tabii ki|bien sûr
elbette|bien sûr
kesinlikle|absolument
belki|peut-être
herhalde|probablement
galiba|il me semble;sans doute
sanki|comme si
neredeyse|presque
hemen hemen|à peu près;presque
tamamen|complètement
tam olarak|exactement
kısmen|partiellement
oldukça|assez;plutôt
epey|pas mal;assez
fazlasıyla|largement
pek|très;guère
hiç|jamais;pas du tout
asla|jamais
hiçbir zaman|jamais
daima|toujours
genellikle|généralement
çoğunlukla|la plupart du temps
sık sık|souvent
nadiren|rarement
arada bir|de temps en temps
her gün|tous les jours
hemen|tout de suite
derhal|immédiatement
şimdilik|pour l'instant
artık|désormais;plus (ne... plus)
henüz|pas encore;à peine
hâlâ|encore;toujours
zaten|de toute façon;déjà
çoktan|depuis longtemps;déjà
yakında|bientôt
az önce|tout à l'heure (passé)
demin|à l'instant
birazdan|dans un instant
sonunda|finalement
nihayet|enfin
önce|d'abord;avant
ilk önce|tout d'abord
ardından|ensuite
sonradan|par la suite
o zaman|alors
o sırada|à ce moment-là
bu arada|au fait;pendant ce temps
aynı zamanda|en même temps
birlikte|ensemble
beraber|ensemble
yalnız başına|tout seul
kendi kendine|tout seul;par soi-même
tek başına|seul
birden|soudain
aniden|tout à coup
yavaşça|lentement
sessizce|silencieusement
dikkatlice|attentivement
kolayca|facilement
zorla|de force
isteyerek|volontiers
istemeden|sans le vouloir
şans eseri|par chance
maalesef|malheureusement
neyse ki|heureusement
neyse|bref;bon
yani|c'est-à-dire;donc
mesela|par exemple
örneğin|par exemple
ayrıca|de plus;en outre
üstelik|de plus
hatta|et même
yoksa|sinon;ou bien
öyleyse|alors;dans ce cas
böylece|ainsi
böyle|ainsi;comme ça
öyle|comme ça;ainsi
şöyle|comme ceci
nasılsa|de toute façon
her yerde|partout
hiçbir yerde|nulle part
bir yerde|quelque part
başka yerde|ailleurs
içeride|dedans;à l'intérieur
dışarıda|dehors
yukarıda|en haut
aşağıda|en bas
ileride|plus loin;à l'avenir
geride|en arrière
karşıda|en face
karşısında|en face de
arasında|entre;parmi
etrafında|autour de
boyunca|tout au long de
sonra|après
önce (zaman)|avant
beri|depuis
-den beri|depuis
-e kadar|jusqu'à
-e göre|selon
hakkında|au sujet de
rağmen|malgré
yerine|au lieu de
dışında|à part;en dehors de
dolayı|à cause de
sayesinde|grâce à
yüzünden|à cause de
karşı|contre
doğru (yön)|vers
çok fazla|beaucoup trop
biraz|un peu
gayet|tout à fait;très
son derece|extrêmement
pek çok|de nombreux
o kadar|tellement
ne kadar|combien;comme
nasıl olsa|de toute façon
ne yazık ki|malheureusement
iyi ki|heureusement que
keşke|si seulement
lütfen|s'il te plaît
evet|oui
hayır|non
yok|il n'y a pas
var|il y a
değil|ne... pas (pour être)
mi|est-ce que (particule)
peki|bon;d'accord
haydi|allez
işte|voilà
aa|ah !
eyvah|oh non !
oh|ouf
vay|waouh
`);
ajouterMots("Expressions", `
Ağzına sağlık|Bien dit !
Allah korusun|Que Dieu nous en préserve
Allaha ısmarladık|Au revoir (celui qui part)
Kusura bakma|Excuse-moi;Ne m'en veux pas
Kusura bakmayın|Excusez-moi
Önemli değil|Ce n'est pas grave
Zararı yok|Pas de mal
Fark etmez|Peu importe
Bilmem|Je ne sais pas
Bilmiyorum|Je ne sais pas
Haklısın|Tu as raison
Aynen|Exactement
Tabii|Bien sûr
Olur|D'accord;Ça marche
Olmaz|Impossible;Pas question
Yok canım|Mais non !
Hadi ya|Pas possible !
Ne güzel|Comme c'est beau !
Ne yazık|Quel dommage
Yazık|Dommage
Geçmiş olsun|Bon rétablissement
Sağlık olsun|Ce n'est pas grave (l'essentiel c'est la santé)
Gözün aydın|Félicitations (pour une bonne nouvelle)
Hoş bulduk|Merci (réponse à « bienvenue »)
Buyurun|Je vous en prie;Tenez
Buyur|Je t'en prie;Oui ?
Kolay gelsin|Bon courage (au travail)
Allah kolaylık versin|Que Dieu te facilite la tâche
Hayırlı işler|Bonne continuation (au travail)
Hayırlı yolculuklar|Bon voyage
İyi eğlenceler|Amusez-vous bien
İyi uykular|Dors bien
Tatlı rüyalar|Fais de beaux rêves
İyi tatiller|Bonnes vacances
İyi bayramlar|Bonne fête
Bayramınız kutlu olsun|Bonne fête (à vous)
Mutlu yıllar|Bonne année;Joyeux anniversaire
Yeni yılınız kutlu olsun|Bonne année
Başarılar|Bonne réussite
Bol şans|Bonne chance
Kendine iyi bak|Prends soin de toi
Görüşmek üzere|À bientôt
Sonra görüşürüz|À plus tard
Yarın görüşürüz|À demain
Selam söyle|Passe le bonjour
Aleyküm selam|Bonjour (réponse à « selamün aleyküm »)
Selamün aleyküm|Que la paix soit sur vous (salut)
Nasılsınız|Comment allez-vous ?
Ne haber|Quoi de neuf ?
Naber|Quoi de neuf ? (familier)
İdare eder|Ça va, comme ci comme ça
Fena değil|Pas mal
Çok iyiyim|Je vais très bien
Sen nasılsın|Et toi, comment vas-tu ?
Ne oldu|Qu'est-ce qui s'est passé ?
Ne var|Qu'est-ce qu'il y a ?
Ne yapıyorsun|Qu'est-ce que tu fais ?
Nereye gidiyorsun|Où vas-tu ?
Nerelisin|D'où viens-tu ?
Kaç yaşındasınız|Quel âge avez-vous ?
Ne iş yapıyorsun|Que fais-tu dans la vie ?
Evli misin|Es-tu marié ?
Çocuğun var mı|As-tu des enfants ?
Türkçe öğreniyorum|J'apprends le turc
Biraz Türkçe biliyorum|Je parle un peu turc
Anlamadım|Je n'ai pas compris
Bir daha söyler misiniz|Pouvez-vous le redire ?
Bu ne|Qu'est-ce que c'est ?
Bunun Türkçesi ne|Comment dit-on ça en turc ?
Nasıl yazılır|Comment ça s'écrit ?
Yardım eder misiniz|Pouvez-vous m'aider ?
Kayboldum|Je suis perdu
Yolu gösterir misiniz|Pouvez-vous m'indiquer le chemin ?
Burası neresi|Où sommes-nous ?
Ne kadar uzakta|C'est à quelle distance ?
Yürüyerek gidilir mi|Peut-on y aller à pied ?
Durak nerede|Où est l'arrêt ?
Bu otobüs nereye gidiyor|Où va ce bus ?
Bir bilet lütfen|Un billet, s'il vous plaît
Kartla ödeyebilir miyim|Puis-je payer par carte ?
Çok pahalı|C'est trop cher
Daha ucuzu var mı|Il y a moins cher ?
Bunu alıyorum|Je prends ça
Sadece bakıyorum|Je regarde seulement
Fiş alabilir miyim|Puis-je avoir le ticket ?
Masa ayırtmak istiyorum|Je voudrais réserver une table
Menüyü alabilir miyim|Puis-je avoir le menu ?
Ne önerirsiniz|Que me conseillez-vous ?
Acı olmasın lütfen|Pas épicé, s'il vous plaît
Su alabilir miyim|Puis-je avoir de l'eau ?
Çok lezzetliydi|C'était délicieux
Afiyet olsun|Bon appétit
Şerefe|Santé ! (en trinquant)
Boş oda var mı|Avez-vous une chambre libre ?
Bir gecelik|Pour une nuit
Kahvaltı dahil mi|Le petit-déjeuner est compris ?
Oda anahtarı lütfen|La clé de la chambre, s'il vous plaît
Wifi şifresi nedir|Quel est le mot de passe du wifi ?
Hastayım|Je suis malade
Doktora ihtiyacım var|J'ai besoin d'un médecin
Ambulans çağırın|Appelez une ambulance
Polisi arayın|Appelez la police
İmdat|Au secours !
Dikkat et|Fais attention
Yavaş ol|Doucement
Acele et|Dépêche-toi
Bekle|Attends
Bir saniye|Une seconde
Gel buraya|Viens ici
Gidelim|Allons-y
Sorun yok|Pas de problème
Merak etme|Ne t'inquiète pas
Boş ver|Laisse tomber
Ne demek|Je t'en prie;Qu'est-ce que ça veut dire ?
Estağfurullah|Je vous en prie (modestie)
Allah razı olsun|Que Dieu te bénisse (merci)
Eyvallah|Merci (familier);D'accord
Maşallah sana|Bravo à toi
Aferin sana|Bravo à toi
Helal olsun|Bravo !;Chapeau !
Bravo|Bravo
Harika|Génial !
Süper|Super !
Vay be|Waouh !
Çok yaşa|À tes souhaits
Sen de gör|Toi aussi (réponse)
Kafam karıştı|Je suis perdu (confus)
Canım sıkılıyor|Je m'ennuie
Çok yoruldum|Je suis très fatigué
Acıktım|J'ai faim
Susadım|J'ai soif
Üşüyorum|J'ai froid
Çok sıcak|Il fait très chaud
Hava çok güzel|Il fait très beau
Yağmur yağıyor|Il pleut
Kar yağıyor|Il neige
Saat kaçta|À quelle heure ?
Ne zaman|Quand ?
Bugün günlerden ne|Quel jour sommes-nous ?
Seni seviyorum|Je t'aime
Seni özledim|Tu me manques
Seninle gurur duyuyorum|Je suis fier de toi
Hoşuma gitti|Ça m'a plu
Hoşuma gitmedi|Ça ne m'a pas plu
Bence|À mon avis
Sence|À ton avis
Bana göre|Selon moi
Katılıyorum|Je suis d'accord
Katılmıyorum|Je ne suis pas d'accord
Emin değilim|Je ne suis pas sûr
Bilmiyorum ki|Je ne sais pas, moi
Ne bileyim|Qu'est-ce que j'en sais
Olsun|Tant pis;Ce n'est rien
Hayırdır|Que se passe-t-il ?
Hayırlısı|Advienne que pourra
Ellerine sağlık|Merci pour ton travail
Eline sağlık|Merci pour le repas
Rica ederim|Je vous en prie
`);
ajouterMots("Jours", `
dün gece|hier soir
bu sabah|ce matin
bu akşam|ce soir
bu gece|cette nuit
yarın sabah|demain matin
öbür gün|après-demain
evvelsi gün|avant-hier
geçen hafta|la semaine dernière
gelecek hafta|la semaine prochaine
bu hafta|cette semaine
geçen ay|le mois dernier
gelecek ay|le mois prochain
geçen yıl|l'année dernière
gelecek yıl|l'année prochaine
bu yıl|cette année
her hafta|chaque semaine
her ay|chaque mois
her yıl|chaque année
hafta içi|en semaine
gün ışığı|lumière du jour
şafak|aube
öğlen|midi
öğleden önce|avant midi
akşamüstü|fin d'après-midi
gece geç saatte|tard dans la nuit
çeyrek geçe|et quart
buçuk|et demie
saat bir|une heure
saat iki|deux heures
tam saatinde|à l'heure pile
erken saatte|de bonne heure
on yıl|décennie
binyıl|millénaire
tarih öncesi|préhistoire
`);

// ===== LOT 9 : NOMS ET VERBES DU QUOTIDIEN (suite) =====
ajouterMots("Noms courants", `
aile hayatı|vie de famille
günlük hayat|vie quotidienne
iş hayatı|vie professionnelle
özel hayat|vie privée
ev işi|tâches ménagères
alışveriş listesi|liste de courses
kuyruk (sıra)|file d'attente
sıra numarası|numéro d'attente
giriş kapısı|porte d'entrée
çıkış|sortie
acil çıkış|sortie de secours
bekleme salonu|salle d'attente
danışma|accueil;information
kayıp eşya|objets trouvés
bilgi masası|bureau d'information
tuvaletler|toilettes
asansör kapısı|porte d'ascenseur
yürüyen merdiven|escalator
otopark bileti|ticket de parking
kimlik kartı|carte d'identité
nüfus cüzdanı|carte d'identité (ancienne)
form|formulaire
başvuru formu|formulaire de candidature
fotoğraf (vesikalık)|photo d'identité
imza yeri|emplacement de signature
onay|approbation;confirmation
iptal|annulation
değişim|échange;changement
hata mesajı|message d'erreur
uyarı|avertissement
yasak|interdiction;interdit
izin belgesi|autorisation
kurallar|règles
talimat|instruction;consigne
kullanım kılavuzu|mode d'emploi
tavsiye|conseil;recommandation
öneri|suggestion
şikâyet formu|formulaire de réclamation
memnuniyet|satisfaction
teşekkür|remerciement
özür|excuse
selam|salut;salutation
veda|adieu
hoşgörü|tolérance
nezaket|politesse
misafirperverlik|hospitalité
cömertlik|générosité
dürüstlük|honnêteté
sadakat|fidélité
ihanet|trahison
intikam|vengeance
af|pardon;amnistie
merhamet|pitié;compassion
vicdan azabı|remords
pişmanlık duymak|éprouver du regret
alışkanlık edinmek|prendre une habitude
hobi edinmek|se trouver un passe-temps
gelişim|développement personnel
eğitim seviyesi|niveau d'éducation
bilgi birikimi|connaissances acquises
yetenek|talent;capacité
beceri|compétence
kabiliyet|aptitude
deha|génie
hafıza (insan)|mémoire (humaine)
dikkat dağınıklığı|distraction
konsantrasyon|concentration
motivasyon|motivation
hayal gücü|imagination
yaratıcılık|créativité
merak duygusu|curiosité
mantık|logique
neden sonuç|cause et effet
olasılık|probabilité;possibilité
ihtimal|probabilité
tesadüf|coïncidence;hasard
gereklilik|nécessité
zorunluluk|obligation
seçenek|option;choix
alternatif|alternative
avantaj|avantage
dezavantaj|inconvénient
fayda|utilité;bénéfice
zararlı etki|effet néfaste
etki|effet;influence
tepki|réaction
geri bildirim|retour;feedback
eleştiri yapmak|faire une critique
övgü|éloge
iltifat|compliment
şaka yapmak|plaisanter
oyun oynamak|jouer
yarış|course;compétition
kazanan|gagnant
kaybeden|perdant
katılım|participation
destekçi|partisan;supporter
gönüllülük|bénévolat
bağış|don
yardımlaşma|entraide
dayanışma|solidarité
topluluk|communauté
kalabalık grup|foule
kuyruk olmak|faire la queue
bekleme süresi|temps d'attente
mesai saatleri|horaires de travail
açılış saati|heure d'ouverture
kapanış saati|heure de fermeture
resmi tatil|jour férié
çalışma günü|jour ouvrable
öğle arası|pause déjeuner
kahve molası|pause café
mola|pause
dinlenme günü|jour de repos
uzun süre|longtemps
kısa süre|peu de temps
son dakika|dernière minute
geri sayım|compte à rebours
tarih ve saat|date et heure
doğum tarihi|date de naissance
doğum yeri|lieu de naissance
medeni hal|état civil
meslek bilgisi|profession
uyruk|nationalité
din bilgisi|religion
cinsiyet|sexe;genre
kadın ve erkek|femmes et hommes
çocuklar|enfants
bebekler|bébés
gençler|jeunes
yaşlılar|personnes âgées
herkes|tout le monde
hiç kimse|personne (aucun)
biri|quelqu'un
birisi|quelqu'un
bir şey|quelque chose
hiçbir şey|rien
her şey|tout
başka bir şey|autre chose
kendisi|lui-même;elle-même
kendim|moi-même
kendin|toi-même
kimse|personne
`);
ajouterMots("Verbes", `
uyandırmak|réveiller (qqn)
uyutmak|endormir
yatırmak|coucher (qqn);déposer
kaldırılmak|être levé;être supprimé
sevilmek|être aimé
beğenilmek|être apprécié
kıskanılmak|être envié
korkulmak|être craint
çağırmak|appeler;inviter
çağrılmak|être appelé
bağırılmak|être crié dessus
konuşturmak|faire parler
susturmak|faire taire
dinletmek|faire écouter
göstermek (film)|projeter
yansıtmak|refléter
yankılanmak|résonner
parlatmak|faire briller
cilalamak|polir;cirer
fırçalamak|brosser
yıkatmak|faire laver
kurutmak|sécher (qqch)
asılmak|être suspendu
takmak|attacher;mettre (accessoire)
çıkartmak|faire enlever
dizmek|aligner
dikilmek|se tenir debout
ayakta durmak|rester debout
oturup kalkmak|s'asseoir et se lever
uzanmak|s'allonger;tendre la main
gerinmek|s'étirer
esnetmek|étirer
kımıldamak|bouger
kıpırdamak|remuer
sıçramak|bondir
zıplamak|sauter (sur place)
koşturmak|courir partout
sürünmek|ramper
yüzdürmek|faire flotter
batırmak|faire couler;tremper
boğulmak|se noyer;s'étouffer
nefes vermek|expirer
üflemek|souffler
koklatmak|faire sentir
tattırmak|faire goûter
pişmek|cuire
kaynamak|bouillir
kaynatmak|faire bouillir
ezmek|écraser
sıkmak|presser;serrer;ennuyer
germek|tendre
gevşemek|se relâcher
gevşetmek|desserrer
sıkıştırmak|coincer;comprimer
sıkışmak|être coincé
tıkamak|boucher
tıkanmak|se boucher
akıtmak|faire couler
sızmak|fuir;s'infiltrer
damlamak|goutter
serpmek|parsemer
püskürtmek|pulvériser
fışkırmak|jaillir
patlamak|éclater;exploser
patlatmak|faire exploser
çatlamak|se fissurer
ezilmek|être écrasé
kırılmak|se casser;être vexé
incitmek|blesser;offenser
gücendirmek|vexer
alınmak|se vexer
darılmak|bouder
küsmek|bouder;se brouiller
barıştırmak|réconcilier
ikna olmak|être convaincu
inandırmak|faire croire
kandırmak|tromper;duper
aldatmak|tromper
dolandırmak|escroquer
çalınmak|être volé
gasp etmek|extorquer
soyulmak|être cambriolé
yakalanmak|être attrapé
tutuklanmak|être arrêté
yargılamak|juger
cezalandırmak|punir
ödüllendirmek|récompenser
alkışlamak|applaudir
tezahürat yapmak|encourager (supporters)
yarışmak|concourir
oynatmak|faire jouer;déplacer
atış yapmak|tirer
gol atmak|marquer un but
pas vermek|faire une passe
kazanmak (maç)|gagner (match)
antrenman yapmak|s'entraîner
ısınma hareketi yapmak|s'échauffer
yüzmeye gitmek|aller nager
kamp yapmak|camper
avlanmak|chasser
balığa çıkmak|aller pêcher
tırmanmak (dağ)|gravir
kaymak (kayak)|skier
sürmek|conduire;étaler
park etmek (araç)|stationner
hızlanmak|accélérer
yavaşlamak|ralentir
fren yapmak|freiner
sollamak|doubler (voiture)
çarpılmak|être heurté
benzin almak|prendre de l'essence
bilet almak|acheter un billet
binmek (otobüse)|monter dans le bus
inmek (otobüsten)|descendre du bus
aktarma yapmak|faire une correspondance
kaçırmak (otobüs)|rater le bus
check-in yapmak|s'enregistrer
uçağa binmek|embarquer
inmek (uçak)|atterrir
paket yapmak|emballer
bavul hazırlamak|faire sa valise
yerleşmek (otel)|s'installer
oda ayırtmak|réserver une chambre
fotoğraf çekmek|prendre une photo
manzara seyretmek|admirer la vue
alışveriş yapmak|faire les courses
para çekmek|retirer de l'argent
para yatırmak|déposer de l'argent
para bozdurmak|faire de la monnaie
para göndermek|envoyer de l'argent
fiyat sormak|demander le prix
denemek istemek|vouloir essayer
iade etmek|rendre;se faire rembourser
değiş tokuş etmek|échanger
`);

// ===== LOT 10 =====
ajouterMots("Phrases utiles", `
Benim adım Ali|Je m'appelle Ali
Fransızım|Je suis français
Fransa'da yaşıyorum|J'habite en France
Paris'te oturuyorum|J'habite à Paris
Öğrenciyim|Je suis étudiant
Öğretmenim|Je suis professeur
Tatildeyim|Je suis en vacances
İlk defa Türkiye'deyim|C'est ma première fois en Turquie
Türkiye'yi çok seviyorum|J'aime beaucoup la Turquie
Türk yemeklerini seviyorum|J'aime la cuisine turque
Çay içer misin|Tu veux du thé ?
Kahve ister misiniz|Voulez-vous un café ?
Ne içersiniz|Que buvez-vous ?
Bir su lütfen|Une eau, s'il vous plaît
Bir kahve lütfen|Un café, s'il vous plaît
Şekersiz lütfen|Sans sucre, s'il vous plaît
Az şekerli|Peu sucré
Orta şekerli|Moyennement sucré
Hesabı ayrı ödeyelim|Payons séparément
Ben ısmarlıyorum|C'est moi qui invite
Bahşiş dahil mi|Le service est compris ?
Masada sigara içilir mi|Peut-on fumer à table ?
Tuvalet ne tarafta|De quel côté sont les toilettes ?
Saat kaçta açılıyor|À quelle heure ça ouvre ?
Saat kaçta kapanıyor|À quelle heure ça ferme ?
Bugün açık mı|C'est ouvert aujourd'hui ?
Giriş ücretli mi|L'entrée est payante ?
Öğrenci indirimi var mı|Il y a une réduction étudiant ?
Fotoğraf çekebilir miyim|Puis-je prendre une photo ?
Bizim fotoğrafımızı çeker misiniz|Pouvez-vous nous prendre en photo ?
Bu yol nereye çıkıyor|Où mène cette route ?
En yakın eczane nerede|Où est la pharmacie la plus proche ?
En yakın banka nerede|Où est la banque la plus proche ?
Metro istasyonu nerede|Où est la station de métro ?
Taksi çağırır mısınız|Pouvez-vous appeler un taxi ?
Beni burada indirin|Déposez-moi ici
Sağdan gidin|Prenez à droite
Soldan gidin|Prenez à gauche
Düz devam edin|Continuez tout droit
Burada durun lütfen|Arrêtez-vous ici, s'il vous plaît
Taksimetre açar mısınız|Pouvez-vous mettre le compteur ?
Havalimanına ne kadar|C'est combien pour l'aéroport ?
Bu tren İzmir'e gider mi|Ce train va-t-il à Izmir ?
Hangi perondan kalkıyor|De quel quai part-il ?
Uçağım rötarlı|Mon vol est retardé
Bavulum kayboldu|Ma valise est perdue
Pasaportumu kaybettim|J'ai perdu mon passeport
Cüzdanım çalındı|On m'a volé mon portefeuille
Telefonum bozuldu|Mon téléphone est cassé
Şarj aletiniz var mı|Avez-vous un chargeur ?
İnternet çalışmıyor|Internet ne marche pas
Klima çalışmıyor|La climatisation ne marche pas
Sıcak su yok|Il n'y a pas d'eau chaude
Odayı değiştirebilir miyim|Puis-je changer de chambre ?
Geç çıkış yapabilir miyim|Puis-je partir plus tard ?
Bavulumu burada bırakabilir miyim|Puis-je laisser ma valise ici ?
Başım ağrıyor|J'ai mal à la tête
Midem bulanıyor|J'ai la nausée
Ateşim var|J'ai de la fièvre
Alerjim var|J'ai une allergie
Kendimi iyi hissetmiyorum|Je ne me sens pas bien
Ne zaman iyileşirim|Quand vais-je guérir ?
Bu ilacı nasıl kullanmalıyım|Comment dois-je prendre ce médicament ?
Reçetesiz alınabilir mi|Peut-on l'acheter sans ordonnance ?
Telefon numaranı alabilir miyim|Puis-je avoir ton numéro ?
Instagram'ın var mı|Tu as Instagram ?
Seninle tanıştığıma memnun oldum|Ravi de t'avoir rencontré
Tekrar görüşelim|Revoyons-nous
Yarın buluşalım mı|On se voit demain ?
Saat kaçta buluşalım|À quelle heure on se retrouve ?
Nerede buluşalım|Où se retrouve-t-on ?
Geç kaldığım için özür dilerim|Désolé pour mon retard
Beklettiğim için kusura bakma|Désolé de t'avoir fait attendre
Çok teşekkür ederim yardımınız için|Merci beaucoup pour votre aide
Size zahmet oldu|Je vous ai dérangé
Hiç zahmet değil|Ce n'est pas un dérangement
Ne düşünüyorsun|Qu'en penses-tu ?
Ne dersin|Qu'en dis-tu ?
Bence de|Je pense aussi
Ben de|Moi aussi
Ben de değil|Moi non plus
Haklı olabilirsin|Tu as peut-être raison
Bunu bilmiyordum|Je ne le savais pas
Anladım|J'ai compris
Tamam anladım|D'accord, j'ai compris
Biraz daha yavaş lütfen|Un peu plus lentement, s'il vous plaît
Yazabilir misiniz|Pouvez-vous l'écrire ?
Bu kelimenin anlamı ne|Quel est le sens de ce mot ?
Nasıl telaffuz edilir|Comment ça se prononce ?
Türkçem iyi değil|Mon turc n'est pas bon
Türkçe pratik yapmak istiyorum|Je veux pratiquer le turc
Beni düzeltir misin|Peux-tu me corriger ?
Doğru söyledim mi|Est-ce que je l'ai bien dit ?
`);
ajouterMots("Noms courants", `
anlayış|compréhension
kavram|concept
düşünür|penseur
fikir alışverişi|échange d'idées
görüş|avis;opinion
bakış açısı|point de vue
yaklaşım|approche
tutum|attitude;position
inceleme yazısı|compte rendu
özet|résumé
giriş bölümü|introduction
sonuç bölümü|conclusion
kaynakça|bibliographie
başlık|titre
alt başlık|sous-titre
paragraf|paragraphe
satır|ligne
kenar boşluğu|marge
dipnot|note de bas de page
içindekiler|table des matières
dizin|index
sayfa numarası|numéro de page
baskı|impression;édition
yayınevi|maison d'édition
kitapçı|librairie
kütüphane kartı|carte de bibliothèque
okuma alışkanlığı|habitude de lecture
yazı|écriture;texte
el yazısı|écriture manuscrite
imla|orthographe
noktalama|ponctuation
virgül|virgule
soru işareti|point d'interrogation
ünlem işareti|point d'exclamation
tırnak işareti|guillemets
parantez|parenthèse
büyük harf|majuscule
küçük harf|minuscule
alfabe|alphabet
ses bilgisi|phonétique
vurgu|accent (tonique)
lehçe|dialecte
şive|accent régional
anadil|langue maternelle
yabancı dil|langue étrangère
çeviri|traduction
sözcük|mot
eş anlamlı|synonyme
zıt anlamlı|antonyme
fiil|verbe
isim (dilbilgisi)|nom (grammaire)
sıfat|adjectif
zarf (dilbilgisi)|adverbe
zamir|pronom
edat|postposition
bağlaç|conjonction
ek|suffixe
çoğul|pluriel
tekil|singulier
geçmiş zaman|passé (temps)
gelecek zaman|futur (temps)
emir kipi|impératif
olumsuz|négatif
olumlu|positif
soru cümlesi|phrase interrogative
`);
ajouterMots("Adjectifs", `
yeşilimsi|verdâtre
kırmızımsı|rougeâtre
pembemsi|rosé
altın rengi|doré
gümüş rengi|argenté
şeffaf|transparent
bulanık|trouble;flou
net|net;clair
kokusuz|inodore
tatsız|sans goût
baharatlı|épicé
kremalı|à la crème
çikolatalı|au chocolat
peynirli|au fromage
etli|à la viande
tavuklu|au poulet
sebzeli|aux légumes
meyveli|aux fruits
çıtır|croustillant
yumuşacık|tout doux
sıcacık|bien chaud
buz gibi|glacé
tertemiz|tout propre
yepyeni|tout neuf
bomboş|complètement vide
dopdolu|plein à craquer
kapkara|tout noir
bembeyaz|tout blanc
kıpkırmızı|tout rouge
masmavi|tout bleu
sapsarı|tout jaune
upuzun|très long
kısacık|tout court
küçücük|tout petit
ufacık|minuscule
tekrar eden|répétitif
düzensiz|irrégulier
hatalı|erroné;défectueux
uyumlu|harmonieux;compatible
uyumsuz|incompatible
sağduyulu|sensé
saf|naïf;pur
kurnaz|rusé
becerikli|habile
beceriksiz|maladroit
yetenekli|talentueux
yeteneksiz|sans talent
deneyimsiz|inexpérimenté
profesyonel|professionnel
amatör|amateur
ünsüz|inconnu
tanınmış|connu;reconnu
saygın|respecté
güvenilir|fiable
güvenilmez|peu fiable
sorumlu|responsable
sorumsuz|irresponsable
dakik|ponctuel
`);
ajouterMots("Verbes", `
aldırmak|faire acheter;faire prendre
yaptırmak|faire faire
yazdırılmak|être imprimé
okunmak|être lu
içilmek|être bu
yenilmek (yemek)|être mangé
kesilmek|être coupé
açtırmak|faire ouvrir
kapattırmak|faire fermer
temizletmek|faire nettoyer
boyatmak|faire peindre
tamir ettirmek|faire réparer
düzeltilmek|être corrigé
değiştirilmek|être changé
gönderilmek|être envoyé
bulmak (çözüm)|trouver une solution
keşfetmek|découvrir
icat etmek|inventer
araştırmak|rechercher;enquêter
incelemek|examiner;étudier
gözden geçirmek|passer en revue;réviser
özetlemek|résumer
tanımlamak|définir
sınıflandırmak|classer
analiz etmek|analyser
yorumlamak|interpréter
tahmin etmek|deviner;prévoir
varsaymak|supposer
kanıt göstermek|apporter une preuve
ispat etmek|prouver
doğrulanmak|être confirmé
yanılmak|se tromper
hata yapmak|faire une erreur
yanıltmak|induire en erreur
şaşırtılmak|être surpris
kararsız kalmak|hésiter
tereddüt etmek|hésiter
vazgeçmek|renoncer
pes etmek|abandonner
dayanmak|supporter;résister
katlanmak|endurer
alışmak|s'habituer
özlenmek|manquer (à qqn)
`);

// ===== LOT 11 =====
ajouterMots("Nombres", `
on üç|treize
on dört|quatorze
on beş|quinze
on altı|seize
on yedi|dix-sept
on sekiz|dix-huit
on dokuz|dix-neuf
yirmi bir|vingt et un
yirmi iki|vingt-deux
yirmi beş|vingt-cinq
otuz beş|trente-cinq
kırk beş|quarante-cinq
elli beş|cinquante-cinq
yetmiş beş|soixante-quinze
doksan dokuz|quatre-vingt-dix-neuf
yüz bir|cent un
yüz elli|cent cinquante
iki yüz|deux cents
üç yüz|trois cents
beş yüz|cinq cents
bin beş yüz|mille cinq cents
iki bin|deux mille
beş bin|cinq mille
on bin|dix mille
yüz bin|cent mille
yarım milyon|un demi-million
iki buçuk|deux et demi
yüzde elli|cinquante pour cent
`);
ajouterMots("Maison", `
kahve makinesi|machine à café
çay makinesi|machine à thé
mutfak dolabı|placard de cuisine
tezgâh|plan de travail;comptoir
evye|évier
bulaşık süngeri|éponge
bulaşık deterjanı|liquide vaisselle
çöp torbası|sac poubelle
streç film|film étirable
alüminyum folyo|papier aluminium
saklama kabı|boîte de conservation
termos|thermos
şişe açacağı|décapsuleur
konserve açacağı|ouvre-boîte
tirbuşon|tire-bouchon
tuzluk|salière
biberlik|poivrière
şekerlik|sucrier
ekmek kutusu|boîte à pain
fırın eldiveni|gant de cuisine
önlük|tablier
çamaşır ipi|corde à linge
mandal|pince à linge
çamaşır sepeti|panier à linge
askı|cintre
ayakkabılık|meuble à chaussures
portmanto|portemanteau
paspas (kapı)|paillasson
kapı numarası|numéro de porte
ev telefonu|téléphone fixe
uzaktan kumanda|télécommande
çalar saat|réveil
duvar saati|horloge murale
fotoğraf albümü|album photo
oyuncak kutusu|coffre à jouets
beşik|berceau
mama sandalyesi|chaise haute
bebek arabası|poussette
çiçek saksısı|pot de fleurs
sulama kabı|arrosoir
çim biçme makinesi|tondeuse à gazon
hortum|tuyau d'arrosage
bahçe makası|sécateur
kürek (bahçe)|pelle
tırmık|râteau
el feneri|lampe de poche
uzatma kablosu|rallonge électrique
sigorta kutusu|tableau électrique
su sayacı|compteur d'eau
elektrik faturası|facture d'électricité
su faturası|facture d'eau
doğalgaz|gaz naturel
aidat|charges (copropriété)
`);
ajouterMots("Santé", `
baş ağrısı hapı|comprimé contre le mal de tête
ağrı kesici|analgésique
antibiyotik|antibiotique
ateş düşürücü|antipyrétique
öksürük şurubu|sirop contre la toux
burun spreyi|spray nasal
göz damlası|collyre
kan grubu|groupe sanguin
kan basıncı|pression artérielle
kolesterol|cholestérol
kalp atışı|battement de cœur
solunum|respiration
sindirim|digestion
bağışıklık|immunité
tahlil sonucu|résultat d'analyse
teşhis|diagnostic
belirti|symptôme
yan etki|effet secondaire
doz|dose
hastaneye yatmak|être hospitalisé
taburcu olmak|sortir de l'hôpital
ilk yardım|premiers secours
ilk yardım çantası|trousse de secours
sedye|brancard
yoğun bakım|soins intensifs
doğumhane|salle d'accouchement
çocuk doktoru|pédiatre
göz doktoru|ophtalmologue
kulak burun boğaz|ORL
kadın doğum uzmanı|gynécologue
cildiye|dermatologie
fizyoterapi|kinésithérapie
masaj|massage
diyetisyen|diététicien
psikiyatr|psychiatre
terapi|thérapie
sağlıklı beslenme|alimentation saine
spor yapmak|faire du sport
uyku düzeni|rythme de sommeil
sigarayı bırakmak|arrêter de fumer
`);
ajouterMots("Noms courants", `
dünya görüşü|vision du monde
hayat tarzı|mode de vie
yaşam kalitesi|qualité de vie
refah|bien-être;prospérité
gelecek planı|projet d'avenir
çocukluk anısı|souvenir d'enfance
aile fotoğrafı|photo de famille
akraba ziyareti|visite à la famille
bayram ziyareti|visite de fête
el öpmek|baiser la main (respect)
misafir ağırlamak|recevoir des invités
sofra|table (repas);tablée
ikram|offrande;ce qu'on offre
çay ocağı|stand de thé
kahve falı|lecture dans le marc de café
fal|bonne aventure
tavla oynamak|jouer au backgammon
mahalle kültürü|culture de quartier
sokak satıcısı|vendeur de rue
simitçi|vendeur de simit
kestaneci|vendeur de marrons
dondurmacı|glacier
balık ekmek|sandwich au poisson
midye dolma|moules farcies
kokoreç|kokoreç (abats grillés)
çay bahçesi|jardin de thé
kıraathane|café traditionnel
han|caravansérail;han
kervansaray|caravansérail
çeşme başı|près de la fontaine
yalı|demeure au bord de l'eau
köşk|pavillon;résidence
konak|demeure;manoir
mahalle bakkalı|épicerie du quartier
pazar yeri|place du marché
semt pazarı|marché de quartier
`);
ajouterMots("Verbes", `
kahvaltı yapmak|prendre le petit-déjeuner
yemek yemek|manger;prendre un repas
çay demlemek|infuser le thé
kahve pişirmek|préparer un café turc
sofra kurmak|mettre la table
sofrayı toplamak|débarrasser la table
bulaşık yıkamak|faire la vaisselle
çamaşır yıkamak|faire la lessive
çamaşır asmak|étendre le linge
ütü yapmak|repasser
yatak yapmak|faire le lit
ev temizlemek|faire le ménage
toz almak|faire la poussière
çöp atmak|jeter les ordures
alışverişe gitmek|aller faire les courses
yemek pişirmek|faire à manger
misafir olmak|être invité
misafirliğe gitmek|aller rendre visite
telefon etmek|téléphoner
mesaj atmak|envoyer un message
e-posta göndermek|envoyer un e-mail
internete girmek|aller sur internet
şarj etmek|charger (batterie)
fotoğraf paylaşmak|partager une photo
video çekmek|filmer
müzik dinlemek|écouter de la musique
film izlemek|regarder un film
kitap okumak|lire un livre
gazete okumak|lire le journal
yürüyüşe çıkmak|aller se promener
dışarı çıkmak|sortir
eve dönmek|rentrer à la maison
işe gitmek|aller au travail
okula gitmek|aller à l'école
derse girmek|aller en cours
uyumaya gitmek|aller dormir
erken kalkmak|se lever tôt
geç yatmak|se coucher tard
kahve içmek|boire un café
sohbet etmek|bavarder
dedikodu yapmak|faire des commérages
fikrini değiştirmek|changer d'avis
karar almak|prendre une décision
söz tutmak|tenir parole
sözünü tutmak|tenir sa promesse
randevu almak|prendre rendez-vous
randevuyu iptal etmek|annuler un rendez-vous
yolunu kaybetmek|se perdre
yol sormak|demander son chemin
tarif vermek|donner une recette;indiquer le chemin
`);
ajouterMots("Adjectifs", `
anlaşılır|compréhensible
anlaşılmaz|incompréhensible
okunaklı|lisible
okunaksız|illisible
duyulabilir|audible
görünür|visible
görünmez|invisible
dokunulmaz|intouchable
kırılgan|fragile
dayanıklı|résistant
esnek|flexible
katı|rigide;solide
sıvı|liquide
gazlı|gazeux
yapışkan|collant
kaygan|glissant
pürüzsüz|lisse
tozlu|poussiéreux
çamurlu|boueux
paslı|rouillé
yıpranmış|usé
lekeli|taché
ütülü|repassé
buruşuk|froissé
katlanmış|plié
dikili|cousu;planté
boyalı|peint
cilalı|verni
çiçekli|fleuri
ağaçlı|boisé
güneşsiz|sans soleil
gölgeli|ombragé
havadar|aéré
havasız|étouffant
ferah|spacieux;aéré
loş|tamisé;sombre
sıcak tutan|qui garde au chaud
su geçirmez|imperméable
kurşun geçirmez|pare-balles
elle yapılmış|fait à la main
hazır yemek|plat cuisiné
ev yapımı|fait maison
yerli malı|produit local
ithal|importé
markalı|de marque
sahte ürün|contrefaçon
indirimli|soldé;en promotion
tükenmiş|épuisé (stock)
mevcut|disponible;existant
`);
ajouterMots("Sciences", `
kuram|théorie
yasa (bilim)|loi scientifique
ölçüm|mesure
gözlem|observation
veri analizi|analyse de données
örneklem|échantillon
sonuç raporu|rapport de résultats
bilimsel|scientifique
deneysel|expérimental
kimyasal|chimique
fiziksel|physique
biyolojik|biologique
dijital ölçüm|mesure numérique
ışık yılı|année-lumière
kara delik|trou noir
güneş tutulması|éclipse solaire
ay tutulması|éclipse lunaire
kuyruklu yıldız|comète
göktaşı|météorite
yörünge|orbite
atmosfer|atmosphère
ozon tabakası|couche d'ozone
sera etkisi|effet de serre
fosil|fossile
dinozor|dinosaure
mineral|minéral
kristal yapı|structure cristalline
asit|acide
baz (kimya)|base (chimie)
tuz (kimya)|sel (chimie)
reaksiyon|réaction (chimique)
karışım|mélange
çözelti|solution (chimie)
buhar|vapeur
kaynama noktası|point d'ébullition
donma noktası|point de congélation
`);
ajouterMots("Société et politique", `
seçim kampanyası|campagne électorale
seçmen|électeur
aday|candidat
oy pusulası|bulletin de vote
referandum|référendum
koalisyon|coalition
yerel yönetim|collectivité locale
belediye meclisi|conseil municipal
kamu|public (secteur)
özel sektör|secteur privé
kamu hizmeti|service public
vergi mükellefi|contribuable
sosyal yardım|aide sociale
asgari ücret|salaire minimum
işsizlik oranı|taux de chômage
eğitim sistemi|système éducatif
sağlık sistemi|système de santé
çevre politikası|politique environnementale
insan hakları örgütü|organisation des droits de l'homme
basın özgürlüğü|liberté de la presse
ifade özgürlüğü|liberté d'expression
toplumsal cinsiyet|genre (social)
kadın hakları|droits des femmes
çocuk hakları|droits de l'enfant
hayvan hakları|droits des animaux
`);

// ===== LOT 12 =====
ajouterMots("Verbes", `
sevindirmek (birini)|faire plaisir
memnun etmek|satisfaire
hayal kırıklığına uğratmak|décevoir
hayal kırıklığına uğramak|être déçu
güven vermek|rassurer
cesaretlendirmek|encourager
teşvik etmek|inciter;encourager
engellemek|empêcher
önlemek|prévenir;éviter
kaçınmak|éviter
ertelemek|reporter
iptal etmek|annuler
onaylanmak|être approuvé
reddedilmek|être refusé
kabul edilmek|être accepté
tamamlamak|compléter;achever
sonuçlanmak|aboutir
gerçekleşmek|se réaliser
gerçekleştirmek|réaliser
uygulamak|appliquer
uygulanmak|être appliqué
denetlenmek|être contrôlé
yönlendirmek|orienter;diriger
yönetilmek|être géré
kurulmak|être fondé;être installé
açılış yapmak|inaugurer
kapanış yapmak|clôturer
sergilemek|exposer
sunulmak|être présenté
yayımlanmak|être publié
çekilmek (film)|être tourné (film)
oynanmak|être joué
söylenmek (şarkı)|être chanté
tanınmak|être reconnu
ünlenmek|devenir célèbre
zenginleşmek|s'enrichir
fakirleşmek|s'appauvrir
güçlenmek|se renforcer
zayıflamak|maigrir;s'affaiblir
kilo almak|prendre du poids
kilo vermek|perdre du poids
şişmanlamak|grossir
güzelleşmek|embellir
çirkinleşmek|enlaidir
gençleşmek|rajeunir
kirlenmek|se salir
temizlenmek|être nettoyé
düzelmek|s'arranger
kötüleşmek|empirer
iyileştirilmek|être amélioré
`);
ajouterMots("Nourriture", `
kaşarlı tost|croque au fromage
sucuklu yumurta|œufs au sucuk
haşlanmış yumurta|œuf dur
rafadan yumurta|œuf à la coque
omlet|omelette
sahanda yumurta|œuf au plat
bal kaymak|miel et crème
zeytin ezmesi|tapenade d'olives
acılı ezme|purée de légumes épicée
haydari|yaourt aux herbes
patlıcan salatası|salade d'aubergines
çoban salatası|salade du berger
mevsim salatası|salade de saison
kuru fasulye|haricots blancs en sauce
etli nohut|pois chiches à la viande
tas kebabı|ragoût de viande
hünkâr beğendi|agneau sur purée d'aubergines
kuzu tandır|agneau rôti au four
balık buğulama|poisson à l'étuvée
levrek|bar (poisson)
çipura|dorade
palamut|bonite
alabalık|truite
kalkan|turbot
irmik helvası|halva de semoule
tavuk göğsü|dessert au blanc de poulet
kazandibi|crème caramélisée
güllaç|güllaç (dessert du ramadan)
revani|gâteau de semoule
şekerpare|biscuit au sirop
tulumba|beignet au sirop
cevizli|aux noix
fıstıklı|aux pistaches
bademli|aux amandes
ballı|au miel
sütsüz|sans lait
tuzsuz|sans sel
az pişmiş|saignant
iyi pişmiş|bien cuit
orta pişmiş|à point
porsiyon|portion
yarım porsiyon|demi-portion
paket servis|à emporter
`);
ajouterMots("Noms courants", `
kapı komşusu|voisin de palier
mahalle sakini|habitant du quartier
şehir merkezi|centre-ville
banliyö|banlieue
kırsal bölge|zone rurale
köy hayatı|vie au village
şehir hayatı|vie citadine
hayat pahalılığı|coût de la vie
kira artışı|hausse du loyer
ev arkadaşı|colocataire
oda arkadaşı|camarade de chambre
sınıf arkadaşı|camarade de classe
çocukluk arkadaşı|ami d'enfance
en iyi arkadaş|meilleur ami
erkek arkadaş|petit ami
kız arkadaş|petite amie
ilk görüşte aşk|coup de foudre
düğün töreni|cérémonie de mariage
gelinlik|robe de mariée
balayı|lune de miel
nişan yüzüğü|bague de fiançailles
alyans|alliance
doğum günü pastası|gâteau d'anniversaire
hediye paketi|paquet cadeau
tebrik kartı|carte de vœux
davetiye|carton d'invitation
parti vermek|organiser une fête
sürpriz parti|fête surprise
`);
ajouterMots("Adjectifs", `
evcil|domestique
vahşi|sauvage
yabani|sauvage (plante, animal)
zehirli|toxique;venimeux
zararsız|inoffensif
sevimsiz|antipathique
cana yakın|sympathique
soğuk (kişi)|froid (personne)
sıcakkanlı|chaleureux
alışılmış|habituel
alışılmadık|inhabituel
beklenmedik|inattendu
beklenen|attendu
istenmeyen|indésirable
istenen|désiré
sevilen|aimé
nefret edilen|détesté
unutulmaz|inoubliable
unutulmuş|oublié
kayıp|perdu;disparu
bulunmuş|trouvé
saklı|caché
görünür halde|en évidence
uyuyan|endormi
çalışan (makine)|en marche
kapalı (dükkân)|fermé (magasin)
açık (dükkân)|ouvert (magasin)
dolu (yer)|complet;occupé
boş (yer)|libre (place)
rezerve|réservé
`);
ajouterMots("Transports", `
uçak bileti|billet d'avion
tren bileti|billet de train
otobüs bileti|ticket de bus
toplu taşıma kartı|carte de transport
İstanbulkart|carte de transport d'Istanbul
yolcu salonu|salle d'embarquement
biniş kapısı|porte d'embarquement
biniş kartı|carte d'embarquement
pasaport kontrol|contrôle des passeports
gümrüksüz mağaza|boutique hors taxe
araç kiralama|location de voiture
kiralık araba|voiture de location
yol haritası|feuille de route
trafik polisi|police de la route
hız kamerası|radar
çekici|dépanneuse
lastik patlaması|crevaison
yedek lastik|roue de secours
akü|batterie (voiture)
`);
ajouterMots("Animaux", `
çakal|chacal
porsuk|blaireau
gelincik|belette;coquelicot
kunduz|castor
susamuru|loutre
vaşak|lynx
pars|léopard des neiges
akbaba|vautour
flamingo|flamant rose
kuğu|cygne
turna|grue (oiseau)
bülbül|rossignol
kumru|tourterelle
saka kuşu|chardonneret
ağaçkakan|pic-vert
kırlangıç|hirondelle
tavus kuşu|paon
bıldırcın|caille
keklik|perdrix
sazan|carpe
yılan balığı|anguille
denizyıldızı|étoile de mer
mercan|corail
kaplumbağa yavrusu|bébé tortue
ateş böceği|luciole
`);

// ===== LOT 13 =====
ajouterMots("Phrases utiles", `
Günaydın, nasılsın|Bonjour, comment vas-tu ?
İyi akşamlar efendim|Bonsoir monsieur/madame
Hoş geldin|Bienvenue (à toi)
Başın sağ olsun|Mes condoléances
Allah rahmet eylesin|Que Dieu ait son âme
Nereden geliyorsun|D'où viens-tu ?
Nerede çalışıyorsun|Où travailles-tu ?
Hangi okula gidiyorsun|Dans quelle école vas-tu ?
Kaç kardeşsiniz|Combien êtes-vous de frères et sœurs ?
Hobilerin neler|Quels sont tes passe-temps ?
Boş zamanlarında ne yaparsın|Que fais-tu de ton temps libre ?
En sevdiğin yemek ne|Quel est ton plat préféré ?
En sevdiğin renk ne|Quelle est ta couleur préférée ?
Hangi müzikleri seversin|Quelle musique aimes-tu ?
Spor yapar mısın|Fais-tu du sport ?
Bu hafta sonu ne yapıyorsun|Que fais-tu ce week-end ?
Sinemaya gidelim mi|On va au cinéma ?
Yemeğe çıkalım mı|On sort dîner ?
Kahve içmeye ne dersin|Que dirais-tu d'un café ?
Çok güzel bir gün|C'est une très belle journée
Hava nasıl|Quel temps fait-il ?
Yarın hava nasıl olacak|Quel temps fera-t-il demain ?
Şemsiye almayı unutma|N'oublie pas ton parapluie
Montunu giy|Mets ton manteau
Saat kaç oldu|Quelle heure est-il maintenant ?
Geç oldu|Il est tard
Erken daha|Il est encore tôt
Gitmem lazım|Je dois y aller
Yorgunum, eve gidiyorum|Je suis fatigué, je rentre
İyi geceler, yarın görüşürüz|Bonne nuit, à demain
Bana yardım edebilir misin|Peux-tu m'aider ?
Bunu nasıl yaparım|Comment je fais ça ?
Ne yapmam gerekiyor|Que dois-je faire ?
Sorun nedir|Quel est le problème ?
Her şey yolunda mı|Tout va bien ?
Her şey yolunda|Tout va bien
Endişelenme, hallederiz|Ne t'inquiète pas, on va régler ça
Bir fikrim var|J'ai une idée
İyi fikir|Bonne idée
Kötü fikir|Mauvaise idée
Neden olmasın|Pourquoi pas ?
Belki sonra|Peut-être plus tard
Şimdi değil|Pas maintenant
Hiç sanmıyorum|Je ne crois pas
Umarım|J'espère
Umarım öyledir|J'espère bien
İnşallah görüşürüz|À bientôt, j'espère
`);
ajouterMots("Noms courants", `
hayvan sevgisi|amour des animaux
doğa sevgisi|amour de la nature
vatan|patrie
memleket|pays natal
köken|origine
gelenek görenek|us et coutumes
örf adet|coutumes
misafir odası (ev)|chambre d'amis
yemek kültürü|culture culinaire
sokak hayvanı|animal errant
sokak kedisi|chat errant
deniz kenarı|bord de mer
göl manzarası|vue sur le lac
dağ evi|chalet
kayak merkezi|station de ski
tatil köyü|village de vacances
plaj havlusu|serviette de plage
güneş kremi|crème solaire
şezlong|transat
şemsiye (plaj)|parasol
can yeleği|gilet de sauvetage
cankurtaran|maître-nageur
dalgıç|plongeur
tekne turu|tour en bateau
`);
ajouterMots("Verbes", `
güneşlenmek|bronzer
denize girmek|se baigner (en mer)
havuza girmek|aller dans la piscine
kumdan kale yapmak|faire un château de sable
dağa çıkmak|aller à la montagne
kayak yapmak|faire du ski
bisiklete binmek|faire du vélo
ata binmek|monter à cheval
tekneye binmek|monter en bateau
gemiyle gitmek|aller en bateau
uçakla gitmek|aller en avion
trenle gitmek|aller en train
yürüyerek gitmek|aller à pied
arabayla gitmek|aller en voiture
`);

// ===== LOT 14 =====
ajouterMots("Couleurs", `
lila|lilas
eflatun|mauve
bordo|bordeaux
turkuaz|turquoise
krem|crème (couleur)
haki|kaki
gri tonu|nuance de gris
açık mavi|bleu clair
koyu mavi|bleu foncé
açık yeşil|vert clair
koyu yeşil|vert foncé
fıstık yeşili|vert pistache
gök mavisi|bleu ciel
vişne çürüğü|bordeaux foncé
somon rengi|saumon (couleur)
`);
ajouterMots("Voyage", `
seyahat acentesi|agence de voyages
tur rehberi|guide touristique
günübirlik tur|excursion d'une journée
konaklama|hébergement
yarım pansiyon|demi-pension
tam pansiyon|pension complète
her şey dahil|tout compris
oda servisi|service de chambre
resepsiyon|réception
lobi|hall
anahtar kartı|carte-clé
erken giriş|arrivée anticipée
geç çıkış|départ tardif
turistik yer|lieu touristique
hatıra eşyası|souvenir (objet)
kartpostal almak|acheter des cartes postales
döviz bozdurmak|changer des devises
seyahat sigortası|assurance voyage
vize başvurusu|demande de visa
yol arkadaşı|compagnon de voyage
`);
ajouterMots("Cuisine turque", `
lahmacun ve ayran|lahmacun et ayran
pide salonu|pizzeria turque (pide)
kebapçı|restaurant de kebab
dönerci|vendeur de döner
ocakbaşı|grill au feu de bois
meyhane|taverne
meze|mezzé;entrée
çiğ börek|beignet farci frit
su böreği|börek à l'eau
sigara böreği|cigare au fromage
kumpir|pomme de terre farcie
tantuni|tantuni (wrap de viande)
`);
