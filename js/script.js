/* ============================================================
   HAPPY BIRTHDAY AISSATOU — Script principal
   - Fond animé : étoiles scintillantes, poussière dorée, confettis
   - Ouverture du cadeau + démarrage de la musique
   - Album photo : emplacements temporaires intelligents
   - Enveloppe dorée interactive et surprise finale
   - Respect de la préférence « réduire les animations »
   ============================================================ */

"use strict";

/* L’utilisateur préfère-t-il réduire les animations ? */
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Petit utilitaire : défilement doux (automatique si animations réduites) */
function defilerVers(element, position = "start") {
  element.scrollIntoView({
    behavior: REDUCED_MOTION ? "auto" : "smooth",
    block: position,
  });
}

/* ============================================================
   1) FOND ANIMÉ — étoiles, poussière dorée et confettis (canvas)
   ============================================================ */
const canvas = document.getElementById("canvas-etoiles");
const ctx = canvas.getContext("2d");

const COULEURS_CONF = ["#e8c87e", "#c9a45c", "#eec3d2", "#c97b94", "#f0d9a8"];

let etoiles = [];   // étoiles fixes qui scintillent
let poussieres = []; // particules dorées qui montent lentement
let confettis = [];  // éclats projetés lors des moments forts
let largeur = 0;
let hauteur = 0;

function dimensionnerCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  largeur = window.innerWidth;
  hauteur = window.innerHeight;
  canvas.width = largeur * dpr;
  canvas.height = hauteur * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  initialiserParticules();
}

function initialiserParticules() {
  const surface = largeur * hauteur;

  /* Étoiles : une étoile pour ~9000 px², entre 60 et 170 */
  const nbEtoiles = Math.max(60, Math.min(170, Math.round(surface / 9000)));
  etoiles = Array.from({ length: nbEtoiles }, () => ({
    x: Math.random() * largeur,
    y: Math.random() * hauteur,
    r: 0.5 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    vitesse: 0.008 + Math.random() * 0.02,
    base: 0.25 + Math.random() * 0.5,
  }));

  /* Poussière dorée : une particule pour ~20000 px² */
  const nbPoussieres = Math.max(25, Math.min(85, Math.round(surface / 20000)));
  poussieres = Array.from({ length: nbPoussieres }, () => nouvellePoussiere(true));
}

function nouvellePoussiere(aléatoire = false) {
  return {
    x: Math.random() * largeur,
    y: aléatoire ? Math.random() * hauteur : hauteur + 10,
    r: 0.8 + Math.random() * 2.1,
    vitesseY: 0.12 + Math.random() * 0.35,
    derive: (Math.random() - 0.5) * 0.25,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.14 + Math.random() * 0.4,
    couleur: Math.random() < 0.5 ? "#cfa14f" : "#e2a3bb",
  };
}

/* Projette un bouquet de confettis dorés depuis un point de l’écran */
function explosionConfettis(x, y, quantité = 90) {
  if (REDUCED_MOTION) return; // pas de confettis si l’utilisateur les refuse
  for (let i = 0; i < quantité; i++) {
    const angle = Math.random() * Math.PI * 2;
    const force = 2.5 + Math.random() * 7.5;
    confettis.push({
      x,
      y,
      vx: Math.cos(angle) * force,
      vy: Math.sin(angle) * force - 3.5,
      largeur: 4 + Math.random() * 6,
      hauteur: 2.5 + Math.random() * 4,
      rotation: Math.random() * Math.PI,
      vitesseRotation: (Math.random() - 0.5) * 0.25,
      couleur: COULEURS_CONF[Math.floor(Math.random() * COULEURS_CONF.length)],
      forme: Math.random() < 0.3 ? "cercle" : "rectangle",
      vie: 130 + Math.random() * 110, // durée de vie en images
    });
  }
}

