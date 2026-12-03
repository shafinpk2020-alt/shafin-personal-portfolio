export const PROFILE = {
  brandLogo: 'SHAFIN.PK',
  fusionBanner: 'OBSIDIAN CYBER // 3D DIGITAL UNIVERSE',
  greeting: 'SYSTEM_ONLINE //',
  heroHeading: 'MOHAMMED SHAFIN PK',
  name: 'MOHAMMED SHAFIN PK',
  displayName: 'Mohammed Shafin PK',
  professionalTitle: 'Cybersecurity Enthusiast | Full Stack Developer',
  role: 'Cybersecurity Enthusiast | Full Stack Developer | BCA Student (Grad: April 2027)',
  headline: 'Building Secure Digital Experiences & Modern Web Applications.',
  heroDescription:
    'Building secure digital experiences and modern web applications through technology, creativity, and security-focused development.',
  availability: 'Seeking Entry-Level & Internship Opportunities',
  footerIdentity: 'Cybersecurity Enthusiast | Full Stack Developer',
  footerTagline: 'Software Development • Cybersecurity • IT Support',
  educationSummary: {
    name: 'Mohammed Shafin PK',
    education: 'Bachelor of Computer Applications (BCA) – Currently Pursuing',
    college: 'MES Kalladi College Mannarkkad (Autonomous)',
    location: 'Perinthalmanna, Kerala, India',
    expectedGraduation: 'April 2027',
    currentSGPA: '7.5665',
  },
  contact: {
    name: 'Mohammed Shafin PK',
    location: 'Perinthalmanna, Kerala, India',
    email: 'mhdshafin.professional@gmail.com',
    phone: '+91 8921645352',
    phoneHref: 'tel:+918921645352',
    whatsapp: 'https://wa.me/918921645352',
    linkedin: 'https://linkedin.com/in/mohammed-shafin-pk-206096371',
    github: 'https://github.com/shafinpk2020-alt',
  },
  resumeFile: '/Mohammed_Shafin_PK_Resume.pdf',
  resumeFileName: 'Mohammed_Shafin_PK_Resume.pdf',
};

/**
 * Reusable Multiple CV / Resume Library
 * To add a new CV PDF:
 * 1. Place the .pdf file inside `public/` (e.g. `public/Mohammed_Shafin_PK_Cybersecurity_CV.pdf`).
 * 2. Set `available: true`, `fileUrl: '/Your_File.pdf'`, and `fileName: 'Your_File.pdf'`.
 */
export const RESUME_LIBRARY = [
  {
    id: 'general-professional-cv',
    title: 'General Professional CV',
    badge: 'Primary Verified PDF',
    accent: 'sec',
    description:
      'Complete verified resume covering BCA academics (MES Kalladi College), Full Stack projects, BlueWatch Mini-SOC, AI/ML internship (~120h), and 7 certifications.',
    fileUrl: '/Mohammed_Shafin_PK_Resume.pdf',
    fileName: 'Mohammed_Shafin_PK_Resume.pdf',
    meta: 'PDF • Ready to Preview & Download',
    available: true,
  },
  {
    id: 'fullstack-developer-cv',
    title: 'Full Stack Developer Resume',
    badge: 'Role Slot • Ready for PDF',
    accent: 'dev',
    description:
      'Dedicated slot for a Full Stack-focused CV highlighting Node.js, Express.js, SQLite, React, PHP, MySQL, and the College Placement Management Portal.',
    fileUrl: null,
    fileName: null,
    meta: 'Add PDF to public/ to enable',
    available: false,
  },
  {
    id: 'cybersecurity-cv',
    title: 'Cybersecurity Resume',
    badge: 'Role Slot • Ready for PDF',
    accent: 'hybrid',
    description:
      'Dedicated slot for a Security-focused CV highlighting BlueWatch Mini-SOC, Blue Team Fundamentals (BTF), Information Security, and Google Cybersecurity.',
    fileUrl: null,
    fileName: null,
    meta: 'Add PDF to public/ to enable',
    available: false,
  },
];

