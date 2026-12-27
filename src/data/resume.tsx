import type { StaticImageData } from "next/image";
import observatoryImage from "../../public/blog/observatory-dashboard/og-pic.jpg";
import menustatImage from "../../public/projects/menustat-panel.webp";
import tokImage from "../../public/projects/tok.webp";

export interface Role {
  /** Anchor on the homepage, e.g. /#elastic */
  id: string;
  company: string;
  /** Square logo in public/logos */
  logo: string;
  title: string;
  /** One-line form for the opening on phones; only the current role needs it */
  short?: string;
  /** Shown beside the company name while the row is closed */
  note: string;
  location: string;
  /** Year the left rail rolls to while this row is being read */
  year: string;
  /** Short form for the row */
  period: string;
  /** Exact form for the opened row */
  dates: string;
  bullets: readonly string[];
}

export interface EarlierRole {
  company: string;
  logo?: string;
  period: string;
  title: string;
  summary: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** Anchor on the homepage, e.g. /#tok */
  id: string;
  title: string;
  date: string;
  note: string;
  body: string;
  detail?: string;
  /** The first three projects are set slightly larger */
  featured?: boolean;
  image?: { src: StaticImageData; alt: string; caption: string };
  benchmark?: {
    label: string;
    /** First entry is the winner; bars are drawn relative to the slowest */
    results: readonly { name: string; ms: number; display: string }[];
  };
  links: readonly ProjectLink[];
}

/** Newest first, always. */
const work: readonly Role[] = [
  {
    id: "google-fde",
    company: "Google",
    logo: "/logos/google.svg",
    title: "Sr. Forward Deployed Engineer (AI)",
    short: "Sr. FDE @ Google",
    note: "Sr. Forward Deployed Engineer (AI), Mumbai",
    location: "Mumbai, India",
    year: "2027",
    period: "Jan 2027 to now",
    dates: "Jan 2027 to now",
    bullets: [
      "Taking AI systems from demo to production.",
      "Working on architecture, scalability, security, governance, evals, and harness engineering.",
    ],
  },
  {
    id: "google-architect",
    company: "Google",
    logo: "/logos/google.svg",
    title: "Sr. AI Architect",
    note: "Sr. AI Architect, Mumbai",
    location: "Mumbai, India",
    year: "2026",
    period: "Jun to Dec 2026",
    dates: "Jun to Dec 2026",
    bullets: [
      "Worked with teams to architect and deliver AI solutions on Google Cloud, centered on Gemini and Google's latest models.",
      "Turned AI research and platform capabilities into production systems.",
    ],
  },
  {
    id: "openai",
    company: "OpenAI",
    logo: "/logos/openai.svg",
    title: "Codex Ambassador",
    note: "Codex Ambassador, Remote",
    location: "Remote",
    year: "2026",
    period: "Apr 2026 to now",
    dates: "Apr 2026 to now",
    bullets: [
      "Selected as an OpenAI Codex Ambassador in a small group of power users and builders supporting Codex adoption.",
      "Test early and pre-release model and Codex changes on real engineering work and give feedback directly to OpenAI's internal teams.",
    ],
  },
  {
    id: "elastic",
    company: "Elastic",
    logo: "/logos/elastic.svg",
    title: "Lead AI Engineer",
    note: "Lead AI Engineer, ElasticGPT past 80,000 conversations",
    location: "San Francisco Bay Area (Remote)",
    year: "2024",
    period: "2024 to 2026",
    dates: "Feb 2024 to May 2026",
    bullets: [
      "Helped lead ElasticGPT, Elastic's internal AI assistant, which passed 80,000 conversations by June 2025.",
      "Led design and deployment of generative AI systems and guided teams pairing machine learning with customer-facing software features.",
      "Helped shape product strategy and the wider technical roadmap.",
    ],
  },
  {
    id: "synapse",
    company: "Synapse",
    logo: "/logos/synapse.jpeg",
    title: "Senior Machine Learning Engineer",
    note: "Senior ML Engineer, fraud, risk and identity models",
    location: "San Francisco Bay Area",
    year: "2019",
    period: "2019 to 2024",
    dates: "Nov 2019 to Feb 2024",
    bullets: [
      "Started on deep learning systems for risk management and automated ID verification, then led full-stack ML features.",
      "Designed, deployed, and tuned production pipelines for sign-up risk and fraud detection.",
    ],
  },
];

