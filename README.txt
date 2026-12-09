CARDEXTCG — VERSION 0.8.2

CORRECTIONS 0.8.2
- Nouveau design vertical du paquet CarDexTCG : sachet étroit, soudures métalliques, finition foil et voiture centrale ; même identité visuelle sur la page Boosters et dans l'écran d'ouverture.
- Navigation clavier et flèches bloquées pendant le préchargement, y compris au niveau de la fonction d'ouverture du paquet, pour éviter de déclencher une ouverture prématurée.
- Fenêtre d'ouverture beaucoup plus compacte et adaptée à la hauteur d'écran ; les boutons restent accessibles sans défilement.
- Quêtes : ajout de « Réclamer toutes les récompenses » avec calcul du total de crédits disponibles.

CORRECTIONS 0.8.1
- Page Boosters épurée : grand paquet central, compteur gratuit sous le paquet et réserve achetée affichée uniquement si elle est non vide.
- Même apparence du paquet dans la page Boosters et dans l'écran d'ouverture, avec une silhouette de voiture simplifiée.
- Navigation de révélation verrouillée pendant le préchargement et les animations afin d'éviter les ouvertures bloquées.
- Arène d'ouverture redimensionnée : flèches et boutons de fin restent visibles, y compris sur mobile.
- Administration : ajout d'un bouton de test pour générer un booster avec les cartes Holo éligibles (Epic, Legendary et Sacré).


Nouveautés de cette mise à jour :
- Catalogue étendu à 500 modèles de voitures.
- Cartes Holo possibles sur les raretés Epic, Legendary et Sacré (8 % de chance par carte éligible).
- Page Boosters fusionnée avec l'ancien accueil : booster gratuit cliquable directement.
- Compteur des boosters gratuits et achetés, avec utilisation prioritaire des gratuits.
- Achat de boosters ajouté à une réserve sans consommer de recharge gratuite.
- Boutons « Prochain booster » et « Retour » à la fin d'une ouverture.
- Nouvel espace Profil accessible en cliquant sur le pseudo.
- Les sauvegardes locales et Supabase restent prises en charge ; aucune modification SQL nécessaire.

CARDEXTCG — Prototype 0.7.1

LANCER
1. Décompresse l’archive.
2. Ouvre le dossier CarDexTCG.
3. Double-clique sur index.html.
Aucune installation n’est nécessaire. Une connexion Internet est nécessaire pour récupérer les photographies depuis Wikimedia Commons.

NOUVEAUTÉS 0.4
- 240 modèles automobiles au total, avec des citadines, voitures familiales, sportives et modèles de collection.
- Rareté répartie en six niveaux : Common, Uncommon, Rare, Epic, Legendary et Sacré. La classification tient compte de la diffusion, de l’arrêt du modèle et des séries limitées connues ; elle reste une classification de jeu, pas une cote officielle.
- Chaque booster contient 5 cartes. Elles sont révélées dans un ordre strictement croissant de rareté ; la carte de meilleure rareté arrive en dernier.
- La Collection reste l’inventaire des cartes possédées. L’onglet Échange affiche toujours une page temporaire « bientôt disponible ».
- Cartes Legendary et Sacré avec traitement Full Art et cadres/effets visuels exclusifs.
- Révélation Legendary avec entrée lumineuse ; révélation Sacré avec séquence cinématique sombre, rayons, halo et arrivée spectaculaire.
- Commande admin `divine-pack` : ouvre un booster administrateur contenant obligatoirement une carte Sacré, révélée en dernière position.
- Design des cartes retravaillé et ouverture du booster centrée.
- Photos réelles recherchées à la demande dans Wikimedia Commons. Quand une photo réutilisable est trouvée, la carte affiche la photo, l’auteur, la licence et un lien vers la page source.
- Si aucune photo adaptée n’est trouvée ou si la connexion échoue, une illustration vectorielle de remplacement est affichée. Les photos ne sont donc pas toutes intégrées hors ligne dans cette version.
- Les performances sont des valeurs indicatives et peuvent varier selon l’année, la motorisation et la version exacte.

LICENCES DES PHOTOS
Les fichiers Wikimedia Commons n’ont pas tous la même licence. Vérifie la page source de chaque photo et conserve les crédits et mentions de licence affichés. Certaines licences imposent une attribution ou des conditions de partage des modifications.

ADMINISTRATION ET SAUVEGARDE
- Administration locale : Ctrl + Shift + A.
- Commandes : `credits 50000`, `legendary-pack` et `divine-pack` (Sacré garanti à 100 %).
- Les comptes et sauvegardes peuvent être synchronisés avec Supabase lorsqu’un joueur se connecte. La sauvegarde locale reste également utilisée comme copie sur l’appareil.
- L’administration locale (Ctrl + Shift + A) reste un outil de test et n’est pas sécurisée pour un jeu public en ligne.
- Les échanges entre joueurs ne sont pas encore disponibles.


