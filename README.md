# 🎂 Happy Birthday Aissatou — Site d’anniversaire rose poudré & or champagne

Un cadeau numérique élégant et interactif créé pour **Aissatou Diallo** (anniversaire le **22 décembre**) :
page d’accueil immersive, album photo animé, enveloppe dorée qui s’ouvre sur une lettre,
et surprise finale spectaculaire — le tout en rose poudré et or champagne lumineux, avec musique douce.

**Aucun serveur payant, aucune base de données, aucun tracker.** HTML5 + CSS3 + JavaScript modernes, sans dépendance.

---

## 📁 Structure du projet

```
happy-birthday-aissatou/
├── index.html              ← la page du site (tout le contenu)
├── css/
│   └── style.css           ← design rose poudré & or champagne, animations, responsive
├── js/
│   └── script.js           ← particules, musique, enveloppe, confettis
├── assets/
│   ├── images/             ← 📸 VOS PHOTOS : photo1.jpg → photo5.jpg
│   │   └── LISEZ-MOI.txt
│   └── audio/              ← 🎵 VOTRE MUSIQUE : musique.mp3
│       └── LISEZ-MOI.txt
└── README.md               ← ce guide
```

---

## 📸 1) Ajouter vos photos (3 à 5)

1. Copiez vos images dans le dossier **`assets/images/`** avec exactement ces noms :
   `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, `photo4.jpg`, `photo5.jpg`
2. C’est tout ! Le site remplace automatiquement chaque emplacement temporaire
   (« Photo 1 », « Photo 2 »…) par votre vraie photo, avec une belle transition.
3. **Conseils** : photos en format portrait appréciées (le site les cadre en 4:5 sans les déformer) ; JPG, PNG ou WebP acceptés.
4. **Changer une légende** : ouvrez `index.html`, cherchez `<figcaption>…</figcaption>`
   et remplacez le texte (5 légendes modifiables, commentées « ✏️ Légende modifiable »).
5. **Autre nom de fichier ?** Dans `index.html`, modifiez la ligne `src="assets/images/photo1.jpg"` en conséquence.

> Aucune photo inventée n’est intégrée : tant que vous n’avez rien déposé,
> l’album affiche de élégants emplacements en attente (faciles à repérer et à remplacer).

---

## 🎵 2) Ajouter la musique (optionnel)

1. Choisissez une **musique instrumentale douce, libre de droits**
   (ex. Pixabay Music, Bensound, Uppbeat — vérifiez la licence).
2. Copiez le fichier dans **`assets/audio/`** sous le nom exact : **`musique.mp3`**
3. La musique démarre automatiquement au clic sur **« Ouvrir mon cadeau »**
   (les navigateurs interdisent la lecture automatique avant un clic),
   avec bouton lecture/pause et contrôle de volume en bas à droite.

**Sans fichier MP3**, le site joue tout seul une douce mélodie de piano
(alors générée par le navigateur) : le cadeau est donc déjà complet,
et vous pourrez déposer le vrai fichier plus tard sans toucher au code.

---

## 🚀 3) Publier gratuitement avec GitHub Pages

> ⚠️ **Transparence importante :** un site GitHub Pages est **public**.
> Toute personne qui possède le lien peut le consulter. Il n’existe pas de
> « mot de passe » simple et fiable pour une page statique gratuite.
> 👉 Ne déposez donc que des photos que vous acceptez de partager,
> et envoyez le lien uniquement à Aissatou. Le site ne contient
> **aucune donnée personnelle sensible, aucun formulaire, aucun tracker**.

### Étapes détaillées

1. **Créez un compte gratuit** sur [github.com](https://github.com) si vous n’en avez pas.
2. Cliquez sur **« + » → « New repository »**.
   - Nom du dépôt, par exemple : `happy-birthday-aissatou`
   - Choisissez **Public**, puis **« Create repository »**.
3. Sur la page du dépôt, cliquez sur **« uploading an existing file »**
   (ou *Add file → Upload files*).
4. **Glissez-déposez le contenu du dossier du projet** :
   `index.html` **à la racine du dépôt**, ainsi que les dossiers
   `css/`, `js/` et `assets/` (avec vos photos et votre musique).
   - 💡 Astuce : dézippez l’archive ZIP fournie, puis envoyez le **contenu**
     (pas un dossier parent supplémentaire).
5. Descendez en bas de page et cliquez sur **« Commit changes »**.
6. Allez dans l’onglet **« Settings »** → menu **« Pages »** (à gauche).
7. Dans **« Build and deployment »** :
   - *Source* : **« Deploy from a branch »**
   - *Branch* : `main` / `/(root)`, puis **Save**.
8. Attendez **1 à 2 minutes**, puis rechargez la page « Pages » :
   votre lien s’affichera, sous la forme :
   `https://VOTRE-PSEUDO.github.io/happy-birthday-aissatou/`
9. **Envoyez ce lien à Aissatou** 🎁 (le 22 décembre, bien sûr !)

Chaque modification future (nouvelle photo, nouvelle musique) se fait
simplement en rechargeant le fichier concerné dans le dépôt (*Upload files*),
puis en attendant une minute que le site se mette à jour.

### Alternative tout aussi gratuite
Le site est un simple site statique : vous pouvez aussi glisser-déposer
le dossier du projet sur **Netlify Drop** (netlify.com) pour obtenir un lien immédiat.
Même remarque : le lien est public, ne contient aucune donnée sensible.

---

## ✅ 4) Vérification effectuée