/** Shown together in one row, newest first. */
const earlierRoles: readonly EarlierRole[] = [
  {
    company: "Gemini Data",
    logo: "/logos/geminidata.jpeg",
    period: "May to Nov 2019",
    title: "Machine Learning Engineer",
    summary: "Python and Apache Calcite pipelines for real-time log analytics.",
  },
  {
    company: "Welch Labs",
    logo: "/logos/welch-labs.jpeg",
    period: "Sep 2018 to Apr 2019",
    title: "ML Engineer Intern",
    summary: "Ensemble CNN and SVM models for windshield defect detection.",
  },
  {
    company: "Zuora",
    logo: "/logos/zuora.jpeg",
    period: "Jun to Aug 2018",
    title: "Data Scientist Intern",
    summary:
      "Topic modeling and deep learning for matching support tickets to knowledge bases.",
  },
  {
    company: "UNC Charlotte",
    logo: "/logos/uncc.png",
    period: "Feb to Jun 2018",
    title: "Graduate Research Assistant",
    summary:
      "Automated data extraction and statistical analysis of student outcomes.",
  },
  {
    company: "Accenture",
    logo: "/logos/accenture.svg",
    period: "Apr 2015 to Jul 2017",
    title: "Application Development Analyst",
    summary:
      "Salesforce customization, Java development, and automated testing.",
  },
  {
    company: "Tata Research Development and Design Center",
    period: "Jul 2013 to Apr 2014",
    title: "Software Engineer Intern",
    summary: "Built an internal parcel tracking web portal.",
  },
];

