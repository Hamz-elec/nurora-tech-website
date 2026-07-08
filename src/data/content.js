// Toutes les données textuelles du site sont centralisées ici.
// Cela permet de modifier le contenu sans toucher aux composants.

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Agence web, IA & automatisation',
  title: 'Développez votre entreprise grâce à des solutions digitales qui génèrent des résultats.',
  subtitle:
    'Sites web, automatisation et intelligence artificielle pour attirer plus de clients, gagner du temps et accélérer votre croissance.',
  ctaPrimary: { label: 'Réserver un appel', href: 'https://calendly.com/' },
  ctaSecondary: { label: 'Voir nos services', href: '#services' },
  stats: [
    { label: 'Acquisition', value: '+ de leads' },
    { label: 'Automatisation', value: '- de tâches' },
    { label: 'Présence digitale', value: 'premium' },
  ],
  panelLabel: 'Système de croissance digital',
}

export const services = {
  eyebrow: 'Nos services',
  title: 'Des solutions digitales conçues pour vendre, automatiser et évoluer',
  subtitle:
    'Nous combinons design premium, développement fiable et automatisations intelligentes pour créer des systèmes qui soutiennent votre croissance.',
  items: [
    {
      title: 'Landing Pages',
      description: 'Des pages rapides et persuasives pour transformer vos campagnes en demandes qualifiées.',
      icon: 'rocket',
    },
    {
      title: 'Sites vitrines',
      description: 'Une présence premium, claire et crédible pour rassurer vos prospects dès la première visite.',
      icon: 'globe',
    },
    {
      title: 'Développement sur mesure',
      description: 'Applications, dashboards et outils internes adaptés à votre façon de travailler.',
      icon: 'code',
    },
    {
      title: 'Automatisation & IA',
      description: 'CRM, emails, workflows et agents IA pour réduire les tâches répétitives et accélérer vos opérations.',
      icon: 'bot',
    },
    {
      title: 'Maintenance',
      description: 'Suivi, sécurité, corrections et améliorations continues pour garder vos outils performants.',
      icon: 'shield',
    },
  ],
}

export const expertise = {
  eyebrow: 'Expertises',
  title: 'Trois leviers pour transformer votre présence digitale en moteur de croissance',
  subtitle: 'Nous intervenons là où le digital crée le plus d\u2019impact : acquisition, opérations et intelligence appliquée.',
  items: [
    {
      title: 'Acquisition digitale',
      description: 'Landing pages, parcours de conversion et contenus pensés pour transformer le trafic en prospects.',
      image: 'workspace-1',
    },
    {
      title: 'Automatisation opérationnelle',
      description: 'Workflows, CRM, emails et tâches automatisées pour gagner du temps sans complexifier vos outils.',
      image: 'workspace-2',
    },
    {
      title: 'IA appliquée',
      description: 'Agents, assistants et intégrations IA pour accélérer le support, l\u2019analyse et les opérations internes.',
      image: 'workspace-3',
    },
  ],
}

export const whyUs = {
  eyebrow: 'Pourquoi nous ?',
  title: 'Une agence pensée pour les entreprises qui veulent des résultats concrets',
  items: [
    { title: 'Résultats', description: 'Chaque décision sert la conversion, l\u2019acquisition ou le gain de temps.', icon: 'target' },
    { title: 'Sur mesure', description: 'Nous adaptons l\u2019outil à votre activité, pas l\u2019inverse.', icon: 'settings' },
    { title: 'IA intégrée', description: 'Automatisations utiles, enrichies par l\u2019IA quand elle crée une vraie valeur.', icon: 'sparkles' },
    { title: 'Design premium', description: 'Une image moderne, claire et crédible pour inspirer confiance.', icon: 'gem' },
    { title: 'Performance', description: 'Des bases rapides, propres et SEO-friendly dès la conception.', icon: 'zap' },
  ],
}

