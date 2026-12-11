export const PROFILE = {
  name: 'Dharshini SR',
  shortName: 'Dharshini',
  monogram: 'DS',
  heroHeading: 'Building Ideas Into Digital Experiences.',
  heroIntro:
    "I'm Dharshini, a Computer Science Engineering student passionate about software development, backend technologies and building practical applications.",
  aboutIntro:
    "I'm Dharshini, a final-year B.E. Computer Science and Engineering student graduating in 2027. I enjoy building practical applications using Python, web technologies, backend development and databases. I'm interested in software development, cloud computing and solving real-world problems through technology.",
  roles: ['Python Developer', 'Backend Enthusiast', 'Computer Science Student'],
  email: 'dharshinisethuraman3@gmail.com',
  linkedin: 'https://linkedin.com/in/dharshini-sethuraman',
  github: 'https://github.com/dharshinisethuraman-svg',
  location: 'Chennai, Tamil Nadu',
  resumePath: '/Dharshini_SR_Resume.pdf',
  resumeFileName: 'Dharshini_SR_Resume.pdf',
  heroImage: '/images/dharshini-developer.png',
  quote: 'Every project is an opportunity to learn, improve, and build something meaningful.',
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', index: '01' },
  { id: 'about', label: 'About', index: '02' },
  { id: 'skills', label: 'Skills', index: '03' },
  { id: 'projects', label: 'Projects', index: '04' },
  { id: 'education', label: 'Education', index: '05' },
  { id: 'certifications', label: 'Certifications', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
]

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages & querying',
    items: [
      { name: 'Python', level: 'Hands-on' },
      { name: 'C', level: 'Familiar' },
      { name: 'Java', level: 'Basic' },
      { name: 'SQL', level: 'Hands-on' },
      { name: 'JavaScript', level: 'Basic' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Web interfaces & markup',
    items: [
      { name: 'HTML', level: 'Hands-on' },
      { name: 'CSS', level: 'Hands-on' },
      { name: 'React', level: 'Basic' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'API design & services',
    items: [
      { name: 'FastAPI', level: 'Hands-on' },
      { name: 'REST APIs', level: 'Hands-on' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & vector storage',
    items: [
      { name: 'MySQL', level: 'Hands-on' },
      { name: 'SQLite', level: 'Hands-on' },
      { name: 'PostgreSQL', level: 'Familiar' },
      { name: 'pgvector', level: 'Familiar' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    subtitle: 'AWS serverless & compute',
    items: [
      { name: 'AWS S3', level: 'Hands-on' },
      { name: 'AWS Lambda', level: 'Hands-on' },
      { name: 'API Gateway', level: 'Hands-on' },
      { name: 'EC2', level: 'Familiar' },
      { name: 'IAM', level: 'Basic' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, containers & CI',
    items: [
      { name: 'Git', level: 'Hands-on' },
      { name: 'GitHub', level: 'Hands-on' },
      { name: 'VS Code', level: 'Hands-on' },
      { name: 'Docker', level: 'Familiar' },
      { name: 'GitHub Actions', level: 'Familiar' },
    ],
  },
]

export const CORE_CONCEPTS = [
  'CRUD Operations',
  'Relational Data Modelling',
  'Serverless Architecture',
  'RAG Fundamentals',
  'Application Debugging',
  'CORS',
  'Ticket Lifecycle Tracking',
]

export const PROJECTS = [
  {
    id: 'voteready',
    number: '01',
    title: 'VoteReady – Document-Based Civic Information Assistant',
    status: 'Ongoing',
    diagramType: 'rag',
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'Docker', 'GitHub Actions'],
    githubUrl: 'https://github.com/dharshinisethuraman-svg/VoteReady',
    summary:
      'Developing a document-based question-answering application using official voter information documents.',
    highlights: [
      'Extracted text from four sample PDFs.',
      'Split documents into chunks.',
      'Generated embeddings and stored them in PostgreSQL using pgvector.',
      'Built FastAPI backend foundations, including health and usage endpoints.',
      'Configured GitHub Actions and code-quality checks.',
    ],
  },
  {
    id: 'serverless-pdf',
    number: '02',
    title: 'Serverless Student PDF Upload System',
    status: null,
    diagramType: 'serverless',
    technologies: ['AWS S3', 'AWS Lambda', 'API Gateway', 'Python', 'HTML', 'JavaScript'],
    githubUrl: 'https://github.com/dharshinisethuraman-svg/student-pdf-upload',
    summary:
      'Built a two-step serverless PDF upload workflow integrating AWS API Gateway, Lambda, and S3 to decouple file handling from client-side hosting.',
    highlights: [
      'Built a two-step serverless PDF upload workflow.',
      'Used time-limited pre-signed URLs.',
      'Implemented direct-to-S3 uploads without exposing client-side IAM credentials.',
      'Configured API Gateway and CORS policies with frontend file-type checks.',
    ],
  },
  {
    id: 'hostel-ticket',
    number: '03',
    title: 'Hostel Ticket Management System',
    status: null,
    diagramType: 'lifecycle',
    technologies: ['Python', 'HTML', 'SQLite'],
    githubUrl: 'https://github.com/dharshinisethuraman-svg/hostel-maintenance-ticket-system',
    summary:
      'Developed an application enabling students to create, view, update, and resolve hostel maintenance requests through a structured digital workflow.',
    highlights: [
      'Students can create and view maintenance requests.',
      'Supports updating and resolving tickets.',
      'Uses structured SQLite storage.',
      'Follows a ticket lifecycle with a simple interface for non-technical users.',
    ],
  },
]

export const EDUCATION = [
  {
    id: 'be-cse',
    period: '2023 – 2027',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Prince Dr. K. Vasudevan College of Engineering and Technology',
    metricLabel: 'CGPA',
    metricValue: '8.44',
    highlights: [
      'Final-year Computer Science & Engineering undergraduate.',
      'Focused on Python backend development, relational & vector databases, and AWS cloud architecture.',
    ],
  },
  {
    id: 'hsc',
    period: '2023',
    degree: 'Higher Secondary (Class XII)',
    institution: 'Infant Jesus Matriculation Higher Secondary School',
    metricLabel: 'Percentage',
    metricValue: '81%',
    highlights: [
      'Completed Higher Secondary education before starting B.E. Computer Science and Engineering.',
    ],
  },
]

export const CERTIFICATIONS = [
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'July 2025',
    badge: 'Cloud Foundations',
    description:
      'Validated understanding of AWS Cloud concepts, core services, security, pricing, and cloud architecture best practices.',
    verifyUrl: 'https://www.credly.com/badges/67a84b33-27d5-47db-aa49-facefe102740/public_url',
    verifyLabel: 'Verify on Credly',
  },
  {
    id: 'infosys-ai',
    title: 'AI Fundamentals',
    issuer: 'Infosys Springboard',
    date: null,
    badge: 'Artificial Intelligence',
    description:
      'Completed foundational training in artificial intelligence concepts, core paradigms, and practical applications.',
    verifyUrl: null,
    verifyLabel: null,
  },
  {
    id: 'simplilearn-web-ai',
    title: 'Build Websites with AI',
    issuer: 'Simplilearn',
    date: null,
    badge: 'Web & AI',
    description:
      'Applied AI-assisted workflows for designing, structuring, and building modern responsive web experiences.',
    verifyUrl: null,
    verifyLabel: null,
  },
]

export const LEARNING_MILESTONES = [
  { year: '2023', label: 'Started B.E. Computer Science & Engineering' },
  { year: '2024', label: 'Built Hostel Ticket Management System with Python & SQLite' },
  { year: '2025', label: 'Built Serverless PDF Upload System & Earned AWS Cloud Practitioner' },
  { year: '2026', label: 'Developing VoteReady with FastAPI, PostgreSQL & pgvector' },
]
