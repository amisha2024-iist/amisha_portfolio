export interface SocialLink {
  label: string;
  url: string;
  isPlaceholder: boolean;
  placeholderNote: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  association: string;
  category: 'AI & GenAI' | 'IoT & Sustainability' | 'Engineering Research';
  image: string;
  imageAlt: string;
  description: string;
  contribution: string;
  stackLabel: string;
  stack: string[];
  githubUrl: string;
  demoUrl: string;
  screenshotNote: string;
}

export interface TimelineItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  isPlaceholderDate: boolean;
  summary: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  datePlaceholder: string;
  proofPlaceholder: string;
  description: string;
}

export interface LearningItem {
  id: string;
  topic: string;
  focus: string;
  statusLabel: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Amisha Namdev',
  headline: "Hi, I'm Amisha Namdev.",
  tagline: 'Building at the intersection of AI, technology and real-world problem solving.',
  introParagraph:
    'I am a third-year B.Tech Computer Science Engineering student at Indore Institute of Science and Technology (IIST), Indore. I explore Generative AI, Document AI, and software systems while strengthening my core computer science fundamentals.',
  location: 'Indore, Madhya Pradesh, India',
  degree: 'B.Tech in Computer Science Engineering',
  college: 'Indore Institute of Science and Technology (IIST), Indore',
  currentStanding: '3rd Year, 5th Semester',
  expectedGraduation: '2028',
  // Replace with your own photo path (e.g. '/assets/amisha-photo.jpg') after placing it in public/assets/
  portraitImage: '/src/assets/images/amisha_portrait_1795710420229.jpg',
  portraitCaption: 'B.Tech CSE · IIST Indore · Class of 2028',
  // Replace with '/Amisha_Namdev_Resume.pdf' once you place your PDF in public/
  customResumePath: '/Amisha_Namdev_Resume.pdf',
  careerInterests: [
    'AI Engineering',
    'Generative AI',
    'Software Development',
    'Product Development',
    'Entrepreneurship',
  ],
  contact: {
    email: {
      value: '[Add your professional email]',
      isPlaceholder: true,
      placeholderNote: 'Update PORTFOLIO_PROFILE.contact.email.value in src/data/portfolioData.ts',
    },
    linkedin: {
      label: 'LinkedIn',
      url: '#placeholder-linkedin',
      displayUrl: '[Add your LinkedIn profile URL]',
      isPlaceholder: true,
      placeholderNote: 'Update PORTFOLIO_PROFILE.contact.linkedin.url in src/data/portfolioData.ts',
    },
    github: {
      label: 'GitHub',
      url: '#placeholder-github',
      displayUrl: '[Add your GitHub profile URL]',
      isPlaceholder: true,
      placeholderNote: 'Update PORTFOLIO_PROFILE.contact.github.url in src/data/portfolioData.ts',
    },
  },
};

export const HERO_SUMMARY_STRIP = [
  { label: 'Program', value: 'B.Tech CSE' },
  { label: 'Current Standing', value: '3rd Year · 5th Sem' },
  { label: 'Institution', value: 'IIST, Indore' },
  { label: 'Graduation', value: 'Expected 2028' },
];