/** Newest first, always. */
const projects: readonly Project[] = [
  {
    id: "ocloc",
    title: "ocloc 2.1",
    date: "Dec 2026",
    note: "Fastest lines-of-code counter across 35 of 35 Linux and macOS runs",
    body: "ocloc was the fastest lines-of-code counter in my December 2026 benchmarks. It beat scc and tokei in 35 of 35 runs on Linux and macOS.",
    detail:
      "Version 2.1 is a rewrite. It counts lines of code, Git churn, and LLM tokens in 196 languages.",
    featured: true,
    benchmark: {
      label: "Counting the Linux kernel, 85,300 files on 8 vCPUs",
      results: [
        { name: "ocloc", ms: 236, display: "236 ms" },
        { name: "scc", ms: 824, display: "824 ms" },
        { name: "tokei", ms: 1080, display: "1.08 s" },
      ],
    },
    links: [
      { label: "Code on GitHub", href: "https://github.com/adhishthite/ocloc" },
      {
        label: "Package on crates.io",
        href: "https://crates.io/crates/ocloc",
      },
      { label: "How I built the first version", href: "/blog/ocloc/" },
    ],
  },
  {
    id: "tok",
    title: "Tok",
    date: "Oct 2026",
    note: "Hold a key on your Mac, speak, and paste words at your cursor",
    body: "Hold a key on your Mac and speak. When you let go, Tok pastes the words at your cursor. Audio goes straight to Gemini using your own API key.",
    featured: true,
    image: {
      src: tokImage,
      alt: "The Tok website",
      caption: "The Tok website.",
    },
    links: [
      { label: "Tok website", href: "https://tok.adhishthite.vercel.app/" },
      { label: "Code on GitHub", href: "https://github.com/adhishthite/tok" },
    ],
  },
  {
    id: "menustat",
    title: "MenuStat",
    date: "May 2026",
    note: "One live number in the Mac menu bar, click for all five readings",
    body: "I keep one live number in my Mac's menu bar. A click shows the other four readings and which apps are using the most CPU and memory.",
    detail:
      "One shared Swift core reads the sensors for both the menu-bar panel and a companion CLI. Process sampling runs only while the panel is open.",
    featured: true,
    image: {
      src: menustatImage,
      alt: "MenuStat panel showing CPU, memory, GPU, pressure, fans, and top apps",
      caption: "The MenuStat panel on Apple Silicon.",
    },
    links: [
      {
        label: "MenuStat website",
        href: "https://menustat.adhishthite.vercel.app/",
      },
      { label: "Read the post", href: "/blog/menustat/" },
    ],
  },
  {
    id: "observatory",
    title: "Observatory",
    date: "Feb 2026",
    note: "Dashboard that shows where a $650 OpenClaw bill came from",
    body: "My OpenClaw agent ran up a $650 bill, $580 of it in three days. I built a dashboard to see which models were behind it.",
    detail:
      "It tracks 457 million tokens and 4,834 API calls in real time with Convex and Recharts.",
    image: {
      src: observatoryImage,
      alt: "Observatory token usage dashboard",
      caption: "Token use and cost per model in Observatory.",
    },
    links: [
      {
        label: "Live dashboard",
        href: "https://openclaw-personal-usage-dashboard.vercel.app",
      },
      { label: "Read the post", href: "/blog/observatory-dashboard/" },
    ],
  },
  {
    id: "convex-jina",
    title: "convex-jina",
    date: "Feb 2026",
    note: "Convex caches the pages and search results I fetch with Jina",
    body: "Wraps Jina AI's Reader and Search APIs for Convex apps with durable caching and reactive queries. Accepted into the official Convex Components Directory.",
    links: [
      {
        label: "Code on GitHub",
        href: "https://github.com/adhishthite/convex-jina",
      },
      {
        label: "Package on npm",
        href: "https://www.npmjs.com/package/convex-jina",
      },
      { label: "Read the post", href: "/blog/convex-jina/" },
    ],
  },
  {
    id: "dyson-mcp",
    title: "Dyson MCP Server",
    date: "Dec 2025",
    note: "Claude controls my air purifier over my local network using MQTT",
    body: "A local-first MCP server that lets Claude check air quality and adjust the fan speed on my Dyson purifier over MQTT.",
    links: [
      {
        label: "Code on GitHub",
        href: "https://github.com/adhishthite/dyson-control",
      },
      { label: "Read the post", href: "/blog/dyson-mcp-server/" },
    ],
  },
  {
    id: "glucowise",
    title: "GlucoWise",
    date: "Oct 2025",
    note: "Track glucose readings alongside meals, workouts and weight",
    body: "Built with Convex and Next.js to log glucose readings, weight, meals, and workouts in one timeline.",
    links: [
      { label: "GlucoWise website", href: "https://glucowise.vercel.app" },
      { label: "Read the post", href: "/blog/glucowise/" },
    ],
  },
];

