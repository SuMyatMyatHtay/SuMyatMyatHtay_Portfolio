export const navItems = [
  { label: "Home", href: "/" },
  { label: "Education", href: "/education" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
];

export const quickFacts = [
  "Software Engineering @ SMU",
  "AI + Full-stack Engineering",
  "Hackathon Builder",
  "Product-minded Developer",
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "PHP", "C#", "C++", "Ruby"],
  },
  {
    title: "Frontend",
    items: [
      "Next.js",
      "React",
      "Vue.js",
      "Angular",
      "HTML/CSS",
      "Tailwind CSS",
      "Responsive UI",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "Express", "FastAPI", "Laravel", "Supabase", "PostgreSQL", "MySQL", "MongoDB", "TimescaleDB", "DynamoDB", "Apache Kafka", "REST APIs", "WebSockets"],
  },
  {
    title: "AI & Automation",
    items: [
      "LLM workflows",
      "AI agents",
      "Claude Agent SDK",
      "MCP",
      "Prompt design",
      "Computer vision",
      "RAG concepts",
    ],
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "AWS Bedrock", "Docker", "Git", "GitHub", "Vercel"],
  },
  {
    title: "Creative Tech",
    items: ["Unity", "Unreal Engine", "Game development", "XR concepts"],
  },
];

export const education = [
  {
    period: "Aug 2025 – Dec 2028 (expected)",
    school: "Singapore Management University",
    shortName: "SMU",
    logo: "/education/smu-logo.jpg",
    website: "https://www.smu.edu.sg/",
    location: "Singapore",
    programme: "Bachelor of Science (Software Engineering)",
    description: "Second Major in Artificial Intelligence",
    highlights: [
      "Teaching Assistant for Data Management",
      "Honorary Finance Secretary, SMU Artificial Intelligence Club",
    ],
  },
  {
    period: "Apr 2022 – Apr 2025",
    school: "Singapore Polytechnic",
    shortName: "SP",
    logo: "/education/sp-logo.png",
    website: "https://www.sp.edu.sg/",
    location: "Singapore",
    programme: "Diploma in Information Technology",
    description:
      "Specialisation in Immersive Simulation and minor in 5G & AIoT",
    highlights: [
      "Top 10% of the cohort in AY2023–2024, Gold with Honours, and Director’s Honor Roll Award",
      "Distinction in Application Development Studio (top 5% of the cohort)",
      "School of Computing Ambassador",
      "Events Department Head, School of Computing Club",
      "School Representative, Lifesaving Nationals Still Water Championship",
    ],
  },
];

