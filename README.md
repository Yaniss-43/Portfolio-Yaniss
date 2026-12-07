# Kit de démarrage : portfolio BTS SIO

Modèle simple de portfolio en HTML, CSS et JavaScript. Obligatoire comme base de travail en option SLAM (ou votre propre code), facultatif en SISR.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Structure et contenu du site : un menu (`nav`) et une `section` par onglet |
| `style.css` | Apparence : couleurs, mise en page, affichage sur téléphone (media query) |
| `script.js` | Interactivité : affichage d'un onglet à la fois et liste des articles de veille |
| `cv.pdf` | À ajouter vous-même : votre CV |

## Comment ça marche

1. Chaque bouton du menu a un attribut `data-onglet` (par exemple `data-onglet="veille"`).
2. Chaque section a un `id` identique (par exemple `id="veille"`).
3. Au clic, `script.js` retire la classe `active` de toutes les sections et l'ajoute à la bonne. En CSS, seule la section `.active` est visible.
4. Les articles de veille sont écrits dans le tableau `articlesVeille` de `script.js`. La fonction `afficherVeille()` crée le HTML automatiquement.

## Personnaliser

1. Remplacez « Prénom Nom » et tous les `...` par vos informations.
2. Changez les couleurs dans les variables en haut de `style.css`.
3. Ajoutez votre `cv.pdf` dans le dossier.
4. Ajoutez vos articles de veille dans `script.js`.

## Publier sur GitHub Pages

1. Créez un compte sur github.com.
2. Créez un dépôt public nommé `votre-pseudo.github.io`.
3. Déposez les fichiers (bouton « Add file », puis « Upload files »).
4. Allez dans Settings, puis Pages : choisissez la branche `main` et le dossier racine.
5. Ouvrez `https://votre-pseudo.github.io` et testez tous les onglets.

## Règle importante

Vous devez comprendre et savoir expliquer chaque ligne de votre code, même si l'IA vous a aidé.
