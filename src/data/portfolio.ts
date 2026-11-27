// Portfolio Data - V Swetha

export const siteConfig = {
  name: "V Swetha",
  title: "V SWETHA",
  role: "Software Developer | Specializing in AI/ML, NLP, & Full-Stack Web",
  bio: "Engineering robust machine learning pipelines, IoT embedded systems, and scalable backend applications. Proven track record in National Level technical expos, enterprise software engineering with Infosys Springboard, and globally verified MongoDB development.",
  email: "swethasweth1923@gmail.com",
  phone: "+91 91828 99591",
  location: "Bengaluru, India",
  github: "https://github.com/swethasweth19",
  linkedin: "https://linkedin.com/in/v-swetha-5b9996329",
  profileImage: "/assets/profile.jpg",
  resumeUrl: "/V_Swetha_Resume.pdf",
  statusText: "Open to Software & AI/ML Roles",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#credentials" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements & Photos", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const techStackPills = ["Python", "AI/ML", "Agentic AI", "n8n", "MongoDB", "DSA", "Java"];

export const quickStats = {
  education: "B.Tech CSE (AI & ML)",
  cgpa: 8.93,
  top_award: "2nd Prize National Expo",
  internship: "Infosys Springboard",
};

export interface Project {
  id: string;
  title: string;
  badges: string[];
  techStack: string;
  summary: string;
  detailedSummary: string;
  challenge: string;
  solution: string;
  outcome: string;
  sourceUrl: string;
  secondaryUrl: string;
  secondaryLabel: string;
  featured: boolean;
}

export const flagshipProjects: Project[] = [
  {
    id: "medassist-ai",
    title: "MedAssist AI",
    badges: ["Infosys Springboard 7.0", "Clinical AI"],
    techStack: "Python · FastAPI · scikit-learn · Clinical AI",
    summary: "Intelligent disease prediction and clinical risk assessment platform.",
    detailedSummary: "Clinical decision-support backend that parses patient symptoms, runs predictive classification models, calculates multi-level risk scores (Low to Critical), and delivers personalized treatment recommendations.",
    challenge: "Processing multidimensional patient symptom vectors in real time while maintaining sub-second inference speeds, secure session management, and robust error handling for diagnostic data.",
    solution: "Architected an asynchronous FastAPI backend in Python 3.11 with scikit-learn models for inference. Configured JWT authentication, structured SQLite schemas, and optimized endpoints for low-latency diagnostic predictions.",
    outcome: "Sub-second prediction latency, robust clinical symptom categorization, and containerized deployment via Docker.",
    sourceUrl: "https://github.com/swethasweth19/MedAssist",
    secondaryUrl: "#contact",
    secondaryLabel: "Discuss Project",
    featured: true,
  },
  {
    id: "smart-mirror-vox",
    title: "SmartMirror-Vox",
    badges: ["IoT & Edge", "Voice AI"],
    techStack: "Python · Raspberry Pi · Speech APIs · IoT & Edge",
    summary: "IoT voice-enabled interactive smart mirror with custom wake words.",
    detailedSummary: "A voice-activated edge computing display device built on Raspberry Pi, supporting hands-free voice commands (\"Hey Jarvis/Lisa\") for weather, news, calendars, and system controls.",
    challenge: "Executing continuous speech recognition, real-time widget rendering, and multiple external API queries simultaneously caused high CPU throttling and audio input delay on low-power hardware.",
    solution: "Decoupled voice trigger listening using an efficient local wake-word engine (\"Hey Jarvis/Lisa\"). Built asynchronous backend polling scripts in Python that batched and cached API responses (weather, news feeds) to eliminate display lag.",
    outcome: "Cut response latency to under 2 seconds and boosted overall system processing efficiency by 30% without hardware overheating.",
    sourceUrl: "https://github.com/swethasweth19",
    secondaryUrl: "https://github.com/swethasweth19",
    secondaryLabel: "Architecture",
    featured: true,
  },
  {
    id: "trash-to-tech",
    title: "Trash to Tech",
    badges: ["2nd Prize National Expo", "Computer Vision"],
    techStack: "Python · MobileNetV2 · Computer Vision · 2nd Prize National Expo",
    summary: "Smart waste classification system powered by deep learning & 4R methodology.",
    detailedSummary: "Machine learning-based automated waste segregation platform that classifies municipal waste streams into recyclables, biodegradable, and hazardous materials.",
    challenge: "Real-world waste items exhibit heavy deformation, varying lighting conditions, and cluttered backgrounds, leading to low classification accuracy in standard off-the-shelf CNN models.",
    solution: "Engineered a comprehensive image augmentation corpus and fine-tuned MobileNetV2 with transfer learning for optimal edge latency. Built a 4R (Reduce, Reuse, Recycle, Recover) mapping system that dictates actionable sorting steps.",
    outcome: "Achieved >85% classification accuracy across complex waste items. Awarded 2nd Prize out of 50+ collegiate teams at the National Level Project Expo before 500+ attendees.",
    sourceUrl: "https://github.com/swethasweth19",
    secondaryUrl: "#expo-gallery",
    secondaryLabel: "View Expo Photos",
    featured: true,
  },
  {
    id: "nlp-pipeline",
    title: "NLP Text Processing & Lemmatization Pipeline",
    badges: ["COLA Dataset", "NLP Pipeline"],
    techStack: "Python · NLTK · NLP Corpus · NLP Pipeline",
    summary: "Automated syntactic parsing, lemmatization & feature reduction pipeline.",
    detailedSummary: "High-efficiency NLP text-processing framework developed on the Corpus of Linguistic Acceptability (CoLA), optimizing unstructured text for machine learning models.",
    challenge: "Complex natural language datasets contain extensive morphological noise, grammatical irregularities, and redundant tokens that degrade classification training performance.",
    solution: "Engineered a multi-phase preprocessing pipeline implementing WordNet lemmatization, regex tokenization, custom stop-word filtering, and n-gram vectorization.",
    outcome: "Reduced raw feature space by 40% while preserving grammatical context, accelerating downstream model training velocity significantly.",
    sourceUrl: "https://github.com/swethasweth19/Lemmetization",
    secondaryUrl: "https://github.com/swethasweth19/Lemmetization",
    secondaryLabel: "Pipeline Details",
    featured: true,
  },
];

export const additionalProjects: Project[] = [
  {
    id: "snake-game",
    title: "Python Snake Game",
    badges: ["Game Dev", "Algorithms"],
    techStack: "Python · Pygame / GUI · Algorithms · Game Dev",
    summary: "Classic interactive 2D arcade game with precise collision logic.",
    detailedSummary: "Designed and implemented a responsive Python game featuring grid-based collision detection algorithms, real-time score tracking, and smooth frame rate optimization.",
    challenge: "Managing real-time input event handling, boundary collision checks, and tail segment updates without stuttering or input queue desync.",
    solution: "Engineered an efficient queue-based position update algorithm and frame-rate clock limiter to keep execution at a stable 60 FPS.",
    outcome: "Fluid gameplay, accurate spatial collision response, and clean modular Python code structure.",
    sourceUrl: "https://github.com/swethasweth19",
    secondaryUrl: "https://github.com/swethasweth19",
    secondaryLabel: "Game Engine",
    featured: false,
  },
  {
    id: "algorithmic-solving",
    title: "Algorithmic Problem Solving",
    badges: ["DSA", "Competitive"],
    techStack: "C++ · Java · Data Structures · Problem Solving",
    summary: "Optimized solutions for complex graph, dynamic programming & tree problems.",
    detailedSummary: "Continuous algorithmic repository containing verified solutions for LeetCode challenges, focusing on optimal time complexity, memory allocation, and clean modular code.",
    challenge: "Overcoming strict time/space complexity limits in large test-case sets (e.g. O(N²) naive approaches causing Time Limit Exceeded errors).",
    solution: "Employed two-pointer techniques, monotonic stacks, binary indexed trees, and memoization/bottom-up DP tables in C++ and Java.",
    outcome: "Clean, tested implementations demonstrating solid computer science fundamentals, ready for technical interviews.",
    sourceUrl: "https://github.com/swethasweth19/leetcode",
    secondaryUrl: "https://github.com/swethasweth19",
    secondaryLabel: "Solutions Repo",
    featured: false,
  },
];

export interface Certification {
  title: string;
  issuer: string;
  badge: string;
  description: string;
  tags: string[];
  featured: boolean;
}

export const certifications: Certification[] = [
  {
    title: "MongoDB Certified Associate Developer",
    issuer: "MongoDB Inc. • Official Certification",
    badge: "Globally Verified",
    description: "Rigorous, proctored verification covering high-performance schema design, aggregation pipelines, document modeling, ACID transactions, and indexing strategies.",
    tags: ["Industry Standard", "NoSQL Architect", "Global Verified Status"],
    featured: true,
  },
  {
    title: "Oracle Certified Generative AI Professional",
    issuer: "Oracle University • Global Credential",
    badge: "Globally Verified",
    description: "Validates professional competence in Large Language Model (LLM) fine-tuning, RAG (Retrieval-Augmented Generation) architectures, vector databases, and semantic search.",
    tags: ["GenAI Engineering", "LLM & RAG", "Global Verified Status"],
    featured: true,
  },
  {
    title: "Welcome to ServiceNow",
    issuer: "ServiceNow • Micro-Certification",
    badge: "Micro-Certified",
    description: "ServiceNow Platform Fundamentals & System Administration Workflows",
    tags: ["Platform Admin"],
    featured: false,
  },
  {
    title: "NPTEL: The Joy of Computing Using Python",
    issuer: "IIT Madras • NPTEL",
    badge: "Elite Certification",
    description: "IIT Madras / Elite Certification in Algorithmic Problem Solving",
    tags: ["IIT Madras", "Python"],
    featured: false,
  },
  {
    title: "Data Analytics Virtual Job Simulation",
    issuer: "Forage (Accenture)",
    badge: "Practical Credential",
    description: "Data modeling, visualization & predictive insights",
    tags: ["Data Analytics"],
    featured: false,
  },
];

export interface SkillCategory {
  title: string;
  badge?: string;
  skills: string[];
  icon: string;
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: ["Python", "Java", "C", "C++"],
    icon: "code",
  },
  {
    title: "Web & Backend Frameworks",
    skills: ["FastAPI", "Flask", "HTML5", "CSS3", "RESTful APIs"],
    icon: "globe",
  },
  {
    title: "Databases & Cloud",
    badge: "Globally Verified",
    skills: ["MongoDB ✓ Certified", "MySQL", "ServiceNow (CSA)", "SQLite"],
    icon: "database",
  },
  {
    title: "AI / ML & Data Science",
    skills: ["Machine Learning", "NLP", "Generative AI", "Deep Learning", "scikit-learn", "MobileNetV2", "NLTK", "Pandas & NumPy", "Power BI"],
    icon: "brain",
  },
  {
    title: "Tools, DevOps & Hardware",
    skills: ["Git & GitHub", "Docker", "Raspberry Pi (IoT)", "Integration Testing", "Unity 3D", "Linux / CLI"],
    icon: "wrench",
  },
];