function dessiner() {
  /* Onglet en arrière-plan : on ne dessine rien (économie d’énergie) */
  if (document.hidden) {
    requestAnimationFrame(dessiner);
    return;
  }
  ctx.clearRect(0, 0, largeur, hauteur);
  const t = performance.now();

  /* Étoiles scintillantes */
  for (const e of etoiles) {
    const scintillement = e.base + Math.sin(t * e.vitesse + e.phase) * 0.35;
    ctx.globalAlpha = Math.max(0.06, Math.min(0.95, scintillement));
    ctx.fillStyle = "#b98a3e";
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fill();
  }

  /* Poussière dorée qui monte en dérivant */
  for (const p of poussieres) {
    p.y -= p.vitesseY;
    p.x += p.derive + Math.sin(t * 0.0006 + p.phase) * 0.15;
    if (p.y < -12) Object.assign(p, nouvellePoussiere(false));

    const douceur = 0.75 + Math.sin(t * 0.0012 + p.phase) * 0.25;
    ctx.globalAlpha = p.alpha * douceur;
    /* Pas de shadowBlur par particule : trop coûteux sur téléphone */
    ctx.fillStyle = p.couleur;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  /* Confettis dorés (gravité légère, rotation, disparition progressive) */
  confettis = confettis.filter((c) => c.vie > 0);
  for (const c of confettis) {
    c.vie -= 1;
    c.vx *= 0.985;
    c.vy = c.vy * 0.99 + 0.14;
    c.x += c.vx;
    c.y += c.vy;
    c.rotation += c.vitesseRotation;

    const fondu = Math.min(1, c.vie / 45); // s’efface en fin de vie
    ctx.globalAlpha = fondu;
    ctx.fillStyle = c.couleur;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.rotation);
    if (c.forme === "cercle") {
      ctx.beginPath();
      ctx.arc(0, 0, c.largeur / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-c.largeur / 2, -c.hauteur / 2, c.largeur, c.hauteur);
    }
    ctx.restore();
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(dessiner);
}

dimensionnerCanvas();
window.addEventListener("resize", dimensionnerCanvas);

/* Si l’utilisateur réduit les animations : un ciel calme et fixe,
   dessiné une seule fois, sans boucle d’animation. */
if (REDUCED_MOTION) {
  for (const e of etoiles) {
    ctx.globalAlpha = e.base;
    ctx.fillStyle = "#b98a3e";
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
} else {
  requestAnimationFrame(dessiner);
}

/* ============================================================
   2) MUSIQUE — fichier MP3 s’il existe, sinon piano doux intégré
   La musique ne démarre jamais avant le clic « Ouvrir mon cadeau ».
   ============================================================ */
const audio = document.getElementById("musique");
const barreMusique = document.getElementById("musiqueBar");
const btnMusique = document.getElementById("btn-musique");
const curseurVolume = document.getElementById("volume");

let moteurActif = null;      // "fichier" ou "synthese"
let fichierAudioOK = false;  // devient vrai si musique.mp3 est bien lu
let lectureEnCours = false;

/* --- Petit piano doux généré par le navigateur (secours élégant) ---
   Si aucun fichier musique.mp3 n’est présent dans assets/audio/,
   cette mélodie lente et apaisante prend le relais automatiquement,
   pour que l’expérience reste magique dès la première ouverture. */
const PianoDoux = {
  contexte: null,
  gainPrincipal: null,
  minuteur: null,
  pas: 0,

  initialiser() {
    if (this.contexte) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.contexte = new AudioContext();
    this.gainPrincipal = this.contexte.createGain();
    this.gainPrincipal.gain.value =
      (Number(curseurVolume.value) / 100) * 0.9;
    const filtre = this.contexte.createBiquadFilter();
    filtre.type = "lowpass";
    filtre.frequency.value = 1900;
    this.gainPrincipal.connect(filtre);
    filtre.connect(this.contexte.destination);
  },

  note(fréquence, volume = 0.16, durée = 1.6) {
    if (!this.contexte) return;
    const maintenant = this.contexte.currentTime;
    const oscillateur = this.contexte.createOscillator();
    const gain = this.contexte.createGain();
    oscillateur.type = "triangle";
    oscillateur.frequency.value = fréquence;
    gain.gain.setValueAtTime(0, maintenant);
    gain.gain.linearRampToValueAtTime(volume, maintenant + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, maintenant + durée);
    oscillateur.connect(gain);
    gain.connect(this.gainPrincipal);
    oscillateur.start(maintenant);
    oscillateur.stop(maintenant + durée + 0.05);
  },

  démarrer() {
    this.initialiser();
    if (!this.contexte) return;
    this.contexte.resume();
    if (this.minuteur) return;

    /* Gamme pentatonique majeure : douce, impossible à « rater » */
    const gamme = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // Do Ré Mi Sol La Do
    const mélodie = [0, 2, 4, 3, 2, 1, 2, 4, 5, 4, 3, 2, 1, 0, 2, 1];

    this.minuteur = window.setInterval(() => {
      const pas = this.pas % mélodie.length;
      this.note(gamme[mélodie[pas]], 0.15);

      /* Une basse chaude toutes les 8 notes */
      if (pas % 8 === 0) this.note(pas === 0 ? 130.81 : 98.0, 0.11, 2.6);

      this.pas += 1;
    }, 560);
  },

  arrêter() {
    if (this.minuteur) {
      window.clearInterval(this.minuteur);
      this.minuteur = null;
    }
  },

  réglerVolume(niveau) {
    if (this.gainPrincipal && this.contexte) {
      this.gainPrincipal.gain.setTargetAtTime(
        niveau * 0.9,
        this.contexte.currentTime,
        0.08
      );
    }
  },
};

/* --- Contrôle unifié lecture / pause, quel que soit le moteur --- */
function mettreÀJourBoutonMusique() {
  btnMusique.classList.toggle("en-pause", !lectureEnCours);
  btnMusique.setAttribute(
    "aria-label",
    lectureEnCours ? "Mettre la musique en pause" : "Écouter la musique"
  );
  btnMusique.setAttribute("aria-pressed", String(lectureEnCours));
}

function démarrerMusique() {
  /* 1) On tente de lire le vrai fichier MP3 déposé dans assets/audio/ */
  audio.volume = Number(curseurVolume.value) / 100;
  const promesse = audio.play();

  if (promesse && typeof promesse.then === "function") {
    promesse
      .then(() => {
        fichierAudioOK = true;
        moteurActif = "fichier";
        lectureEnCours = true;
        mettreÀJourBoutonMusique();
      })
      .catch(() => {
        /* Fichier absent ou illisible : le piano doux prend le relais */
        moteurActif = "synthese";
        PianoDoux.démarrer();
        lectureEnCours = true;
        mettreÀJourBoutonMusique();
      });
  }

  /* Sécurité : si le fichier n’a rien donné après 900 ms, on lance le piano */
  window.setTimeout(() => {
    if (!fichierAudioOK && moteurActif !== "synthese" && !lectureEnCours) {
      moteurActif = "synthese";
      PianoDoux.démarrer();
      lectureEnCours = true;
      mettreÀJourBoutonMusique();
    }
  }, 900);
}

function basculerMusique() {
  if (lectureEnCours) {
    audio.pause();
    PianoDoux.arrêter();
    lectureEnCours = false;
  } else {
    if (moteurActif === "fichier" || fichierAudioOK) {
      audio.play().catch(() => PianoDoux.démarrer());
      if (fichierAudioOK) moteurActif = "fichier";
    } else {
      moteurActif = "synthese";
      PianoDoux.démarrer();
    }
    lectureEnCours = true;
  }
  mettreÀJourBoutonMusique();
}

btnMusique.addEventListener("click", basculerMusique);

curseurVolume.addEventListener("input", () => {
  const niveau = Number(curseurVolume.value) / 100;
  audio.volume = niveau;
  PianoDoux.réglerVolume(niveau);
});

/* ============================================================
   3) PHOTOS — emplacements temporaires remplacés automatiquement
   Dès qu’une image photoN.jpg existe dans assets/images/, elle
   recouvre son emplacement. La note d’aide disparaît quand les
   5 photos sont présentes.
   ============================================================ */
const imagesPhoto = document.querySelectorAll(".photo-img");
const noteAlbum = document.getElementById("album-note");
let photosChargées = 0;

function aprèsChargementPhoto(ok) {
  if (ok) photosChargées += 1;
  if (photosChargées >= imagesPhoto.length && noteAlbum) {
    noteAlbum.style.display = "none";
  }
}

/* Petite fondu d’apparition quand la vraie photo arrive */
function fonduPhoto(img) {
  img.style.opacity = "0";
  img.style.transition = "transform 1.4s cubic-bezier(0.22,0.8,0.3,1), opacity 1.2s ease";
  requestAnimationFrame(() => {
    img.style.opacity = "1";
  });
}

imagesPhoto.forEach((img) => {
  if (img.complete && img.naturalWidth > 0) {
    fonduPhoto(img);
    aprèsChargementPhoto(true);
  } else {
    img.addEventListener("load", () => {
      fonduPhoto(img);
      aprèsChargementPhoto(true);
    });
    /* 404 attendue tant que les photos ne sont pas déposées :
       l’emplacement temporaire reste affiché, sans image cassée. */
    img.addEventListener("error", () => {
      img.style.display = "none";
      aprèsChargementPhoto(false);
    });
  }
});

/* ============================================================
   4) RÉVÉLATIONS PROGRESSIVES AU DÉFILEMENT
   ============================================================ */
const observateur = new IntersectionObserver(
  (entrées) => {
    for (const entrée of entrées) {
      if (entrée.isIntersecting) {
        entrée.target.classList.add("visible");
        observateur.unobserve(entrée.target);
      }
    }
  },
  { threshold: 0.12 }
);

function observerRévélations() {
  /* Les éléments déjà visibles (ex. accueil) s’affichent immédiatement */
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
    if (REDUCED_MOTION) {
      el.classList.add("visible");
    } else {
      observateur.observe(el);
    }
  });
}

