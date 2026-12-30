export const PROFILE = {
  brandLogo: 'SHAFIN.PK',
  fusionBanner: '3D DIGITAL UNIVERSE // FULL STACK & CYBERSECURITY',
  greeting: 'SYSTEM_ONLINE //',
  heroHeading: 'MOHAMMED SHAFIN PK',
  name: 'MOHAMMED SHAFIN PK',
  displayName: 'Mohammed Shafin PK',
  professionalTitle: 'Full Stack Developer | Cybersecurity Enthusiast',
  role: 'Full Stack Developer | Cybersecurity Enthusiast | BCA Student (Grad: April 2027)',
  headline: 'Building Digital Experiences. Securing Digital Futures.',
  heroDescription:
    'Building Digital Experiences. Securing Digital Futures. Engineering scalable web applications and defensive cybersecurity telemetry.',
  availability: 'Seeking Entry-Level & Internship Opportunities',
  footerIdentity: 'Full Stack Developer | Cybersecurity Enthusiast',
  footerTagline: 'Building Digital Experiences. Securing Digital Futures.',
  educationSummary: {
    name: 'Mohammed Shafin PK',
    education: 'Bachelor of Computer Applications (BCA) – Currently Pursuing',
    college: 'MES Kalladi College Mannarkkad (Autonomous)',
    location: 'Perinthalmanna, Kerala, India',
    expectedGraduation: 'April 2027',
    currentSGPA: '7.742',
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
  { id: 'projects', value: '05', label: 'Featured Builds', detail: 'Full Stack, SOC, 3D & AI/ML' },
  { id: 'certs', value: '07', label: 'Certifications', detail: 'Google, Meta, CWL, Saylor' },
  { id: 'hours', value: '120h', label: 'Internship Work', detail: 'AI Yoga Pose Detection' },
  { id: 'sgpa', value: '7.74', label: 'Current BCA SGPA', detail: 'Actual: 7.742 (Apr 2027)' },
];

export const ABOUT_CONTENT = {
  eyebrow: 'ABOUT ME',
  heading: 'Turning Ideas Into Secure Solutions',
  highlights: [
    'BCA – MES Kalladi College',
    'Full Stack Development',
    'Cybersecurity',
    'Web Application Development',
    'Continuous Learning',
  ],
  paragraphs: [
    'I am a Bachelor of Computer Applications (BCA) student at MES Kalladi College Mannarkkad (Autonomous) (expected graduation April 2027) seeking entry-level and internship opportunities in software development, cybersecurity, and IT support.',
    'My development journey spans building practical full stack web applications with Node.js, Express.js, SQLite, React, HTML5, CSS3, and JavaScript—including the College Placement Management Portal and BlueWatch, a mini SOC login-monitoring system—alongside Python, PHP, and MySQL.',
    'Certified in Google Cybersecurity, Certified Blue Team Fundamentals (BTF), Information Security, and Meta Web Development, I pair modern web engineering with defensive cybersecurity awareness.',
  ],
};

export const HERO_IDENTITY_CARDS = [
  {
    id: 'fullstack',
    title: 'FULL STACK DEVELOPMENT',
    accent: 'dev',
    description:
      'Building multi-module web applications with Node.js, Express.js, React, SQLite, HTML5, CSS3, JavaScript, Python, PHP, and MySQL.',
    tags: ['Node.js & Express.js', 'React & JavaScript', 'SQLite & MySQL'],
  },
  {
    id: 'cybersecurity',
    title: 'CYBERSECURITY & BLUE TEAM',
    accent: 'sec',
    description:
      'Applying information security fundamentals, Blue Team defense, login log analysis, and foundational SOC event monitoring.',
    tags: ['Blue Team Fundamentals', 'SOC / SIEM Monitoring', 'Network Security'],
  },
];

export const TECH_UNIVERSE_MODELS = [
  // Frontend
  {
    id: 'html5',
    name: 'HTML5',
    cluster: 'frontend',
    clusterLabel: 'Frontend',
    status: 'Applied in Projects',
    accent: '#E34F26',
    secondaryAccent: '#22D3EE',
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
    accent: '#38BDF8',
    secondaryAccent: '#10B981',
    summary:
      'Modern responsive layout engineering with Grid, Flexbox, glassmorphism, and 3D CSS perspective transforms.',
    usedIn: ['College Placement Portal', 'BlueWatch Mini-SOC', '3D Portfolio'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    cluster: 'frontend',
    clusterLabel: 'Frontend',
    status: 'Applied in Projects',
    accent: '#F7DF1E',
    secondaryAccent: '#22D3EE',
    summary:
      'Core language powering interactive frontend interfaces and Node.js/Express.js server backends across full stack apps.',
    usedIn: ['BlueWatch Mini-SOC', 'College Placement Portal', '3D Portfolio'],
  },
  {
    id: 'react',
    name: 'React',
    cluster: 'frontend',
    clusterLabel: 'Frontend',
    status: 'Applied in Projects',
    accent: '#22D3EE',
    secondaryAccent: '#61DAFB',
    summary:
      'Component-driven UI library powering this interactive 3D portfolio, backed by Meta Front-End & Full-Stack coursework.',
    usedIn: ['Personal Portfolio 3D', 'Meta Front-End Certificate'],
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    cluster: 'frontend',
    clusterLabel: 'Frontend',
    status: 'Core Stack',
    accent: '#7952B3',
    secondaryAccent: '#38BDF8',
    summary:
      'Responsive UI grid and component utility framework used for rapid multi-device portal prototyping.',
    usedIn: ['Frontend Coursework', 'Responsive UI Prototypes'],
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    cluster: 'backend',
    clusterLabel: 'Backend',
    status: 'Applied in Projects',
    accent: '#10B981',
    secondaryAccent: '#22D3EE',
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
    accent: '#CBD5E1',
    secondaryAccent: '#22D3EE',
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
    secondaryAccent: '#10B981',
    summary:
      'Server-side web scripting language studied alongside XAMPP and MySQL for LAMP/WAMP web applications.',
    usedIn: ['Academic Web Stack', 'XAMPP / MySQL'],
  },
  {
    id: 'python',
    name: 'Python',
    cluster: 'backend',
    clusterLabel: 'Backend & AI',
    status: 'Applied in Projects',
    accent: '#38BDF8',
    secondaryAccent: '#FFD43B',
    summary:
      'Used in AI-Based Yoga Pose Detection (~120h internship) and automated Web Scraping workflows, backed by Udemy Python Mastery.',
    usedIn: ['AI Yoga Pose Detection', 'Python Web Scraping Project'],
  },

  // Database
  {
    id: 'mysql',
    name: 'MySQL',
    cluster: 'databases',
    clusterLabel: 'Database',
    status: 'Foundational & Coursework',
    accent: '#10B981',
    secondaryAccent: '#F29111',
    summary:
      'Relational database management system practiced with phpMyAdmin and XAMPP for structured query design.',
    usedIn: ['Database Coursework', 'phpMyAdmin'],
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    cluster: 'databases',
    clusterLabel: 'Database',
    status: 'Applied in Projects',
    accent: '#22D3EE',
    secondaryAccent: '#CBD5E1',
    summary:
      'Embedded relational SQL database storing placement portal records, login telemetry logs in BlueWatch, and local contact inquiries.',
    usedIn: ['BlueWatch Mini-SOC', 'College Placement Portal'],
  },

  // Cybersecurity
  {
    id: 'kali-linux',
    name: 'Kali Linux',
    cluster: 'cybersecurity',
    clusterLabel: 'Cybersecurity',
    status: 'Lab Exploration',
    accent: '#22D3EE',
    secondaryAccent: '#3B82F6',
    summary:
      'Security-focused Debian distribution explored in labs for defensive assessment workflows and network analysis.',
    usedIn: ['Cybersecurity Lab Exploration'],
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    cluster: 'cybersecurity',
    clusterLabel: 'Cybersecurity',
    status: 'Lab Exploration',
    accent: '#38BDF8',
    secondaryAccent: '#22D3EE',
    summary:
      'Packet capture analyzer studied in labs to inspect TCP/IP traffic, HTTP requests, and network protocol behavior.',
    usedIn: ['Packet Analysis Labs'],
  },
  {
    id: 'nmap',
    name: 'Nmap',
    cluster: 'cybersecurity',
    clusterLabel: 'Cybersecurity',
    status: 'Lab Exploration',
    accent: '#22D3EE',
    secondaryAccent: '#10B981',
    summary:
      'Network scanner explored during cybersecurity coursework to study port states, service enumeration, and host visibility.',
    usedIn: ['Network Security Labs'],
  },
  {
    id: 'burp-suite',
    name: 'Burp Suite',
    cluster: 'cybersecurity',
    clusterLabel: 'Cybersecurity',
    status: 'Lab Exploration',
    accent: '#FB923C',
    secondaryAccent: '#22D3EE',
    summary:
      'HTTP intercepting proxy explored to understand request/response inspection and web application security controls.',
    usedIn: ['Web Security Labs'],
  },
  {
    id: 'linux',
    name: 'Linux',
    cluster: 'cybersecurity',
    clusterLabel: 'Cybersecurity & OS',
    status: 'Lab Exploration',
    accent: '#34D399',
    secondaryAccent: '#CBD5E1',
    summary:
      'Command-line environment explored in coursework labs for file permissions, process checks, and log inspection.',
    usedIn: ['Security Coursework Labs'],
  },
  {
    id: 'siem',
    name: 'SIEM',
    cluster: 'cybersecurity',
    clusterLabel: 'Cybersecurity',
    status: 'Applied in Projects',
    accent: '#22D3EE',
    secondaryAccent: '#10B981',
    summary:
      'Security Information & Event Management concepts applied via BlueWatch Mini-SOC login log ingestion and alert monitoring.',
    usedIn: ['BlueWatch Mini-SOC', 'Certified Blue Team Fundamentals'],
  },
  {
    id: 'network-security',
    name: 'Network Security',
    cluster: 'cybersecurity',
    clusterLabel: 'Cybersecurity',
    status: 'Coursework & Labs',
    accent: '#3B82F6',
    secondaryAccent: '#22D3EE',
    summary:
      'Defensive traffic concepts, port/protocol visibility, and threat analysis covered in Google Cybersecurity and CS406.',
    usedIn: ['Google Cybersecurity', 'CS406 Information Security'],
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    cluster: 'tools',
    clusterLabel: 'Tools',
    status: 'Applied in Projects',
    accent: '#F05032',
    secondaryAccent: '#22D3EE',
    summary:
      'Distributed version control used across all projects for clean commit history, branching, and collaboration.',
    usedIn: ['All Portfolio & Academic Repos'],
  },
  {
    id: 'github',
    name: 'GitHub',
    cluster: 'tools',
    clusterLabel: 'Tools',
    status: 'Applied in Projects',
    accent: '#F8FAFC',
    secondaryAccent: '#22D3EE',
    summary:
      'Remote repository hosting, issue tracking, and Vercel CI/CD integration for live web deployments.',
    usedIn: ['Personal Portfolio Website', 'Code Repositories'],
  },
  {
    id: 'vscode',
    name: 'VS Code',
    cluster: 'tools',
    clusterLabel: 'Tools',
    status: 'Applied in Projects',
    accent: '#007ACC',
    secondaryAccent: '#38BDF8',
    summary:
      'Primary IDE for full stack JavaScript, React, Three.js, Node.js, and Python debugging workflows.',
    usedIn: ['Daily Engineering Environment'],
  },
  {
    id: 'postman',
    name: 'Postman',
    cluster: 'tools',
    clusterLabel: 'Tools',
    status: 'Development Tool',
    accent: '#FF6C37',
    secondaryAccent: '#22D3EE',
    summary:
      'API client used to test REST routes, JSON payloads, validation responses, and backend endpoint health.',
    usedIn: ['Node.js & Express API Testing'],
  },
  {
    id: 'virtualbox',
    name: 'VirtualBox',
    cluster: 'tools',
    clusterLabel: 'Tools',
    status: 'Lab Environment',
    accent: '#38BDF8',
    secondaryAccent: '#CBD5E1',
    summary:
      'Desktop hypervisor used to run isolated Linux and Kali Linux virtual machines for safe cybersecurity practice.',
    usedIn: ['Isolated Security Lab VMs'],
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
    focus: 'Conceptual security assessment workflows explored in Kali Linux, VirtualBox, and Metasploit learning labs.',
  },
  {
    id: 'security-monitoring',
    label: 'SIEM & SOC Monitoring',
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
    description: 'Accessible, responsive browser UIs and interactive 3D monitoring views built for clarity and speed.',
  },
  {
    step: '02',
    layer: 'Backend',
    title: 'Application & API Server',
    tech: ['Node.js', 'Express.js', 'PHP', 'Python'],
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

/**
 * Organized into the requested skill environments while preserving all existing verified skills.
 */
export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    name: 'Frontend Development',
    accent: 'sec',
    description: 'Responsive interfaces, semantic markup, and interactive 3D client-side architecture.',
    items: [
      {
        name: 'HTML5',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 5,
        summary: 'Semantic structure for multi-module web portals and SOC monitoring views.',
      },
      {
        name: 'CSS3',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'Responsive Grid/Flexbox layouts, glassmorphism, and 3D CSS perspective transforms.',
      },
      {
        name: 'JavaScript',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'Client interactivity, Three.js 3D scenes, DOM state, and validation.',
      },
      {
        name: 'React',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'Component-driven UI architecture powering this interactive 3D portfolio.',
      },
      {
        name: 'Bootstrap',
        origin: 'known',
        levelLabel: 'Core Stack',
        levelScore: 3,
        summary: 'Responsive layout grid and rapid UI component styling.',
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend Development',
    accent: 'dev',
    description: 'Server-side APIs, modular routing, Python automation, and workflow logic.',
    items: [
      {
        name: 'Node.js',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'Server runtime powering College Placement Portal, BlueWatch, and API services.',
      },
      {
        name: 'Express.js',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'REST endpoints, input validation, rate limiting, and security headers.',
      },
      {
        name: 'PHP',
        origin: 'known',
        levelLabel: 'Coursework',
        levelScore: 3,
        summary: 'Server-side dynamic scripting studied alongside XAMPP and MySQL.',
      },
      {
        name: 'Python',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'AI/ML Yoga Pose internship (~120h) and automated web scraping workflows.',
      },
    ],
  },
  {
    id: 'databases',
    name: 'Database Management',
    accent: 'dev',
    description: 'Relational schema design, audit logging, and centralized SQL data persistence.',
    items: [
      {
        name: 'MySQL',
        origin: 'known',
        levelLabel: 'Coursework',
        levelScore: 3,
        summary: 'Relational database design and SQL querying via phpMyAdmin.',
      },
      {
        name: 'SQLite',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'Embedded SQL store in BlueWatch Mini-SOC, Placement Portal, and portfolio backend.',
      },
    ],
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity & Defense',
    accent: 'sec',
    description: 'Security tooling, SIEM/SOC monitoring, network analysis, and Blue Team fundamentals.',
    items: [
      {
        name: 'Kali Linux',
        origin: 'known',
        levelLabel: 'Lab Exploration',
        levelScore: 3,
        summary: 'Security-focused Debian distribution explored during cybersecurity labs.',
      },
      {
        name: 'Wireshark',
        origin: 'known',
        levelLabel: 'Lab Exploration',
        levelScore: 3,
        summary: 'Packet capture analysis studied in labs for TCP/IP and HTTP traffic inspection.',
      },
      {
        name: 'Nmap',
        origin: 'known',
        levelLabel: 'Lab Exploration',
        levelScore: 3,
        summary: 'Network scanning studied for port states, service enumeration, and host visibility.',
      },
      {
        name: 'Burp Suite',
        origin: 'known',
        levelLabel: 'Lab Exploration',
        levelScore: 3,
        summary: 'HTTP intercepting proxy explored for request/response inspection and AppSec study.',
      },
      {
        name: 'Linux',
        origin: 'known',
        levelLabel: 'Lab Exploration',
        levelScore: 3,
        summary: 'File permissions, process inspection, system logs, and shell operations.',
      },
      {
        name: 'SIEM',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'Security event logging, alert triage, and login telemetry in BlueWatch Mini-SOC.',
      },
      {
        name: 'Network Security',
        origin: 'known',
        levelLabel: 'Certified',
        levelScore: 4,
        summary: 'TCP/IP defense, threat analysis, and risk principles from Google Cybersecurity & CS406.',
      },
      {
        name: 'OWASP ZAP',
        origin: 'known',
        levelLabel: 'Lab Exploration',
        levelScore: 3,
        summary: 'Automated web security scanner explored to understand OWASP Top 10 checks.',
      },
      {
        name: 'Metasploit',
        origin: 'known',
        levelLabel: 'Lab Exploration',
        levelScore: 2,
        summary: 'Security testing framework explored conceptually in controlled lab environments.',
      },
      {
        name: 'Blue Team Fundamentals',
        origin: 'known',
        levelLabel: 'Certified (BTF)',
        levelScore: 4,
        summary: 'Certified by Cyberwarfare Labs (BTF) in defensive operations and triage.',
      },
      {
        name: 'Login Log Analysis Fundamentals',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'Tracking & reviewing authentication events and anomalies in SQLite.',
      },
    ],
  },
  {
    id: 'tools',
    name: 'Tools & Platforms',
    accent: 'hybrid',
    description: 'Source control, IDEs, API testing, virtualization, and local server environments.',
    items: [
      {
        name: 'Git',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'Commit history management, branching, and versioned project workflows.',
      },
      {
        name: 'GitHub',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 4,
        summary: 'Remote repository hosting, collaboration, and Vercel deployment integration.',
      },
      {
        name: 'VS Code',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 5,
        summary: 'Primary IDE for full stack JavaScript, React, Python, and debugging.',
      },
      {
        name: 'Postman',
        origin: 'known',
        levelLabel: 'Dev Workflow',
        levelScore: 3,
        summary: 'REST API testing, request validation, and endpoint debugging.',
      },
      {
        name: 'VirtualBox',
        origin: 'known',
        levelLabel: 'Lab Environment',
        levelScore: 3,
        summary: 'Isolated Linux and Kali Linux virtual machines for safe cybersecurity labs.',
      },
      {
        name: 'XAMPP',
        origin: 'known',
        levelLabel: 'Coursework',
        levelScore: 3,
        summary: 'Local Apache, MySQL, and PHP development stack for academic web builds.',
      },
      {
        name: 'phpMyAdmin',
        origin: 'known',
        levelLabel: 'Coursework',
        levelScore: 3,
        summary: 'Web administration interface for MySQL schema and query inspection.',
      },
      {
        name: 'Web Scraping',
        origin: 'project',
        levelLabel: 'Project Applied',
        levelScore: 3,
        summary: 'Automated webpage data collection and structured extraction in Python.',
      },
      {
        name: 'AI & ML Fundamentals',
        origin: 'project',
        levelLabel: 'Internship (~120h)',
        levelScore: 3,
        summary: 'Computer vision and ML workflow exposure in Yoga Pose Detection internship.',
      },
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
    id: 'placement-portal',
    code: 'PROJECT 01',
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
    ],
    techStack: ['Node.js', 'Express.js', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
    visualType: 'saas-placement',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'bluewatch-soc',
    code: 'PROJECT 02',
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
    techStack: ['Node.js', 'Express.js', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
    visualType: 'soc-bluewatch',
    githubUrl: null,
    liveUrl: null,
    scopeNote:
      'Beginner-friendly Security Operations Center (SOC) monitoring project with SQLite log storage.',
  },
  {
    id: 'personal-portfolio-3d',
    code: 'PROJECT 03',
    title: 'Personal Portfolio Website',
    category: '3D Full Stack Showcase',
    domain: 'sec',
    status: 'Live Production',
    screenshot: '/previews/portfolio.jpg',
    description:
      'Interactive 3D developer and cybersecurity portfolio built with React, Three.js, GSAP, Framer Motion, and an Express/SQLite contact backend.',
    objective:
      'Present verified full stack engineering, cybersecurity telemetry labs, and interactive 3D models inside an accessible, high-performance web experience.',
    modules: [
      '3D Hero Workspace',
      '3D Technology Sphere',
      'Cybersecurity Command Radar',
      'Express & SQLite Contact API',
    ],
    features: [
      'Real-time Three.js 3D scenes including an interactive laptop workspace, rotating network globe, cybersecurity radar, and 3D technology sphere.',
      'Smooth GSAP ScrollTrigger choreography, Framer Motion transitions, and 3D hardware mockups & flip cards.',
      'Backed by Express.js/SQLite locally and Vercel Serverless APIs with in-browser PDF resume preview.',
    ],
    techStack: ['React', 'Three.js', 'JavaScript', 'Node.js', 'Express.js', 'SQLite'],
    visualType: 'portfolio-3d',
    githubUrl: 'https://github.com/shafinpk2020-alt/shafin-personal-portfolio',
    liveUrl: 'https://shafin-personal-portfolio-1l2m.vercel.app/',
  },
  {
    id: 'yoga-pose-ai',
    code: 'PROJECT 04',
    title: 'AI Yoga Pose Detection System',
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
    code: 'PROJECT 05',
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
  heading: 'Where development meets security',
  centerBadge: 'Build smart. Build secure.',
  leftTitle: 'Full Stack Development',
  leftItems: [
    'Frontend (HTML5, CSS3, React, JS, Bootstrap)',
    'Backend (Node.js, Express.js, PHP)',
    'Databases (SQLite, MySQL)',
    'Python, Git & API Testing',
  ],
  rightTitle: 'Cybersecurity Knowledge',
  rightItems: [
    'Information Security Fundamentals',
    'Blue Team Fundamentals (BTF)',
    'SIEM, Login Log Analysis & SOC Ops',
    'Network Security, Nmap & Wireshark Labs',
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
];

export const INTERNSHIP_EXPERIENCE = [
  {
    id: 'aiml-internship',
    title: 'AI Yoga Pose Detection System',
    project: 'AI-Based Yoga Pose Detection (Internship Project)',
    technology: 'Python, Artificial Intelligence, Machine Learning',
    duration: 'Approx. 120 hours',
    description:
      'Completed approximately 120 hours of internship project work on an AI-based yoga pose detection project. Explored computer vision and machine learning concepts through hands-on project work and gained practical exposure to Python-based AI applications.',
  },
];

export const TECHNICAL_EXPERIENCE = [
  {
    id: 'tech-exp-bluewatch',
    role: 'Security Monitoring Builder',
    project: 'BlueWatch – Mini SOC Monitoring System',
    focus: 'Defensive Security & Backend Logging',
    stack: ['Node.js', 'Express.js', 'SQLite', 'JavaScript'],
    summary:
      'Designed and built login event tracking, SQLite audit log persistence, and suspicious login monitoring views to practice foundational SOC operations.',
  },
  {
    id: 'tech-exp-placement',
    role: 'Full Stack Academic Developer',
    project: 'College Placement Management Portal',
    focus: '5-Module Web Application Architecture',
    stack: ['Node.js', 'Express.js', 'SQLite', 'HTML5', 'CSS3'],
    summary:
      'Engineered an end-to-end campus placement portal uniting Student, Recruiter, Placement, Application, and User Management workflows.',
  },
  {
    id: 'tech-exp-python',
    role: 'Python Automation Learner',
    project: 'Python Web Scraping & AI Workflows',
    focus: 'Data Extraction & Computer Vision',
    stack: ['Python', 'AI / ML'],
    summary:
      'Built automated webpage data extraction scripts in Python alongside ~120 hours of computer vision experimentation.',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'ach-sgpa',
    metric: '7.742',
    title: 'BCA Academic Standing',
    detail: 'Current SGPA at MES Kalladi College Mannarkkad (Autonomous), graduating April 2027.',
    accent: 'dev',
  },
  {
    id: 'ach-plus-two',
    metric: '89.9%',
    title: 'Higher Secondary Distinction',
    detail: 'Completed Higher Secondary Education (Plus Two) with 89.9% aggregate score.',
    accent: 'sec',
  },
  {
    id: 'ach-certs',
    metric: '07',
    title: 'Verified Credentials',
    detail: 'Completed credentials from Google, Meta, Cyberwarfare Labs, Saylor University, Vanderbilt, and Udemy.',
    accent: 'hybrid',
  },
  {
    id: 'ach-internship',
    metric: '~120 hrs',
    title: 'Hands-On AI/ML Internship',
    detail: 'Executed ~120 hours of Python computer vision & machine learning project work.',
    accent: 'dev',
  },
];

/** How each technology in the Services details is classified. */
export const SERVICE_TECH_LEVELS = [
  { id: 'used', label: 'Currently used' },
  { id: 'familiar', label: 'Familiar with' },
  { id: 'exploring', label: 'Exploring' },
];

export const SERVICE_TECH_CATEGORIES = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'security', label: 'Security' },
  { id: 'tools', label: 'Tools' },
  { id: 'deployment', label: 'Deployment' },
];

/**
 * One entry per technology, so a level is set once and reads the same in every service.
 * Used = in a project; familiar = coursework and labs; exploring = still learning.
 */
export const SERVICE_TECH = {
  HTML5: { category: 'frontend', level: 'used' },
  CSS3: { category: 'frontend', level: 'used' },
  JavaScript: { category: 'frontend', level: 'used' },
  React: { category: 'frontend', level: 'used' },
  Vite: { category: 'frontend', level: 'used' },
  'Three.js': { category: 'frontend', level: 'used' },
  Bootstrap: { category: 'frontend', level: 'familiar' },
  TypeScript: { category: 'frontend', level: 'exploring' },
  'Next.js': { category: 'frontend', level: 'exploring' },
  'Tailwind CSS': { category: 'frontend', level: 'exploring' },

  'Node.js': { category: 'backend', level: 'used' },
  'Express.js': { category: 'backend', level: 'used' },
  Python: { category: 'backend', level: 'used' },
  'REST APIs': { category: 'backend', level: 'used' },
  JWT: { category: 'backend', level: 'used' },
  'Socket.IO': { category: 'backend', level: 'used' },
  PHP: { category: 'backend', level: 'familiar' },

  SQL: { category: 'database', level: 'used' },
  SQLite: { category: 'database', level: 'used' },
  MySQL: { category: 'database', level: 'familiar' },
  PostgreSQL: { category: 'database', level: 'exploring' },
  MongoDB: { category: 'database', level: 'exploring' },

  SIEM: { category: 'security', level: 'used' },
  'Login Log Analysis': { category: 'security', level: 'used' },
  Helmet: { category: 'security', level: 'used' },
  bcrypt: { category: 'security', level: 'used' },
  'Blue Team Fundamentals': { category: 'security', level: 'familiar' },
  'Network Security': { category: 'security', level: 'familiar' },
  'Kali Linux': { category: 'security', level: 'familiar' },
  Nmap: { category: 'security', level: 'familiar' },
  Wireshark: { category: 'security', level: 'familiar' },
  'Burp Suite': { category: 'security', level: 'familiar' },
  'OWASP ZAP': { category: 'security', level: 'familiar' },
  Metasploit: { category: 'security', level: 'exploring' },

  'VS Code': { category: 'tools', level: 'used' },
  Git: { category: 'tools', level: 'used' },
  GitHub: { category: 'tools', level: 'used' },
  npm: { category: 'tools', level: 'used' },
  'Chrome DevTools': { category: 'tools', level: 'used' },
  'Claude Code': { category: 'tools', level: 'used' },
  Postman: { category: 'tools', level: 'familiar' },
  VirtualBox: { category: 'tools', level: 'familiar' },
  XAMPP: { category: 'tools', level: 'familiar' },
  phpMyAdmin: { category: 'tools', level: 'familiar' },

  Vercel: { category: 'deployment', level: 'used' },
  Linux: { category: 'deployment', level: 'familiar' },
  'CI/CD': { category: 'deployment', level: 'familiar' },
  Docker: { category: 'deployment', level: 'exploring' },
  'GitHub Actions': { category: 'deployment', level: 'exploring' },
  Netlify: { category: 'deployment', level: 'exploring' },
  Render: { category: 'deployment', level: 'exploring' },
};

/** `items` shows on the card; the rest shows in the service details. `tech` names are SERVICE_TECH keys. */
export const SERVICES = [
  {
    id: 'security-assessment',
    title: 'Cybersecurity & Security Assessment',
    items: [
      'Entry-level security reviews of small websites and networks',
      'Port, service and traffic checks with Nmap & Wireshark',
      'Clear findings with practical fixes',
    ],
    description:
      'A structured, entry-level look at how exposed a small website, server or network is. I work from Google Cybersecurity, CS406 and Blue Team Fundamentals training plus lab practice, and only on systems you own or have permission to test.',
    capabilities: [
      'Identify open ports, running services and unnecessary exposure with Nmap.',
      'Inspect TCP/IP and HTTP traffic in Wireshark to spot unencrypted or unexpected activity.',
      'Review basic configuration such as security headers, access controls and file permissions.',
      'Rank findings by risk and explain each fix in plain language.',
    ],
    appliedIn: ['Isolated VirtualBox security labs', 'Google Cybersecurity coursework', 'CS406 Information Security'],
    tech: ['Kali Linux', 'Nmap', 'Wireshark', 'Burp Suite', 'OWASP ZAP', 'Metasploit', 'Network Security', 'Blue Team Fundamentals', 'Python', 'VirtualBox'],
  },
  {
    id: 'full-stack',
    title: 'Full-Stack Web Development',
    items: [
      'React and JavaScript front ends',
      'Node.js & Express.js back ends with SQL storage',
      'Multi-module portals, from planning to deployment',
    ],
    description:
      'Complete web applications built end to end: the interface people use, the server behind it, the database that stores the records, and the deployment that puts it online.',
    capabilities: [
      'Build responsive, accessible interfaces with HTML5, CSS3, JavaScript and React.',
      'Develop Node.js and Express.js servers with validation, sign-in and role-based access.',
      'Design relational data models and connect them to working application modules.',
      'Add live updates where a workflow needs them, using Socket.IO.',
      'Manage code with Git and GitHub, and deploy to Vercel.',
    ],
    appliedIn: ['College Placement Management Portal', 'BlueWatch Mini-SOC', 'Personal Portfolio Website'],
    tech: [
      'HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Bootstrap', 'Tailwind CSS', 'Vite',
      'Node.js', 'Express.js', 'Python', 'PHP', 'REST APIs', 'JWT', 'Socket.IO',
      'SQLite', 'MySQL', 'PostgreSQL', 'MongoDB', 'SQL',
      'VS Code', 'Git', 'GitHub', 'Postman', 'npm', 'Chrome DevTools', 'Claude Code',
      'Docker', 'Linux', 'GitHub Actions', 'CI/CD', 'Vercel', 'Netlify', 'Render',
    ],
  },
  {
    id: 'soc-monitoring',
    title: 'SOC & Security Monitoring',
    items: [
      'Login event tracking and log storage',
      'Suspicious login review and alert triage',
      'Beginner-friendly SOC monitoring views',
    ],
    description:
      'Login and security event monitoring for small web applications, based on BlueWatch, the mini SOC I built to collect login activity, store it and highlight what deserves a closer look.',
    capabilities: [
      'Record login events and security logs in a searchable SQL store.',
      'Group repeated failed logins into incidents with a Python analyzer.',
      'Present events and alerts in a clear web monitoring dashboard.',
      'Apply Blue Team triage basics: review, prioritise and document.',
    ],
    appliedIn: ['BlueWatch Mini-SOC', 'Certified Blue Team Fundamentals (BTF)'],
    tech: ['SIEM', 'Login Log Analysis', 'Blue Team Fundamentals', 'Network Security', 'Wireshark', 'HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'Python', 'SQLite', 'SQL'],
  },
  {
    id: 'dashboard-ui',
    title: 'Dashboard & UI Development',
    items: [
      'Responsive dashboards and admin panels',
      'Reusable React components',
      'Light and dark themes, plus interactive 3D views',
    ],
    description:
      'Clear, responsive interfaces for data-heavy screens such as monitoring dashboards, admin panels and portals, designed to work well on phones and desktops.',
    capabilities: [
      'Turn requirements into organised layouts with filters, tables, cards and status views.',
      'Build reusable components with consistent spacing, colours and themes.',
      'Support keyboard use, readable contrast and reduced-motion preferences.',
      'Create interactive 3D scenes with Three.js when they add value.',
    ],
    appliedIn: ['BlueWatch Mini-SOC dashboard', 'College Placement Management Portal', 'Personal Portfolio Website'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Vite', 'Three.js', 'Bootstrap', 'Tailwind CSS', 'TypeScript', 'Next.js', 'VS Code', 'Chrome DevTools'],
  },
  {
    id: 'web-app-security',
    title: 'Web Application Security',
    items: [
      'Input validation, rate limiting & security headers',
      'Safer sign-in, sessions and access control',
      'OWASP Top 10 awareness checks',
    ],
    description:
      'Practical protection built into web applications, covering common weaknesses from the OWASP Top 10. Best suited to hardening small Node.js and Express.js applications during development.',
    capabilities: [
      'Validate input on the server and use parameterised SQL queries.',
      'Add rate limiting and HTTP security headers with Express.js and Helmet.',
      'Protect accounts with bcrypt password hashing, signed JWTs and role checks.',
      'Inspect requests and responses with Burp Suite and OWASP ZAP in a test environment.',
    ],
    appliedIn: ['College Placement Management Portal', 'Portfolio contact API', 'Web security labs'],
    tech: ['Helmet', 'bcrypt', 'JWT', 'Burp Suite', 'OWASP ZAP', 'Node.js', 'Express.js', 'SQL', 'Chrome DevTools', 'Postman'],
  },
  {
    id: 'api-integration',
    title: 'API Development & Integration',
    items: [
      'REST APIs with Node.js & Express.js',
      'Token sign-in and role-based access',
      'Connecting front ends, databases & outside services',
    ],
    description:
      'Well-organised REST APIs that connect interfaces, databases and outside services, with predictable responses and helpful errors.',
    capabilities: [
      'Design REST routes with clear JSON requests, responses and status codes.',
      'Secure endpoints with JWT, role checks, validation and rate limiting.',
      'Push real-time updates to the browser with Socket.IO.',
      'Test endpoints, error cases and payloads with Postman.',
      'Collect and structure webpage data with Python when no API is available and the site allows it.',
    ],
    appliedIn: ['College Placement Management Portal', 'Portfolio contact API', 'Python Web Scraping Project'],
    tech: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Socket.IO', 'Python', 'PHP', 'JavaScript', 'SQLite', 'Postman', 'Git', 'GitHub', 'Vercel', 'Render'],
  },
  {
    id: 'database-design',
    title: 'Database Design & Management',
    items: [
      'Relational schema design in SQLite & MySQL',
      'SQL queries for records, search and reports',
      'Audit logs and organised data storage',
    ],
    description:
      'Structured databases that keep application records accurate and easy to query, from the first table design to everyday queries and maintenance.',
    capabilities: [
      'Plan tables, keys and relationships around real workflows.',
      'Write SQL for listing, searching, filtering and reporting.',
      'Connect databases to Node.js applications with parameterised queries.',
      'Store audit logs and event history for later review.',
      'Manage MySQL databases with phpMyAdmin and XAMPP.',
    ],
    appliedIn: ['College Placement Management Portal', 'BlueWatch Mini-SOC', 'Database coursework'],
    tech: ['SQL', 'SQLite', 'MySQL', 'PostgreSQL', 'MongoDB', 'phpMyAdmin', 'XAMPP', 'Node.js', 'Python', 'PHP'],
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA) – Currently Pursuing',
    institution: 'MES Kalladi College Mannarkkad (Autonomous)',
    period: 'Expected Graduation: April 2027',
    score: 'Current SGPA: 7.742',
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
  { label: 'Cyber Lab', href: '#cyber-lab' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