export const experiences = [
  {
    group: "Professional experience",
    period: "Sep 2026 – Nov 2026",
    organisation: "Claude Singapore Community",
    role: "AI & Cloud Solutions Intern",
    bullets: [
      "Led end-to-end AI agent development using the Claude Agent SDK, MCP, and AWS Bedrock.",
      "Designed, deployed, and maintained cloud infrastructure with AWS Lambda, API Gateway, S3, DynamoDB, Step Functions, and IAM.",
    ],
  },
  {
    group: "Professional experience",
    period: "Jan 2025 – Aug 2025",
    organisation: "Octopus8",
    role: "Software Developer & Data Analyst",
    location: "Singapore",
    bullets: [
      "Developed and maintained production applications and interfaces for O8 Pay, Dovecare, and CiviCRM, fixing defects and improving operational workflows.",
      "Migrated, transformed, and integrated data across systems, and analysed and visualised it with Power BI and Tableau.",
      "Coordinated delivery workflows and tracked implementation progress across stakeholders.",
    ],
  },
  {
    group: "Professional experience",
    period: "Mar 2024 – Jan 2025",
    organisation: "Octopus8",
    role: "Software Development Intern",
    location: "Singapore",
    bullets: [
      "Developed, tested, and maintained more than 10 WordPress and CiviCRM extensions.",
      "Supported more than 20 clients with requirements gathering, workflow analysis, data migration, and production rollout.",
      "Supported software delivery for charity and community projects.",
    ],
  },
  {
    group: "Research",
    period: "Jun 2026",
    organisation: "Singapore Youth AI Labs",
    role: "Early Research Opportunity Programme",
    bullets: [
      "Developed and presented a dual-LLM Teacher–Student Arena to detect when students over-rely on AI assistance.",
      "Benchmarked Qwen 3 8B and LLaMA 3.1 8B on CodeNet using a Leakage-Weighted Improvement metric.",
    ],
  },
  {
    group: "Campus roles",
    period: "2026 — Present",
    organisation: "SMU Artificial Intelligence Club",
    role: "Honorary Finance Secretary",
    location: "Singapore",
    bullets: [
      "Manage more than S$30,000 in sponsorship funding across club initiatives, including budget allocation, expense tracking, and reimbursements.",
      "Partner with the executive committee on planning, sponsorship and operational decisions.",
      "Support an active student AI community through events, partnerships and member initiatives.",
    ],
  },
  {
    group: "Campus roles",
    organisation: "Singapore Management University",
    role: "Teaching Assistant, Data Management",
    location: "Singapore",
    bullets: ["Support the Data Management course as a teaching assistant."],
  },
  {
    group: "Campus roles",
    period: "University",
    organisation: "Singapore Management University",
    role: "Student Assistant",
    location: "Singapore",
    bullets: [
      "Supported course and programme operations, logistics, administrative workflows and event delivery.",
      "Balanced part-time responsibilities alongside academic and competition commitments.",
    ],
  },
];

export type PortfolioProject = {
  year?: string;
  title: string;
  subtitle: string;
  summary: string;
  previewSummary?: string;
  highlights: string[];
  stack: string[];
  featured: boolean;
  accent: string;
  liveUrl?: string;
  githubUrl?: string;
  projectUrl?: string;
  category?: "AI systems" | "Web apps" | "IoT" | "Immersive";
  visual?: "care" | "finance" | "logs" | "agents" | "movies" | "health" | "vr";
  award?: string;
  contribution?: string;
  demoAccount?: { email: string; password: string };
  image?: string;
  demoUrl?: string;
};