export const ABOUT_STORY = [
  'I am a third-year Computer Science Engineering undergraduate at Indore Institute of Science and Technology (IIST), Indore, focused on building a strong foundation in software engineering and applied Artificial Intelligence.',
  'My curiosity sits at the boundary where emerging technologies—particularly Generative AI, Large Language Models, and Document AI—can solve practical, everyday problems. Through national hackathons and student innovation challenges, I enjoy taking ambiguous problem statements, breaking them down structurally, and exploring how software and technology concepts fit together.',
  'Alongside exploring AI tooling, speech-to-text, and vector search workflows, I am steadily sharpening my core computer science fundamentals in Data Structures, Algorithms, Object-Oriented Programming, DBMS, and Operating Systems so I can grow into a dependable, product-minded software engineer.',
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    subtitle: 'Core syntax, algorithmic problem solving, and systems programming.',
    items: ['Python', 'C++', 'C'],
  },
  {
    id: 'cs-core',
    index: '02',
    title: 'Computer Science',
    subtitle: 'Foundational coursework and computational theory.',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Architecture',
      'Algorithms',
    ],
  },
  {
    id: 'ai-genai',
    index: '03',
    title: 'AI and Generative AI',
    subtitle: 'Applied language workflows, retrieval concepts, and speech pipelines.',
    items: [
      'Generative AI',
      'LLM Integration',
      'Document AI',
      'NLP Concepts',
      'Speech-to-Text',
      'Vector Database Concepts',
    ],
  },
  {
    id: 'tools-tech',
    index: '04',
    title: 'Tools and Technologies',
    subtitle: 'Frameworks, APIs, developer tooling, hardware platforms, and sustainability tech.',
    items: [
      'Streamlit',
      'Google Gemini API',
      'OpenAI Whisper',
      'PyPDF2',
      'ChromaDB',
      'Firebase',
      'SQLite',
      'Git and GitHub',
      'Linux',
      'AMD Ryzen AI',
      'ROCm',
      'ESP32',
      'LoRaWAN',
      'IoT',
      'Digital MRV',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'researchmate',
    index: '01',
    title: 'ResearchMate — AI Research Copilot',
    subtitle: 'Bilingual academic research assistant concept for students',
    association: 'AMD Slingshot Hackathon',
    category: 'AI & GenAI',
    image: '/src/assets/images/project_researchmate_1795710421149.jpg',
    imageAlt: 'ResearchMate AI research copilot interface and semantic document workflow preview',
    description:
      'An AI-oriented research assistant concept for college students, designed to support PDF uploads, document understanding, voice input, and Hindi/English interaction.',
    contribution:
      'Conceptualized the student research workflow, explored PDF text extraction with PyPDF2 and vector indexing with ChromaDB, and structured bilingual voice-to-query interaction ideas.',
    stackLabel: 'Technologies Explored',
    stack: [
      'Python',
      'Streamlit',
      'Google Gemini 1.5 Flash',
      'OpenAI Whisper',
      'PyPDF2',
      'ChromaDB',
      'AMD Ryzen AI',
      'ROCm',
    ],
    githubUrl: '#placeholder-repo-researchmate',
    demoUrl: '#placeholder-demo-researchmate',
    screenshotNote: 'Replace with verified project screenshots in src/data/portfolioData.ts',
  },
  {
    id: 'charnova',
    index: '02',
    title: 'Project Aether / CharNova — Biochar and Carbon Technology',
    subtitle: 'IoT-enabled biochar monitoring and Digital MRV concept',
    association: 'IIT Delhi E-Cell / BeCon Blueprint',
    category: 'IoT & Sustainability',
    image: '/src/assets/images/project_charnova_1795710421140.jpg',
    imageAlt: 'Project Aether CharNova smart pyrolysis IoT sensor node architecture preview',
    description:
      'A technology-driven biochar solution concept involving Smart Pyrolysis Nodes, ESP32, LoRaWAN, and Digital MRV.',
    contribution:
      'Researched the system blueprint connecting mobile pyrolysis hardware concepts with low-power LoRaWAN telemetry, carbon-credit MRV traceability, and Aether-Gel dust suppression applications.',
    stackLabel: 'Research Areas & Technologies',
    stack: [
      'Smart Pyrolysis Nodes',
      'ESP32',
      'LoRaWAN',
      'Digital MRV',
      'Mobile Pyrolysis',
      'Carbon-Credit Workflows',
      'Aether-Gel Dust Suppression',
      'IoT Sustainability',
    ],
    githubUrl: '#placeholder-repo-charnova',
    demoUrl: '#placeholder-demo-charnova',
    screenshotNote: 'Replace with hardware schematic or pitch deck visuals in src/data/portfolioData.ts',
  },
  {
    id: 'aerothon-2026',
    index: '03',
    title: 'Aerothon 2026 — Physics-Informed Digital Twin',
    subtitle: 'Technical research and problem-statement analysis',
    association: 'HAL & IIT Indore',
    category: 'Engineering Research',
    image: '/src/assets/images/project_aerothon_1795710421593.jpg',
    imageAlt: 'Aerothon 2026 physics-informed digital twin aerospace mesh visualization',
    description:
      'Contributed to technical research, problem understanding, and presentation development for a Physics-Informed Digital Twin problem statement.',
    contribution:
      'Focused specifically on literature review, engineering problem framing, and technical presentation preparation. No fabricated implementation or deployment claims.',
    stackLabel: 'Focus Areas',
    stack: [
      'Physics-Informed Digital Twin',
      'Technical Research',
      'Problem Understanding',
      'Presentation Development',
    ],
    githubUrl: '#placeholder-repo-aerothon',
    demoUrl: '#placeholder-demo-aerothon',
    screenshotNote: 'Add presentation deck preview or research summary link when ready',
  },
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    id: 'gsa',
    index: '01',
    role: 'Google Student Ambassador',
    organization: 'Campus Technology Community',
    period: '[Add verified start & end dates]',
    isPlaceholderDate: true,
    summary:
      'Student technology community exposure and campus engagement, helping connect peers with developer learning resources and technical curiosity.',
    highlights: [
      'Community outreach and student developer engagement.',
      '[Add verified activities, workshops, or cohort details here]',
    ],
  },
  {
    id: 'aerothon',
    index: '02',
    role: 'Participant — Technical Research & Presentation',
    organization: 'Aerothon 2026 (HAL & IIT Indore)',
    period: '[Add verified month / year]',
    isPlaceholderDate: true,
    summary:
      'Contributed to technical research, problem statement analysis, and presentation development for a Physics-Informed Digital Twin challenge.',
    highlights: [
      'Analyzed problem constraints and domain literature around Physics-Informed Digital Twins.',
      'Synthesized technical findings into structured presentation material.',
    ],
  },
  {
    id: 'becon-blueprint',
    index: '03',
    role: 'Participant — Project Aether / CharNova',
    organization: 'IIT Delhi E-Cell / BeCon Blueprint',
    period: '[Add verified month / year]',
    isPlaceholderDate: true,
    summary:
      'Developed a technology-driven biochar and sustainability concept combining Smart Pyrolysis Nodes, ESP32, LoRaWAN, and Digital MRV workflows.',
    highlights: [
      'Explored mobile pyrolysis, carbon-credit MRV traceability, and Aether-Gel dust suppression.',
      'Mapped IoT telemetry architecture concepts for decentralized carbon tracking.',
    ],
  },
  {
    id: 'amd-slingshot',
    index: '04',
    role: 'Participant — ResearchMate',
    organization: 'AMD Slingshot Hackathon',
    period: '[Add verified month / year]',
    isPlaceholderDate: true,
    summary:
      'Designed ResearchMate, an AI-oriented research assistant concept for college students featuring PDF ingestion, voice queries, and Hindi/English interaction.',
    highlights: [
      'Explored Gemini 1.5 Flash, Whisper, PyPDF2, ChromaDB, and Streamlit in a unified concept.',
      'Investigated local AI compute alignment with AMD Ryzen AI and ROCm.',
    ],
  },
  {
    id: 'sih',
    index: '05',
    role: 'Participant — AI Learning Concept Research',
    organization: 'Smart India Hackathon',
    period: '[Add verified edition / year]',
    isPlaceholderDate: true,
    summary:
      'Researched AI-enabled personalized learning systems, focusing on competency-gap identification and automated quiz/MCQ generation.',
    highlights: [
      'Studied adaptive assessment workflows for identifying student learning gaps.',
      'Structured conceptual designs for automated quiz and MCQ generation.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-gsa',
    title: 'Google Student Ambassador',
    context: 'Student Technology Community',
    datePlaceholder: 'Date: [Add verified term]',
    proofPlaceholder: 'Proof: [Add badge / appointment letter link]',
    description:
      'Selected for student technology community engagement and campus developer ecosystem participation.',
  },
  {
    id: 'ach-amd',
    title: 'AMD Slingshot Hackathon',
    context: 'ResearchMate — AI Research Copilot',
    datePlaceholder: 'Date: [Add verified date]',
    proofPlaceholder: 'Proof: [Add participation certificate link]',
    description:
      'Explored bilingual AI document & voice research assistance tailored for college students.',
  },
  {
    id: 'ach-iitd',
    title: 'IIT Delhi E-Cell / BeCon Blueprint',
    context: 'Project Aether / CharNova',
    datePlaceholder: 'Date: [Add verified date]',
    proofPlaceholder: 'Proof: [Add submission / certificate link]',
    description:
      'Developed an IoT-enabled biochar, mobile pyrolysis, and Digital MRV sustainability concept.',
  },
  {
    id: 'ach-aerothon',
    title: 'Aerothon 2026 (HAL & IIT Indore)',
    context: 'Physics-Informed Digital Twin',
    datePlaceholder: 'Date: [Add verified date]',
    proofPlaceholder: 'Proof: [Add participation record link]',
    description:
      'Contributed technical research, problem understanding, and presentation preparation.',
  },
  {
    id: 'ach-sih',
    title: 'Smart India Hackathon',
    context: 'AI-Enabled Personalized Learning',
    datePlaceholder: 'Date: [Add verified edition]',
    proofPlaceholder: 'Proof: [Add team / certificate link]',
    description:
      'Researched competency-gap identification and AI-assisted quiz/MCQ generation workflows.',
  },
];