- ✔ Ouverture du cadeau : confettis dorés, transition cinématographique, démarrage de la musique après le clic.
- ✔ Album : apparition progressive des cadres, zoom doux au survol, emplacements temporaires remplacés automatiquement par les vraies photos.
- ✔ Enveloppe dorée : le rabat pivote, le sceau disparaît, la lettre se déploie et se lit confortablement.
- ✔ Surprise finale : grand message animé mot à mot, pluie d’étoiles et de confettis dorés, citation, quatre souhaits, signature discrète « Amadou Sarra alias Boy Pikine ».
- ✔ **Ordinateur, tablette et téléphone** : mise en page entièrement responsive (testée via la prévisualisation fournie — ouvrez le lien sur votre téléphone avant l’envoi pour un dernier contrôle).
- ✔ Fluidité : particules limitées selon la taille d’écran ; respect de la préférence système **« réduire les animations »** (les animations se coupent automatiquement).
- ✔ Accessibilité : boutons utilisables au clavier, textes alternatifs, site lisible même sans JavaScript.

---

## ✏️ 5) Personnalisations rapides (dans `index.html`)

| Élément | Où le modifier |
|---|---|
| Légendes des photos | les balises `<figcaption>` (commentées « ✏️ ») |
| Texte de la lettre | les paragraphes dans `<article class="lettre-carte">` |
| Citation de la finale | la balise `<blockquote class="citation">` |
| Les 4 souhaits | les cartes `.souhait` |
| Signature finale | le paragraphe « Amadou Sarra alias Boy Pikine » (déjà intégrée telle quelle) |

---

## 📋 6) Éléments restant à fournir

1. ✅ **Photos intégrées le 21 décembre 2026** : vos 5 photos sont déjà dans `assets/images/` (`photo1.jpg` → `photo5.jpg`). Pour en remplacer une, déposez simplement un nouveau fichier sous le même nom.
2. **(Optionnel) un fichier `musique.mp3`** libre de droits → à déposer dans `assets/audio/`. Sans cela, le piano doux intégré joue automatiquement.
3. **(Optionnel) vos légendes** personnalisées pour chaque photo.
4. **Un compte GitHub** (gratuit) pour publier le site — ou dites-le-moi et je vous guide écran par écran.

---

---

## 🧪 Tests de finalisation effectués (21 décembre 2026)

Le projet a été testé de bout en bout dans un vrai navigateur (Chromium),
sur ordinateur (1280 px) et sur téléphone (émulation iPhone 13) :

- **Audit automatique du code** — identifiants reliant HTML/JS/CSS, fichiers
  référencés, équilibre du CSS, accessibilité : tout est conforme.
- **Parcours complet rejoué au robot** — clic « Ouvrir mon cadeau », album,
  pause/reprise et volume de la musique, ouverture de l’enveloppe, lecture de
  la lettre, surprise finale : **40 vérifications réussies sur 40**, sur
  ordinateur comme sur téléphone, **0 erreur JavaScript, 0 débordement**.
- **Erreurs réelles trouvées par les tests, puis corrigées :**
  - le bouton « Découvrir mes souvenirs » s’affichait avant l’ouverture du cadeau ;
  - un léger débordement horizontal sur téléphone (anneau décoratif rotatif),
    qui perturbait l’écran mobile — corrigé (`overflow` contenu + `overflow-x` sur `html`) ;
  - l’ombre de l’enveloppe dorée mal placée (sous le texte d’aide au lieu de l’enveloppe) ;
  - le prénom « AISSATOU » apparaissait en même temps que les premiers mots
    au lieu d’arriver en dernier (spécificité CSS corrigée) ;
  - la révélation de la finale pouvait démarrer avant le rendu (double `requestAnimationFrame`).
- **Optimisations de performance appliquées :** halos lumineux en dégradé
  (au lieu d’un filtre de flou coûteux), retrait de l’ombre portée particule
  par particule dans le canvas, pause du dessin quand l’onglet est caché,
  `backdrop-filter` retiré des cartes, halo de l’enveloppe fixe plutôt
  qu’animé, fond fixe retiré sur mobile. Nombre de particules adapté à la
  taille de l’écran, images en chargement différé (`loading="lazy"`).
- **Prêt pour GitHub Pages :** tous les chemins sont relatifs (aucun chemin
  absolu), fichier `.nojekyll` présent, `index.html` à la racine du ZIP.
- **Acteur restant détecté :** seuls les fichiers `photo1.jpg` → `photo5.jpg`
  et `musique.mp3` sont attendus (404 volontaires tant qu’ils ne sont pas
  déposés ; le site affiche alors ses emplacements temporaires et son piano doux).

📸 Les captures d’écran des tests (ordinateur + téléphone, 4 étapes) sont
conservées dans le dossier `tests-finalisation/` fourni avec ce projet.

---


---

## 🌸 Personnalisation « rose poudré & or champagne » (21 décembre 2026)

- **Nouvelle palette** : fond crème très clair et rose pastel, rose poudré en
  couleur principale, or champagne en secondaire, textes bordeaux doux et
  brun élégant, reflets dorés subtils (particules et confettis champagne/rose).
- **Photos d’Aissatou intégrées** (optimisées, ~490 Ko au total, métadonnées
  retirées) dans l’ordre : 1) sourire violet, 2) restaurant, 3) soirée du 22,
  4) moment partagé, 5) selfie du 22 décembre à 00:05. Chaque cadrage protège
  les visages (`object-position`) ; pour changer une photo, déposez un nouveau
  fichier sous le même nom dans `assets/images/`.
- **Tests re-exécutés après personnalisation** : parcours complet rejoué au
  navigateur sur ordinateur et téléphone (accueil, musique, 5 photos,
  enveloppe, lettre, finale) — **44/44 vérifications réussies**, 0 erreur,
  0 débordement mobile. Captures dans `tests-finalisation/` (préfixées 01 à 11).

*Fait avec soin pour Aissatou Diallo — joyeux anniversaire ! ✦*
