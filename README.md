# Nurora Tech — Site vitrine (React + Vite + Tailwind)

Reproduction fidèle d'une landing page d'agence digitale (design, animations et responsive), construite avec une architecture propre à base de composants réutilisables.

> Projet réalisé à des fins d'apprentissage / portfolio. Le contenu texte reprend celui de la page source ; les visuels (photos) ont été remplacés par des éléments graphiques originaux (dégradés, formes) pour éviter toute réutilisation d'images tierces.

## ✨ Stack technique

- **[React 18](https://react.dev)** — UI par composants
- **[Vite](https://vitejs.dev)** — build tool ultra-rapide
- **[Tailwind CSS](https://tailwindcss.com)** — styling utilitaire + design tokens custom
- **[Framer Motion](https://www.framer.com/motion/)** — animations d'entrée et au scroll
- Aucune dépendance d'icônes lourde : icônes SVG faites main dans `src/components/Icons.jsx`

## 🗂️ Structure du projet

```
nurora-tech/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          # Composants UI réutilisables
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Expertise.jsx
│   │   ├── WhyUs.jsx
│   │   ├── Process.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Realisations.jsx
│   │   ├── Stack.jsx
│   │   ├── Faq.jsx
│   │   ├── CtaBanner.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeading.jsx  # En-tête de section réutilisable
│   │   └── Icons.jsx           # Bibliothèque d'icônes SVG
│   ├── data/
│   │   └── content.js       # Tout le contenu texte du site, centralisé
│   ├── hooks/
│   │   └── useScrollReveal.js  # Variants Framer Motion réutilisables
│   ├── App.jsx               # Assemblage des sections
│   ├── main.jsx              # Point d'entrée React
│   └── index.css             # Styles globaux + design tokens Tailwind
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

### Pourquoi cette architecture ?

- **`data/content.js`** sépare le contenu du rendu : modifier un texte ne nécessite jamais de toucher à un composant.
- **`components/`** : chaque section de la page est un composant indépendant, avec ses propres props si besoin. Les blocs transverses (`SectionHeading`, `Icons`) évitent la duplication.
- **`hooks/useScrollReveal.js`** centralise les *variants* Framer Motion (fade-up, stagger, scale-in) pour garder des animations cohérentes sur tout le site plutôt que de les redéfinir dans chaque fichier.
- **Tailwind config** définit des tokens de design (couleurs `ink`/`paper`/`accent`, tailles de police `hero`/`h2`/`h3`, ombres, animations) afin que les valeurs de design ne soient pas éparpillées dans le code.

## 🎨 Design tokens

| Token | Valeur | Usage |
|---|---|---|
| `ink-900` | `#0A0A0B` | Fond principal (thème sombre) |
| `paper` | `#FAFAF9` | Texte principal |
| `mist` | `#8A8A93` | Texte secondaire |
| `accent` | `#6C63FF` | Couleur d'accent (CTA, liens, glow) |
| Police display | `Space Grotesk` | Titres |
| Police body | `Inter` | Texte courant |

## 🚀 Démarrage

Prérequis : [Node.js](https://nodejs.org) ≥ 18.

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Prévisualiser le build de production
npm run preview
```

Le site est disponible sur `http://localhost:5173` en mode développement.

## 📱 Responsive

Le site est conçu mobile-first et testé sur les breakpoints Tailwind standards (`sm`, `md`, `lg`) : navigation avec menu burger animé sous `md`, grilles qui passent de 1 à 2 puis 3+ colonnes, typographie fluide via `clamp()`.

## 🎞️ Animations

- Apparition orchestrée du Hero au chargement (stagger Framer Motion)
- Révélation au scroll (`whileInView`) sur toutes les sections, avec un `viewport: { once: true }` pour ne jouer qu'une fois
- Micro-interactions au survol (cartes, boutons, icônes)
- Défilement continu (marquee) pour la section logos clients
- Accordéon animé pour la FAQ
- `prefers-reduced-motion` respecté (les animations sont désactivées pour les utilisateurs qui le demandent)

## 📦 Déploiement

Le dossier `dist/` généré par `npm run build` est un site statique déployable tel quel sur Vercel, Netlify, GitHub Pages ou tout hébergeur statique.

## 📄 Licence

MIT — libre à vous de réutiliser cette base pour vos propres projets.
