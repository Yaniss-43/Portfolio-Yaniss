// =====================================================================
// 1. NAVIGATION ENTRE LES ONGLETS
// =====================================================================

// On récupère tous les boutons du menu et toutes les sections
const boutons = document.querySelectorAll(".lien-menu");
const onglets = document.querySelectorAll(".onglet");

// Affiche l'onglet dont l'identifiant (id) est passé en paramètre
function afficherOnglet(id) {
  // On cache toutes les sections
  onglets.forEach(function (section) {
    section.classList.remove("active");
  });
  // On affiche seulement la section demandée
  document.getElementById(id).classList.add("active");

  // On met en couleur le bouton correspondant dans le menu
  boutons.forEach(function (bouton) {
    bouton.classList.toggle("actif", bouton.dataset.onglet === id);
  });
}

// Pour chaque bouton : au clic, on affiche l'onglet indiqué dans data-onglet
boutons.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    afficherOnglet(bouton.dataset.onglet);
  });
});

// =====================================================================
// 2. VEILLE TECHNOLOGIQUE
// Pour ajouter un article : copiez un bloc { ... } et modifiez-le.
// Le plus récent en premier. Mettez à jour avant le dépôt et la soutenance !
// =====================================================================
const articlesVeille = [
  {
    titre: "Rançongiciels : une menace qui s'intensifie",
    source: "LeMagIT",
    date: "2026-11-26",
    lien: "https://www.lemagit.fr/actualites/366655557/Rancongiciels-une-menace-qui-sintensifie",
    resume: "Les attaques par rançongiciel restent très nombreuses fin 2026 et les groupes criminels utilisent de plus en plus l'intelligence artificielle pour accélérer leurs intrusions et mettre la pression sur les victimes.",
    interet: "Pour un technicien SISR, cela montre que le délai pour détecter une attaque avant le chiffrement raccourcit : il faut surveiller le réseau en continu et réagir vite."
  },
  {
    titre: "Rançongiciels en France : qui frappe, qui est visé",
    source: "InfoNewsCyber",
    date: "2026-11-24",
    lien: "https://infonewscyber.fr/analyse/rancongiciels-en-france-qui-frappe-qui-est-vise-novembre-2026",
    resume: "En novembre 2026, 23 organisations françaises ont été revendiquées par des groupes de rançongiciel, surtout des PME et ETI sans équipe de sécurité dédiée. Les portes d'entrée principales restent les équipements non mis à jour (NAS, VPN, pare-feu), le faux support informatique et les mots de passe volés.",
    interet: "Cet article rappelle les mesures concrètes à mettre en place en entreprise : sauvegardes hors ligne testées, double authentification sur les accès distants et mises à jour rapides."
  },
  {
    titre: "Rançongiciel et arrêt de production : l'exposition des entreprises industrielles",
    source: "Talium Cybersécurité",
    date: "2026-11-21",
    lien: "https://cyber.talium.fr/actualites/rancongiciel-arret-production/",
    resume: "Les TPE, PME et ETI représentent près de la moitié (48 %) des victimes de rançongiciel traitées par l'ANSSI, et une attaque grave paralyse en moyenne une PME pendant presque un mois. Pourtant, 65 % des petites entreprises n'ont aucune procédure prévue en cas d'incident.",
    interet: "En tant que futur technicien systèmes et réseaux, il ne suffit pas de faire des sauvegardes : il faut aussi tester régulièrement la restauration et préparer une procédure de crise."
  }
];

// Construit le HTML de chaque article et l'insère dans la page
function afficherVeille() {
  const zone = document.getElementById("liste-veille");
  let html = "";
  articlesVeille.forEach(function (article) {
    html += `
      <article class="carte">
        <h3>${article.titre}</h3>
        <p class="date-article">${article.source} | ${article.date}</p>
        <p><strong>Résumé :</strong> ${article.resume}</p>
        <p><strong>Intérêt :</strong> ${article.interet}</p>
        <a href="${article.lien}" target="_blank">Lire l'article</a>
      </article>`;
  });
  zone.innerHTML = html;
}

// Au chargement de la page : on affiche la veille et l'onglet Accueil
afficherVeille();
afficherOnglet("accueil");

// ===== Effet machine à écrire dans le faux terminal de l'accueil =====
const texteTerminal = "Yaniss Benhamdada, étudiant en BTS SIO option SISR, à la recherche d'une alternance.";
let lettreTerminal = 0;

function ecrireTerminal() {
  const zone = document.getElementById("texte-terminal");
  if (!zone) return;
  if (lettreTerminal < texteTerminal.length) {
    zone.textContent += texteTerminal.charAt(lettreTerminal); // ajoute une lettre
    lettreTerminal++;
    setTimeout(ecrireTerminal, 50); // recommence 50 millisecondes plus tard
  }
}

ecrireTerminal();
// ===== Bouton retour en haut =====
const boutonHaut = document.getElementById("retour-haut");

// Quand on descend de plus de 300 pixels, le bouton apparaît
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    boutonHaut.classList.add("visible");
  } else {
    boutonHaut.classList.remove("visible");
  }
});

// Quand on clique, la page remonte en douceur
boutonHaut.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
// ===== Clic sur le logo YB : retour à l'accueil =====
// On "clique" pour lui sur le bouton Accueil du menu, qui fait déjà tout le travail
document.querySelector(".logo").addEventListener("click", function () {
  document.querySelector('[data-onglet="accueil"]').click();
});