export const projects: PortfolioProject[] = [
  {
    year: "2026",
    title: "CareCircle",
    previewSummary: "A shared web app for families to claim care tasks, coordinate appointments, and keep everyone up to date.",
    subtitle: "Family care, coordinated together",
    summary:
      "A shared space for families to organise care, claim tasks, and keep everyone in the loop. Built around the everyday work of looking after someone you love.",
    highlights: [
      "Family spaces with invitation codes and membership permissions",
      "Shared care tasks, automated recurring schedules, recipient profiles, and appointment journeys",
      "A Gemini assistant that proposes task actions for confirmation",
    ],
    stack: ["Vue 3", "Express", "MongoDB", "Gemini", "REST APIs", "JWT"],
    liveUrl: "https://care-circle-delta-one.vercel.app/",
    githubUrl: "https://github.com/SuMyatMyatHtay/CareCircle",
    category: "Web apps",
    visual: "care",
    contribution:
      "I designed the system architecture and backend structure, connected the frontend and backend through REST APIs, and built JWT authentication, family access, avatar customisation, Gemini chat, and task claiming and scheduling workflows.",
    demoAccount: { email: "alex@carecircle.test", password: "password123" },
    featured: true,
    accent: "pink",
  },
  {
    year: "2026",
    title: "AP Command Center",
    image: "/projects/ap-command-center-workflow.png",
    previewSummary: "AI reviews and matches invoices, then routes high-risk cases to finance teams for approval.",
    githubUrl: "https://github.com/SuMyatMyatHtay/supervity_hackathon_teamYeS",
    category: "AI systems",
    visual: "finance",
    award: "3rd place · Supervity AutoPilot Asia",
    subtitle: "Supervity AutoPilot Asia Hackathon · Finance Track · 3rd Place",
    summary:
      "A governed, agentic Accounts Payable command center that automates routine invoice work while keeping humans in control of high-risk decisions.",
    highlights: [
      "Multi-agent orchestration for extraction, duplicate checks, matching, risk screening and policy decisions",
      "Human-in-the-loop approvals for vendor onboarding, bank verification and DOA exceptions",
      "Self-learning fraud pattern workflow using human-confirmed outcomes as reusable knowledge",
      "AI Insights layer for workload, queue and operational optimisation",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "Python",
      "Supervity",
      "AI Agents",
      "Docker",
    ],
    featured: true,
    accent: "violet",
  },
  {
    year: "2026",
    title: "Smart Tool Log Parser",
    previewSummary: "Turns inconsistent manufacturing equipment logs into structured data and flags urgent events for review.",
    githubUrl: "https://github.com/SuMyatMyatHtay/NAISCxSMU",
    category: "AI systems",
    visual: "logs",
    award: "Champion · National AI Student Challenge",
    subtitle: "National AI Student Challenge · Micron Track · Champion",
    summary:
      "An AI-powered log processing pipeline for normalising diverse equipment logs into consistent, analysis-ready data for manufacturing operations.",
    highlights: [
      "Built a real-time pipeline with Apache Kafka consumers, TimescaleDB storage, REST APIs, and WebSocket alerts",
      "Used LLM-based extraction and normalisation to handle varying vendor and firmware log formats",
      "Combined urgency classification, rule-based validation, and human review to flag anomalies",
    ],
    stack: ["Python", "React", "Apache Kafka", "TimescaleDB", "Docker", "WebSockets"],
    featured: true,
    accent: "cyan",
  },
  {
    year: "2026",
    title: "Automated Helpdesk Triage & Routing",
    subtitle: "SIM AI-GNITION",
    summary:
      "An AI-assisted support workflow designed to classify incoming requests and route them to the right handling path more quickly.",
    highlights: [
      "Focused on reducing manual triage effort and improving response consistency",
      "Designed around practical automation rather than a standalone chatbot experience",
    ],
    stack: ["AI", "Automation", "Classification", "Workflow Design"],
    featured: false,
    accent: "pink",
  },
  {
    title: "AI Health Advisor",
    subtitle: "IoT health monitoring prototype",
    summary: "A team-built prototype that combines camera and sensor data for facial monitoring and sleep-pattern analysis.",
    highlights: [
      "Used Python and computer vision for camera-based monitoring",
      "Processed Arduino sensor readings with Node-RED and MySQL",
      "Used Streamlit to present health and sleep-pattern data",
    ],
    stack: ["Python", "Arduino", "Node-RED", "MySQL", "Streamlit"],
    githubUrl: "https://github.com/SuMyatMyatHtay/AIHealthAdvisor",
    category: "IoT",
    visual: "health",
    featured: false,
    accent: "cyan",
  },
  {
    year: "2026",
    title: "Answer and Conquer",
    subtitle: "Multiplayer Game Project",
    summary:
      "A Python/Tkinter multiplayer strategy-and-quiz game built around a 5×5 board, timed turns and networked play.",
    highlights: [
      "Implemented multiplayer socket communication and game settings",
      "Designed configurable timers, player options and board-state interactions",
    ],
    stack: ["Python", "Tkinter", "Sockets", "Game Development"],
    featured: false,
    accent: "amber",
  },
  {
    year: "2026",
    title: "AvengerAI",
    image: "/projects/avengerAI.png",
    subtitle: "Governance for agents that work together",
    summary:
      "A middleware layer that gives AI agents defined abilities, checks risky actions, and records the decisions behind multi-agent work.",
    highlights: [
      "Agent abilities, risk scoring, and human approval gates",
      "Secret redaction before outputs reach logs or the frontend",
      "Shared agent sessions with coordination and audit history",
    ],
    stack: ["React", "TypeScript", "Node.js", "Docker"],
    githubUrl: "https://github.com/SuMyatMyatHtay/NUSMU_TikTok",
    category: "AI systems",
    visual: "agents",
    featured: false,
    accent: "violet",
  },
  {
    year: "2026",
    title: "MovieHub",
    image: "/projects/movieHub.png",
    subtitle: "Your next watch starts here",
    summary:
      "A movie discovery platform with TMDB-powered search, personal watchlists, community reviews, and moderation tools.",
    highlights: [
      "Movie discovery, genre recommendations, and search history",
      "Personal watchlists and community reviews with star ratings",
      "Admin moderation for submitted movies and reported reviews",
    ],
    stack: ["Express", "MongoDB", "EJS", "TMDB API"],
    githubUrl: "https://github.com/SuMyatMyatHtay/MovieHub_IS113",
    category: "Web apps",
    visual: "movies",
    featured: false,
    accent: "amber",
  },
  {
    year: "2023",
    title: "SoulRift",
    subtitle: "Step into a different world",
    summary:
      "A virtual reality shooting game built at Singapore Polytechnic, with enemy weak points and distinct character roles.",
    highlights: [
      "Immersive VR combat with enemy weak-point targeting",
      "Character roles and gameplay interaction scripts",
      "Unity development with Blender assets",
    ],
    stack: ["Unity", "C#", "Blender", "VR"],
    githubUrl: "https://github.com/SuMyatMyatHtay/SoulRift",
    demoUrl: "https://www.youtube.com/watch?v=fhmGhLAPDWM",
    category: "Immersive",
    visual: "vr",
    image: "/projects/soulrift.jpg",
    featured: false,
    accent: "cyan",
  },
  {
    title: "AgriLink",
    year: "2026",
    subtitle: "Trade coordination for perishable exports",
    summary: "Connects mango growers in India with buyers in Singapore and helps them coordinate orders and quality checks.",
    highlights: ["Buyer demand and farmer notifications", "Produce grading, forecasting, and weather alerts"],
    stack: ["React", "Express", "MongoDB", "FastAPI"],
    githubUrl: "https://github.com/SuMyatMyatHtay/agrilink",
    award: "Finalist · Singapore India Hackathon",
    category: "Web apps",
    featured: false,
    accent: "cyan",
  },
  {
    title: "PlanPal",
    subtitle: "A shared calendar for friends",
    summary: "Helps friends plan get-togethers with availability polls, suggested times, and shared moodboards.",
    highlights: ["Group availability polls and suggested times", "Google Calendar sync and Pinterest moodboards"],
    stack: ["React", "Node.js", "MySQL", "OpenAI API"],
    projectUrl: "https://devpost.com/software/planpal-9rqwy2",
    award: "Finalist · .Hack Hackathon",
    category: "Web apps",
    featured: false,
    accent: "pink",
  },
  {
    title: "Missed Connections",
    year: "2026",
    subtitle: "Better introductions at networking events",
    summary: "Matches networking attendees by goals and skills and suggests an icebreaker for each match.",
    highlights: ["QR-code entry to event rooms", "Match explanations and an organiser dashboard"],
    stack: ["JavaScript", "Vite", "Supabase"],
    githubUrl: "https://github.com/SuMyatMyatHtay/MissedConnections",
    category: "Web apps",
    featured: false,
    accent: "pink",
  },
  {
    title: "Whisper Hotel",
    year: "2026",
    subtitle: "Guest insights alongside hotel listings",
    summary: "A Chrome extension that adds guest comments, ratings, and AI summaries to hotel listings.",
    highlights: ["Detects hotel listings and shows a discussion panel", "Summarises guest comments and answers questions about them"],
    stack: ["Chrome Extensions", "JavaScript", "Supabase", "Ollama"],
    githubUrl: "https://github.com/SuMyatMyatHtay/hotel-whisper",
    projectUrl: "https://devpost.com/software/whisper-hotel",
    category: "AI systems",
    featured: false,
    accent: "violet",
  },
  {
    title: "Monster Cat World",
    subtitle: "A browser-based card game",
    summary: "A web game with collectible cards, clan features, and battles against other players.",
    highlights: ["Card collections and battle scoring", "Clan memberships, friend requests, and chat"],
    stack: ["JavaScript", "Node.js", "Express"],
    githubUrl: "https://github.com/SuMyatMyatHtay/MonsterCatWorld",
    demoUrl: "https://youtube.com/playlist?list=PL2MlWmRvxDNuDJdMLhJe41fh1IvzEboSY",
    category: "Web apps",
    featured: false,
    accent: "violet",
  },
  {
    title: "Mooodify",
    subtitle: "A guided reflection prototype",
    summary: "A chat-based prototype that prompts users to reflect on their thoughts and recognise common thinking patterns.",
    highlights: ["Guided chat with separate sessions", "Prompts for reflecting on thought patterns"],
    stack: ["JavaScript", "React", "Node.js", "OpenAI API"],
    githubUrl: "https://github.com/SuMyatMyatHtay/Mooodify",
    demoUrl: "https://youtu.be/F61zIZNVoYk",
    category: "AI systems",
    featured: false,
    accent: "pink",
  },
  {
    title: "Quek It",
    year: "2024",
    subtitle: "A playful browser extension",
    summary: "Turns typed messages into duck gibberish directly in the browser.",
    highlights: ["Transforms text while a user types", "Includes a popup for interacting with the extension"],
    stack: ["JavaScript", "TypeScript", "Chrome Extensions"],
    githubUrl: "https://github.com/SuMyatMyatHtay/quekers-v1",
    projectUrl: "https://devpost.com/software/quek-it",
    category: "Web apps",
    featured: false,
    accent: "amber",
  },
  {
    title: "Golden Lifeline",
    subtitle: "Low-code 5G and AIoT coursework",
    summary: "A low-code coursework project combining a Mendix app with Node-RED flows.",
    highlights: ["Mendix application and Node-RED integration", "Project presentation and recorded demo"],
    stack: ["Mendix", "Node-RED"],
    githubUrl: "https://github.com/SuMyatMyatHtay/GoldenLifeline",
    demoUrl: "https://youtu.be/LbWgYE4H73s",
    category: "IoT",
    featured: false,
    accent: "amber",
  },
  {
    title: "Smart Home Lock",
    subtitle: "Python and IoT coursework",
    summary: "A classroom smart lock prototype with keypad entry, a camera, and a local display.",
    highlights: ["Combined a keypad and LCD with a Python application", "Used camera-based recognition in the prototype"],
    stack: ["Python", "Computer vision", "IoT"],
    githubUrl: "https://github.com/SuMyatMyatHtay/SmartHome_PYPROG",
    category: "IoT",
    featured: false,
    accent: "cyan",
  },
  {
    title: "Blow Your Mind",
    subtitle: "A Unity puzzle game",
    summary: "A Unity game prototype with timed challenges, interactive objects, and hints.",
    highlights: ["Countdowns and puzzle progression", "Interactive objects and a hint system"],
    stack: ["Unity", "C#"],
    githubUrl: "https://github.com/SuMyatMyatHtay/BlowYourMind",
    demoUrl: "https://youtu.be/0XypEGoENC4",
    category: "Immersive",
    featured: false,
    accent: "violet",
  },
  {
    title: "MorguHunt",
    subtitle: "An interactive 3D house in Unity",
    summary: "A Unity prototype set in a house built from scratch, with a map, interactive lighting, and a circuit demo.",
    highlights: ["Custom 3D house environment", "Interactive doors, lights, and circuit scene"],
    stack: ["Unity", "C#"],
    githubUrl: "https://github.com/SuMyatMyatHtay/MorguHunt",
    demoUrl: "https://youtu.be/CCoRqhn3Pig",
    category: "Immersive",
    featured: false,
    accent: "violet",
  },
  {
    title: "CiviCRM Activity Duplication",
    subtitle: "A workflow extension for CiviCRM",
    summary: "Adds a Duplicate action so staff can reuse an existing activity, including activities attached to cases.",
    highlights: ["Duplicates activities from their edit screen", "Supports activities within CiviCRM cases"],
    stack: ["PHP", "CiviCRM"],
    githubUrl: "https://github.com/SuMyatMyatHtay/civicrm-duplicateactivity-main",
    category: "Web apps",
    featured: false,
    accent: "cyan",
  },
];

