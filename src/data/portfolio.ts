export type ProjectCategory = string;
export type ProjectYear = '1st Year' | '2nd Year' | '3rd Year' | string;

export interface Project {
  id: string;
  title: string;
  year: ProjectYear;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  role?: string;
  problem?: string;
  solution?: string;
  features?: string[];
  image?: string | null | undefined;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  longDescription?: string;
  order?: number;
}

export interface Milestone {
  id: string;
  year: string;
  title: string;
  skills: string[];
  description: string;
  active?: boolean;
  order?: number;
}

export interface WorkSample {
  label: string;
  url: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  workMode: string;
  dates: string;
  summary: string[];
  responsibilities: string[];
  skills: string[];
  workSamples?: WorkSample[];
}


export const projects: Project[] = [
  // 3rd Year - Selected Projects (#1 & #2)
  {
    id: 'medsupply-early-warning',
    title: 'MedSupply Early Warning',
    year: '3rd Year',
    category: 'AI / Healthcare / Supply Chain',
    description: 'Medicine inventory dashboard that forecasts stockouts, flags expiry risk (FEFO), suggests transfers and supports what-if demand and lead-time scenarios.',
    longDescription: 'Medicine inventory dashboard built on simulated data and explainable heuristics to forecast stockouts, flag FEFO expiry risk, suggest stock transfers for human approval, and test what-if demand and supplier lead-time scenarios.',
    problem: 'Pharmacy and medical supply teams risk stockouts and expired stock when demand or supplier lead times shift unexpectedly.',
    solution: 'Uses simulated inventory data and explainable heuristics (without external AI APIs or clinical claims) to surface early stockout warnings, FEFO expiry priorities, transfer recommendations for human approval, and what-if scenario controls.',
    features: [
      'Stockout forecasting from simulated demand & lead times',
      'FEFO expiry risk flagging',
      'Transfer suggestions for human approval',
      'What-if demand and lead-time scenario testing'
    ],
    technologies: ['React 19', 'TypeScript', 'Vite', 'TanStack Start', 'Tailwind CSS 4', 'Recharts', 'Lucide React', 'Vitest'],
    role: 'To confirm',
    image: '/screenshots/medsupply-early-warning.png',
    liveUrl: 'https://medstock-early-warning.vercel.app/',
    githubUrl: 'To confirm',
    featured: true,
    order: 300
  },
  {
    id: 'campus-air-quality',
    title: 'Campus Air Quality Monitoring',
    year: '3rd Year',
    category: 'IoT / Smart Campus',
    description: 'Dashboard for the KIET SmartCity Lab showing AQI, PM2.5, PM10, temperature, humidity, noise and sensor nodes.',
    longDescription: 'SmartCity Lab monitoring dashboard built with Next.js, TypeScript, and Prisma/PostgreSQL to display campus sensor node status, AQI, PM2.5, PM10, temperature, humidity, CO2/noise metrics, 24-hour trends, and alert acknowledgements.',
    problem: 'Environmental readings across multiple campus locations need centralized visibility for trends, node health, and threshold alerts.',
    solution: 'Combines Next.js App Router APIs, Prisma with PostgreSQL, Recharts trend charts, React Three Fiber 3D campus views, ThingSpeak channel ingestion, and demo mode seed data.',
    features: [
      'Campus AQI, PM2.5, PM10, temperature, humidity & node views',
      '24-hour historical trend charts and summary metrics',
      '3D campus sensor map and node detail pages',
      'Alerts panel with ThingSpeak live mode & demo mode'
    ],
    technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS', 'Recharts', 'Three.js', 'Firebase'],
    role: 'To confirm',
    image: '/screenshots/campus-air-quality.png',
    liveUrl: 'https://air.kietscl.tech/',
    githubUrl: 'https://github.com/HASINIAASHRITHA/air-quality-monitor',
    featured: true,
    order: 200
  },
  // 3rd Year - Featured
  {
    id: 'warehouse-copilot',
    title: 'Warehouse Copilot',
    year: '3rd Year',
    category: 'AI & Real-World Systems',
    description: 'An AI-powered intelligent operations platform for warehouse management and decision support.',
    technologies: ['AI', 'Warehouse Management', 'Decision Support', 'Data Analysis'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200120/warehouse-copilot_1787200119.png',
    liveUrl: 'https://warehousecopilot.vercel.app',
    featured: true,
    longDescription: "Warehouse Copilot is a sophisticated AI-driven platform that optimizes logistics operations. It provides real-time insights into inventory flow and uses predictive modeling to prevent bottlenecks, significantly improving overall warehouse efficiency."
  },
  {
    id: 'factory-copilot',
    title: 'Factory Copilot',
    year: '3rd Year',
    category: 'AI & Real-World Systems',
    description: 'A smart manufacturing assistant leveraging AI and Machine Learning for industrial decision support.',
    technologies: ['AI', 'Machine Learning', 'Smart Manufacturing', 'Decision Support'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200120/factory-copilot_1787200120.png',
    liveUrl: 'https://factory-copilot-1.vercel.app',
    featured: true,
    longDescription: "Factory Copilot serves as an intelligent manufacturing assistant, bridging the gap between raw industrial data and actionable decisions. It monitors production health and provides predictive maintenance alerts to minimize downtime."
  },
  {
    id: 'ai-assistant',
    title: 'AI Assistant',
    year: '3rd Year',
    category: 'AI & Real-World Systems',
    description: '[IN PROGRESS] An AI-powered conversational application currently in development.',
    technologies: ['AI', 'NLP', 'React', 'In Development'],
    // Concept visual is provided by ProjectImage while this project is in development.
    featured: true,
    longDescription: "Status: Currently Working On. This AI-powered interface is currently under active development. Once complete, it will provide an intelligent environment for natural language interactions, trained to handle complex queries with context-aware responses."
  },
  {
    id: 'wadhwani',
    title: 'Wadhwani',
    year: '3rd Year',
    category: 'Web App / Concept (To confirm)',
    description: 'Responsive CustomerConnect product landing and prototype dashboard showcasing AI-assisted customer feedback analysis and business insights.',
    longDescription: 'A responsive React and Vite landing experience for CustomerConnect that walks small businesses through collecting scattered customer feedback, viewing sample sentiment and trend insights, and testing a prototype contact flow.',
    problem: 'Small and early-stage businesses collect customer feedback across scattered channels, making it slow to spot recurring needs and trends.',
    solution: 'Presents a structured 4-step workflow, sample feedback-to-insight cards, and a sample AI dashboard preview in a responsive React interface.',
    features: [
      'Sample CustomerConnect AI dashboard preview',
      '4-step feedback-to-insight workflow overview',
      'Sample feedback sentiment & trend demonstration',
      'Responsive navigation and prototype contact form'
    ],
    technologies: ['React', 'Vite', 'JavaScript', 'CSS'],
    role: 'To confirm',
    image: '/screenshots/wadhwani.png',
    liveUrl: 'https://wadhwani-zeta.vercel.app/',
    githubUrl: 'https://github.com/addankihasini9/wadhwani',
    order: 10
  },
  {
    id: 'atomic-dreamscape',
    title: 'Atomic Dreamscape',
    year: '2nd Year',
    category: 'Advanced Projects',
    description: 'An immersive 3D Solar System experience built with modern web technologies.',
    technologies: ['Three.js', 'React', '3D Modeling', 'Animations'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200122/atomic-dreamscape_1787200122.png',
    liveUrl: 'https://atomic-dreamscape.vercel.app',
    featured: true,
    longDescription: "Atomic Dreamscape pushes the boundaries of web-based 3D experiences. Using Three.js, it creates a reactive, atomic-themed simulation of the solar system, allowing users to explore celestial bodies with high-fidelity performance."
  },
  {
    id: 'elegance',
    title: 'Elegance',
    year: '2nd Year',
    category: 'Advanced Projects',
    description: 'A premium, high-end web application focusing on sophisticated UI and interactive elements.',
    technologies: ['React', 'Framer Motion', 'UI/UX Design'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200498/elegance_fixed_1787200497.png',
    liveUrl: 'https://elegance-flame.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'hotel-portal',
    title: 'Hotel Portal',
    year: '2nd Year',
    category: 'Advanced Projects',
    description: 'A comprehensive hotel management and booking portal.',
    technologies: ['React', 'Authentication', 'State Management'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200501/hotel-portal_fixed_1787200500.png',
    liveUrl: 'https://hotel-eta-five.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'funinchat',
    title: 'FunInChat',
    year: '2nd Year',
    category: 'Advanced Projects',
    description: 'A real-time interactive chat application with user authentication.',
    technologies: ['React', 'Authentication', 'Real-time Data'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200138/funinchat_1787200137.png',
    liveUrl: 'https://funinchat.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'luxe-spa',
    title: 'Luxe Spa',
    year: '2nd Year',
    category: 'Advanced Projects',
    description: 'A luxury wellness and spa services platform with an elegant interface.',
    technologies: ['React', 'CSS Modules', 'Web Design'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200504/luxe-spa_fixed_1787200503.png',
    liveUrl: 'https://spa-ten-ivory.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'swastik-health',
    title: 'Swastik Health',
    year: '1st Year',
    category: 'Web Foundations',
    description: 'Early project focused on health-related information and web fundamentals.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200146/swastik-health_1787200146.png',
    liveUrl: 'https://swastik-health.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'entertainment-pulse',
    title: 'Entertainment Pulse',
    year: '1st Year',
    category: 'Web Foundations',
    description: 'A media-focused project exploring responsive layouts and basic interactivity.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200139/entertainment-pulse_1787200139.png',
    liveUrl: 'https://entertainment-code.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'beautymaker',
    title: 'BeautyMaker',
    year: '1st Year',
    category: 'Web Foundations',
    description: 'A beauty-oriented website showcasing fundamental web development skills.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200143/beautymaker_1787200142.png',
    liveUrl: 'https://beautymaker.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'elite-homes',
    title: 'Elite Homes',
    year: '1st Year',
    category: 'Web Foundations',
    description: 'Real estate portfolio project demonstrating layout and styling capabilities.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200148/elite-homes_1787200147.png',
    liveUrl: 'https://elite-homes-virid.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'befit',
    title: 'BeFit',
    year: '1st Year',
    category: 'Web Foundations',
    description: 'Fitness tracker concept built during my first year of learning.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200142/befit_1787200141.png',
    liveUrl: 'https://befit-lilac.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'hunger-buster',
    title: 'Hunger Buster',
    year: '1st Year',
    category: 'Web Foundations',
    description: 'Food delivery landing page project.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200145/hunger-buster_1787200144.png',
    liveUrl: 'https://hungerbuster.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'creative-canvass',
    title: 'Creative Canvass',
    year: '1st Year',
    category: 'Web Foundations',
    description: 'An exploration into creative web design and canvases.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200140/creative-canvass_1787200140.png',
    liveUrl: 'https://creative-canvass.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
  {
    id: 'stellartech',
    title: 'StellarTech',
    year: '1st Year',
    category: 'Web Foundations',
    description: 'Technology-focused landing page showcasing early coding skills.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'https://res.cloudinary.com/dopo6gjfq/image/upload/v1787200144/stellartech_1787200143.png',
    liveUrl: 'https://stellartech-five.vercel.app',
    githubUrl: 'https://github.com/HASINIAASHRITHA',
  },
];

export const milestones: Milestone[] = [
  {
    id: 'year-1',
    year: '01 — FIRST YEAR',
    title: 'Learning the Web',
    skills: ['HTML', 'CSS', 'JavaScript'],
    description: 'Focus on fundamentals and early project foundations.',
    order: 1
  },
  {
    id: 'year-2',
    year: '02 — SECOND YEAR',
    title: 'Building Bigger Experiences',
    skills: ['React', 'Interactive Apps', 'Authentication'],
    description: 'Progressing into advanced interactive applications and modern UI.',
    order: 2
  },
  {
    id: 'year-3',
    year: '03 — THIRD YEAR',
    title: 'AI, IoT & Leadership',
    skills: ['AI', 'IoT (SmartCity Lab)', 'Team Leadership'],
    description: 'Leading technical teams and specializing in AI-driven IoT systems and smart manufacturing assistants.',
    active: true,
    order: 3
  },
  {
    id: 'dts-associate-ai-engineer',
    year: 'JAN 2026 — PRESENT',
    title: 'Associate AI Software Engineer · Dream Team Services (DTS)',
    skills: [
      'AI Video Generation',
      'AI Tools',
      'AI-Assisted Web Development',
      'Website Development',
      'Creative Content Generation',
      'Digital Solutions',
    ],
    description:
      'Part-Time, Remote. Started working with Dream Team Services during my first year of B.Tech and later received an opportunity to join the team through a paid internship during my second year.',
    active: true,
    order: 4
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'dream-team-services',
    role: 'Associate AI Software Engineer',
    company: 'Dream Team Services (DTS)',
    employmentType: 'Part-Time',
    workMode: 'Remote',
    dates: 'January 2026 – Present',
    summary: [
      'Started working with Dream Team Services during my first year of B.Tech and later received an opportunity to join the team through a paid internship during my second year.',
      'During my time with DTS, I have worked on AI-powered creative content and web development, exploring and applying different AI tools to build digital solutions.',
    ],
    responsibilities: [
      'Created AI-generated promotional videos and visual content for different business requirements.',
      'Worked on website development using AI-assisted development tools.',
      'Explored and experimented with various AI tools for content creation, design, and software development.',
      'Gained practical experience in AI-assisted workflows and modern web development approaches.',
      'Worked on understanding client requirements and converting ideas into digital solutions.',
    ],
    skills: [
      'AI Video Generation',
      'AI Tools',
      'AI-Assisted Web Development',
      'Website Development',
      'Creative Content Generation',
      'Digital Solutions',
    ],
    // Add { label: 'Sample Title', url: 'https://...' } items here when ready to display work samples.
    workSamples: [],
  },
];

export const skills = [

  {
    category: 'Programming',
    items: ['Python', 'JavaScript', 'HTML', 'CSS']
  },
  {
    category: 'AI / Data',
    items: ['Machine Learning', 'Data Science', 'Pandas', 'NumPy', 'Scikit-learn']
  },
  {
    category: 'Web',
    items: ['React', 'Vite', 'Tailwind CSS']
  },
  {
    category: 'Tools',
    items: ['Firebase', 'GitHub', 'Cloudinary', 'Vercel']
  }
];

export const resumeUrl = ''; // Empty string as requested for "coming soon"
export const socialLinks = {
  github: 'https://github.com/HASINIAASHRITHA',
  linkedin: 'https://www.linkedin.com/in/hasini-addanki-70b236322/',
  email: 'mailto:hasiniaddanki16@gmail.com'
};

/** Returns true when a project's GitHub URL is still marked as pending confirmation. */
export const isRepoToConfirm = (githubUrl?: string): boolean =>
  githubUrl?.trim().toLowerCase() === 'to confirm';

/** Returns a direct repository URL, or undefined if missing, to confirm, or pointing only to the profile root. */
export const getProjectRepoUrl = (githubUrl?: string): string | undefined => {
  const trimmed = githubUrl?.trim();
  if (!trimmed || isRepoToConfirm(trimmed)) return undefined;
  const normalized = trimmed.replace(/\/+$/, '').toLowerCase();
  const profileNormalized = socialLinks.github.replace(/\/+$/, '').toLowerCase();
  return normalized === profileNormalized ? undefined : trimmed;
};
