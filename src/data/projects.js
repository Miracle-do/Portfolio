const PAGES = 'https://miracle-do.github.io'

export const CATEGORIES = [
  { id: 'all', label: 'Tous' },
  { id: 'saas', label: 'Plateformes' },
  { id: 'edu', label: 'Éducation' },
  { id: 'client', label: 'Sites clients' },
  { id: 'creative', label: 'Expériences' },
]

export const CATEGORY_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]))

/**
 * Champs d'un projet :
 *  - icon       : nom d'une icône Lucide (voir ICONS dans components/ProjectIcon.jsx)
 *  - accent     : couleur du visuel de la carte
 *  - live       : URL de la démo (affichée en direct dans le portfolio)
 *  - device     : 'desktop' (défaut) | 'tablet' | 'mobile' — format d'ouverture de la démo
 *  - image      : (optionnel) chemin d'une capture dans /public/projects/, affichée avant le survol
 *  - spotlight  : true => proposé dans la section « Démos en direct »
 */
export const projects = [
  {
    id: 'akademia',
    title: 'Akademia',
    icon: 'GraduationCap',
    accent: '#5b8cff',
    category: 'saas',
    spotlight: true,
    status: 'En ligne',
    tagline: 'Plateforme universitaire d’apprentissage',
    description:
      'Plateforme d’apprentissage pour étudiants : contenu pédagogique organisé en modules, suivi de la progression, notifications push et back-end Node.js testé.',
    highlights: ['Modules : SI, BDD Oracle, IA, IoT, Java, Linux, réseaux', 'Suivi de progression', 'Notifications push'],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Supabase', 'Node.js', 'Express', 'Web Push'],
    live: 'https://akademia.monitor.sarl/',
  },
  {
    id: 'logezy',
    title: 'Logezy Immobilier',
    icon: 'Building2',
    accent: '#22d3ee',
    category: 'saas',
    spotlight: true,
    status: 'En ligne',
    tagline: 'SaaS immobilier pour le marché béninois',
    description:
      'Plateforme qui connecte agents immobiliers et clients pour la vente et la location : recherche avancée, fiches détaillées et interface moderne.',
    highlights: ['Recherche avancée de biens', 'Fiches détaillées', 'Agents et clients'],
    stack: ['React', 'Vercel', 'SaaS'],
    live: 'https://logezy-frontend.vercel.app',
  },
  {
    id: 'agrilink',
    title: 'AgriLink Bénin',
    icon: 'Sprout',
    accent: '#34d399',
    category: 'saas',
    status: 'En cours',
    tagline: 'Marketplace agricole béninoise',
    description:
      'Application web qui met en relation producteurs et acheteurs : publication d’annonces, catalogue avec fiches produit, messagerie, tableau de bord et authentification.',
    highlights: ['Annonces et catalogue produits', 'Messagerie intégrée', 'Tableau de bord'],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Firebase', 'React Router'],
  },
  {
    id: 'miracle-digitale',
    title: 'MIRACLE DIGITALE',
    icon: 'Sparkles',
    accent: '#f5c451',
    category: 'saas',
    spotlight: true,
    status: 'En ligne',
    tagline: 'Mon agence de présence digitale',
    description:
      'Agence pour commerçants et PME : logos, pages Facebook, réseaux sociaux et sites web. Le site propose aussi des articles de conseils marketing.',
    highlights: ['Logos et identité visuelle', 'Pages et réseaux sociaux', 'Sites web'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Branding'],
    live: `${PAGES}/Miracle-Digit`,
  },
  {
    id: 'cvconfess',
    title: 'CVconfess',
    icon: 'FileUser',
    accent: '#a78bfa',
    category: 'saas',
    spotlight: true,
    status: 'En cours',
    tagline: 'Générateur de CV propulsé par l’IA',
    description:
      'Génération de CV en langage naturel avec Claude, quatre styles au choix et parcours étape par étape avec export PDF.',
    highlights: ['4 styles de CV', 'Génération par IA (Claude)', 'Export PDF'],
    stack: ['JavaScript', 'Claude API', 'PDF'],
    live: `${PAGES}/Cvconfess`,
  },
  {
    id: 'eneam-revision',
    title: 'Plateforme de révision ENEAM',
    icon: 'Network',
    accent: '#38bdf8',
    category: 'edu',
    status: 'En ligne',
    tagline: 'Résumés et QCM pour les étudiants',
    description:
      'Résumés structurés et QCM interactifs pour les cours de réseaux informatiques et de statistiques inférentielles, avec correction et score en temps réel.',
    highlights: ['Résumés de cours', 'QCM interactifs', 'Correction et score'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: `${PAGES}/Plate-forme-`,
  },
  {
    id: 'devmaster',
    title: 'DevMaster',
    icon: 'Code',
    accent: '#60a5fa',
    category: 'edu',
    status: 'En ligne',
    tagline: 'Le web de zéro à pro, en français',
    description:
      'Parcours francophone d’apprentissage du développement web : cours HTML, CSS et JavaScript, exercices pratiques et progression guidée.',
    highlights: ['Cours HTML / CSS / JS', 'Exercices pratiques', 'Progression guidée'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: `${PAGES}/LearnDevWeb`,
  },
  {
    id: 'hackmaster',
    title: 'HackMaster',
    icon: 'ShieldCheck',
    accent: '#f87171',
    category: 'edu',
    status: 'En ligne',
    tagline: 'Hacking éthique en français',
    description:
      'Guide d’ethical hacking du niveau débutant à expert : modules progressifs, outils, méthodologies et bonnes pratiques de sécurité informatique.',
    highlights: ['Du débutant à l’expert', 'Outils et méthodologies', 'Bonnes pratiques de sécurité'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: `${PAGES}/LearnHacking`,
  },
  {
    id: 'atc-ib',
    title: 'ATC-IB',
    icon: 'Armchair',
    accent: '#d6a35c',
    category: 'client',
    status: 'En ligne',
    tagline: 'Meubles sur mesure en teck béninois',
    description:
      'Site vitrine premium d’un fabricant de meubles en teck : galerie de collections, formulaire de devis et offre spéciale avec compte à rebours.',
    highlights: ['Galerie de collections', 'Formulaire de devis', 'Offre avec compte à rebours'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: `${PAGES}/ATC-IB`,
  },
  {
    id: 'freedom-palace',
    title: 'Freedom Palace',
    icon: 'Hotel',
    accent: '#c084fc',
    category: 'client',
    status: 'En ligne',
    tagline: 'Hôtel de luxe à Porto-Novo',
    description:
      'Site hôtelier au design sombre et élégant : chambres, gastronomie, réservation et storytelling immersif.',
    highlights: ['Chambres et gastronomie', 'Réservation', 'Design immersif'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: `${PAGES}/Freedom-Palace`,
  },
  {
    id: 'degue-delice',
    title: 'Dégué Délice',
    icon: 'Store',
    accent: '#fb923c',
    category: 'client',
    status: 'En ligne',
    tagline: 'Saveurs artisanales du Bénin',
    description:
      'Vitrine d’une boutique artisanale : mise en valeur des produits, commande directe via WhatsApp, événements et histoire de la marque.',
    highlights: ['Vitrine produits', 'Commande via WhatsApp', 'Événements'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'WhatsApp'],
    live: `${PAGES}/YaourtDelice`,
  },
  {
    id: 'dont-lie',
    title: 'dönt lie.',
    icon: 'Shirt',
    accent: '#e5e7eb',
    category: 'client',
    status: 'En ligne',
    tagline: 'Boutique streetwear minimaliste',
    description:
      'E-commerce de mode : catalogue par catégorie, panier, paiement à la livraison et design épuré.',
    highlights: ['Catalogue par catégorie', 'Panier', 'Paiement à la livraison'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: `${PAGES}/OnlineSell`,
  },
  {
    id: 'le-ruisseau',
    title: 'Le Ruisseau',
    icon: 'ShoppingCart',
    accent: '#4ade80',
    category: 'client',
    status: 'En ligne',
    tagline: 'Supermarché de proximité',
    description:
      'Site d’un supermarché : catalogue par rayons, horaires, localisation et promotions, optimisé pour le mobile.',
    highlights: ['Catalogue par rayons', 'Horaires et localisation', 'Promotions'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: `${PAGES}/Le-Ruisseau`,
  },
  {
    id: 'esperance-2000',
    title: 'Espérance 2000',
    icon: 'School',
    accent: '#facc15',
    category: 'client',
    status: 'En ligne',
    tagline: 'Établissement scolaire à Cotonou',
    description:
      'Site institutionnel : présentation, niveaux et filières, actualités, contacts et localisation, dans un design sobre et professionnel.',
    highlights: ['Niveaux et filières', 'Actualités', 'Contacts et localisation'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: `${PAGES}/ESPERANCE2000/esperance2000.html`,
  },
  {
    id: 'intime',
    title: 'Intime',
    icon: 'Heart',
    accent: '#fb7185',
    category: 'client',
    status: 'En ligne',
    tagline: 'Jeu interactif pour couples',
    description:
      'Site personnel livré à un client : cartes d’actions, défis et moments partagés, avec des animations CSS soignées.',
    highlights: ['Cartes d’actions', 'Défis partagés', 'Animations CSS'],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    live: `${PAGES}/Intime`,
  },
  {
    id: 'trinitecherie',
    title: 'Trinitécherie',
    icon: 'MessageCircleHeart',
    accent: '#f43f5e',
    category: 'creative',
    spotlight: true,
    status: 'En ligne',
    device: 'mobile',
    tagline: 'Invitation interactive en deux étapes',
    description:
      'Expérience web scénarisée : un choix d’ambiance illustré, puis une question finale avec micro-interactions et animations, pensée mobile d’abord.',
    highlights: ['Parcours en deux étapes', 'Choix d’ambiance illustré', 'Micro-interactions'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    live: 'https://trinitecherie.netlify.app',
  },
  {
    id: 'constellation',
    title: 'Constellation d’Amour',
    icon: 'Orbit',
    accent: '#818cf8',
    category: 'creative',
    status: 'En ligne',
    tagline: 'Quand le code devient poésie',
    description:
      'Expérience web poétique où les étoiles deviennent un langage : canvas HTML5, particules animées et interactions en JavaScript pur.',
    highlights: ['Canvas HTML5', 'Particules animées', 'JavaScript pur'],
    stack: ['HTML5 Canvas', 'JavaScript', 'CSS Animations'],
    live: 'https://miraclelohw.github.io/Constellation-/',
  },
]

export const services = [
  {
    icon: 'LayoutTemplate',
    title: 'Sites et applications web',
    text: 'Interfaces rapides et soignées, du site vitrine à l’application complète, en React, Laravel ou PHP.',
  },
  {
    icon: 'Megaphone',
    title: 'Présence digitale',
    text: 'Logos, pages Facebook et réseaux sociaux pour que commerçants et PME soient visibles partout.',
  },
  {
    icon: 'Layers',
    title: 'Plateformes SaaS',
    text: 'De l’idée à la mise en ligne : conception, architecture, développement et évolution de produits.',
  },
  {
    icon: 'Users',
    title: 'Formation et communauté',
    text: 'Contenus pédagogiques et accompagnement de développeurs juniors avec DevFusion Squad.',
  },
]

export const skills = [
  { icon: 'Monitor', group: 'Front-end', items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { icon: 'Server', group: 'Back-end', items: ['PHP', 'Laravel', 'Node.js', 'Express', 'Python'] },
  { icon: 'Database', group: 'Données et cloud', items: ['MySQL', 'Oracle PL/SQL', 'Firebase', 'Supabase', 'Vercel', 'Netlify'] },
  { icon: 'Network', group: 'Systèmes et réseaux', items: ['C', 'Administration réseaux', 'Linux', 'Cybersécurité (en apprentissage)'] },
]

export const journey = [
  { icon: 'GraduationCap', title: 'ENEAM — Université d’Abomey-Calavi', text: 'Licence en administration des réseaux informatiques.' },
  { icon: 'Award', title: 'Baccalauréat', text: 'Obtenu avec la mention Bien (15/20).' },
  { icon: 'Rocket', title: 'MIRACLE DIGITALE', text: 'Agence de présence digitale pour commerçants et entreprises locales.' },
  { icon: 'Users', title: 'DevFusion Squad', text: 'Communauté de développeurs juniors que j’ai fondée.' },
  { icon: 'Globe', title: 'SENUM', text: 'Participation à la SENUM.' },
]

export const process = [
  { title: 'Écoute', text: 'Comprendre votre activité, vos clients et vos objectifs avant d’écrire une ligne de code.' },
  { title: 'Conception', text: 'Structure, maquettes et choix techniques validés ensemble.' },
  { title: 'Développement', text: 'Un code propre, performant et pensé pour le mobile, livré par étapes.' },
  { title: 'Mise en ligne', text: 'Déploiement, tests et suivi pour que le site continue de performer.' },
]