export const selectedProjects = projects.filter((project) => project.githubUrl || project.projectUrl);

export const hackathons = [
  { event: "National AI Student Challenge 2026", result: "1st Place · Micron Track", project: "Smart Tool Log Parser", href: "/projects#smart-tool-log-parser", description: "Turns semiconductor equipment logs into searchable data and flags urgent events for review." },
  { event: "Supervity AutoPilot Asia Hackathon 2026", result: "3rd Place · Finance Track", project: "AP Command Center", href: "/projects#ap-command-center", description: "Uses AI to match invoices and routes high-risk cases to finance teams for approval." },
  { event: "Singapore India Hackathon 2026", result: "Finalist", project: "AgriLink", href: "https://github.com/SuMyatMyatHtay/agrilink", description: "Connects mango growers in India with Singapore buyers and helps them coordinate orders and quality checks." },
  { event: "Ellipsis Tech Series Hackathon 2026", result: "Top 10", project: "Nomi", href: "https://github.com/SuMyatMyatHtay/nomi", description: "Built a caregiver support tool that flags changes in a senior’s daily routine." },
  { event: "TikTok Tech Jam 2026", result: "Participant", project: "AvengerAI", href: "https://devpost.com/software/nusmu", description: "Checks AI agent permissions, asks for human approval on risky actions, and logs decisions." },
  { event: "ClaudeSG × Supabase Hackathon 2026", result: "Participant", project: "Missed Connections", href: "https://github.com/SuMyatMyatHtay/MissedConnections", description: "Matches networking attendees by goals and skills and suggests an icebreaker for each match." },
  { event: "NUS Hack & Roll 2026", result: "Participant", project: "Whisper Hotel", href: "https://devpost.com/software/whisper-hotel", description: "Adds guest comments, ratings, and AI summaries to hotel listings in Chrome." },
  { event: ".Hack Hackathon", result: "Finalist", project: "PlanPal", href: "https://devpost.com/software/planpal-9rqwy2", description: "Helps friends plan get-togethers with availability polls, suggested times, and shared moodboards." },
  { event: "NUS Hack & Roll 2024", result: "Participant", project: "Quek It", href: "https://devpost.com/software/quek-it", description: "A playful browser extension that turns typed messages into duck gibberish." },
  { event: "PentaHackathon 2023", result: "Top 8", project: "Orate", href: "https://github.com/SuMyatMyatHtay/Orate", description: "A team project that reached the top eight at PentaHackathon 2023." },
];

