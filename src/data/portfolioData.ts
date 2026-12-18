export type ProjectCategory =
  | 'All'
  | '3D & Motion'
  | 'AI & Vision'
  | 'Full-Stack'
  | 'Mobile & PWA';

export interface FlagshipProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  repoName: string;
  category: Exclude<ProjectCategory, 'All'>;
  accentColor: string;
  surfaceMode: 'light' | 'dark';
  year: string;
  role: string;
  summary: string;
  architectureHighlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  visualType: 'lustre' | 'interview' | 'retail' | 'medicare' | 'speakify' | 'campushire' | 'ticketing';
}

export interface RepoItem {
  name: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'> | 'Foundations';
  language: string;
  stack: string[];
  description: string;
  highlights: string;
  repoUrl: string;
  liveUrl?: string;
  updatedAt: string;
  isFork?: boolean;
  stars?: number;
  featuredIndex?: string;
}

export interface SkillTile {
  code: string;
  name: string;
  group: 'Frontend & 3D' | 'Backend & APIs' | 'AI / Vision' | 'Mobile & Data';
  filterKey: string;
  detail: string;
}

export const PROFILE = {
  name: 'SAI VENKATA LAKSHMI YOSHITHA',
  shortName: 'YOSHITHA SAI',
  handle: 'SaiYoshitha3125',
  role: 'FULL-STACK, 3D & DISTRIBUTED SYSTEMS ENGINEER',
  motto: 'DESIGN MEETS LOGIC',
  tagline: 'DESIGN • DEVELOP • DELIVER',
  email: 'yoshithakm2005@gmail.com',
  phone: '+91-9493029788',
  location: 'Phagwara, Punjab • Hyderabad, India',
  githubUrl: 'https://github.com/SaiYoshitha3125',
  linkedinUrl: 'https://linkedin.com/in/yoshitha-sai/',
  avatarUrl: '/avatar.jpg',
  avatarFallback: 'https://avatars.githubusercontent.com/u/152909607?v=4',
  overviewBio:
    'I am a full-stack developer crafting real-world software where "Design meets Logic." Across 23 public repositories, I architect end-to-end systems spanning high-concurrency ticketing engines, real-time Three.js 3D stages, adaptive FastAPI + ML assessment platforms, YOLOv8 computer vision pipelines, offline-first PWAs, and Flutter mobile apps.',
  engineeringBio:
    'My work pairs clean UI choreography with production systems engineering—Redis Lua + PostgreSQL row-locked concurrency, JWT-secured FastAPI & Django REST backends, Next.js & React 19 interfaces, Dexie IndexedDB local-first storage, Dockerized deployments, and automated Vitest, Pytest, Playwright, and k6 load verification.',
  experience: [
    {
      role: 'Full-Stack Developer',
      org: 'Orbosis Global',
      period: 'Sep 2025 — Nov 2025',
      detail:
        'Engineered and deployed a Dockerized MERN women-empowerment NGO platform with MongoDB Atlas persistence, Nginx client containers, and Render cloud hosting.',
    },
    {
      role: 'Major Project Lead',
      org: 'Lovely Professional University (LPU)',
      period: '2025 — 2026',
      detail:
        'Architected FacultyUp using Laravel 11, React 18, JWT auth, and MongoDB 7.x for faculty capacity building, performance analytics, and multi-criteria student feedback.',
    },
  ],
  disciplines: [
    'Full-Stack Engineering',
    'AI / ML & Computer Vision',
    'Real-Time 3D & Motion Web',
    'Offline-First PWAs',
    'Mobile Apps (Flutter / Capacitor)',
    'Docker & Cloud Systems',
  ],
  stats: [
    { label: 'PUBLIC REPOSITORIES', value: '23' },
    { label: 'LIVE DEPLOYMENTS', value: '05' },
    { label: 'CORE ECOSYSTEMS', value: '07+' },
    { label: 'FOCUS', value: 'FULL-STACK + AI' },
  ],
};