export const process = {
  eyebrow: 'Process',
  title: 'Un parcours simple, transparent et orienté mise en ligne',
  steps: [
    { number: '01', title: 'Découverte', description: 'On clarifie vos objectifs, vos offres et les actions prioritaires.' },
    { number: '02', title: 'Audit', description: 'Nous identifions les opportunités web, SEO, CRM et automatisation.' },
    { number: '03', title: 'Design & développement', description: 'Nous concevons une expérience claire, rapide et prête à convertir.' },
    { number: '04', title: 'Mise en ligne', description: 'Déploiement, tracking, formulaires et connexions essentiels.' },
    { number: '05', title: 'Optimisation', description: 'On mesure, améliore et automatise les prochains leviers de croissance.' },
  ],
}

export const testimonialsSection = {
  eyebrow: 'Ils nous ont fait confiance',
  title: 'Des collaborations propres et concrètes',
}

export const realisations = {
  eyebrow: 'Réalisations',
  title: 'Des systèmes conçus pour des usages business réels',
  items: [
    {
      title: 'Site pour entreprise de service',
      description: 'Refonte premium, messages clarifiés et parcours de contact simplifié.',
      tag: 'Site vitrine',
    },
    {
      title: 'Landing page conversion',
      description: 'Structure courte, CTA visibles et sections orientées preuve et action.',
      tag: 'Landing page',
    },
    {
      title: 'Dashboard SaaS',
      description: 'Interface claire pour suivre les indicateurs, actions et workflows clés.',
      tag: 'Application',
    },
    {
      title: 'Automatisation CRM',
      description: 'Connexion formulaire, suivi prospects, relances emails et tâches automatiques.',
      tag: 'Automatisation',
    },
  ],
}

export const stack = {
  eyebrow: 'Technologies',
  title: 'Un stack moderne pour construire vite, proprement et durablement',
  categories: [
    { label: 'Frontend', items: ['React', 'Next.js', 'Framer', 'Tailwind CSS'] },
    { label: 'APIs', items: ['REST', 'GraphQL', 'Webhooks', 'Stripe'] },
    { label: 'Automatisation', items: ['Make', 'n8n', 'Zapier'] },
    { label: 'Intelligence artificielle', items: ['OpenAI APIs', 'Anthropic Claude', 'Agents IA'] },
  ],
}

export const faq = {
  title: 'Questions fréquentes',
  items: [
    {
      question: 'Combien coûte un projet ?',
      answer:
        'Le budget dépend du périmètre : landing page, site complet, automatisation ou application. Un appel permet d\u2019estimer rapidement l\u2019investissement utile.',
    },
    {
      question: 'Combien de temps ?',
      answer:
        'La plupart des projets démarrent avec une première version en quelques semaines, selon la complexité et les contenus disponibles.',
    },
    {
      question: 'Travaillez-vous avec des petites entreprises ?',
      answer:
        'Oui. Nous accompagnons PME, indépendants et entreprises locales avec des solutions adaptées à leur réalité opérationnelle.',
    },
    {
      question: 'Proposez-vous un suivi ?',
      answer:
        'Oui, nous pouvons assurer maintenance, optimisation, monitoring et nouvelles automatisations après la mise en ligne.',
    },
  ],
}

export const ctaBanner = {
  title: 'Prêt à moderniser votre entreprise ?',
  cta: { label: 'Réserver un appel', href: 'https://calendly.com/' },
}

export const contact = {
  eyebrow: 'Contact',
  title: 'Parlez-nous de votre projet ou réservez directement un appel',
  calendly: {
    title: 'Réserver un appel Calendly',
    description:
      'Choisissez un créneau pour discuter de vos objectifs, de vos blocages et des leviers digitaux les plus rapides à activer.',
    cta: { label: 'Ouvrir Calendly', href: 'https://calendly.com/' },
  },
}

export const footer = {
  name: 'Nurora Tech',
  email: 'contact@nuroratech.fr',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'X', href: 'https://x.com/' },
  ],
  copyright: '© 2026 Nurora Tech. Tous droits réservés.',
}