export const storyItems = [
  {
    id: "academic",
    label: "Academic Prizes",
    eyebrow: "tiny trophies, big memories",
    description:
      "The competitions and academic wins that made me want to keep learning, building, and trying things that once felt a little scary.",
    image: "/story/academic/national-ai-student-challenge.jpeg",
    icon: "academic" as const,
    category: "achievements" as const,
    nodeClass: "node-academic",
    tags: ["Hackathons", "AI", "Problem Solving"],
    slides: [
      {
        title: "1st Place: National AI Student Challenge",
        image: "/story/academic/national-ai-student-challenge.jpeg",
        description:
          "Winning first place at the National AI Student Challenge was a proud moment in my journey with AI. It is one of the memories I look back on as I keep learning and building.",
      },
      {
        title: "2nd Runner-Up: Supervity AutoPilot Asia",
        image: "/story/academic/supervity-autopilot-asia.jpeg",
        description:
          "Another milestone was placing second runner-up at Supervity AutoPilot Asia. This award is part of the story of how I have explored AI and turned ideas into projects.",
      },
    ],
  },
  {
    id: "sports",
    label: "Sports",
    eyebrow: "from running tracks to dance floors",
    description:
      "From running at Singapore Polytechnic to lifesaving competitions and dancing at university, here is how my sporting journey has unfolded.",
    image: "/story/sports/poly50.jpeg",
    icon: "sports" as const,
    category: "achievements" as const,
    nodeClass: "node-sports",
    tags: ["Running", "Lifesaving", "Dance"],
    slides: [
      {
        title: "2023: Poly50",
        image: "/story/sports/poly50.jpeg",
        description:
          "Back at Singapore Polytechnic, running was part of my life. This Poly50 photo takes me back to that chapter, before swimming competitions and dance became part of the story. Ohh and our team won the 5th place!",
      },
      {
        title: "2024: Nationals Still Water Competition",
        image: "/story/sports/lifesaving_nationals.jpeg",
        description:
          "In Year 3, I represented Singapore Polytechnic at the Nationals Still Water Competition. From the running track to the pool, lifesaving became the next chapter of my sporting journey.",
      },
      {
        title: "2025: Latin Dance (Caderas Latinas)",
        image: "/story/sports/latinas.jpeg",
        description:
          "When I started university, I tried a different way of moving: Latin dance with Caderas Latinas. My sporting story found its way onto the dance floor. I am the fourth one from the left!",
      },
      {
        title: "2026: Ballroom Dancing",
        image: "/story/sports/ballare.jpg",
        description:
          "Now in my second year at university, I am doing ballroom dancing with Ballare. From Poly50 to lifesaving, Latin dance and now ballroom, this is the chapter I am in today.",
      },
    ],
  },
  {
    id: "student-life",
    label: "Student Life",
    eyebrow: "the people between the classes",
    description:
      "From representing the School of Computing at Singapore Polytechnic to student leadership at SMU, these are the roles that have shaped my campus life.",
    image: "/story/student-life/soca.jpeg",
    icon: "student" as const,
    category: "community" as const,
    nodeClass: "node-student",
    tags: ["SOCA", "SOCC", "SMUAI", "Leadership"],
    slides: [
      {
        title: "SOCA: School of Computing Ambassador",
        image: "/story/student-life/soca.jpeg",
        description:
          "At Singapore Polytechnic, I was a School of Computing Ambassador (SOCA). Representing my school became part of my student life beyond the classroom.",
      },
      {
        title: "SOCC: Events Department Head | 2022–2024",
        image: "/story/student-life/socc.jpeg",
        description:
          "From 2022 to 2024, I served for two years as Events Department Head of Singapore Polytechnic's School of Computing Club (SOCC). This role was a big part of my student leadership journey at poly.",
      },
      {
        title: "SMUAI: Honorary Finance Secretary | 2026",
        image: "/story/student-life/smuai.jpeg",
        description:
          "In 2026, my student leadership journey continued at university as Honorary Finance Secretary of the SMU Artificial Intelligence Club (SMUAI), bringing together my interest in AI and campus life.",
      },
    ],
  },
  {
    id: "service",
    label: "Community Service",
    eyebrow: "showing up for people",
    description:
      "Community service has become part of my story through two years of volunteering at Newlife Child Care Center, teaching Primary 6 maths at BCare, and supporting Lakeside Family Service’s online We Can Read program.",
    image: "/story/community/newlife.jpeg",
    icon: "service" as const,
    category: "community" as const,
    nodeClass: "node-service",
    tags: ["Volunteering", "Children", "Teaching"],
    slides: [
      {
        title: "Newlife Child Care Center | 2022–2024",
        image: "/story/community/newlife.jpeg",
        description:
          "From 2022 to 2024, I volunteered at Newlife Child Care Center for two years. This was a chapter of my life spent giving my time to children in the community.",
      },
      {
        title: "BCare: Teaching Primary 6 Maths",
        image: "/story/community/bcare.jpeg",
        description:
          "At BCare, I teach Primary 6 maths. It is another way I contribute to the community, sharing what I know and supporting students in their learning.",
      },
      {
        title: "Lakeside Family Service | We Can Read",
        image: "/story/community/we-can-read.jpeg",
        description:
          "I volunteer with Lakeside Family Service’s online We Can Read program, where I support children as they practise reading.",
      },
    ],
  },
  {
    id: "hobbies",
    label: "Hobbies",
    eyebrow: "things I make just for fun",
    description:
      "I love making things, whether that is a pencil drawing, a 3D design, a cute animation, something in the kitchen, or a VR game.",
    image: "/story/hobbies/3d-animation.jpeg",
    icon: "hobbies" as const,
    category: "roots" as const,
    nodeClass: "node-hobbies",
    tags: [
      "3D Design",
      "Animation",
      "Cooking & Baking",
      "VR Games",
      "Pencil Art",
    ],
    slides: [
      {
        title: "3D Design & Cute Animation",
        image: "/story/hobbies/3d-animation.jpeg",
        description:
          "I enjoy 3D design and making cute animations. It is a playful side of creating that I love exploring just for fun.",
      },
      {
        title: "Cooking & Baking",
        image: "/story/hobbies/cooking-baking.jpeg",
        description:
          "Away from the screen, I love cooking and baking. The kitchen is another place where I get to make something of my own.",
      },
      {
        title: "Programming VR Games",
        image: "/story/hobbies/vr-games.jpeg",
        description:
          "I also love programming VR games. It brings my interest in coding and creating together in an interactive world you can step into.",
      },
      {
        title: "Pencil Art",
        image: "/story/hobbies/pencil-art.jpeg",
        description:
          "I love drawing pencil art too. Away from digital tools, a pencil and paper give me another way to express my creativity.",
      },
    ],
  },
  {
    id: "myanmar",
    label: "Where I’m From",
    eyebrow: "my roots",
    description:
      "My story began in Myanmar and brought me to Singapore in 2022. From my childhood schools to Singapore Polytechnic and SMU, each chapter has brought new places and people into my life.",
    image: "/story/roots/total-brainworks.jpeg",
    icon: "myanmar" as const,
    category: "roots" as const,
    nodeClass: "node-myanmar",
    tags: ["Myanmar", "Singapore", "School Memories", "Friendship"],
    slides: [
      {
        title: "Childhood in Myanmar",
        image: "/story/roots/total-brainworks.jpeg",
        description:
          "That little kid is me! I went to Total Brainworks International School back in Myanmar. This photo takes me back to a childhood chapter, long before my move to Singapore.",
      },
      {
        title: "My Government School Days",
        image: "/story/roots/government-school.jpeg",
        description:
          "Another glimpse of a younger me. I also studied at a government school in Myanmar, another part of the school years that shaped my story before Singapore.",
      },
      {
        title: "2022: A New Chapter in Singapore",
        image: "/story/roots/singapore-polytechnic.jpeg",
        description:
          "In 2022, I came to Singapore and studied at Singapore Polytechnic. Moving from Myanmar marked the beginning of a new chapter in my life and education.",
      },
      {
        title: "SMU: University & New Friendships",
        image: "/story/roots/smu-friends.jpeg",
        description:
          "After graduating from Singapore Polytechnic, I continued my studies at Singapore Management University. Along the way, I have made lots of friends who are now part of my Singapore story.",
      },
    ],
  },
];

export const socials = [
  {
    label: "Email",
    value: "summh11@gmail.com",
    href: "mailto:summh11@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sumyatmyathtay/",
    href: "https://www.linkedin.com/in/sumyatmyathtay/",
  },
];

// Backward-compatible exports retained for the original component files.
export const badges = skillGroups.flatMap((group) => group.items);
export const journeyItems = experiences.slice(0, 3).map((item, index) => ({
  year: item.period,
  title: `${item.role} · ${item.organisation}`,
  description: item.bullets[0],
  color: ["bg-[#ffc7de]", "bg-[#8ce7ff]", "bg-[#baf7b8]"][index],
}));