/* Déverrouille une section restée cachée (display:none → visible) */
function déverrouillerSection(section) {
  section.hidden = false;
  section.querySelectorAll(".reveal").forEach((el) => {
    if (REDUCED_MOTION) {
      el.classList.add("visible");
    } else {
      observateur.observe(el);
    }
  });
}

/* Barre de progression dorée en haut de page */
const barreProgression = document.getElementById("barre-progression");
window.addEventListener(
  "scroll",
  () => {
    const hauteurTotale = document.documentElement.scrollHeight - window.innerHeight;
    const pourcentage = hauteurTotale > 0 ? (window.scrollY / hauteurTotale) * 100 : 0;
    barreProgression.style.width = pourcentage + "%";
  },
  { passive: true }
);

/* ============================================================
   5) ÉTAPE 1 → le bouton « Ouvrir mon cadeau »
   ============================================================ */
const btnCadeau = document.getElementById("btn-cadeau");
const btnDécouvrir = document.getElementById("btn-decouvrir");
const heroHint = document.querySelector(".hero-hint");
const heroDéfilement = document.getElementById("hero-defilement");
const sectionAlbum = document.getElementById("album");
const sectionLettre = document.getElementById("lettre-section");
const sectionFinale = document.getElementById("finale");

let cadeauOuvert = false;