export const SKILL_TILES: SkillTile[] = [
  { code: 'Ts', name: 'TypeScript', group: 'Frontend & 3D', filterKey: 'TypeScript', detail: 'Strict typed React, PWA & 3D apps' },
  { code: 'Re', name: 'React 19', group: 'Frontend & 3D', filterKey: 'React', detail: 'Component systems, hooks & SPAs' },
  { code: '3D', name: 'Three.js', group: 'Frontend & 3D', filterKey: 'Three.js', detail: 'HDR lighting, Reflector & scroll stages' },
  { code: 'Tw', name: 'Tailwind CSS', group: 'Frontend & 3D', filterKey: 'Tailwind', detail: 'Editorial & responsive design tokens' },
  { code: 'Py', name: 'Python', group: 'Backend & APIs', filterKey: 'Python', detail: 'APIs, ML pipelines & PDF/AST tooling' },
  { code: 'Fa', name: 'FastAPI', group: 'Backend & APIs', filterKey: 'FastAPI', detail: 'Async REST APIs, SQLModel & JWT auth' },
  { code: 'Dj', name: 'Django', group: 'Backend & APIs', filterKey: 'Django', detail: 'DRF, SimpleJWT & OpenAPI specs' },
  { code: 'Nd', name: 'Node / Express', group: 'Backend & APIs', filterKey: 'Node', detail: 'MERN backends, Razorpay & REST' },
  { code: 'Yv', name: 'YOLOv8 / CV', group: 'AI / Vision', filterKey: 'YOLOv8', detail: 'Real-time tracking, heatmaps & MediaPipe' },
  { code: 'Ml', name: 'scikit-learn / NLP', group: 'AI / Vision', filterKey: 'scikit-learn', detail: 'Adaptive engines & spaCy intent parsing' },
  { code: 'Fl', name: 'Flutter / Dart', group: 'Mobile & Data', filterKey: 'Flutter', detail: 'Riverpod, PDFium & native on-device TTS' },
  { code: 'Db', name: 'Mongo / SQL / Dexie', group: 'Mobile & Data', filterKey: 'MongoDB', detail: 'IndexedDB offline sync, Postgres & Atlas' },
  { code: 'Dk', name: 'Docker / Nginx', group: 'Mobile & Data', filterKey: 'Docker', detail: 'Containerized full-stack deployments' },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'lustre',
    index: '01',
    title: 'LUSTRE — 3D DETAILING ATELIER',
    subtitle: 'REAL-TIME THREE.JS AUTOMOTIVE STUDIO & MATERIAL CHOREOGRAPHY',
    repoName: 'Lustre-3dDetailing',
    category: '3D & Motion',
    accentColor: '#E54531',
    surfaceMode: 'light',
    year: '2026',
    role: 'Creative Frontend & 3D Engineer',
    summary:
      'A responsive real-time 3D automotive detailing atelier built with React, TypeScript, Vite, and Three.js. Scroll-bound camera choreography glides around an obsidian sports car inside a charcoal cyclorama dome with planar mirror reflections and deterministic material sweeps.',
    architectureHighlights: [
      'Deterministic forward/reverse scroll choreography driving 360° camera orbits & screen-space framing',
      'Custom GLSL shaders (onBeforeCompile) on MeshPhysicalMaterial animating 3 finish sweeps (paint correction, 9H ceramic, satin)',
      'Draco-compressed glTF vehicle with procedural HDR lighting, planar reflections & live wrap configurator',
      '100% keyboard-navigable WCAG/ARIA accessible booking modal with reduced-motion support & WebGL fallbacks',
    ],
    metrics: [
      { label: 'RENDER ENGINE', value: 'THREE.JS + GLSL' },
      { label: 'SHADERS', value: '3 FINISH SWEEPS' },
      { label: 'ACCESSIBILITY', value: '100% WCAG/ARIA' },
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'WebGL', 'GLSL', 'Draco', 'Vite'],
    repoUrl: 'https://github.com/SaiYoshitha3125/Lustre-3dDetailing',
    visualType: 'lustre',
  },
  {
    id: 'interview-simulator',
    index: '02',
    title: 'ADAPTIVE INTERVIEW SIMULATOR',
    subtitle: 'FASTAPI + MONACO IDE + AST & ML ADAPTIVE ASSESSMENT ENGINE',
    repoName: 'Interview_simulator',
    category: 'AI & Vision',
    accentColor: '#D49B27',
    surfaceMode: 'dark',
    year: '2026',
    role: 'Full-Stack & ML Architect',
    summary:
      'A full-stack technical interview platform where every coding question adapts dynamically to the candidate’s prior answers. Combines a bundled offline Monaco IDE, isolated SQLite SQL execution, Python AST approach scoring, live mentor slot booking, and ReportLab PDF scorecards.',
    architectureHighlights: [
      'Adaptive question selection engine driven by candidate confidence & scikit-learn scoring',
      'Bundled offline Monaco Editor supporting DSA, Python, and live SQLite schema queries',
      'Multi-factor partial credit evaluating hidden tests, AST structure, and time/space efficiency',
      'Live admin console to tune engine parameters, role profiles, invites & mentor meetings',
    ],
    metrics: [
      { label: 'BACKEND', value: 'FASTAPI' },
      { label: 'IDE', value: 'MONACO' },
      { label: 'SCORING', value: 'AST + ML' },
    ],
    stack: ['Python', 'FastAPI', 'SQLModel', 'React', 'Monaco Editor', 'scikit-learn', 'Recharts', 'ReportLab'],
    repoUrl: 'https://github.com/SaiYoshitha3125/Interview_simulator',
    visualType: 'interview',
  },
  {
    id: 'retail-analytics',
    index: '03',
    title: 'INTELLIGENT RETAIL ANALYTICS',
    subtitle: 'YOLOV8 COMPUTER VISION + SORT TRACKING + SPACY NLP ENGINE',
    repoName: 'Intelligent-Retail-Analytics-System',
    category: 'AI & Vision',
    accentColor: '#1A8CFF',
    surfaceMode: 'dark',
    year: '2026',
    role: 'Computer Vision & Backend Engineer',
    summary:
      'Production-grade retail intelligence platform uniting YOLOv8n person detection, SORT multi-object tracking, Gaussian temporal-decay heatmaps, shelf fill-ratio monitoring, statistical crowd surge anomaly detection, and a plain-English spaCy NLP query interface.',
    architectureHighlights: [
      'Real-time YOLOv8n detection (30+ FPS GPU) paired with SORT IoU + Hungarian persistent tracking',
      'Gaussian + temporal-decay zone heatmaps, dwell kinematics & engagement scoring (0–100)',
      'Shelf edge-density stock monitoring, queue trend prediction & Telegram severity alerts',
      'FastAPI + Streamlit + MongoDB dashboard with automated PDF/Excel exports via fpdf2 & openpyxl',
    ],
    metrics: [
      { label: 'DETECTION', value: 'YOLOV8N' },
      { label: 'TRACKER', value: 'SORT' },
      { label: 'QUERY', value: 'SPACY NLP' },
    ],
    stack: ['Python', 'YOLOv8', 'OpenCV', 'spaCy', 'FastAPI', 'Streamlit', 'MongoDB', 'Plotly'],
    repoUrl: 'https://github.com/SaiYoshitha3125/Intelligent-Retail-Analytics-System',
    visualType: 'retail',
  },
  {
    id: 'medicare',
    index: '04',
    title: 'MEDICARE — TELEHEALTH & EHR',
    subtitle: 'FULL-STACK HOSPITAL MANAGEMENT, VIDEO CONSULT & E-PRESCRIPTIONS',
    repoName: 'Hospital-Management-System',
    category: 'Full-Stack',
    accentColor: '#E54531',
    surfaceMode: 'light',
    year: '2026',
    role: 'Full-Stack Engineer',
    summary:
      'A clinical telehealth and hospital management platform connecting patients, physicians, and staff with instant video consultations, structured Electronic Health Records (EHR), AI-guided symptom triage, appointment scheduling, and automated PDF e-prescriptions.',
    architectureHighlights: [
      'React 18 + TypeScript + Tailwind UI deployed live on Vercel with role-specific clinical views',
      'FastAPI + SQLAlchemy backend secured with JWT cryptography and bcrypt password hashing',
      'AI symptom triage routing minor ailments directly to Video Consultation (VC) slots',
      'Automated ReportLab digital e-prescription generation & patient EHR timeline',
    ],
    metrics: [
      { label: 'FRONTEND', value: 'REACT + TS' },
      { label: 'API', value: 'FASTAPI' },
      { label: 'STATUS', value: 'LIVE VERCEL' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'ReportLab'],
    repoUrl: 'https://github.com/SaiYoshitha3125/Hospital-Management-System',
    liveUrl: 'https://hospitalmanagementsystem-theta.vercel.app',
    visualType: 'medicare',
  },
  {
    id: 'speakify',
    index: '05',
    title: 'SPEAKIFY — PDF-TO-SPEECH',
    subtitle: 'FLUTTER MOBILE AUDIOBOOK ENGINE WITH LAZY PDFIUM EXTRACTION',
    repoName: 'Speakify',
    category: 'Mobile & PWA',
    accentColor: '#A855F7',
    surfaceMode: 'dark',
    year: '2026',
    role: 'Mobile Engineer (Flutter / Android)',
    summary:
      'An Android-first, iOS-ready Flutter mobile app that transforms 300+ page PDFs into a synchronized spoken reading experience using lazy page-by-page PDFium extraction, a bounded 3-page LRU cache, background foreground-service playback, and tap-any-sentence highlighting.',
    architectureHighlights: [
      'Lazy PDF loading via pdfrx (PDFium) with bounded 3-page LRU cache for low memory footprint',
      'Android mediaPlayback foreground service with lock-screen, Bluetooth & audio-focus handling',
      'Word & sentence-level highlighting synced to native on-device TTS callbacks (0.5x–3.0x)',
      'Accepts PDFs via Android SAF, ACTION_VIEW, and Share sheets from WhatsApp, Gmail & Drive',
    ],
    metrics: [
      { label: 'FRAMEWORK', value: 'FLUTTER' },
      { label: 'STATE', value: 'RIVERPOD' },
      { label: 'MEMORY', value: '3-PG LRU' },
    ],
    stack: ['Flutter', 'Dart', 'Riverpod', 'PDFium', 'Native TTS'],
    repoUrl: 'https://github.com/SaiYoshitha3125/Speakify',
    visualType: 'speakify',
  },
  {
    id: 'campushire',
    index: '06',
    title: 'CAMPUSHIRE — RECRUITMENT OS',
    subtitle: 'DJANGO REST + PYMUPDF RESUME PARSER + EXPLAINABLE MATCHING',
    repoName: 'CampusHiringMangement-',
    category: 'Full-Stack',
    accentColor: '#10B981',
    surfaceMode: 'dark',
    year: '2026',
    role: 'Full-Stack Engineer',
    summary:
      'A three-sided campus placement platform connecting Students, Corporate Recruiters, and Placement Cell Admins through automated eligibility screening, PyMuPDF resume parsing, explainable skill-matching scores, and live placement analytics.',
    architectureHighlights: [
      'Django 5 + DRF backend with SimpleJWT access/refresh auth and drf-spectacular OpenAPI docs',
      'Automated PDF resume text & skill extraction powered by PyMuPDF (fitz)',
      'Explainable candidate-to-drive skill matching & eligibility gatekeeper rules',
      'React + Vite + Recharts analytics dashboard deployed live on Vercel',
    ],
    metrics: [
      { label: 'BACKEND', value: 'DJANGO 5' },
      { label: 'PARSER', value: 'PYMUPDF' },
      { label: 'STATUS', value: 'LIVE VERCEL' },
    ],
    stack: ['Django', 'Python', 'React', 'Vite', 'Tailwind CSS', 'Recharts', 'PostgreSQL'],
    repoUrl: 'https://github.com/SaiYoshitha3125/CampusHiringMangement-',
    liveUrl: 'https://frontend-six-swart-66.vercel.app',
    visualType: 'campushire',
  },
  {
    id: 'ticket-engine',
    index: '07',
    title: 'HIGH-CONCURRENCY TICKET ENGINE',
    subtitle: 'NEXT.JS + FASTIFY + REDIS LUA + POSTGRESQL SEAT RESERVATION',
    repoName: 'EventTicketBookingPlatform',
    category: 'Full-Stack',
    accentColor: '#E54531',
    surfaceMode: 'light',
    year: '2026',
    role: 'Distributed Systems & Full-Stack Engineer',
    summary:
      'Production-grade event ticketing and seat reservation engine engineered for 10,000+ concurrent buyers with zero double-bookings, race conditions, or seat-hoarding. Features a Virtual Waiting Room, interactive zoom/pan SVG venue map with SSE real-time seat sync, and Stripe webhook fulfillment.',
    architectureHighlights: [
      'Two-layer atomic seat locking: Redis Lua (SET NX EX) + PostgreSQL REPEATABLE READ (FOR UPDATE) & PgBouncer pooling',
      'Redis ZSET Virtual Waiting Room with SSE queue promotion, HMAC-signed HttpOnly Admission Tokens & sliding-window rate limiting',
      '5-second SKIP LOCKED reaper reclaiming expired holds and broadcasting updates via Redis Pub/Sub',
      'Idempotent Stripe webhooks, signed QR passes, Prometheus telemetry & 1,000-VU k6 flash-sale test (100% pass, 0% errors)',
    ],
    metrics: [
      { label: 'FLASH SALE', value: '1,000 VU · 0% ERR' },
      { label: 'LOCKING', value: 'REDIS + PG16' },
      { label: 'TELEMETRY', value: 'PROMETHEUS + SSE' },
    ],
    stack: ['Next.js', 'TypeScript', 'Fastify', 'Redis', 'PostgreSQL', 'PgBouncer', 'Stripe', 'Prometheus', 'Docker', 'k6'],
    repoUrl: 'https://github.com/SaiYoshitha3125/EventTicketBookingPlatform',
    visualType: 'ticketing',
  },
];

