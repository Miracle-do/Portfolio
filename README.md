# Portfolio — Miracle LOHOUNME

Portfolio en **React + Vite** : services, démos de projets affichées en direct, parcours, méthode et contact.

## Développement

```bash
npm install
npm run dev      # http://localhost:5173/Portfolio/
npm run build    # génère dist/
```

## Ajouter ou modifier un projet

Tout est dans `src/data/projects.js` :

| Champ | Rôle |
| --- | --- |
| `live` | URL du site : affiché en direct (aperçu au survol, démo dans la fenêtre de détail) |
| `device` | `desktop` (défaut), `tablet` ou `mobile` : format d'ouverture de la démo |
| `spotlight` | `true` pour l'ajouter à la section « Démos en direct » |
| `image` | (optionnel) image à utiliser à la place de la capture automatique, ex. `projects/akademia.png` |
| `accent`, `icon` | couleur et icône Lucide du projet (icônes déclarées dans `components/Icon.jsx`) |

Un site qui interdit l'affichage en iframe (en-tête `X-Frame-Options`) reste accessible via le bouton « Ouvrir le site ».

## Déploiement

Le workflow `.github/workflows/deploy.yml` publie sur GitHub Pages à chaque push sur `main`
(**Settings → Pages → Source : GitHub Actions**).

## Fond animé du hero

`src/components/AiGlassField.jsx` : environ 260 tuiles de verre liquide en 3D (Three.js, une seule draw call) qui affichent des logos d'IA et se retournent en continu. Les logos sont dans `src/assets/ai/` (jeu d'icônes `@lobehub/icons-static-svg`, licence MIT). Les marques appartiennent à leurs propriétaires respectifs. Pour changer la sélection, ajoute ou retire des fichiers SVG dans ce dossier (64 maximum).

## Captures d'écran des cartes

Avant le survol, chaque carte affiche une capture du site. Elles sont générées automatiquement par le workflow de déploiement (`scripts/capture.mjs`, Playwright) et enregistrées dans `public/projects/<id>.jpg`. Si un site est injoignable, la capture précédente est réutilisée ; sans capture, la carte garde son visuel par défaut. En local : `npx playwright install chromium && npm run shots`.

## CV consultable sur le site

Le bouton « Consulter mon CV » (section À propos) ouvre `public/cv-preview.jpg` dans une fenêtre, avec téléchargement du PDF. Après avoir remplacé `public/CV_LOHOUNME_Miracle_Melvyn.pdf`, régénère l'aperçu : `npm run cv:preview` (nécessite poppler-utils).