btnCadeau.addEventListener("click", () => {
  if (cadeauOuvert) return;
  cadeauOuvert = true;

  /* Bouquet de confettis dorés au centre du bouton */
  const rect = btnCadeau.getBoundingClientRect();
  explosionConfettis(rect.left + rect.width / 2, rect.top + rect.height / 2, 110);

  /* Le bouton s’efface, un second bouquet éclate en haut de l’écran */
  btnCadeau.classList.add("ouvert");
  btnCadeau.setAttribute("aria-hidden", "true");
  btnCadeau.tabIndex = -1;
  if (heroHint) heroHint.classList.add("masque");

  window.setTimeout(() => {
    explosionConfettis(window.innerWidth / 2, window.innerHeight * 0.3, 70);
  }, 450);

  /* La musique démarre (premier geste de l’utilisateur : autorisé) */
  démarrerMusique();
  barreMusique.classList.add("visible");

  /* Les étapes suivantes se déverrouillent progressivement */
  déverrouillerSection(sectionAlbum);
  déverrouillerSection(sectionLettre);

  /* Bouton « Découvrir » et indicateur de défilement dans l’accueil */
  btnDécouvrir.hidden = false;
  heroDéfilement.classList.add("visible");

  /* Descente cinématographique vers l’album (si on est encore en haut) */
  window.setTimeout(() => {
    if (window.scrollY < window.innerHeight * 0.5) {
      defilerVers(sectionAlbum);
    }
  }, 2100);
});

