// Career start year - used to dynamically calculate years of experience
const CAREER_START_YEAR = 2014;
export const YEARS_OF_EXPERIENCE = new Date().getFullYear() - CAREER_START_YEAR;

export const DATA = {
  name: "Adhish Thite",
  initials: "AT",
  url: "https://www.adhishthite.com",
  location: "Mumbai, India",
  description:
    "Adhish Thite takes AI systems from demo to production. He is a Sr. Forward Deployed Engineer (AI) at Google, led AI engineering at Elastic, and builds his own tools, including Tok, ocloc and MenuStat.",
  // The no-break space keeps "I take" on one line
  headline: "I\u00a0take AI systems from demo to production.",
  summary:
    "I led AI engineering at Elastic and spent four years on fraud and identity models at Synapse. I also build my own tools, including Tok, ocloc and MenuStat.",
  avatarUrl: "/portrait.jpg",
  /**
   * Areas of expertise, listed on the home page and in the structured data.
   * `items` are the specific capabilities under each area.
   */
  expertise: [
    {
      title: "Enterprise AI Architecture",
      items: [
        "AI solution architecture",
        "Reference architectures",
        "AI platform strategy",
        "Security & identity",
        "Cost & token economics",
        "Scalability & reliability",
        "Technical roadmaps",
        "Customer architecture reviews",
      ],
    },
    {
      title: "Agentic AI",
      items: [
        "Harness engineering",
        "Harness optimization",
        "Agentic evaluations",
        "Multi-agent systems",
        "Tool use & function calling",
        "Model Context Protocol (MCP)",
        "Agent memory & context",
        "Agent observability",
        "Agent security",
        "LangGraph",
      ],
    },
    {
      title: "Generative AI & LLMs",
      items: [
        "Gemini & Google Cloud AI",
        "RAG & retrieval",
        "Vector & hybrid search",
        "Prompt engineering",
        "Fine-tuning",
        "LLM benchmarking",
        "LLMOps",
        "Prompt-injection defense",
      ],
    },
    {
      title: "Machine Learning",
      items: [
        "Fraud & risk modeling",
        "Identity verification",
        "Deep learning",
        "NLP",
        "Computer vision",
        "Feature engineering",
        "MLOps",
        "Model deployment",
      ],
    },
  ],
  /** Tools and platforms, listed under the areas of expertise */
  skillGroups: [
    {
      label: "Languages",
      items: ["Python", "TypeScript", "Java", "Rust", "SQL"],
    },
    {
      label: "AI frameworks",
      items: [
        "LangChain",
        "LangGraph",
        "LlamaIndex",
        "PyTorch",
        "TensorFlow",
        "Hugging Face",
        "scikit-learn",
      ],
    },
    {
      label: "Cloud & data",
      items: [
        "Google Cloud",
        "AWS",
        "Azure",
        "Elasticsearch",
        "PostgreSQL",
        "Redis",
        "MongoDB",
        "Convex",
      ],
    },
    {
      label: "Engineering",
      items: [
        "FastAPI",
        "Django",
        "Next.js",
        "React",
        "Docker",
        "Kubernetes",
        "MLflow",
        "CI/CD",
        "Datadog",
      ],
    },
  ],
  navbar: [
    { href: "/#projects", label: "Projects" },
    { href: "/#work", label: "Experience" },
    { href: "/blog/", label: "Writing" },
  ],
  contact: {
    email: "jobs.adhish@gmail.com",
    tel: "+919209244552",
    social: {
      GitHub: "https://github.com/adhishthite",
      LinkedIn: "https://www.linkedin.com/in/adhish-thite/",
      X: "https://x.com/xadhish",
    },
  },
  resumeUrl: "/resume.pdf",

  /**
   * The six areas in the hero drawing, in drawing order. Each links to one
   * thing he did in that area.
   */
  areas: [
    {
      name: "Architecture",
      proof: "Agent access behind Cloud Run and IAP",
      href: "/blog/proof-sdk-iap-auth/",
    },
    {
      name: "Scalability",
      proof: "80,000 ElasticGPT conversations",
      href: "/blog/featured-at-elastic/",
    },
    {
      name: "Security",
      proof: "A shell injection in my own agent skill",
      href: "/blog/clawhub-skill-publishing/",
    },
    {
      name: "Governance",
      proof: "A record of every call my agent makes",
      href: "/blog/observatory-dashboard/",
    },
    {
      name: "Evals",
      proof: "Benchmarking Laya against Jev",
      href: "https://adhishthite.medium.com/laya-vs-jev-benchmarking-system-1-decision-models-with-and-without-web-grounding-c63da5fcc12b",
    },
    {
      name: "Harness engineering",
      proof: "Agent memory that outlives its context",
      href: "/blog/continual-learning-agents-pt2/",
    },
  ],

  /** Newest first. The first full-time role that is still running is the current one. */
  work: [
    {
      company: "Google",
      href: "https://google.com",
      badges: [],
      location: "Mumbai, India",
      title: "Sr. Forward Deployed Engineer (AI)",
      logoUrl: "/google.svg",
      start: "Jan 2027",
      end: "Present",
      points: [
        "Taking AI systems from demo to production.",
        "Working on architecture, scalability, security, governance, evals and harness engineering.",
      ],
    },
    {
      company: "Google",
      href: "https://google.com",
      badges: [],
      location: "Mumbai, India",
      title: "Sr. AI Architect",
      logoUrl: "/google.svg",
      start: "Jun 2026",
      end: "Dec 2026",
      points: [
        "Designed and delivered AI systems on Google Cloud with enterprise teams, built on Gemini and Google's latest models.",
      ],
    },
    {
      company: "OpenAI",
      href: "https://developers.openai.com/community/codex-ambassadors",
      badges: ["Ambassador"],
      location: "Remote",
      title: "Codex Ambassador",
      logoUrl: "/openai.svg",
      start: "Apr 2026",
      end: "Present",
      points: [
        "One of a small group of power users and community builders who support Codex adoption.",
        "Test pre-release models and Codex changes, then send feedback straight to OpenAI's internal teams.",
        "Run new releases on real engineering work and write about how I use them.",
      ],
    },
    {
      company: "Elastic Co.",
      href: "https://elastic.co",
      badges: [],
      location: "San Francisco Bay Area [Remote]",
      title: "Lead AI Engineer",
      logoUrl: "/elastic.svg",
      start: "Feb 2024",
      end: "May 2026",
      points: [
        "Helped lead ElasticGPT, Elastic's internal AI tool, which had passed 80,000 conversations by June 2025.",
        "Led the design and deployment of generative AI systems, and guided the teams building them into customer-facing software.",
        "Helped shape product strategy and the wider technical roadmap.",
      ],
    },
    {
      company: "Synapse Financial Technologies Inc.",
      badges: [],
      href: "https://www.linkedin.com/company/synapsepay",
      location: "San Francisco Bay Area",
      title: "Senior Machine Learning Engineer",
      logoUrl: "/synapse.jpeg",
      start: "Nov 2019",
      end: "Feb 2024",
      points: [
        "Started on deep learning models for risk management and automated ID verification, then led customer-facing ML features across the full stack.",
        "Designed, deployed and tuned the pipelines that score sign-up risk and fraud, and mentored the engineers working on them.",
      ],
    },
    {
      company: "Gemini Data Inc.",
      href: "https://geminidata.com/",
      badges: [],
      location: "San Francisco Bay Area",
      title: "Machine Learning Engineer",
      logoUrl: "/geminidata.jpeg",
      start: "May 2019",
      end: "Nov 2019",
      points: [
        "Built data pipelines in Python and Apache Calcite across separate enterprise data stores.",
        "Improved performance and real-time log analytics.",
      ],
    },
    {
      company: "Welch Labs",
      href: "https://www.linkedin.com/company/welchlabs/",
      badges: ["Internship"],
      location: "Charlotte, NC",
      title: "Machine Learning Engineer",
      logoUrl: "/welch-labs.jpeg",
      start: "Sep 2018",
      end: "April 2019",
      points: [
        "Combined convolutional SVMs and CNNs in ensemble models to remove false positives in windshield defect detection, working with Microsoft.",
        "Worked on faster inference and reliability so the models could run in quality assurance.",
      ],
    },
    {
      company: "Zuora, Inc.",
      href: "https://zuora.com/",
      badges: ["Internship"],
      location: "San Francisco, CA",
      title: "Data Scientist",
      logoUrl: "/zuora.jpeg",
      start: "June 2018",
      end: "Aug 2018",
      points: [
        "Matched support tickets to internal knowledge bases with topic models and deep learning.",
        "Improved access validation so tickets could be resolved faster.",
      ],
    },
    {
      company: "UNC Charlotte",
      href: "https://charlotte.edu/",
      badges: ["Assistantship"],
      location: "Charlotte, NC",
      title: "Graduate Research Assistant",
      logoUrl: "/uncc.png",
      start: "Feb 2018",
      end: "June 2018",
      points: [
        "Analyzed student data with Tableau and statistical methods to predict outcomes and improve engagement.",
        "Automated the data extraction, which cut analysis time.",
      ],
    },
    {
      company: "Accenture Services Pvt Ltd",
      href: "https://accenture.com/",
      badges: [],
      location: "Pune, India",
      title: "Application Development Analyst",
      logoUrl: "/accenture.svg",
      start: "April 2015",
      end: "July 2017",
      points: [
        "Delivered eCommerce platforms with Salesforce customization and Java.",
        "Led teams on test automation, agile delivery and an overhaul of sales and service processes.",
      ],
    },
    {
      company: "Tata Research Development and Design Center",
      href: "https://www.linkedin.com/company/tata-research-development-and-design-centre-trddc/",
      badges: ["Internship"],
      location: "Pune, India",
      title: "Software Engineer",
      start: "July 2013",
      end: "April 2014",
      points: [
        "Designed and built a web portal for tracking internal parcels.",
      ],
    },
  ],
  education: [
    {
      school: "University of North Carolina at Charlotte",
      href: "https://charlotte.edu",
      degree: "Master of Science in Computer Science",
      logoUrl: "/uncc.png",
      start: "2017",
      end: "2019",
    },
    {
      school: "University of Pune",
      href: "http://www.unipune.ac.in",
      degree: "Bachelor's Degree in Computer Engineering (BE)",
      logoUrl: "/unipune.jpg",
      start: "2010",
      end: "2014",
    },
  ],
  certificates: [
    {
      name: "Triplebyte Certified Generalist Software Engineer",
      issuer: "Triplebyte",
      date: "Issued Mar 2019",
      url: "",
    },
    {
      name: "Sequence Models",
      issuer: "Coursera",
      date: "Issued May 2018",
      url: "https://www.coursera.org/account/accomplishments/verify/NCXFA36KAY9A",
    },
    {
      name: "Building Deep Learning Applications with Keras 2.0",
      issuer: "LinkedIn",
      date: "Issued Apr 2018",
      url: "https://www.linkedin.com/learning/certificates/fc398f51cbb9c51f21bc4efd939dbc1983784d1f594fd3aa5539b8fa7c0a6d8e?trk=backfilled_certificate",
    },
    {
      name: "Convolutional Neural Networks",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/verify/G22B5BQT2EVD",
    },
    {
      name: "Deep Learning Specialization",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/specialization/YM3QT6NZ8YM4",
    },
    {
      name: "Improving Deep Neural Networks: Hyperparameter tuning, Regularization and Optimization",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/verify/RUDJCVXHS278",
    },
    {
      name: "Neural Networks and Deep Learning",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/certificate/GJ4KY7LFM3XZ",
    },
    {
      name: "Structuring Machine Learning Projects",
      issuer: "Coursera",
      date: "Issued Apr 2018",
      url: "https://www.coursera.org/account/accomplishments/verify/G8YY4QDLZ235",
    },
    {
      name: "Complete Guide to TensorFlow for Deep Learning with Python",
      issuer: "Udemy",
      date: "Issued Mar 2018",
      url: "https://www.udemy.com/certificate/UC-0K0WASCO/",
    },
    {
      name: "Ensemble Machine Learning in Python: Random Forest, AdaBoost",
      issuer: "Udemy",
      date: "Issued Mar 2018",
      url: "https://www.udemy.com/certificate/UC-T239CF7J/",
    },
    {
      name: "Spark and Python for Big Data with PySpark",
      issuer: "Udemy",
      date: "Issued Mar 2018",
      url: "https://www.udemy.com/certificate/UC-O0JX4D2Z/",
    },
    {
      name: "Deep Learning Prerequisites: The Numpy Stack in Python",
      issuer: "Udemy",
      date: "Issued Feb 2018",
      url: "https://www.udemy.com/certificate/UC-4LTPZ28A/",
    },
    {
      name: "Google Analytics for Beginners",
      issuer: "Google",
      date: "Issued Feb 2018",
      url: "",
    },
    {
      name: "Salesforce Certified Platform Developer 1",
      issuer: "Salesforce",
      date: "Issued Apr 2018",
      url: "",
    },
    {
      name: "Salesforce DEV 502 (Integrating with Force.com)",
      issuer: "Salesforce",
      date: "Issued Aug 2016",
      url: "",
    },
    {
      name: "Salesforce Certified Administrator",
      issuer: "Salesforce",
      date: "Issued Nov 2015",
      url: "",
    },
    {
      name: "Splunk Certified Knowledge Manager",
      issuer: "Splunk",
      date: "Issued Oct 2015",
      url: "",
    },
    {
      name: "Fundamentals of Core Java",
      issuer: "SEED Infotech Ltd",
      date: "Issued Apr 2018",
      url: "",
    },
    {
      name: "Basics of C & C++ Programming Languages",
      issuer: "C-DAC INDIA",
      date: "Issued Aug 2011",
      url: "",
    },
  ] as const,
} as const;

