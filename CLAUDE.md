# Site vitrine Révision INFAS — fiche de passation pour Claude

Réponds toujours en **français**. Le propriétaire est **Daniel Noufe** (INFAS, Côte d'Ivoire).
Signature visible sur le site : « Créé par Daniel Noufe · INFAS » (sans ville).

## Ce qu'est ce dépôt
Le site vitrine (landing page) de l'appli **Révision INFAS**, appli de révision du D.E
pour les étudiants infirmiers (IDE) et sages-femmes (SF), de la L1 à la L3.
Les étudiants arrivent sur la vitrine, puis le bouton « Ouvrir Révision INFAS » les envoie vers l'appli.

## Où c'est en ligne
- **Adresse officielle : https://revisioninfas.org** (domaine acheté chez Vercel, nov. 2026 ;
  www.revisioninfas.org redirige vers revisioninfas.org)
- Adresse de secours : https://revision-infas-vitrine.vercel.app
- Hébergement : **Vercel** (offre gratuite Hobby), projet `revision-infas-vitrine`, relié à la branche
  `main` de ce dépôt → **chaque push sur `main` est publié automatiquement en moins d'une minute.**
- Une copie existe aussi sur GitHub Pages (qidevelloper-cpu.github.io/revision-infas-vitrine), gardée comme plan B.
- L'appli elle-même est AILLEURS : https://qidevelloper-cpu.github.io/daniel-noufe-revision-infas/
  (dépôt `daniel-noufe-revision-infas`). **Ne jamais modifier le dépôt de l'appli depuis ici.**

## Règles de travail voulues par Daniel
- **Ne rien casser de l'existant** : ajouter ou améliorer par-dessus, sans supprimer de section sans son accord.
- Tester localement (rendu mobile ET ordinateur) avant de publier.
- **Demander son accord avant tout commit / push** sur `main` (un push = publication immédiate en ligne).
- Ne jamais créer de branche, ni payer, ni toucher aux réglages de sécurité de ses comptes sans son accord.

## Fichiers
- `index.html` : toute la page (HTML + CSS + JS dans un seul fichier, aucune dépendance sauf Google Fonts « Outfit »).
- `config.js` : **réglages modifiables par Daniel** (numéro WhatsApp, groupe, chaîne, adresse de l'appli,
  message de partage, jeton de statistiques). Un lien vide masque son bouton.
  Toujours lire les liens depuis ce fichier, ne pas les écrire en dur dans index.html.
- `mentions.html` : mentions légales et confidentialité (hébergeur indiqué : Vercel).
- `video/presentation.mp4` : vidéo motion design de 30 s (720p, 1,9 Mo), fond blanc, vrais écrans verts de l’appli du 24/12/2026 + `apercu-video.jpg`.
  Changer `?v=` dans index.html quand la vidéo change.