btnDécouvrir.addEventListener("click", () => defilerVers(sectionAlbum));

/* Bouton « Ouvrir la lettre » sous l’album */
document
  .getElementById("btn-vers-lettre")
  .addEventListener("click", () => defilerVers(sectionLettre));

/* ============================================================
   6) ÉTAPE 3 → l’enveloppe dorée s’ouvre, la lettre se déploie
   ============================================================ */
const btnEnveloppe = document.getElementById("enveloppeBtn");
const enveloppeHint = document.getElementById("enveloppeHint");
const lettrePlier = document.getElementById("lettreComplete");

let lettreOuverte = false;

btnEnveloppe.addEventListener("click", () => {
  if (lettreOuverte) return;
  lettreOuverte = true;

  /* Le rabat bascule, le sceau s’efface, la lettre monte (CSS) */
  btnEnveloppe.classList.add("ouverte");
  btnEnveloppe.setAttribute("aria-expanded", "true");
  btnEnveloppe.setAttribute(
    "aria-label",
    "Enveloppe ouverte : la lettre est affichée ci-dessous"
  );
  if (enveloppeHint) enveloppeHint.classList.add("masque");

  /* Petit éclat doré au niveau du sceau */
  const rect = btnEnveloppe.getBoundingClientRect();
  explosionConfettis(rect.left + rect.width / 2, rect.top + rect.height / 2, 45);

  /* Puis la lettre complète se déploie et glisse dans le champ de vue */
  window.setTimeout(() => {
    lettrePlier.classList.add("deployeee");
  }, 950);

  window.setTimeout(() => {
    lettrePlier.scrollIntoView({
      behavior: REDUCED_MOTION ? "auto" : "smooth",
      block: "start",
    });
  }, 1600);
});

/* ============================================================
   7) ÉTAPE 4 → la surprise finale
   ============================================================ */
document.getElementById("btn-finale").addEventListener("click", () => {
  /* La section finale apparaît… */
  sectionFinale.hidden = false;

  /* …puis, au rendu suivant, révélations et grand message se déclenchent
     (double rAF : le navigateur applique d’abord le déverrouillage,
     puis joue les animations mot après mot). */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      sectionFinale
        .querySelectorAll(".reveal")
        .forEach((el) => el.classList.add("visible"));
      sectionFinale.classList.add("revele");
    });
  });

  /* …et le ciel se remplit d’étoiles dorées */
  explosionConfettis(window.innerWidth * 0.5, window.innerHeight * 0.38, 130);
  window.setTimeout(() => {
    explosionConfettis(window.innerWidth * 0.2, window.innerHeight * 0.3, 80);
    explosionConfettis(window.innerWidth * 0.8, window.innerHeight * 0.3, 80);
  }, 450);
  window.setTimeout(() => {
    explosionConfettis(window.innerWidth * 0.5, window.innerHeight * 0.25, 100);
  }, 1000);

  defilerVers(sectionFinale);
});

/* Bouton « Revoir le début » en bas de la surprise finale */
document.getElementById("btn-recommencer").addEventListener("click", () => {
  window.scrollTo({ behavior: REDUCED_MOTION ? "auto" : "smooth", top: 0 });
});

/* État initial : seul l’accueil est visible, tout le reste se déverrouille
   après le clic sur « Ouvrir mon cadeau ». */
observerRévélations();
mettreÀJourBoutonMusique();