export const ALL_REPOSITORIES: RepoItem[] = [
  {
    name: 'EventTicketBookingPlatform',
    title: 'High-Concurrency Event Ticketing Engine',
    category: 'Full-Stack',
    language: 'TypeScript',
    stack: ['Next.js', 'TypeScript', 'Fastify', 'Redis', 'PostgreSQL', 'Docker', 'Stripe', 'k6'],
    description: 'Event ticketing & seat reservation platform built for 10,000+ concurrent buyers with Virtual Waiting Room, SSE SVG venue map & Stripe checkout.',
    highlights: 'Redis Lua + PG16 FOR UPDATE two-layer locking, 5s reaper & k6 load tests.',
    repoUrl: 'https://github.com/SaiYoshitha3125/EventTicketBookingPlatform',
    updatedAt: 'Dec 2026',
    featuredIndex: '07',
  },
  {
    name: 'Lustre-3dDetailing',
    title: 'Lustre 3D Detailing Atelier',
    category: '3D & Motion',
    language: 'TypeScript',
    stack: ['React', 'TypeScript', 'Three.js', 'Vite'],
    description: 'Real-time 3D automotive detailing studio with scroll-led camera choreography, HDR reflections & wrap studio.',
    highlights: 'Planar Reflector floor, 4-stage material sweep & cyclorama dome.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Lustre-3dDetailing',
    updatedAt: 'Dec 2026',
    featuredIndex: '01',
  },
  {
    name: 'Interview_simulator',
    title: 'Adaptive Technical Interview Simulator',
    category: 'AI & Vision',
    language: 'Python',
    stack: ['FastAPI', 'Python', 'React', 'Monaco Editor', 'scikit-learn', 'SQLModel'],
    description: 'Full-stack adaptive coding assessment platform with offline Monaco IDE, AST scoring & mentor booking.',
    highlights: 'Hidden test runner, real SQLite SQL execution & ReportLab PDF reports.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Interview_simulator',
    updatedAt: 'Dec 2026',
    featuredIndex: '02',
  },
  {
    name: 'Intelligent-Retail-Analytics-System',
    title: 'Intelligent Retail Analytics System',
    category: 'AI & Vision',
    language: 'Python',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'spaCy', 'FastAPI', 'Streamlit', 'MongoDB'],
    description: 'Real-time retail computer vision + NLP platform with heatmaps, queue tracking, shelf monitoring & Telegram alerts.',
    highlights: '30+ FPS YOLOv8n + SORT tracker + Gaussian decay zone analytics.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Intelligent-Retail-Analytics-System',
    updatedAt: 'Sep 2026',
    featuredIndex: '03',
  },
  {
    name: 'Hospital-Management-System',
    title: 'MediCare — Hospital & Telehealth',
    category: 'Full-Stack',
    language: 'TypeScript',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'ReportLab'],
    description: 'Telehealth & EHR platform with video consultations, AI symptom triage, appointment booking & e-prescriptions.',
    highlights: 'Deployed live on Vercel with JWT-authenticated FastAPI backend.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Hospital-Management-System',
    liveUrl: 'https://hospitalmanagementsystem-theta.vercel.app',
    updatedAt: 'Nov 2026',
    featuredIndex: '04',
  },
  {
    name: 'Speakify',
    title: 'Speakify — Mobile PDF-to-Speech',
    category: 'Mobile & PWA',
    language: 'Dart',
    stack: ['Flutter', 'Dart', 'Riverpod', 'PDFium', 'Native TTS'],
    description: 'Android/iOS PDF-to-speech reader with lazy PDFium extraction, background media service & synced highlighting.',
    highlights: 'Bounded 3-page LRU cache handles 300+ page PDFs smoothly.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Speakify',
    updatedAt: 'Dec 2026',
    featuredIndex: '05',
  },
  {
    name: 'CampusHiringMangement-',
    title: 'CampusHire — Placement Platform',
    category: 'Full-Stack',
    language: 'JavaScript',
    stack: ['Django', 'Python', 'React', 'Tailwind CSS', 'Recharts', 'PostgreSQL'],
    description: 'Campus recruitment platform for Students, Recruiters & Placement Cells with PyMuPDF resume parsing.',
    highlights: 'Explainable skill-matching engine deployed live on Vercel.',
    repoUrl: 'https://github.com/SaiYoshitha3125/CampusHiringMangement-',
    liveUrl: 'https://frontend-six-swart-66.vercel.app',
    updatedAt: 'Nov 2026',
    featuredIndex: '06',
  },
  {
    name: 'GetFit',
    title: 'GetFit — Gym & Protein Tracker PWA',
    category: 'Mobile & PWA',
    language: 'TypeScript',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'MediaPipe', 'Capacitor', 'IndexedDB'],
    description: 'Offline-first mobile PWA for daily protein tracking, EAN/UPC barcode scanning & 42-movement exercise library.',
    highlights: 'MediaPipe Tasks Vision pose integration + Capacitor Android build.',
    repoUrl: 'https://github.com/SaiYoshitha3125/GetFit',
    updatedAt: 'Dec 2026',
  },
  {
    name: 'LumaRoom',
    title: 'LumaRoom — Local-First Photo Studio',
    category: 'Mobile & PWA',
    language: 'TypeScript',
    stack: ['React', 'TypeScript', 'Zustand', 'Dexie', 'Radix UI', 'Capacitor'],
    description: 'Dark-mode local-first photo studio PWA with EXIF metadata parsing, non-destructive sliders & Android share.',
    highlights: 'Verified with Vitest, fake-indexeddb & Playwright E2E tests.',
    repoUrl: 'https://github.com/SaiYoshitha3125/LumaRoom',
    updatedAt: 'Dec 2026',
  },
  {
    name: 'NudgeList',
    title: 'NudgeList — Anti-Procrastination PWA',
    category: 'Mobile & PWA',
    language: 'TypeScript',
    stack: ['React', 'TypeScript', 'Dexie', 'Tailwind CSS', 'Capacitor', 'Vitest'],
    description: '100% offline to-do & reminder PWA with smart snooze caps, 14-day task decay reviews & chrono-node NLP dates.',
    highlights: 'Custom Workbox Service Worker with notification action handlers.',
    repoUrl: 'https://github.com/SaiYoshitha3125/NudgeList',
    updatedAt: 'Dec 2026',
  },
  {
    name: 'DockerNGO',
    title: 'Orbosis Global — Dockerized NGO Platform',
    category: 'Full-Stack',
    language: 'JavaScript',
    stack: ['React', 'Node', 'Express', 'MongoDB', 'Docker', 'Recharts'],
    description: 'Containerized MERN stack women-empowerment NGO platform built for Orbosis Global with Nginx & Render.',
    highlights: 'Separate frontend Nginx & Node.js backend Docker images.',
    repoUrl: 'https://github.com/SaiYoshitha3125/DockerNGO',
    liveUrl: 'https://ngo-backend-g3vs.onrender.com',
    updatedAt: 'May 2026',
  },
  {
    name: 'AgriSecure',
    title: 'AgriSecure — Contract Farming Platform',
    category: 'Full-Stack',
    language: 'JavaScript',
    stack: ['React', 'Node', 'Express', 'MongoDB', 'Tailwind CSS', 'Razorpay'],
    description: 'Assured contract farming web app connecting farmers and buyers for fixed-price crop contracts.',
    highlights: 'Role-based farmer/buyer dashboards, contract lifecycle & Razorpay.',
    repoUrl: 'https://github.com/SaiYoshitha3125/AgriSecure',
    updatedAt: 'Feb 2026',
    stars: 1,
  },
  {
    name: 'FacultyUp',
    title: 'FacultyUp — LPU Performance Platform',
    category: 'Full-Stack',
    language: 'PHP / React',
    stack: ['Laravel 11', 'React', 'MongoDB', 'Recharts'],
    description: 'LPU major project for faculty capacity building, performance radar analytics & multi-criteria student feedback.',
    highlights: 'Laravel 11 JWT API + MongoDB 7.x + Recharts analytics.',
    repoUrl: 'https://github.com/SaiYoshitha3125/FacultyUp',
    updatedAt: 'May 2026',
    isFork: true,
  },
  {
    name: 'Personal-Portfolio-website',
    title: 'Kinetic Motion Portfolio v1',
    category: '3D & Motion',
    language: 'JavaScript',
    stack: ['React', 'Framer Motion', 'Lenis', 'Tailwind CSS'],
    description: 'Previous interactive personal portfolio with scroll-linked journey track and morphing portrait animations.',
    highlights: 'Smooth Lenis scrolling & custom Framer Motion choreography.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Personal-Portfolio-website',
    liveUrl: 'https://personal-portfolio-website-chi-eight.vercel.app',
    updatedAt: 'Mar 2026',
  },
  {
    name: 'GradLens',
    title: 'GradLens — AI Skill Gap Mapper',
    category: 'AI & Vision',
    language: 'Concept',
    stack: ['Python', 'AI / NLP'],
    description: 'AI-powered resume skill-gap mapper initiative focused on career readiness benchmarking.',
    highlights: 'Resume parsing & competency gap mapping concept.',
    repoUrl: 'https://github.com/SaiYoshitha3125/GradLens',
    updatedAt: 'May 2026',
  },
  {
    name: 'Podcast-Recommendation-ChatBot',
    title: 'Podcast Recommendation ChatBot',
    category: 'AI & Vision',
    language: 'Python',
    stack: ['Python', 'Flask', 'JavaScript'],
    description: 'Conversational podcast discovery chatbot built with Flask, Gunicorn, HTML/CSS/JS and curated JSON datasets.',
    highlights: 'Deployed live on Render.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Podcast-Recommendation-ChatBot',
    liveUrl: 'https://podcast-recommendation-chatbot.onrender.com',
    updatedAt: 'Feb 2026',
    isFork: true,
    stars: 1,
  },
  {
    name: 'CryBug',
    title: 'CryBug — Bug Tracking & Task System',
    category: 'Full-Stack',
    language: 'PHP / HTML',
    stack: ['PHP', 'MySQL', 'Tailwind CSS'],
    description: 'Enterprise-style bug tracking and team task management system with role-based workflows.',
    highlights: 'Companion Cry-Bug UI build included across repositories.',
    repoUrl: 'https://github.com/SaiYoshitha3125/CryBug',
    updatedAt: 'Feb 2026',
    isFork: true,
    stars: 1,
  },
  {
    name: 'NgoPlatform',
    title: 'NGO Platform (MERN Base)',
    category: 'Full-Stack',
    language: 'JavaScript',
    stack: ['React', 'Node', 'Express', 'MongoDB', 'Recharts'],
    description: 'Full-stack NGO management web application serving as the MERN foundation prior to Dockerization.',
    highlights: 'JWT auth, donor/volunteer analytics & Recharts dashboards.',
    repoUrl: 'https://github.com/SaiYoshitha3125/NgoPlatform',
    updatedAt: 'Feb 2026',
    stars: 1,
  },
  {
    name: 'Cry-Bug',
    title: 'Cry-Bug Frontend Build',
    category: 'Foundations',
    language: 'HTML',
    stack: ['HTML', 'Tailwind CSS'],
    description: 'Tailwind CSS frontend build for the CryBug bug tracking and task management system.',
    highlights: 'Responsive issue tracking interface.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Cry-Bug',
    updatedAt: 'Feb 2026',
    stars: 1,
  },
  {
    name: 'team-35-yoshitha-28-ashwani',
    title: 'Team 35 Collaborative React App',
    category: 'Foundations',
    language: 'JavaScript',
    stack: ['React', 'Redux Toolkit', 'React Router'],
    description: 'Collaborative React + Redux Toolkit frontend project built with React Router and Vite.',
    highlights: 'Centralized Redux Toolkit state architecture.',
    repoUrl: 'https://github.com/SaiYoshitha3125/team-35-yoshitha-28-ashwani',
    updatedAt: 'Apr 2026',
  },
  {
    name: 'Assignment-2',
    title: 'React To-Do Application',
    category: 'Foundations',
    language: 'JavaScript',
    stack: ['React', 'Vite'],
    description: 'Interactive To-Do list web app built with React 19 and React Compiler.',
    highlights: 'Clean component state & Vite HMR.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Assignment-2',
    updatedAt: 'Feb 2026',
  },
  {
    name: 'Assignment-1',
    title: 'Web Fundamentals Starter',
    category: 'Foundations',
    language: 'HTML',
    stack: ['HTML', 'CSS'],
    description: 'Foundational semantic HTML & CSS layout exercise.',
    highlights: 'Clean semantic markup.',
    repoUrl: 'https://github.com/SaiYoshitha3125/Assignment-1',
    updatedAt: 'Feb 2026',
  },
  {
    name: 'SaiYoshitha3125',
    title: 'GitHub Profile Architecture',
    category: 'Foundations',
    language: 'Markdown',
    stack: ['GitHub Actions', 'Markdown'],
    description: 'Dynamic GitHub profile README featuring technology arsenal, automated contribution snake & live stats.',
    highlights: 'Automated contribution graph workflow.',
    repoUrl: 'https://github.com/SaiYoshitha3125/SaiYoshitha3125',
    updatedAt: 'Mar 2026',
  },
];