export const EDUCATION = {
  institution: 'Indore Institute of Science and Technology (IIST), Indore',
  location: 'Indore, Madhya Pradesh, India',
  degree: 'Bachelor of Technology (B.Tech) in Computer Science Engineering',
  status: '3rd Year · 5th Semester',
  graduation: 'Expected 2028',
  coursework: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems (DBMS)',
    'Operating Systems',
    'Computer Architecture',
    'Algorithms',
  ],
};

// Update this array anytime to reflect your current focus areas.
export const CURRENTLY_LEARNING: LearningItem[] = [
  {
    id: 'dsa-python',
    topic: 'DSA in Python',
    focus: 'Arrays, trees, graphs, recursion, and dynamic programming patterns for technical interviews.',
    statusLabel: 'Active Practice',
  },
  {
    id: 'ai-engineering',
    topic: 'AI Engineering',
    focus: 'End-to-end LLM application architecture, retrieval pipelines, evaluation, and latency awareness.',
    statusLabel: 'Building Concepts',
  },
  {
    id: 'generative-ai',
    topic: 'Generative AI',
    focus: 'Document AI, multimodal prompting, embeddings, and practical Gemini API integrations.',
    statusLabel: 'Ongoing Exploration',
  },
  {
    id: 'software-dev',
    topic: 'Software Development',
    focus: 'Clean modular code, version control workflows with Git, database modeling, and full-stack fundamentals.',
    statusLabel: 'Core Track',
  },
];