export const PORTFOLIO_STATS = [
  { id: 'projects', value: '04', label: 'Verified Projects', detail: 'Full Stack, SOC & AI/ML' },
  { id: 'certs', value: '07', label: 'Certifications', detail: 'Google, Meta, CWL, Saylor' },
  { id: 'hours', value: '120h', label: 'Internship Work', detail: 'AI Yoga Pose Detection' },
  { id: 'sgpa', value: '7.57', label: 'Current BCA SGPA', detail: 'Actual: 7.5665 (Apr 2027)' },
];

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT ME',
  heading: 'Turning Ideas Into Secure Solutions',
  highlights: [
    'BCA Student',
    'Full Stack Development',
    'Cybersecurity',
    'Web Application Development',
    'Continuous Learning',
  ],
  paragraphs: [
    'I am a Bachelor of Computer Applications (BCA) student at MES Kalladi College Mannarkkad (Autonomous) (expected graduation April 2027) seeking entry-level and internship opportunities in software development, cybersecurity, and IT support.',
    'I build practical web applications using Node.js, Express.js, SQLite, React, HTML5, CSS3, and JavaScript—including the College Placement Management Portal and BlueWatch, a mini SOC login-monitoring system—alongside experience in Python, PHP, and MySQL.',
    'Certified in Google Cybersecurity, Certified Blue Team Fundamentals (BTF), Information Security, and Meta Web Development, I combine software engineering with defensive security awareness.',
  ],
};

export const HERO_IDENTITY_CARDS = [
  {
    id: 'cybersecurity',
    title: 'CYBERSECURITY & BLUE TEAM',
    accent: 'sec',
    description:
      'Applying information security fundamentals, Blue Team defense, login log analysis, and foundational SOC event monitoring.',
    tags: ['Blue Team Fundamentals', 'SOC Monitoring', 'Login Log Analysis'],
  },
  {
    id: 'fullstack',
    title: 'FULL STACK DEVELOPMENT',
    accent: 'dev',
    description:
      'Building multi-module web applications with Node.js, Express.js, React, SQLite, HTML5, CSS3, JavaScript, Python, PHP, and MySQL.',
    tags: ['Node.js & Express.js', 'React & JavaScript', 'SQLite & MySQL'],
  },
];