export interface ExperienceItem {
  title: string;
  period: string;
  organization: string;
  description: string;
  bullets?: string[];
  type: "work" | "education";
  badge?: string;
}

export const experienceItems: ExperienceItem[] = [
  {
    title: "Infosys Springboard Internship 7.0",
    period: "August 2026 – Present",
    organization: "Infosys • Batch 3 (Competitive Selection)",
    description: "Selected for the premier technical internship program bridging core academic computer science with real-world enterprise architectures.",
    bullets: [
      "Mastering enterprise software engineering practices, scalable backend design, and production ML pipelines.",
      "Engaging in specialized engineering modules targeting 100% completion in enterprise technologies.",
    ],
    type: "work",
  },
  {
    title: "Technical Quiz Coordinator",
    period: "2025",
    organization: "Ikya Inter-College Tech Fest",
    description: "Led the organization, technical question curation, and event execution for the flagship inter-collegiate technical quiz competition with hundreds of participants.",
    type: "work",
  },
  {
    title: "B.Tech in Computer Science (AI & ML)",
    period: "2023 – 2027",
    organization: "Nagarjuna College of Engineering and Technology, Bengaluru",
    description: "Deep focus on Artificial Intelligence, Machine Learning, Data Structures & Algorithms, Natural Language Processing, and Distributed Systems.",
    badge: "CGPA: 8.93 / 10",
    type: "education",
  },
  {
    title: "Intermediate (MPC)",
    period: "2021 – 2023",
    organization: "Narayana Junior College, Hindupur",
    description: "Mathematics, Physics, and Chemistry foundation with emphasis on problem solving and quantitative reasoning.",
    badge: "Score: 90%",
    type: "education",
  },
];

