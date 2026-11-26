# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projet

Portfolio personnel d'une seule page : Next.js 15 (App Router), React 19, SCSS, en JavaScript (pas de TypeScript). Le contenu affiché est en français. Le `README.md` est celui d'un template de départ et ne documente pas ce projet.

## Commandes

```bash
npm install
npm run dev     # serveur de développement sur http://localhost:3001 (pas 3000)
npm run build
npm run start   # sert le build (port 3000 par défaut)
```

Il n'y a ni tests ni script de lint (`eslint-config-next` est déclaré, mais sans `eslint` ni fichier de configuration). Pour vérifier un changement : `npm run build`, puis contrôle visuel dans le navigateur.

`package-lock.json` est volontairement ignoré par Git.

## Architecture

- `app/layout.js` porte la nav fixe, le footer, les métadonnées et le conteneur `#root`. `app/page.jsx` contient toute la page : sections `#about` (hero), `#skills`, `#projects` et `#contact`, ciblées par les liens de la nav.
- Les données sont dans `data/` : `projects.js` (cartes de projets) et `skills.js` (section des technologies, `logo` → `assets/logoStack/<logo>.svg`). Dans `projects.js`, `githubpages` alimente le lien « Démo » des cartes ; `tags` n'est pas encore affiché.
- Les images sont chargées par `require()` dynamique à partir des chaînes de `data/projects.js`, puis passées à `next/image` :
  - `thumbnail` → `assets/projectThumbnails/<nom>.jpg` (extension `.jpg` imposée) ;
  - chaque entrée de `stack` → `assets/logoStack/<nom>.svg`.

  Ajouter un projet ou une technologie demande donc le fichier correspondant, sous le même nom.
- `components/ProjectCard.js` est marqué `"use client"` ; il affiche la carte et ses logos via `NewLogoStack.js`.

## Styles

- Les feuilles SCSS de `sass/` sont globales (pas de CSS Modules). `_base.scss` et `_layout.scss` sont importées par `app/layout.js` ; les autres par la page ou le composant qui les utilise.
- Thème sombre bleuté inspiré de nevox-studios.vercel.app : tous les tokens (fond, texte, texte atténué, accent `#3c83f6`, surfaces « verre », rayon, hauteur de nav) sont dans `sass/_variables.scss` ; le mixin `d-flex` dans `sass/_mixins.scss`. Les charger avec `@use`.
- Police Inter via `next/font/google` (variable `--font-inter` sur `<html>`). Le CSS de FontAwesome est importé dans le layout (`config.autoAddCss = false`).
- Classes utilitaires partagées dans `_base.scss` : `.container`, `.section`, `.section__title`, `.section__lead`, `.eyebrow`, `.gradient-text`, `.btn` (`--primary`, `--ghost`), `.icon-pill` (`--sm`), `.reveal` (`--1` à `--4`, désactivée sous `prefers-reduced-motion`).
- Les noms de classes suivent BEM (`project-card__body`, `header__nav`).
- Le point de rupture mobile est `551px` ; la grille des projets est en `auto-fill, minmax(300px, 1fr)`, sans media query.
- Le texte blanc du bouton plein utilise `#2f6fe0` (contraste 4,7:1) et non l'accent `#3c83f6`, trop clair pour du texte blanc.

## Code mort et incohérences connues

- `components/Projects.js` et `components/PopinProjectDetail.js` ne sont importés nulle part et ne compileraient pas : chemins d'import inexistants, et `react-redux` n'est pas installé. La grille réellement affichée est écrite directement dans `app/page.jsx`.
- `sass/_loader.scss`, `sass/_popinProjectDetail.scss` (référence `$backgroundRoot`, supprimée) et `styles/utils.module.css` ne sont pas utilisés.