- `img/` : logo, image de partage WhatsApp/Facebook (`apercu-partage.jpg`, 1200×630, même slogan ; changer `?v=` dans index.html et j/index.html quand elle change), capture de correction.
- **Les J de préparation au D.E** : `j.js` + `j.css` (communs), `j/index.html` (page revisioninfas.org/j/ : onglets IDE-SF / Auxiliaires,
  recherche, une case par matière ; `/j/#aux` ouvre les auxiliaires). Sur l'accueil : bloc `#les-j` sous les chiffres (tuiles par matière →
  fenêtre qui monte du bas avec les J), lien « 🎯 Les J » dans la barre du haut, question dans la FAQ. Chaque J : titre en majuscules,
  bouton « Faire → » (lien `?sujet=` qui ouvre le sujet dans l'appli), « 📤 » (partage WhatsApp), badge « 🆕 » s'il a moins de 7 jours.
  Données lues en direct dans `liens-j.json` de l'appli (écrit à chaque publication par `tools/liens_j.py` du dépôt des sources) ;
  copie de secours `liens-j-secours.json` (à rafraîchir de temps en temps avec ce même fichier).
- **Affiches des J** : `affiches/index.html` + `affiches/img/<matière>.jpg` (page revisioninfas.org/affiches/) : une affiche par matière
  (Médecine, Chirurgie, Pédiatrie, Santé publique, Gynéco, SSR / PF, Auxiliaires), puis ses liens de compo J1 à J10. « 📤 Partager l'affiche + la liste »
  envoie l'image et le message WhatsApp (titre en gras, `*…*`) par le partage du téléphone ; sinon WhatsApp avec le texte seul.
  Liens marqués `via=affiches` (page) et `via=partage-affiches` (message). Les listes sont écrites dans la page : à refaire quand des liens changent.
- **Comptage des arrivées dans l'appli** : tous les liens vers l'appli portent `?src=vitrine&via=…`
  (`barre`, `haut`, `installer`, `final`, `telecharger` via `lienAppli()` dans index.html ; `accueil-j`, `page-j`, `partage-j` dans j.js).
  L'appli enregistre un événement « arrivee_vitrine » ; le tableau de bord l'affiche dans la carte « 🌐 Venus de la vitrine ».
- `vercel.json` : en-têtes de sécurité (Vercel seulement). Un nouveau site externe (script, image, police, données) doit être ajouté
  à `Content-Security-Policy`, sinon le navigateur le bloque.
- `robots.txt`, `sitemap.xml` : référencement Google (adresse revisioninfas.org).

## Structure de la page (de haut en bas)
1. Barre du haut + barre de progression de lecture.
2. **En-tête animé** : signature, slogan en majuscules « Avec l'application Révision INFAS, révise en tout temps, en tout lieu » (choix de Daniel, 29/12/2026 ; monte ligne par ligne, « temps » et « lieu » soulignés d'un trait orange), texte qui se déroule
   mot par mot avec mots-clés en doré, ligne tapée « Aujourd'hui, je révise … » (matières en boucle),
   boutons, bloc **« Choisis ton parcours »** (IDE / SF + L1 / L2 / L3 → nombre de cours et de questions,
   données tirées du catalogue de l'appli dans la variable `COURS`), confiance. Pas de date du D.E ni de compte à rebours (retirés, choix de Daniel, 24/12/2026).
   **La vidéo est dans l'en-tête, visible sans défiler** (sur mobile : juste sous le titre). Autoplay muet,
   bouton « Activer le son », pause automatique hors écran. Pas d'effet de parallaxe sur la vidéo
   (il faisait passer la vidéo par-dessus le texte sur mobile).
3. Chiffres (23 000+ questions, 440+ sujets, 25 cours, L1→L3).
3 bis. **Atlas 3D** (`#atlas`, ajouté le 31/12/2026, choix de Daniel) : capture de l'accueil de l'atlas dans un téléphone (`img/atlas-ecran.webp`) + image des trois scènes (`img/atlas-3d.webp`), « ✨ NOUVEAU » (« OUVERT À TOUS » retiré le 01/01/2027, paiement activé), 4 cases, bouton « Ouvrir l'Atlas 3D » (`via=atlas`).
4. Atouts (6 cartes).
5. Correction expliquée (téléphone qui défile tout seul) + encadré « Des contenus vérifiés ».
6. Matières (filières + deux rubans qui défilent).
7. Comment ça marche (3 étapes, ligne qui se remplit au défilement).
8. Programme 3 / 6 / 12 mois.
9. Gratuit + options Premium (contenu Premium repris du code de l'appli ; **pas de prix affichés**, choix de Daniel ;
   le code s'obtient auprès de l'administrateur sur WhatsApp).
10. Installation Android / iPhone.
11. **Nouveautés** : lues en direct dans `version.json` de l'appli (copie de secours `MAJ_SECOURS`).
12. Communauté WhatsApp (chaîne, groupe, administrateur).
13. FAQ (+ données structurées FAQ pour Google).
14. Devise « En marche vers la maîtrise et l'excellence. » qui s'allume au défilement.
15. Appel final + bouton « Partager à ma promo » (partage natif ou WhatsApp).
16. Pied de page. **Téléphone** : barre fixe `#barre-mobile`, visible dès l'arrivée, « Télécharger l'application » + WhatsApp
   (flèche et fond foncé seulement en haut de page, classe `lue` ensuite). Le lien porte `installer=1` : l'appli ouvre son écran
   d'installation (Android : un grand bouton ; iPhone : gestes selon la version). **Ordinateur** : bouton WhatsApp flottant.

## Choix déjà faits par Daniel (ne pas revenir dessus sans lui demander)
- Ton : sérieux et institutionnel, avec une touche jeune et motivante.
- Pas de mention de statut (affiliation à l'INFAS), pas de témoignages pour l'instant.
- Couleurs (24/12/2026, version « 3B ») : **vert, blanc, orange**, couleurs unies sans dégradé. Vert `--vert` #007A48, grands blocs `--bloc`,
  accent orange `--or` #F77F00 (nom gardé), fond blanc `--creme`, pastilles `--menthe` / `--peche` en alternance, texte orange `--orange-tx`.
  Haut de page : grande vague verte (`.hero::after`, hauteur calculée par `mesurerVague()`). Police Outfit, mode sombre automatique.
- **Nouvel An** : badge « 2027 Bonne année ! » et confettis du 30/12/2026 au 05/01/2027 inclus (`nouvelAn()`), puis disparition toute seule.
  Aperçu à tout moment : `?apercu=2027`.
- Respect de « réduire les animations » du téléphone (tout s'affiche sans effet).

## Idées non faites
- Statistiques de visites de la vitrine elle-même : Vercel › Analytics (à activer par Daniel).
- Témoignages d'étudiants quand Daniel en aura.
