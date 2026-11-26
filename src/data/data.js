const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Asma Gzara',
  job: 'Étudiante en génie informatique',
  description:
    "Étudiante en 2ème année du cycle ingénieur en génie informatique à l'ENICarthage. Je m'intéresse au développement web, à la programmation, aux bases de données et à l'intelligence artificielle.",
}

export const projects = [
  {
    id: 1,
    title: 'ParaCare',
    description:
      'Application de gestion de produits parapharmaceutiques avec Java, React et MySQL.',
    image: `${base}projects/paracare.png`,
    link: '#contact',
    tags: ['Java', 'React', 'MySQL'],
  },
  {
    id: 2,
    title: 'Projet SGBD',
    description:
      'Projet académique de gestion de bases de données avec SQL et PL/SQL.',
    image: null,
    icon: 'database',
    link: '#contact',
    tags: ['SQL', 'Oracle', 'PL/SQL'],
  },
  {
    id: 3,
    title: 'AI Creative Studio',
    description:
      "Plateforme de création de contenus assistée par l'intelligence artificielle, intégrant la gestion des marques, des produits et des ressources créatives, ainsi que des espaces de génération d'images et de vidéos.",
    image: `${base}projects/ia-generative.png`,
    link: '#contact',
    tags: ['AI', 'Generative AI', 'Next.js', 'PostgreSQL', 'Prisma'],
  },
  {
    id: 4,
    title: 'Agence de Voyage Full Stack',
    description:
      "Application web de gestion d'une agence de voyage avec React pour le frontend.",
    image: `${base}projects/agence-voyage.png`,
    link: '#contact',
    tags: ['React', 'Full Stack', 'Web'],
  },
  {
    id: 5,
    title: 'Analyse de Données',
    description:
      "Projet académique d'exploration et d'analyse de données.",
    image: null,
    icon: 'chart',
    link: '#contact',
    tags: ['Data Analysis', 'Statistics'],
  },
  {
    id: 6,
    title: 'Portfolio Personnel',
    description:
      'Portfolio interactif développé avec React, JavaScript et CSS.',
    image: `${base}projects/portfolio.png`,
    link: '#contact',
    tags: ['React', 'JavaScript', 'CSS'],
  },
]

export const skills = [
  {
    category: 'Développement Web',
    icon: '💻',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    category: 'Programmation & Backend',
    icon: '⚙️',
    technologies: ['Java', 'Spring Boot'],
  },
  {
    category: 'Bases de données',
    icon: '🗄️',
    technologies: ['SQL', 'MySQL', 'Oracle'],
  },
  {
    category: 'Outils de développement',
    icon: '🛠️',
    technologies: ['Git', 'VS Code', 'IntelliJ IDEA'],
  },
]

export const certifications = [
  {
    name: 'Cisco CCNA 1 – Introduction to Networks',
    file: `${base}certifications/cisco-ccna1.pdf`,
  },
  {
    name: 'Cisco CCNA 2 – Switching, Routing, and Wireless Essentials',
    file: `${base}certifications/cisco-ccna2.pdf`,
  },
  {
    name: 'NVIDIA – Generative AI with Diffusion Models',
    file: `${base}certifications/nvidia-diffusion.pdf`,
  },
  {
    name: 'NVIDIA – Building Agentic AI Applications with Large Language Models',
    file: `${base}certifications/nvidia-agentic-ai.png`,
  },
]