export const SITE = {
  name: "Élan Fêh",
  legalName:
    "Organisation Non Gouvernementale Élan Fêh – Pour l'Autonomisation et l'Avenir de la Jeunesse Ivoirienne",
  slogan: "Inspirer, Former, Impacter.",
  kicker: "ONG · CÔTE D'IVOIRE",
  email: "contact@elanfeh.org",
  phone: "+225 07 09 14 22 80",
  address: {
    line: "Secteur Bel-Air, Commune de Yopougon",
    city: "Abidjan",
    country: "Côte d'Ivoire",
  },
  zones: ["Abidjan — urbain et périurbain", "Région du Poro — Korhogo, rural"],
  ageRange: "15 – 30 ans",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/elanfeh" },
    { label: "Facebook", href: "https://www.facebook.com/elanfeh" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/elan-feh" },
  ],
  maker: {
    name: "Code A-Z",
    href: "https://agnissanisaac.com",
  },
} as const;

export const NAV = [
  { href: "/#mission", label: "Mission" },
  { href: "/#programmes", label: "Programmes" },
  { href: "/#parcours", label: "Parcours" },
  { href: "/#voix", label: "Voix" },
] as const;

export const VALUES = [
  { label: "Inclusion", tint: "ember" },
  { label: "Équité de genre", tint: "peach" },
  { label: "Innovation locale", tint: "almond" },
  { label: "Solidarité", tint: "lagoon" },
] as const;

export const CHALLENGES = [
  {
    title: "Le sous-emploi",
    text: "Trop de jeunes sortent du système scolaire sans métier, ni réseau, ni premier contrat.",
  },
  {
    title: "Le fossé numérique",
    text: "En zone rurale, l'outil numérique et l'entrepreneuriat vert restent des privilèges d'ailleurs.",
  },
  {
    title: "Les filles qui décrochent",
    text: "Des contraintes économiques et sociales coupent encore trop de trajectoires scolaires féminines.",
  },
] as const;

export const PROGRAMS = [
  {
    id: "code-tech",
    roman: "I",
    name: "Code & Tech'",
    place: "Abidjan · quartiers populaires",
    aim: "Alphabétisation numérique et initiation aux métiers du web — design, développement léger, réseaux sociaux — pour les jeunes déscolarisés.",
    flagship: "Un Kit, Un Avenir",
    flagshipText:
      "Deux conteneurs réhabilités en salles informatiques solaires. Un ordinateur, une connexion, un métier.",
    image: "/images/tech-class.jpg",
    imageAlt:
      "Jeune femme concentrée derrière un ordinateur dans une salle informatique",
  },
  {
    id: "agri-jeunesse",
    roman: "II",
    name: "Agri-Jeunesse & Climat",
    place: "Région du Poro · Korhogo",
    aim: "Techniques d'agriculture durable : agroécologie, transformation de la noix de cajou et du manioc, pour rester et produire sur son territoire.",
    flagship: "Fermes Écoles",
    flagshipText:
      "Un parcours de six mois, les mains dans la terre. Freiner l'exode rural en rendant le village désirable.",
    image: "/images/cassava.jpg",
    imageAlt: "Jeunes agriculteurs récoltant le manioc dans un champ",
  },
  {
    id: "femmes-avenir",
    roman: "III",
    name: "Femmes d'Avenir",
    place: "Transversal · Abidjan et Poro",
    aim: "Lutter contre le décrochage scolaire des jeunes filles, par le mentorat de femmes leaders ivoiriennes et l'octroi de micro-bourses.",
    flagship: "Mentorat & micro-bourses",
    flagshipText:
      "Une aînée, une bourse, une année scolaire sauvée. Le droit d'apprendre n'est pas un luxe.",
    image: "/images/woman-portrait.jpg",
    imageAlt: "Jeune femme ivoirienne souriante, regard franc",
  },
] as const;

export const STEPS = [
  {
    n: "01",
    title: "Accueillir",
    text: "Diagnostic, orientation, et remise d'un kit. On part de là où chaque jeune se trouve — Yopougon ou un village du Poro.",
  },
  {
    n: "02",
    title: "Former",
    text: "Six mois de pratique : code, agroécologie ou mentorat. Pas de cours magistral. Des gestes, un métier, un rythme.",
  },
  {
    n: "03",
    title: "Lancer",
    text: "Emploi, auto-emploi ou poursuite d'études. On ne lâche pas à la remise d'attestation : on accompagne le premier pas.",
  },
] as const;

export const TESTIMONIAL = {
  quote:
    "On m'a prêté un ordinateur, pas un discours. Six mois plus tard, je gère les réseaux de deux commerces de Sicogi. Ma mère a arrêté de dire que l'école m'avait laissée tomber.",
  author: "Awa K.",
  meta: "22 ANS · YOPOUGON · PROMO CODE & TECH'",
  figure: "86",
  unit: "%",
  figureLabel: "d'insertion à 6 mois, promo 2025",
  portrait: "/images/voice.jpg",
  portraitAlt: "Portrait d'une jeune femme, lumière naturelle",
} as const;

export const SUBJECTS = [
  "Programme Code & Tech'",
  "Fermes Écoles — Poro",
  "Mentorat Femmes d'Avenir",
  "Partenariat ou mécénat",
  "Presse et communication",
  "Autre demande",
] as const;