export interface Project {
  slug: string;
  title: string;
  year: string;
  url: string;
  description: string;
  stack: readonly string[];
  /** Slug of the post about it, and the link text that leads there. */
  post?: string;
  postLabel?: string;
  image?: { src: string; alt: string };
  links: readonly { label: string; href: string }[];
}

/**
 * Shown on the home page in this order. `post` is the slug of the write-up in
 * content/, where the same links sit above the text.
 */
export const PROJECTS: readonly Project[] = [
  {
    slug: "tok",
    title: "Tok",
    year: "2026",
    url: "https://tok.adhishthite.vercel.app/",
    description:
      "Hold a key, speak, let go. The text lands at your cursor in any Mac app. It handles English, Hindi, Marathi and more, and you can teach it your own words. Audio goes from your Mac to Gemini with your own API key. There is no Tok account and no Tok server.",
    stack: ["Swift", "Gemini"],
    image: {
      src: "/projects/tok.png",
      alt: "The Tok website: a glass fn key above the words Hold this key, and a text window that reads Your words land here",
    },
    links: [
      { label: "Tok website", href: "https://tok.adhishthite.vercel.app/" },
      { label: "Tok on GitHub", href: "https://github.com/adhishthite/tok" },
    ],
  },
  {
    slug: "ocloc",
    post: "ocloc",
    postLabel: "How the first version began",
    title: "ocloc",
    year: "2026",
    url: "https://github.com/adhishthite/ocloc",
    description:
      "Counts lines of code, Git churn and LLM tokens for 196 languages. It was the fastest lines-of-code counter in my December 2026 benchmarks, ahead of scc and tokei in all 35 runs on Linux and macOS.",
    stack: ["Rust"],
    links: [
      {
        label: "ocloc on GitHub",
        href: "https://github.com/adhishthite/ocloc",
      },
      { label: "ocloc on crates.io", href: "https://crates.io/crates/ocloc" },
    ],
  },
  {
    slug: "menustat",
    post: "menustat",
    postLabel: "Why I built MenuStat",
    title: "MenuStat",
    year: "2026",
    url: "https://menustat.adhishthite.vercel.app/",
    description:
      "One live number in the Mac menu bar: CPU, memory, GPU, memory pressure or fan speed. Click it for the other four and the apps using the most. Free and open source.",
    stack: ["Swift", "SwiftUI"],
    image: {
      src: "/projects/menustat.png",
      alt: "MenuStat panel with CPU at 42 percent, memory, GPU, pressure and fan readings, and the apps using the most CPU",
    },
    links: [
      {
        label: "MenuStat website",
        href: "https://menustat.adhishthite.vercel.app/",
      },
    ],
  },
  {
    slug: "observatory-dashboard",
    post: "observatory-dashboard",
    postLabel: "Where the $650 went",
    title: "Observatory",
    year: "2026",
    url: "https://openclaw-personal-usage-dashboard.vercel.app",
    description:
      "My agent burned 457 million tokens and $650 before I could see where they went. This charts every call it makes, by model and by day.",
    stack: ["Convex", "Next.js", "Recharts"],
    image: {
      src: "/blog/observatory-dashboard/og-pic.jpg",
      alt: "Observatory dashboard with total cost, token counts and a daily cost chart",
    },
    links: [
      {
        label: "Live dashboard",
        href: "https://openclaw-personal-usage-dashboard.vercel.app",
      },
    ],
  },
  {
    slug: "convex-jina",
    post: "convex-jina",
    postLabel: "Building a Convex component",
    title: "convex-jina",
    year: "2026",
    url: "https://github.com/adhishthite/convex-jina",
    description:
      "Jina AI's Reader and Search APIs as a Convex component. It caches results, retries failed calls, and is listed in the official Convex directory.",
    stack: ["TypeScript", "Convex"],
    links: [
      {
        label: "convex-jina on GitHub",
        href: "https://github.com/adhishthite/convex-jina",
      },
      {
        label: "convex-jina on npm",
        href: "https://www.npmjs.com/package/convex-jina",
      },
    ],
  },
  {
    slug: "dyson-mcp-server",
    post: "dyson-mcp-server",
    postLabel: "Teaching Claude to run a Dyson",
    title: "Dyson MCP Server",
    year: "2025",
    url: "https://github.com/adhishthite/dyson-control",
    description:
      "23 tools that let Claude run my air purifier. Ask for less noise and it turns the fan down. Commands never leave my local network.",
    stack: ["Python", "MCP", "MQTT"],
    image: {
      src: "/blog/dyson-mcp-server/og-pic.jpeg",
      alt: "A laptop running the MCP server next to the Dyson air purifier it controls",
    },
    links: [
      {
        label: "dyson-control on GitHub",
        href: "https://github.com/adhishthite/dyson-control",
      },
    ],
  },
  {
    slug: "glucowise",
    post: "glucowise",
    postLabel: "The blood report behind GlucoWise",
    title: "GlucoWise",
    year: "2025",
    url: "https://glucowise.vercel.app",
    description:
      "Glucose, meals, weight and workouts on one timeline. A blood report scared me into building it.",
    stack: ["Convex", "Next.js"],
    image: {
      src: "/blog/glucowise/landing-page.png",
      alt: "GlucoWise landing page with a glucose reading and a weekly summary",
    },
    links: [
      { label: "GlucoWise website", href: "https://glucowise.vercel.app" },
    ],
  },
];

export const projectFor = (slug: string): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);

/** The current full-time role: first `work` entry still running that isn't a program/badge role. */
export const CURRENT_ROLE =
  DATA.work.find((w) => w.end === "Present" && w.badges.length === 0) ??
  DATA.work[0];