export const DATA = {
  name: "Adhish Thite",
  url: "https://www.adhishthite.com",
  location: "Mumbai, India",
  avatarUrl: "/portrait.jpg",
  resumeUrl: "/resume.pdf",
  /** The one line the whole site hangs on */
  statement: "I take AI systems from demo to production.",
  focus:
    "My work covers architecture, scalability, security, governance, evals, and harness engineering.",
  /** Feeds the Person structured data */
  areas: [
    "AI architecture",
    "AI scalability",
    "AI security",
    "AI governance",
    "AI evals",
    "Harness engineering",
  ],
  contact: {
    email: "jobs.adhish@gmail.com",
    social: {
      GitHub: { name: "GitHub", url: "https://github.com/adhishthite" },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/adhish-thite/",
      },
      X: { name: "X", url: "https://x.com/xadhish" },
    },
  },
  work,
  earlierRoles,
  education: [
    {
      id: "uncc",
      school: "UNC Charlotte",
      fullName: "University of North Carolina at Charlotte",
      degree: "Master of Science in Computer Science",
      place: "Charlotte, NC",
      period: "2017 to 2019",
    },
    {
      id: "unipune",
      school: "University of Pune",
      fullName: "University of Pune",
      degree: "Bachelor of Engineering in Computer Engineering",
      place: "Pune, India",
      period: "2010 to 2014",
    },
  ],
  projects,
  /** Kept for reference; the site does not show certificates at the moment. */
  certificates: [
    {
      name: "Triplebyte Certified Generalist Software Engineer",
      issuer: "Triplebyte",
      date: "Issued Mar 2019",
      url: "",
      iconUrl:
        "https://images.crunchbase.com/image/upload/c_pad,h_45,w_45,f_auto,b_white,q_auto:eco,dpr_2/v1475661441/u209agyn9xfoaz3hgn74.png",
    },
    {
      name: "Sequence Models",
      issuer: "Coursera",
      date: "Issued May 2018",
      url: "https://www.coursera.org/account/accomplishments/verify/NCXFA36KAY9A",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Coursera_logo_%282020%29.svg",
    },
    {
      name: "Building Deep Learning Applications with Keras 2.0",
      issuer: "LinkedIn",
      date: "Issued Apr 2018",
      url: "https://www.linkedin.com/learning/certificates/fc398f51cbb9c51f21bc4efd939dbc1983784d1f594fd3aa5539b8fa7c0a6d8e?trk=backfilled_certificate",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg",
    },
    {
      name: "Convolutional Neural Networks",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/verify/G22B5BQT2EVD",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Coursera_logo_%282020%29.svg",
    },
    {
      name: "Deep Learning Specialization",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/specialization/YM3QT6NZ8YM4",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Coursera_logo_%282020%29.svg",
    },
    {
      name: "Improving Deep Neural Networks: Hyperparameter tuning, Regularization and Optimization",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/verify/RUDJCVXHS278",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Coursera_logo_%282020%29.svg",
    },
    {
      name: "Neural Networks and Deep Learning",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/certificate/GJ4KY7LFM3XZ",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Coursera_logo_%282020%29.svg",
    },
    {
      name: "Structuring Machine Learning Projects",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/verify/G8YY4QDLZ235",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/5/5f/Coursera_logo_%282020%29.svg",
    },
    {
      name: "Complete Guide to TensorFlow for Deep Learning with Python",
      issuer: "Udemy",
      date: "Issued Mar 2018",
      url: "https://www.udemy.com/certificate/UC-0K0WASCO/",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg",
    },
    {
      name: "Ensemble Machine Learning in Python: Random Forest, AdaBoost",
      issuer: "Udemy",
      date: "Issued Mar 2018",
      url: "https://www.udemy.com/certificate/UC-T239CF7J/",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg",
    },
    {
      name: "Spark and Python for Big Data with PySpark",
      issuer: "Udemy",
      date: "Issued Mar 2018",
      url: "https://www.udemy.com/certificate/UC-O0JX4D2Z/",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg",
    },
    {
      name: "Deep Learning Prerequisites: The Numpy Stack in Python",
      issuer: "Udemy",
      date: "Issued Feb 2018",
      url: "https://www.udemy.com/certificate/UC-4LTPZ28A/",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg",
    },
    {
      name: "Google Analytics for Beginners",
      issuer: "Google",
      date: "Issued Feb 2018",
      url: "",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/240px-Google_%22G%22_logo.svg.png",
    },
    {
      name: "Salesforce Certified Platform Developer 1",
      issuer: "Salesforce",
      date: "Issued Apr 2018",
      url: "",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
    },
    {
      name: "Salesforce DEV 502 (Integrating with Force.com)",
      issuer: "Salesforce",
      date: "Issued Aug 2016",
      url: "",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
    },
    {
      name: "Salesforce Certified Administrator",
      issuer: "Salesforce",
      date: "Issued Nov 2015",
      url: "",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/f/f9/Salesforce.com_logo.svg",
    },
    {
      name: "Splunk Certified Knowledge Manager",
      issuer: "Splunk",
      date: "Issued Oct 2015",
      url: "",
      iconUrl:
        "https://upload.wikimedia.org/wikipedia/commons/1/1d/Splunk_logo.svg",
    },
    {
      name: "Fundamentals of Core Java",
      issuer: "SEED Infotech Ltd",
      date: "Issued Apr 2018",
      url: "",
      iconUrl: "",
    },
    {
      name: "Basics of C & C++ Programming Languages",
      issuer: "C-DAC INDIA",
      date: "Issued Aug 2011",
      url: "",
      iconUrl: "",
    },
  ] as const,
} as const;

/** The current full-time role is always the first entry. */
export const CURRENT_ROLE = DATA.work[0];
