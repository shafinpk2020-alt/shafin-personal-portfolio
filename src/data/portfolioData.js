export const PROFILE = {
  brandLogo: 'SHAFIN.PK',
  fusionBanner: 'CYBER-TECH FUSION – DEVELOP. SECURE. INNOVATE.',
  greeting: "HELLO, I'M",
  name: 'MOHAMMED SHAFIN PK',
  displayName: 'Mohammed Shafin PK',
  role: 'BCA Student (Expected Graduation: April 2027) | Full Stack Development | Cybersecurity',
  headline: 'Building Full Stack Applications. Exploring Security Monitoring.',
  heroDescription:
    'BCA student (expected graduation April 2027) seeking entry-level and internship opportunities in software development, cybersecurity and IT support. Developed projects using Node.js, Express.js and SQLite, including a mini SOC login-monitoring system and a college placement management portal, with additional knowledge of Python, PHP and MySQL.',
  availability: 'Seeking Entry-Level & Internship Opportunities',
  footerIdentity: 'Full Stack Development | Cybersecurity',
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
    linkedin: 'https://linkedin.com/in/mohammed-shafin-pk-206096371',
    github: 'https://github.com/shafinpk2020-alt',
  },
  resumeFile: '/Mohammed_Shafin_PK_Resume.pdf',
  resumeFileName: 'Mohammed_Shafin_PK_Resume.pdf',
};

export const ABOUT_CONTENT = {
  heading: 'PROFESSIONAL SUMMARY',
  subheading: 'Software Development, Cybersecurity & Practical IT Problem-Solving',
  paragraphs: [
    'BCA student (expected graduation April 2027) seeking entry-level and internship opportunities in software development, cybersecurity and IT support.',
    'Developed projects using Node.js, Express.js and SQLite, including a mini SOC login-monitoring system and a college placement management portal, with additional knowledge of Python, PHP and MySQL.',
    'Completed certifications in cybersecurity, information security and Blue Team Fundamentals. Interested in practical IT problem-solving and keen to learn and contribute within a professional team.',
  ],
};

export const HERO_IDENTITY_CARDS = [
  {
    id: 'fullstack',
    title: 'FULL STACK DEVELOPMENT',
    accent: 'dev',
    description:
      'Building web applications with Node.js, Express.js, SQLite, HTML5, CSS3, JavaScript, and additional knowledge of Python, PHP, and MySQL.',
    tags: ['Node.js & Express.js', 'SQLite & MySQL', 'HTML5 / CSS3 / JS'],
  },
  {
    id: 'cybersecurity',
    title: 'CYBERSECURITY',
    accent: 'sec',
    description:
      'Applying information security fundamentals, Blue Team Fundamentals, login log analysis, and basic SOC monitoring concepts.',
    tags: ['Blue Team Fundamentals', 'Basic SOC Operations', 'Login Log Analysis'],
  },
];

export const SKILL_DOMAINS = {
  development: {
    id: 'development',
    title: 'DOMAIN A: FULL STACK & PROGRAMMING',
    shortTitle: 'Development, Databases & Tools',
    accent: 'dev',
    subtitle: 'Technologies extracted from resume across programming, web development, databases, tools, and AI/scraping.',
    categories: [
      {
        name: 'Programming Languages',
        items: [
          { name: 'Python', origin: 'project' },
          { name: 'JavaScript', origin: 'project' },
          { name: 'PHP', origin: 'known' },
        ],
      },
      {
        name: 'Frontend Development',
        items: [
          { name: 'HTML5', origin: 'project' },
          { name: 'CSS3', origin: 'project' },
          { name: 'Bootstrap', origin: 'known' },
        ],
      },
      {
        name: 'Backend Development',
        items: [
          { name: 'Node.js', origin: 'project' },
          { name: 'Express.js', origin: 'project' },
        ],
      },
      {
        name: 'Database Management',
        items: [
          { name: 'SQLite', origin: 'project' },
          { name: 'MySQL', origin: 'known' },
        ],
      },
      {
        name: 'Development Tools',
        items: [
          { name: 'Visual Studio Code', origin: 'project' },
          { name: 'Git', origin: 'project' },
          { name: 'GitHub', origin: 'project' },
          { name: 'XAMPP', origin: 'known' },
          { name: 'phpMyAdmin', origin: 'known' },
        ],
      },
      {
        name: 'Additional Knowledge',
        items: [
          { name: 'Web Scraping', origin: 'project' },
          { name: 'Artificial Intelligence Fundamentals', origin: 'project' },
          { name: 'Machine Learning Fundamentals', origin: 'project' },
        ],
      },
    ],
  },
  cybersecurity: {
    id: 'cybersecurity',
    title: 'DOMAIN B: CYBERSECURITY KNOWLEDGE',
    shortTitle: 'Cybersecurity & SOC Monitoring',
    accent: 'sec',
    subtitle: 'Defensive concepts, monitoring principles, and foundational Blue Team knowledge.',
    categories: [
      {
        name: 'Security Monitoring & Operations',
        items: [
          { name: 'Security Monitoring Concepts', origin: 'project' },
          { name: 'Login Log Analysis Fundamentals', origin: 'project' },
          { name: 'Basic SOC Operations', origin: 'project' },
          { name: 'Security Event Monitoring Concepts', origin: 'project' },
        ],
      },
      {
        name: 'Core Security Knowledge',
        items: [
          { name: 'Information Security Fundamentals', origin: 'known' },
          { name: 'Blue Team Fundamentals', origin: 'known' },
        ],
      },
    ],
  },
};

