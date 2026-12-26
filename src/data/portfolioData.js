export const personalInfo = {
  name: 'Anmol Soni',
  monogram: '<Anmol />',
  headline: 'Software Engineer | Java Backend, Full-Stack & Enterprise Integrations',
  status: 'Available for Software Engineer roles',
  pitch:
    'Software Engineer with 4+ years of enterprise experience building backend logic, REST APIs, and ERP integrations. Focused on Java/Spring Boot, React, SQL, Python, and reliable system workflows.',
  location: 'Indore, MP, India (Open to Remote / Relocation)',
  email: 'anmolcodes@gmail.com',
  phone: '+91 735-468-8840',
  phoneHref: 'tel:+917354688840',
  linkedin: 'https://www.linkedin.com/in/anmol22soni/',
  github: 'https://github.com/AnmolGitHub',
  paperUrl: 'https://www.ejmcm.com/archives/volume-8/issue-3/4046',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const resumes = [
  {
    title: 'Java / Full-Stack',
    subtitle: 'Spring Boot, REST APIs, React, SQL',
    file: '/resumes/Anmol_Soni_Java.pdf',
  },
  {
    title: 'Integration Engineer',
    subtitle: 'Boomi AtomSphere, QIP, APIs, Data Mapping',
    file: '/resumes/Anmol_Soni_Integration.pdf',
  },
  {
    title: 'QAD ERP',
    subtitle: 'Progress 4GL, QAD Workflows, SQL, QIP',
    file: '/resumes/Anmol_Soni_QAD.pdf',
  },
  {
    title: 'Python / ML',
    subtitle: 'FastAPI, Pandas, Scikit-learn, Data Pipelines',
    file: '/resumes/Anmol_Soni_Python.pdf',
  },
  {
    title: 'API & Backend QA',
    subtitle: 'Postman, Newman, Appium (POM), Regression',
    file: '/resumes/Anmol_Soni_QA.pdf',
  },
];

export const skillCategories = [
  {
    title: 'Languages',
    icon: 'Code2',
    skills: ['Java', 'Python', 'SQL', 'JavaScript', 'Progress 4GL'],
  },
  {
    title: 'Backend & Frameworks',
    icon: 'Server',
    skills: ['Spring Boot', 'Spring Security', 'JPA/Hibernate', 'Node.js', 'FastAPI', 'Flask'],
  },
  {
    title: 'Frontend',
    icon: 'Layout',
    skills: ['ReactJS', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'],
  },
  {
    title: 'Integration & ERP',
    icon: 'Workflow',
    skills: [
      'Boomi (AtomSphere)',
      'QAD ERP',
      'QAD Integration Platform (QIP)',
      'REST / SOAP / XML / JSON',
      'Data Mapping',
    ],
  },
  {
    title: 'Databases & Tools',
    icon: 'Database',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Git', 'Postman', 'Newman', 'Maven', 'Jira', 'Linux'],
  },
  {
    title: 'Data / ML & QA',
    icon: 'Cpu',
    skills: ['Pandas', 'NumPy', 'Scikit-learn', 'Appium (POM)', 'Functional & Regression Testing'],
  },
];

export const experiences = [
  {
    company: 'AXP Technologies Pvt. Ltd.',
    role: 'Software Engineer',
    period: 'Jan 2025 – Present',
    location: 'Remote',
    type: 'Full-Time',
    highlights: [
      'Developed and maintained backend business logic and structured ERP workflows (QAD) using Progress 4GL and SQL.',
      'Built and supported Boomi (AtomSphere) and QAD Integration Platform (QIP) workflows for end-to-end data exchange.',
      'Engineered API connectors, payload transformations, data mapping, and validation rules; resolved production backend and query bottlenecks.',
    ],
  },
  {
    company: 'Professional Sabbatical',
    role: 'Family Care & Continuous Upskilling',
    period: 'Sept 2023 – Dec 2024',
    location: 'Indore, MP',
    type: 'Sabbatical',
    highlights: [
      "Planned career break for family care while staying technically active through Scaler Academy's Full-Stack Development curriculum (Java, Spring Boot, React, SQL) and DSA practice.",
    ],
  },
  {
    company: 'Alcatel-Lucent Enterprise',
    role: 'Software Engineer',
    period: 'Aug 2021 – Aug 2023',
    location: 'Chennai, TN',
    type: 'Full-Time',
    highlights: [
      'Supported feature validation and backend maintenance on the OmniVista 8770 network management platform (Java, Vue.js).',
      'Designed and validated REST APIs using Postman; authored comprehensive test scenarios and resolved high-impact defects across releases.',
    ],
  },
];

export const projectCategories = [
  'All',
  'Java / Full-Stack',
  'Integration & ERP',
  'Python / ML',
  'QA & Automation',
  'Research',
];

export const projects = [
  {
    title: 'User Management & Authentication System',
    category: 'Java / Full-Stack',
    description:
      'Full-stack secure application with registration, login, role-based access control (RBAC), validation, and exception handling.',
    tech: ['Spring Boot', 'Spring Security', 'JWT', 'React', 'MySQL', 'JPA/Hibernate'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: null,
  },
  {
    title: 'Task Management Application',
    category: 'Java / Full-Stack',
    description:
      'Project and task management platform featuring CRUD REST APIs, clean layered architecture, pagination, RBAC, and responsive UI.',
    tech: ['Spring Boot', 'MySQL', 'React', 'REST APIs'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: null,
  },
  {
    title: 'ERP Integration & Exception Monitoring Dashboard',
    category: 'Integration & ERP',
    description:
      'Mock QIP/Boomi order-sync validation service simulating payload checks, logging functional rule failures (stock shortages, credit holds), and streamlining root-cause analysis.',
    tech: ['Python', 'FastAPI', 'SQL', 'XML/JSON'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: null,
  },
  {
    title: 'ERP Procure-to-Pay (P2P) & Order-to-Cash (O2C) Simulator',
    category: 'Integration & ERP',
    description:
      'Supply-chain workflow simulator modeling Purchase Requisitions, POs, GRN, 3-way invoice matching, Sales Orders, and inventory allocation.',
    tech: ['Python', 'MySQL'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: null,
  },
  {
    title: 'ERP Master Data Migration & Reconciliation Tool',
    category: 'Integration & ERP',
    description:
      'Utility to audit Item, Vendor, and Customer master records, detect duplicate or invalid UoM/tax mappings, and generate discrepancy reports.',
    tech: ['Python', 'SQL'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: null,
  },
  {
    title: 'Customer Churn Prediction API',
    category: 'Python / ML',
    description:
      'End-to-end ML pipeline with feature engineering and class-imbalance handling (0.85 ROC-AUC) deployed as a REST inference API.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'FastAPI'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: null,
  },
  {
    title: 'Movie Recommendation System',
    category: 'Python / ML',
    description:
      'Collaborative-filtering recommendation engine using cosine similarity on user–item data, exposed via FastAPI endpoints.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'FastAPI'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: null,
  },
  {
    title: 'Mobile Test Automation Framework',
    category: 'QA & Automation',
    description:
      'Cross-platform Android automation framework using Page Object Model, reusable utilities, explicit waits, and execution reports.',
    tech: ['Appium', 'Java', 'POM'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: null,
  },
  {
    title: 'API Test Automation Suite',
    category: 'QA & Automation',
    description:
      'Automated REST API test collections covering authentication, CRUD workflows, response validation, and negative test cases.',
    tech: ['Postman', 'Newman', 'REST APIs'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: null,
  },
  {
    title: 'Organ Donation System using Blockchain',
    category: 'Research',
    description:
      'Secure donor–recipient matching system improving data integrity and traceability across hospitals. Published in EJMCM.',
    tech: ['Node.js', 'JavaScript', 'Hyperledger Fabric'],
    github: 'https://github.com/AnmolGitHub',
    demo: null,
    paper: 'https://www.ejmcm.com/archives/volume-8/issue-3/4046',
  },
];

export const education = [
  {
    degree: 'M.Tech. in Computer Science',
    institution: 'SRM University',
    location: 'Chennai, TN',
    period: 'Jul 2019 – Jun 2021',
  },
  {
    degree: 'B.E. in Computer Science',
    institution: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)',
    location: 'Indore, MP',
    period: 'Jul 2014 – Jun 2018',
  },
];

export const publications = [
  {
    title: 'Creating Organ Donation System with Blockchain Technology',
    journal: 'European Journal of Molecular & Clinical Medicine (EJMCM), Vol. 8, Issue 3',
    url: 'https://www.ejmcm.com/archives/volume-8/issue-3/4046',
  },
];