NOUVEAUTÉS 0.6.0
- Catalogue étendu à 240 voitures réelles (IDs 1 à 240), en conservant les identifiants des cartes existantes.
- Tri de collection : numéro, marque, rareté, date d'obtention, 0 à 100 km/h, puissance, vitesse maximale et poids ; ordre croissant ou décroissant.
- Date d'obtention mémorisée à partir de la première acquisition d'un modèle. Les anciennes cartes déjà sauvegardées ne peuvent pas recevoir une date historique qui n'a jamais été enregistrée.
- Nouvelle page Quêtes : 5 missions quotidiennes, 5 hebdomadaires et 5 mensuelles, avec progression, récompenses en crédits et XP, et réinitialisation automatique par période.
- La musique originale de révélation Sacré conserve une synthèse Web Audio sans fichier externe ; tempo DNB accéléré à 180 BPM avec breakbeats et basses supplémentaires.
- Les données existantes du joueur sont conservées ; les nouvelles données (dates d'obtention et quêtes) sont ajoutées au stockage local.
- Les caractéristiques automobiles sont indicatives et peuvent varier selon la motorisation, le millésime et les marchés. Vérifier les fiches exactes avant publication définitive.


NOUVEAUTÉS v0.7.0
- Refonte visuelle du tri de collection dans le style du showroom.
- Refonte de la page Quêtes avec résumé de progression, cartes de mission et récompenses plus lisibles. Les objectifs de marques sont suivis sur la période correspondante.
- Pochette de booster illustrée façon jeu de cartes à collectionner, avec soudure brillante et déchirure par le haut avant la révélation des cinq cartes.
- Badge « Déjà possédée » affiché uniquement sur les doublons obtenus dans le booster ouvert.


=== CONNEXION SUPABASE (BETA) ===
1. Ouvre le projet Supabase puis SQL Editor > New query.
2. Copie-colle le contenu du fichier ../supabase-setup.sql et clique Run.
3. Dans Authentication > URL Configuration, règle Site URL sur l'adresse où tu héberges CarDexTCG. En local, utilise l'URL de test proposée par ton serveur local.
4. Ouvre index.html via un serveur local ou un hébergement web (évite le double-clic file://).
5. Clique sur la petite icône à côté du joueur pour créer un compte ou te connecter.

La clé Publishable est utilisée dans app.js. Ne place jamais de clé sb_secret_ dans le navigateur. Les sauvegardes restent aussi stockées localement.
ATTENTION : cette bêta synchronise les sauvegardes, mais les actions de jeu ne sont pas encore validées côté serveur. Un joueur techniquement avancé pourrait falsifier ses crédits/cartes ; le classement n'est donc pas anti-triche.


NOUVEAUTÉ — DOUBLE CLASSEMENT
- La page Classement propose maintenant deux onglets : crédits (solde actuel) et voitures différentes (modèles uniques possédés).
- Les doublons ne comptent pas dans le classement des voitures.
- Les deux classements affichent uniquement le pseudo et le score, jamais l'adresse e-mail.
- Pour activer les deux scores, exécute à nouveau le fichier `supabase-setup.sql` dans Supabase > SQL Editor. Cette mise à jour remplace la vue publique du classement et ne supprime pas les comptes ni les sauvegardes.


MISE À JOUR 0.7 — NOUVEAUTÉS
---------------------------
- Finitions holographiques disponibles sur les cartes Epic, Legendary et Sacré (8 % de chance par carte éligible).
- Filtre « Holo » ajouté à la collection ; les exemplaires normaux et holographiques sont affichés séparément.
- Boosters gratuits : stock initial de 10, puis recharge d'un booster toutes les 10 minutes, jusqu'à 10 en réserve. Le stock et l'heure de prochaine recharge sont inclus dans la sauvegarde joueur Supabase/localStorage.
- Direction visuelle graphite et orange, avec effets holo animés.

Aucune nouvelle table Supabase n'est nécessaire : les nouvelles données sont ajoutées au JSON existant de player_saves.save_data. Le garage 3D a été retiré de cette version ; aucune dépendance Three.js n’est chargée.


MISE A JOUR 0.7.1 (06/12/2026)
- Retrait complet de la page Garage 3D et de sa dependance Three.js.
- Nouveau visuel de pochette de cartes a collectionner avec soudure metallique et languette qui se dechire par le haut.
- Ecran de preparation de 1,35 a 1,7 seconde et prechargement parallele des images des cinq cartes, avec decodage en amont.
- Aucune migration SQL Supabase requise.