export const PROJECTS = [
  {
    id: 'bluewatch-soc',
    code: 'PROJECT 01',
    title: 'BlueWatch – Mini SOC Monitoring System',
    category: 'Cybersecurity Project',
    domain: 'sec',
    status: 'Cybersecurity Project',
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
      'Developed a beginner-friendly Security Operations Center (SOC) monitoring project to track website login activity and security-related events.',
      'Implemented login event tracking, security log management and suspicious login activity monitoring, with data stored in SQLite.',
      'Built the backend using Node.js and Express.js and a web-based monitoring interface using HTML, CSS and JavaScript.',
      'Gained practical exposure to cybersecurity, backend development, database management and security monitoring.',
    ],
    techStack: ['Node.js', 'Express.js', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    visualType: 'soc-bluewatch',
    githubUrl: null,
    scopeNote:
      'Beginner-friendly Security Operations Center (SOC) monitoring project with SQLite log storage.',
  },
  {
    id: 'placement-portal',
    code: 'PROJECT 02',
    title: 'College Placement Management Portal',
    category: 'Final-Year Academic Project',
    domain: 'dev',
    status: 'Final-Year Academic Project',
    description:
      'Developed a full stack web application to organize and simplify college placement activities across five core modules.',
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
      'Developed a full stack web application to organize and simplify college placement activities.',
      'Designed the portal around five modules: Student, Recruiter, Placement Management, Application Management and User Management.',
      'Worked on student and recruiter information management, placement opportunity management and student application workflows.',
      'Integrated SQLite for centralized data management; built the backend with Node.js and Express.js.',
      'Applied problem-solving and web development skills to simplify placement workflows.',
    ],
    techStack: ['Node.js', 'Express.js', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    visualType: 'saas-placement',
    githubUrl: null,
  },
  {
    id: 'yoga-pose-ai',
    code: 'PROJECT 03',
    title: 'AI-Based Yoga Pose Detection',
    category: 'Internship Project',
    domain: 'hybrid',
    status: 'Approx. 120 hours',
    description:
      'Completed approximately 120 hours of internship project work on an AI-based yoga pose detection project.',
    objective:
      'Explore computer vision and machine learning concepts through hands-on Python-based AI project work.',
    modules: [
      'Computer Vision Exploration',
      'Machine Learning Concepts',
      'Python-Based AI Workflow',
    ],
    features: [
      'Completed approximately 120 hours of internship project work on an AI-based yoga pose detection project.',
      'Explored computer vision and machine learning concepts through hands-on project work.',
      'Gained practical exposure to Python-based AI applications.',
    ],
    techStack: ['Python', 'Artificial Intelligence', 'Machine Learning'],
    visualType: 'ai-yoga',
    experienceHours: 'Approx. 120 hours',
    githubUrl: null,
  },
  {
    id: 'python-web-scraping',
    code: 'PROJECT 04',
    title: 'Python Web Scraping Project',
    category: 'Python Programming',
    domain: 'dev',
    status: 'Python Programming',
    description:
      'Worked on a Python-based web scraping project exploring automated webpage data collection.',
    objective:
      'Practice extracting and processing webpage information using Python.',
    modules: [
      'Automated Webpage Collection',
      'Data Extraction & Processing',
    ],
    features: [
      'Worked on a Python-based web scraping project exploring automated webpage data collection.',
      'Practiced extracting and processing webpage information.',
    ],
    techStack: ['Python'],
    visualType: 'python-scraper',
    githubUrl: null,
  },
];

export const HYBRID_SHOWCASE = {
  heading: 'WHERE DEVELOPMENT MEETS SECURITY',
  centerBadge: 'BUILD SMART. BUILD SECURE.',
  leftTitle: 'Full Stack Development',
  leftItems: [
    'Frontend (HTML5, CSS3, Bootstrap, JS)',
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
    details: 'Completed cybersecurity professional certificate covering information security and defensive concepts.',
    domain: 'sec',
    certificateUrl: null,
  },
  {
    id: 'meta-frontend',
    title: 'Meta Front-End Developer Certificate',
    issuer: 'Meta',
    date: null,
    details: 'Front-end web development training focused on interfaces and client-side web technologies.',
    domain: 'dev',
    certificateUrl: null,
  },
  {
    id: 'meta-fullstack',
    title: 'Meta Full-Stack Developer Certificate',
    issuer: 'Meta',
    date: null,
    details: 'Full-stack web development training spanning front-end, back-end, and database concepts.',
    domain: 'dev',
    certificateUrl: null,
  },
  {
    id: 'btf-cwl',
    title: 'Certified Blue Team Fundamentals (BTF)',
    issuer: 'Cyberwarfare Labs',
    date: '11 June 2026',
    details: 'Defensive security fundamentals focused on blue team operations and monitoring concepts.',
    domain: 'sec',
    certificateUrl: null,
  },
  {
    id: 'cs406-saylor',
    title: 'CS406: Information Security',
    issuer: 'Saylor University',
    date: '18 September 2026',
    details: 'Information security coursework covering foundational security concepts and principles.',
    domain: 'sec',
    certificateUrl: null,
  },
  {
    id: 'vanderbilt-genai',
    title: 'Generative AI Cybersecurity & Privacy for Leaders',
    issuer: 'Vanderbilt University via Coursera',
    date: '10 November 2026',
    details: 'Coursework focused on cybersecurity and privacy considerations for generative AI.',
    domain: 'hybrid',
    certificateUrl: null,
  },
  {
    id: 'udemy-python',
    title: 'Python Programming Mastery: From Beginner to Pro',
    issuer: 'Udemy | Instructors: Mehmood Khalil and Eman Aslam',
    date: '11 January 2026',
    details: 'Python programming course instructed by Mehmood Khalil and Eman Aslam.',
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
      'HTML5, CSS3, and Bootstrap interfaces',
      'Interactive JavaScript web pages',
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
      'Python programming',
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
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];