export interface AchievementGallery {
  id: string;
  title: string;
  badge: string;
  badgeColor: string;
  subtitle: string;
  description: string;
  photos: { src: string; alt: string; caption: string }[];
  tags?: string[];
}

export const achievements: AchievementGallery[] = [
  {
    id: "expo-gallery",
    title: "National Level Project Expo",
    badge: "2ND PRIZE WINNER",
    badgeColor: "gold",
    subtitle: "Tech Vision 2026 • CMR Institute of Technology, Bengaluru",
    description: "Awarded 2nd Prize for architecting \"Trash to Tech\" — a deep learning waste classification model using MobileNetV2 and 4R sustainability mapping, demonstrated live before 500+ attendees and jury members.",
    photos: [
      { src: "/assets/expo1.jpg", alt: "CMRIT Project Expo Gate", caption: "Tech Vision 2026 National Expo at CMRIT campus gate with our engineering team" },
      { src: "/assets/expo2.jpg", alt: "Project Live Hardware & ML Demo", caption: "Live Project Setup: Workstations running Trash to Tech classification models and IoT display modules" },
      { src: "/assets/expo3.jpg", alt: "Auditorium Presentation", caption: "Team in the Digital Library & Auditorium at CMRIT awaiting the final results" },
      { src: "/assets/expo4.jpg", alt: "National Expo Winners Team Photo", caption: "Our Team after winning the 2nd Prize at the National Project Expo, CMRIT B-Block" },
    ],
  },
  {
    id: "quiz-gallery",
    title: "Ikya Technical Quiz Lead",
    badge: "LEADERSHIP",
    badgeColor: "emerald",
    subtitle: "Inter-College Fest Coordinator",
    description: "Curated algorithmic and technical rounds, coordinated live scoring systems, and managed stage operations for participants across multiple engineering institutes.",
    photos: [
      { src: "/assets/quiz1.jpg", alt: "Ikya Technical Quiz Event", caption: "Ikya Technical Quiz in session with stage coordination and participant teams" },
      { src: "/assets/quiz2.jpg", alt: "Auditorium Quiz Audience", caption: "Auditorium crowd and participants engaging in technical buzzer rounds" },
      { src: "/assets/quiz3.jpg", alt: "Coordination Team Photo", caption: "Organizing committee and lead coordinators managing stage operations" },
    ],
  },
  {
    id: "cricket-gallery",
    title: "Inter-Department Cricket Winners",
    badge: "CHAMPIONS",
    badgeColor: "cyan",
    subtitle: "Athletics & Department Tournament",
    description: "Champions of the annual Inter-Department Cricket Tournament, demonstrating athletic stamina, strategic field management, and high-pressure teamwork.",
    photos: [
      { src: "/assets/cricket1.jpg", alt: "Cricket Winners Trophy", caption: "Championship celebration and team victory moment on the cricket field" },
      { src: "/assets/cricket2.jpg", alt: "Cricket Team On Field", caption: "Team celebration on the sports grounds after the final match win" },
      { src: "/assets/cricket3.jpg", alt: "Cricket Tournament Champions", caption: "Post-tournament champions gathering with department medals" },
    ],
  },
  {
    id: "agentic-ai",
    title: "Agentic AI & Advanced Workshops",
    badge: "SPECIALIZATION",
    badgeColor: "purple",
    subtitle: "Industry Practical Sessions",
    description: "Completed intensive training on Agentic AI frameworks, autonomous agent loops, prompt engineering, and tool-augmented generation pipelines.",
    photos: [],
    tags: ["Agent Workflows", "Tool Augmentation", "Autonomous Loops"],
  },
];