export const TECH_UNIVERSE_MODELS = [
  {
    id: 'python',
    name: 'Python',
    cluster: 'programming',
    clusterLabel: 'Programming',
    status: 'Applied in Projects',
    accent: '#3776AB',
    secondaryAccent: '#FFD43B',
    summary:
      'Used in AI-Based Yoga Pose Detection (~120h internship) and automated Web Scraping workflows, backed by Udemy Python Mastery certification.',
    usedIn: ['AI-Based Yoga Pose Detection', 'Python Web Scraping Project'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    cluster: 'programming',
    clusterLabel: 'Programming',
    status: 'Applied in Projects',
    accent: '#F7DF1E',
    secondaryAccent: '#00FF88',
    summary:
      'Core language powering interactive frontend interfaces and Node.js/Express.js server backends across full stack and security monitoring apps.',
    usedIn: ['BlueWatch Mini-SOC', 'College Placement Portal', 'Portfolio 3D UI'],
  },
  {
    id: 'react',
    name: 'React',
    cluster: 'frontend',
    clusterLabel: 'Frontend',
    status: 'Applied in Projects',
    accent: '#00FF88',
    secondaryAccent: '#61DAFB',
    summary:
      'Component-driven UI library powering this interactive 3D portfolio, with Meta Front-End & Full-Stack Developer coursework.',
    usedIn: ['3D Portfolio Interface', 'Meta Front-End Certificate'],
  },
  {
    id: 'html5',
    name: 'HTML5',
    cluster: 'frontend',
    clusterLabel: 'Frontend',
    status: 'Applied in Projects',
    accent: '#E34F26',
    secondaryAccent: '#00FF88',
    summary:
      'Semantic markup foundation used for structured web portals, accessible navigation, and monitoring dashboards.',
    usedIn: ['College Placement Portal', 'BlueWatch Mini-SOC'],
  },
  {
    id: 'css3',
    name: 'CSS3',
    cluster: 'frontend',
    clusterLabel: 'Frontend',
    status: 'Applied in Projects',
    accent: '#264DE4',
    secondaryAccent: '#00FF88',
    summary:
      'Modern responsive layout engineering with Grid, Flexbox, glassmorphism, and 3D CSS perspective transforms.',
    usedIn: ['College Placement Portal', 'BlueWatch Mini-SOC', 'Obsidian Cyber UI'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    cluster: 'backend',
    clusterLabel: 'Backend',
    status: 'Applied in Projects',
    accent: '#5FA04E',
    secondaryAccent: '#00FF88',
    summary:
      'JavaScript server runtime used to build backend services, SQLite database APIs, and security event logging pipelines.',
    usedIn: ['BlueWatch Mini-SOC', 'College Placement Portal', 'Portfolio API'],
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    cluster: 'backend',
    clusterLabel: 'Backend',
    status: 'Applied in Projects',
    accent: '#C4D1C8',
    secondaryAccent: '#00FF88',
    summary:
      'Lightweight web framework handling routing, input validation, rate limiting, and API endpoints across full stack projects.',
    usedIn: ['BlueWatch Mini-SOC', 'College Placement Portal', 'Portfolio API'],
  },
  {
    id: 'php',
    name: 'PHP',
    cluster: 'backend',
    clusterLabel: 'Backend',
    status: 'Foundational & Coursework',
    accent: '#777BB4',
    secondaryAccent: '#00C978',
    summary:
      'Server-side web scripting language studied alongside XAMPP and MySQL for traditional LAMP/WAMP web applications.',
    usedIn: ['Academic Web Stack', 'XAMPP / MySQL'],
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    cluster: 'databases',
    clusterLabel: 'Databases',
    status: 'Applied in Projects',
    accent: '#00FF88',
    secondaryAccent: '#C4D1C8',
    summary:
      'Embedded relational SQL database storing placement portal records, login telemetry logs in BlueWatch, and local contact inquiries.',
    usedIn: ['BlueWatch Mini-SOC', 'College Placement Portal'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    cluster: 'databases',
    clusterLabel: 'Databases',
    status: 'Foundational & Coursework',
    accent: '#00C978',
    secondaryAccent: '#F29111',
    summary:
      'Relational database management system practiced with phpMyAdmin and XAMPP for structured query design.',
    usedIn: ['Database Coursework', 'phpMyAdmin'],
  },
  {
    id: 'github',
    name: 'Git & GitHub',
    cluster: 'tools',
    clusterLabel: 'Dev Tools',
    status: 'Applied in Projects',
    accent: '#F5FFF8',
    secondaryAccent: '#00FF88',
    summary:
      'Version control and repository collaboration workflow used for tracking commits, branching, and live Vercel deployments.',
    usedIn: ['All Portfolio & Academic Repos'],
  },
  {
    id: 'bluewatch',
    name: 'SOC Monitoring',
    cluster: 'cybersecurity',
    clusterLabel: 'Cybersecurity',
    status: 'Applied in Projects',
    accent: '#00FF88',
    secondaryAccent: '#A3FF12',
    summary:
      'Defensive security event tracking, login log analysis, and Blue Team fundamentals demonstrated in BlueWatch and CWL BTF.',
    usedIn: ['BlueWatch Mini-SOC', 'Certified Blue Team Fundamentals'],
  },
  {
    id: 'linux',
    name: 'Linux',
    cluster: 'cybersecurity',
    clusterLabel: 'Cybersecurity',
    status: 'Lab / Learning Exploration',
    accent: '#A3FF12',
    secondaryAccent: '#C4D1C8',
    summary:
      'Command-line environment and security distributions explored in coursework labs for permissions, log inspection, and tooling.',
    usedIn: ['Security Coursework Labs'],
  },
];

export const CYBER_RADAR_CATEGORIES = [
  {
    id: 'network-security',
    label: 'Network Security',
    angleDeg: 30,
    radius: 0.76,
    status: 'Coursework & Lab Exploration',
    focus: 'TCP/IP traffic concepts, port/service visibility (Nmap, Wireshark labs), and Google Cybersecurity coursework.',
  },
  {
    id: 'web-security',
    label: 'Web Security',
    angleDeg: 90,
    radius: 0.82,
    status: 'Applied & Coursework',
    focus: 'Input validation, rate limiting, security headers in Express.js, plus Burp Suite & OWASP ZAP lab exploration.',
  },
  {
    id: 'ethical-hacking',
    label: 'Ethical Hacking',
    angleDeg: 150,
    radius: 0.68,
    status: 'Lab / Learning Exploration',
    focus: 'Conceptual security assessment workflows explored in Kali Linux and Metasploit learning labs.',
  },
  {
    id: 'security-monitoring',
    label: 'Security Monitoring',
    angleDeg: 210,
    radius: 0.88,
    status: 'Applied in Projects',
    focus: 'BlueWatch Mini-SOC login event tracking, suspicious login review, SQLite audit logs, and CWL Blue Team Fundamentals.',
  },
  {
    id: 'linux',
    label: 'Linux',
    angleDeg: 270,
    radius: 0.72,
    status: 'Lab / Learning Exploration',
    focus: 'Linux terminal command-line navigation, file permissions, process checks, and log file analysis in labs.',
  },
  {
    id: 'programming',
    label: 'Programming',
    angleDeg: 330,
    radius: 0.86,
    status: 'Applied in Projects',
    focus: 'Python automation & AI coursework, JavaScript/Node.js backends, and security-conscious application logic.',
  },
];

export const SECURITY_ECOSYSTEM = [
  {
    id: 'kali-linux',
    name: 'Kali Linux',
    code: 'ENV-01',
    status: 'Lab / Learning Exploration',
    category: 'Security Environment',
    description:
      'Debian-based security distribution explored in learning labs for understanding defensive assessment workflows and system tooling.',
  },
  {
    id: 'nmap',
    name: 'Nmap',
    code: 'NET-02',
    status: 'Lab / Learning Exploration',
    category: 'Network Discovery',
    description:
      'Network scanner explored during cybersecurity coursework to study port states, service enumeration, and host visibility.',
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    code: 'PKT-03',
    status: 'Lab / Learning Exploration',
    category: 'Packet Analysis',
    description:
      'Packet capture analyzer studied in labs to inspect TCP/IP traffic, HTTP requests, and network protocol behavior.',
  },
  {
    id: 'burp-suite',
    name: 'Burp Suite',
    code: 'WEB-04',
    status: 'Lab / Learning Exploration',
    category: 'Web Security',
    description:
      'HTTP intercepting proxy explored to understand request/response inspection and common web application security controls.',
  },
  {
    id: 'metasploit',
    name: 'Metasploit',
    code: 'LAB-05',
    status: 'Lab / Learning Exploration',
    category: 'Vulnerability Study',
    description:
      'Security testing framework studied conceptually in controlled lab environments to understand vulnerability mechanics and patching.',
  },
  {
    id: 'owasp-zap',
    name: 'OWASP ZAP',
    code: 'APP-06',
    status: 'Lab / Learning Exploration',
    category: 'AppSec Testing',
    description:
      'Open-source web scanner explored to learn about automated OWASP Top 10 checks and secure web development practices.',
  },
  {
    id: 'linux-terminal',
    name: 'Linux Terminal',
    code: 'CLI-07',
    status: 'Lab / Learning Exploration',
    category: 'System Operations',
    description:
      'Command-line shell practiced in security coursework for file permissions, log inspection, process checks, and scripting.',
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    code: 'SCM-08',
    status: 'Verified Project Tool',
    category: 'Source Control',
    description:
      'Used directly across academic and personal projects for version control, branching, code history, and repository management.',
  },
];

export const FULLSTACK_ARCHITECTURE = [
  {
    step: '01',
    layer: 'Frontend',
    title: 'Client Interface Layer',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap'],
    description: 'Accessible, responsive browser UIs and interactive monitoring views built for clarity and speed.',
  },
  {
    step: '02',
    layer: 'Backend',
    title: 'Application & API Server',
    tech: ['Node.js', 'Express.js', 'PHP'],
    description: 'Structured REST routes, request validation, rate limiting, and server-side workflow logic.',
  },
  {
    step: '03',
    layer: 'Database',
    title: 'Structured Data Persistence',
    tech: ['SQLite', 'MySQL'],
    description: 'Centralized relational tables for user accounts, placement records, and BlueWatch login event logs.',
  },
  {
    step: '04',
    layer: 'Application',
    title: 'Deployed Secure Solutions',
    tech: ['Placement Portal', 'BlueWatch Mini-SOC'],
    description: 'End-to-end working software connecting clean user experiences with security-conscious monitoring.',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    name: 'Frontend',
    accent: 'sec',
    description: 'Responsive interfaces and interactive client-side architecture.',
    items: [
      { name: 'HTML5', origin: 'project', summary: 'Semantic structure for web portals and dashboards.' },
      { name: 'CSS3', origin: 'project', summary: 'Responsive Grid/Flexbox layouts and 3D glassmorphism.' },
      { name: 'JavaScript', origin: 'project', summary: 'Client interactivity, DOM state, and validation.' },
      { name: 'React', origin: 'project', summary: 'Component-based 3D portfolio architecture.' },
      { name: 'Bootstrap', origin: 'known', summary: 'Responsive grid & UI utility framework.' },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    accent: 'dev',
    description: 'Server-side APIs, modular routing, and backend workflow logic.',
    items: [
      { name: 'Node.js', origin: 'project', summary: 'Server runtime for Placement Portal & BlueWatch.' },
      { name: 'Express.js', origin: 'project', summary: 'REST APIs, security headers, and validation middleware.' },
      { name: 'PHP', origin: 'known', summary: 'Server-side scripting studied with XAMPP/MySQL.' },
    ],
  },
  {
    id: 'programming',
    name: 'Programming',
    accent: 'hybrid',
    description: 'Core languages applied across web apps, automation, and AI coursework.',
    items: [
      { name: 'Python', origin: 'project', summary: 'AI/ML Yoga Pose internship & web scraping scripts.' },
      { name: 'JavaScript', origin: 'project', summary: 'Full stack language across client and Node.js server.' },
      { name: 'PHP', origin: 'known', summary: 'Dynamic backend web fundamentals.' },
    ],
  },
  {
    id: 'databases',
    name: 'Databases',
    accent: 'dev',
    description: 'Relational data modeling and centralized storage management.',
    items: [
      { name: 'SQLite', origin: 'project', summary: 'Embedded SQL store in BlueWatch, Placement Portal & API.' },
      { name: 'MySQL', origin: 'known', summary: 'Relational database design with phpMyAdmin.' },
    ],
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    accent: 'sec',
    description: 'Verified defensive concepts and monitoring skills from profile & coursework.',
    items: [
      { name: 'Blue Team Fundamentals', origin: 'known', summary: 'Certified by Cyberwarfare Labs (BTF).' },
      { name: 'Information Security Fundamentals', origin: 'known', summary: 'CS406 Saylor University & Google Cybersecurity.' },
      { name: 'Security Monitoring Concepts', origin: 'project', summary: 'Applied in BlueWatch Mini-SOC dashboard.' },
      { name: 'Login Log Analysis Fundamentals', origin: 'project', summary: 'Tracking & reviewing auth events in SQLite.' },
      { name: 'Basic SOC Operations', origin: 'project', summary: 'Foundational event triage and alert workflow.' },
      { name: 'Security Event Monitoring Concepts', origin: 'project', summary: 'Structured logging for web applications.' },
    ],
  },
  {
    id: 'other',
    name: 'Other',
    accent: 'hybrid',
    description: 'Development tooling, workflow utilities, and AI/scraping exposure.',
    items: [
      { name: 'Git', origin: 'project', summary: 'Local commit history and branching workflows.' },
      { name: 'GitHub', origin: 'project', summary: 'Remote repository hosting and Vercel CI integration.' },
      { name: 'Visual Studio Code', origin: 'project', summary: 'Primary code editor and debugging environment.' },
      { name: 'XAMPP', origin: 'known', summary: 'Local Apache/MySQL/PHP development stack.' },
      { name: 'phpMyAdmin', origin: 'known', summary: 'Web administration interface for MySQL.' },
      { name: 'Web Scraping', origin: 'project', summary: 'Automated webpage data extraction in Python.' },
      { name: 'AI & ML Fundamentals', origin: 'project', summary: 'Explored in ~120h Yoga Pose Detection internship.' },
    ],
  },
];

export const SKILL_DOMAINS = {
  development: {
    id: 'development',
    categories: SKILL_CATEGORIES.filter((c) => c.id !== 'cybersecurity'),
  },
  cybersecurity: {
    id: 'cybersecurity',
    categories: SKILL_CATEGORIES.filter((c) => c.id === 'cybersecurity'),
  },
};

export const PROJECTS = [
  {
    id: 'bluewatch-soc',
    code: 'PROJECT 01',
    title: 'BlueWatch – Mini SOC Monitoring System',
    category: 'Cybersecurity Project',
    domain: 'sec',
    status: 'Security Monitoring',
    description:
      'Developed a beginner-friendly Security Operations Center (SOC) monitoring project to track website login activity and security-related events.',
    objective:
      'Track website login activity and security-related events through a web-based monitoring interface backed by Node.js, Express.js, and SQLite.',
    modules: [
      'Login Event Tracking',
      'Security Log Management',
      'Suspicious Login Monitoring',
      'Web Monitoring Interface',
    ],
    features: [
      'Implemented login event tracking, security log management, and suspicious login activity monitoring stored in SQLite.',
      'Built the backend server using Node.js and Express.js with a clean web monitoring dashboard using HTML, CSS, and JavaScript.',
      'Gained hands-on exposure to defensive cybersecurity concepts, database management, and security event monitoring.',
    ],
    techStack: ['Node.js', 'Express.js', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    visualType: 'soc-bluewatch',
    githubUrl: null,
    liveUrl: null,
    scopeNote:
      'Beginner-friendly Security Operations Center (SOC) monitoring project with SQLite log storage.',
  },
  {
    id: 'placement-portal',
    code: 'PROJECT 02',
    title: 'College Placement Management Portal',
    category: 'Final-Year Academic Project',
    domain: 'dev',
    status: 'Full Stack Web App',
    description:
      'Developed a full stack web application to organize and simplify college placement activities across five structured management modules.',
    objective:
      'Organize and simplify college placement activities, student and recruiter information management, placement opportunities, and application workflows.',
    modules: [
      'Student',
      'Recruiter',
      'Placement Management',
      'Application Management',
      'User Management',
    ],
    features: [
      'Designed the portal around five modules: Student, Recruiter, Placement Management, Application Management, and User Management.',
      'Implemented student and recruiter profile records, placement drive listings, and application tracking workflows.',
      'Integrated SQLite for centralized relational storage with a Node.js and Express.js backend.',
      'Applied practical problem-solving and web development skills to simplify campus placement workflows.',
    ],
    techStack: ['Node.js', 'Express.js', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    visualType: 'saas-placement',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'yoga-pose-ai',
    code: 'PROJECT 03',
    title: 'AI-Based Yoga Pose Detection',
    category: 'Internship Project',
    domain: 'hybrid',
    status: 'Approx. 120 Hours',
    description:
      'Completed approximately 120 hours of internship project work exploring computer vision and machine learning for yoga pose detection.',
    objective:
      'Explore computer vision and machine learning concepts through hands-on Python-based AI project work.',
    modules: [
      'Computer Vision Exploration',
      'Machine Learning Concepts',
      'Python-Based AI Workflow',
    ],
    features: [
      'Completed approximately 120 hours of internship project work on an AI-based yoga pose detection project.',
      'Explored computer vision and machine learning concepts through hands-on experimentation.',
      'Gained practical exposure to Python-based AI and ML application workflows.',
    ],
    techStack: ['Python', 'Artificial Intelligence', 'Machine Learning'],
    visualType: 'ai-yoga',
    experienceHours: 'Approx. 120 hours',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'python-web-scraping',
    code: 'PROJECT 04',
    title: 'Python Web Scraping Project',
    category: 'Python Programming',
    domain: 'dev',
    status: 'Automation Script',
    description:
      'Built a Python-based web scraping project exploring automated webpage data collection, extraction, and structured processing.',
    objective:
      'Practice extracting and processing webpage information cleanly using Python.',
    modules: [
      'Automated Webpage Collection',
      'Data Extraction & Processing',
    ],
    features: [
      'Implemented automated webpage data collection workflows in Python.',
      'Practiced structured extraction and processing of webpage information.',
    ],
    techStack: ['Python'],
    visualType: 'python-scraper',
    githubUrl: null,
    liveUrl: null,
  },
];

export const HYBRID_SHOWCASE = {
  heading: 'WHERE DEVELOPMENT MEETS SECURITY',
  centerBadge: 'BUILD SMART. BUILD SECURE.',
  leftTitle: 'Full Stack Development',
  leftItems: [
    'Frontend (HTML5, CSS3, React, JS, Bootstrap)',
    'Backend (Node.js, Express.js, PHP)',
    'Databases (SQLite, MySQL)',
    'Python & Web Scraping',
  ],
  rightTitle: 'Cybersecurity Knowledge',
  rightItems: [
    'Information Security Fundamentals',
    'Blue Team Fundamentals',
    'Login Log Analysis & Basic SOC Ops',
    'Security Event Monitoring Concepts',
  ],
};

export const CERTIFICATIONS = [
  {
    id: 'google-cyber',
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    date: null,
    details: 'Completed cybersecurity professional certificate covering information security fundamentals, threat analysis, and defensive concepts.',
    domain: 'sec',
    certificateUrl: null,
  },
  {
    id: 'btf-cwl',
    title: 'Certified Blue Team Fundamentals (BTF)',
    issuer: 'Cyberwarfare Labs',
    date: '11 June 2026',
    details: 'Defensive security fundamentals focused on blue team operations, log review, and monitoring concepts.',
    domain: 'sec',
    certificateUrl: null,
  },
  {
    id: 'cs406-saylor',
    title: 'CS406: Information Security',
    issuer: 'Saylor University',
    date: '18 September 2026',
    details: 'University-level information security coursework covering foundational security concepts, risk, and defensive principles.',
    domain: 'sec',
    certificateUrl: null,
  },
  {
    id: 'vanderbilt-genai',
    title: 'Generative AI Cybersecurity & Privacy for Leaders',
    issuer: 'Vanderbilt University via Coursera',
    date: '10 November 2026',
    details: 'Coursework focused on cybersecurity risks, governance, and privacy considerations for generative AI systems.',
    domain: 'hybrid',
    certificateUrl: null,
  },
  {
    id: 'udemy-python',
    title: 'Python Programming Mastery: From Beginner to Pro',
    issuer: 'Udemy',
    instructorNote: 'Instructors: Mehmood Khalil and Eman Aslam',
    date: '11 January 2026',
    details: 'Comprehensive Python programming course instructed by Mehmood Khalil and Eman Aslam.',
    domain: 'dev',
    certificateUrl: null,
  },
  {
    id: 'meta-frontend',
    title: 'Meta Front-End Developer Certificate',
    issuer: 'Meta',
    date: null,
    details: 'Front-end web development training focused on modern user interfaces, responsive layout, and client-side web technologies.',
    domain: 'dev',
    certificateUrl: null,
  },
  {
    id: 'meta-fullstack',
    title: 'Meta Full-Stack Developer Certificate',
    issuer: 'Meta',
    date: null,
    details: 'Full-stack web development training spanning front-end, back-end application architecture, and database concepts.',
    domain: 'dev',
    certificateUrl: null,
  },
];

export const INTERNSHIP_EXPERIENCE = [
  {
    id: 'aiml-internship',
    title: 'AI-Based Yoga Pose Detection',
    project: 'AI-Based Yoga Pose Detection (Internship Project)',
    technology: 'Python, Artificial Intelligence, Machine Learning',
    duration: 'Approx. 120 hours',
    description:
      'Completed approximately 120 hours of internship project work on an AI-based yoga pose detection project. Explored computer vision and machine learning concepts through hands-on project work and gained practical exposure to Python-based AI applications.',
  },
];

export const SERVICES = [
  {
    id: 'web-dev',
    title: 'FRONTEND & WEB INTERFACES',
    accent: 'dev',
    items: [
      'HTML5, CSS3, React & Bootstrap interfaces',
      'Interactive JavaScript web applications',
      'Web-based monitoring and portal UIs',
    ],
  },
  {
    id: 'full-stack',
    title: 'FULL STACK WEB APPLICATIONS',
    accent: 'dev',
    items: [
      'Backend development with Node.js & Express.js',
      'Additional knowledge in PHP',
      'Multi-module portal and workflow systems',
    ],
  },
  {
    id: 'python-dev',
    title: 'PYTHON & AI FUNDAMENTALS',
    accent: 'hybrid',
    items: [
      'Python programming & scripting',
      'Automated webpage data collection (Web Scraping)',
      'AI & Machine Learning fundamentals exposure',
    ],
  },
  {
    id: 'cyber-fundamentals',
    title: 'CYBERSECURITY & MONITORING CONCEPTS',
    accent: 'sec',
    items: [
      'Information Security & Blue Team Fundamentals',
      'Login activity & security log monitoring concepts',
      'Basic SOC operations & security event monitoring',
    ],
  },
  {
    id: 'database-solutions',
    title: 'DATABASE MANAGEMENT & IT SUPPORT',
    accent: 'dev',
    items: [
      'SQLite and MySQL database integration',
      'Development workflow with Git, GitHub, XAMPP & phpMyAdmin',
      'Practical IT problem-solving and support',
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA) – Currently Pursuing',
    institution: 'MES Kalladi College Mannarkkad (Autonomous)',
    period: 'Expected Graduation: April 2027',
    score: 'Current SGPA: 7.5665',
    current: true,
  },
  {
    id: 'plus-two',
    degree: 'Higher Secondary Education (Plus Two)',
    institution: 'Higher Secondary Education',
    period: 'Completed',
    score: 'Percentage: 89.9%',
    current: false,
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Secondary School Education',
    period: 'Completed',
    score: 'Percentage: 80%',
    current: false,
  },
];

export const STRENGTHS = [
  { name: 'Problem-solving', description: 'Practical IT and software problem-solving across academic and personal builds.' },
  { name: 'Analytical thinking', description: 'Breaking down application workflows and security logs systematically.' },
  { name: 'Team collaboration', description: 'Keen to learn and contribute within a professional team environment.' },
  { name: 'Adaptability', description: 'Working across web development, databases, Python, and security concepts.' },
  { name: 'Time management', description: 'Organizing coursework, certifications, and project deliverables effectively.' },
  { name: 'Continuous learning', description: 'Expanding knowledge through cybersecurity and developer certifications.' },
  { name: 'Technical curiosity', description: 'Exploring how full stack software and defensive security work together.' },
  { name: 'Self-learning ability', description: 'Building hands-on projects independently across new tools and technologies.' },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: '3D Stack', href: '#tech-universe' },
  { label: 'Security Lab', href: '#cyber-lab' },
  { label: 'Full Stack', href: '#fullstack' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];
