import { Icons } from "@/components/icons";
import type { WorkEntry } from "@/data/types";

// Career start year - used to dynamically calculate years of experience
const CAREER_START_YEAR = 2014;
export const YEARS_OF_EXPERIENCE = new Date().getFullYear() - CAREER_START_YEAR;

export const DATA = {
  name: "Adhish Thite",
  initials: "AT",
  url: "https://www.adhishthite.com",
  location: "Pune, India",
  locationLink: "https://www.google.com/maps/place/pune",
  description: `Sr. Forward Deployed Engineer (AI) at Google with ${YEARS_OF_EXPERIENCE}+ years in applied AI. I take AI systems from demo to production, and I build my own tools, including Tok, ocloc and MenuStat.`,
  /** The main line under the name and role on the home page */
  intro: "I take AI systems from demo to production.",
  /** What follows it there */
  background:
    "Earlier I led AI engineering at Elastic and spent four years on fraud and identity models at Synapse. I also build my own tools, including Tok, ocloc and MenuStat.",
  avatarUrl: "/portrait.jpg",
  /**
   * The six areas the hero drawing switches on. Order matters: it is the bit
   * order of the drawing state in src/components/home/hero/system-form.ts.
   */
  areas: [
    { label: "Architecture", effect: "Requests split and rejoin." },
    { label: "Scalability", effect: "Additional lanes carry more requests." },
    { label: "Security", effect: "A gate redirects blocked requests." },
    { label: "Governance", effect: "The log records each request." },
    {
      label: "Evals",
      effect: "A check sends answers back for another pass.",
    },
    {
      label: "Harness engineering",
      effect: "The flow calls tools and reads memory.",
    },
  ],
  /**
   * Headline areas of expertise, shown as the large blocks in the Expertise
   * section. `items` are the specific capabilities under each area; `primary`
   * areas get the "Primary focus" marker.
   */
  expertise: [
    {
      title: "Enterprise AI Architecture",
      primary: true,
      summary:
        "Designing how AI fits into an enterprise: platforms, reference architectures, and the security, cost, and scale questions that decide whether a system ships.",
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
      primary: true,
      summary:
        "Agents that plan, call tools, and remember, plus the harness, evaluation, and security around them.",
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
      summary:
        "Taking LLM applications from prototype to production on Gemini and other frontier models.",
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
      summary:
        "A decade of production ML before the LLM wave: risk, fraud, vision, and language models running in real products.",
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
  /** Tools and platforms, listed under the expertise blocks */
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
    { href: "/#experience", label: "Experience" },
    { href: "/#writing", label: "Writing" },
  ],
  contact: {
    email: "jobs.adhish@gmail.com",
    tel: "+919209244552",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/adhishthite",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/adhish-thite/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/xadhish",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Google",
      href: "https://google.com",
      badges: [],
      location: "Mumbai, India",
      title: "Sr. Forward Deployed Engineer (AI)",
      logoUrl: "/google.svg",
      logoScale: 0.6,
      note: "Taking AI systems from demo to production. Working on architecture, scalability, security, governance, evals, and harness engineering.",
      start: "Jan 2027",
      end: "Present",
      summary:
        "Taking AI systems from demo to production, across architecture, scalability, security, governance, evals, and harness engineering.",
      description:
        "• Taking AI systems from demo to production.\n• Working on architecture, scalability, security, governance, evals, and harness engineering.",
    },
    {
      company: "Google",
      href: "https://google.com",
      badges: [],
      location: "Mumbai, India",
      title: "Sr. AI Architect",
      logoUrl: "/google.svg",
      logoScale: 0.6,
      note: "As Sr. AI Architect, I helped enterprise teams deploy Gemini on Google Cloud.",
      start: "Jun 2026",
      end: "Dec 2026",
      summary:
        "Helped enterprises adopt Google's AI platform, bringing Gemini and the wider Google AI stack into production.",
      description:
        "• Worked with enterprise teams to architect and deliver AI solutions on Google Cloud, centered on Gemini and Google's latest models.\n• Translated Google's AI research and platform capabilities into production systems that fit real business needs.",
    },
    {
      company: "OpenAI",
      href: "https://developers.openai.com/community/codex-ambassadors",
      badges: ["Ambassador"],
      location: "Remote",
      title: "Codex Ambassador",
      logoUrl: "/openai.svg",
      logoScale: 0.62,
      heading: "OpenAI Codex Ambassador",
      note: "I test early Codex releases on my own engineering work and give feedback to OpenAI.",
      start: "Apr 2026",
      end: "Present",
      summary:
        "Selected to OpenAI's Codex Ambassador program — testing early model releases and feeding hands-on feedback back to the Codex team.",
      description:
        "• Selected as an OpenAI Codex Ambassador, joining a small group of power users and community builders who support Codex adoption.\n• Test early and pre-release model and Codex changes, then share direct feedback with OpenAI's internal teams.\n• Evaluate new Codex releases against real engineering work and write about how I actually use them.",
    },
    {
      company: "Elastic Co.",
      href: "https://elastic.co",
      badges: [],
      location: "San Francisco Bay Area [Remote]",
      title: "Lead AI Engineer",
      logoUrl: "/elastic.svg",
      logoScale: 0.66,
      heading: "Elastic",
      note: "As Lead AI Engineer, I helped lead ElasticGPT, our internal assistant, which had passed 80,000 conversations by June 2025.",
      start: "Feb 2024",
      end: "May 2026",
      summary:
        "Led the design and deployment of innovative AI solutions that drove generative AI initiatives.",
      description:
        "• Helped lead ElasticGPT, Elastic's internal AI assistant, which had passed 80,000 conversations by June 2025.\n• Led the design and deployment of innovative AI solutions that drove generative AI initiatives.\n• Steered teams to integrate advanced machine learning techniques with customer-centric software features.\n• Shaped product strategy and influenced the broader technical roadmap at Elastic.",
    },
    {
      company: "Synapse Financial Technologies Inc.",
      badges: [],
      href: "https://www.linkedin.com/company/synapsepay",
      location: "San Francisco Bay Area",
      title: "Senior Machine Learning Engineer",
      logoUrl: "/synapse.jpeg",
      heading: "Synapse Financial Technologies",
      note: "As a Senior Machine Learning Engineer, I built models to assess sign-up risk, detect fraud and verify identities.",
      start: "Nov 2019",
      end: "Feb 2024",
      summary:
        "Led full-stack ML features for fraud detection and risk management while mentoring teams.",
      description:
        "•	Progressed from developing deep learning-based risk management and automated ID verification systems to leading full-stack, customer-facing ML features.\n•	Spearheaded the design, deployment, and optimization of advanced pipelines for sign-up risk and fraud detection while mentoring teams and refining product strategies.\n•	Collaborated with cross-functional stakeholders to ensure robust, scalable, and production-ready ML solutions across the organization.",
    },
    {
      company: "Gemini Data Inc.",
      href: "https://geminidata.com/",
      badges: [],
      location: "San Francisco Bay Area",
      title: "Machine Learning Engineer",
      logoUrl: "/geminidata.jpeg",
      heading: "Gemini Data",
      compact: true,
      start: "May 2019",
      end: "Nov 2019",
      summary:
        "Engineered data science solutions unlocking enterprise value from complex data silos.",
      description:
        "•	Engineered data science solutions to unlock enterprise value from complex data silos through sophisticated pipelines in Python and Apache Calcite.\n•	Delivered actionable insights that boosted performance and enhanced real-time log analytics.",
    },
    {
      company: "Welch Labs",
      href: "https://www.linkedin.com/company/welchlabs/",
      badges: ["Internship"],
      location: "Charlotte, NC",
      title: "Machine Learning Engineer",
      logoUrl: "/welch-labs.jpeg",
      heading: "Welch Labs",
      compact: true,
      start: "Sep 2018",
      end: "April 2019",
      summary:
        "Designed ensemble models for windshield defect detection, collaborating with Microsoft.",
      description:
        "•	Designed ensemble models combining Convolutional SVMs and CNNs to eliminate false positives in windshield defect detection, collaborating with industry leaders like Microsoft.\n•	Focused on reducing inference times and ensuring robust, production-ready ML solutions for quality assurance.",
    },
    {
      company: "Zuora, Inc.",
      href: "https://zuora.com/",
      badges: ["Internship"],
      location: "San Francisco, CA",
      title: "Data Scientist",
      logoUrl: "/zuora.jpeg",
      heading: "Zuora",
      compact: true,
      start: "June 2018",
      end: "Aug 2018",
      summary:
        "Developed ML models to streamline customer support through intelligent ticket correlation.",
      description:
        "•	Developed ML models to streamline customer support by correlating support tickets with internal knowledge bases, leveraging both topic modeling and deep learning.\n•	Enhanced access validation processes to accelerate ticket resolution and boost live support efficiency.",
    },
    {
      company: "UNC Charlotte",
      href: "https://charlotte.edu/",
      badges: ["Assistantship"],
      location: "Charlotte, NC",
      title: "Graduate Research Assistant",
      logoUrl: "/uncc.png",
      logoScale: 0.72,
      compact: true,
      start: "Feb 2018",
      end: "June 2018",
      summary:
        "Conducted advanced data analysis to predict student outcomes and improve engagement.",
      description:
        "•	Conducted advanced data analysis and visualization projects using Tableau and statistical methods to predict student outcomes and improve engagement.\n•	Automated data extraction processes, significantly reducing analysis time and supporting operational decision-making.",
    },
    {
      company: "Accenture Services Pvt Ltd",
      href: "https://accenture.com/",
      badges: [],
      location: "Pune, India",
      title: "Application Development Analyst",
      logoUrl: "/accenture.svg",
      logoScale: 0.56,
      heading: "Accenture",
      compact: true,
      start: "April 2015",
      end: "July 2017",
      summary:
        "Delivered eCommerce platforms through Salesforce customization and Java development.",
      description:
        "•	Contributed to the end-to-end delivery of eCommerce platforms through Salesforce customization and advanced Java development.\n•	Led teams in automating testing processes, managing agile projects, and overhauling sales and service processes to drive operational excellence.\n•	Delivered scalable, high-quality software solutions that enhanced both client and internal business processes.",
    },
    {
      company: "Tata Research Development and Design Center",
      href: "https://www.linkedin.com/company/tata-research-development-and-design-centre-trddc/",
      badges: ["Internship"],
      location: "Pune, India",
      title: "Software Engineer",
      compact: true,
      start: "July 2013",
      end: "April 2014",
      summary:
        "Designed and implemented a web portal for internal parcel tracking and management.",
      description:
        "•	Designed and implemented a web portal to manage internal parcel tracking, laying the foundation for comprehensive system design and lifecycle management.\n	•	Gained hands-on experience in full-stack development during a pivotal internship project, establishing a strong technical base for future roles.",
    },
  ],
  education: [
    {
      school: "University of North Carolina at Charlotte",
      href: "https://charlotte.edu",
      degree: "Master of Science in Computer Science",
      logoUrl: "/uncc.png",
      logoScale: 0.72,
      start: "2017",
      end: "2019",
    },
    {
      school: "University of Pune",
      href: "http://www.unipune.ac.in",
      degree: "Bachelor of Engineering in Computer Engineering",
      logoUrl: "/unipune.jpg",
      logoScale: 0.86,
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
  /**
   * Display order. The first two sit side by side, the third takes a full row,
   * the rest are one line each. `href` is what the whole entry opens; `links`
   * are the extra destinations shown under the description.
   */
  projects: [
    {
      title: "Tok",
      year: "2026",
      description:
        "Hold a key on your Mac and speak. When you let go, Tok pastes the words at your cursor. Audio goes straight to Gemini using your own API key.",
      href: "https://tok.adhishthite.vercel.app/",
      image: "/projects/tok.webp",
      links: [
        { label: "Code on GitHub", href: "https://github.com/adhishthite/tok" },
      ],
    },
    {
      title: "ocloc 2.1",
      year: "2025–2026",
      description:
        "ocloc was the fastest lines-of-code counter in my December 2026 benchmarks. It beat scc and tokei in 35 of 35 runs on Linux and macOS.",
      href: "/blog/ocloc/",
      image: "/projects/ocloc-benchmarks.webp",
      darkImage: "/projects/ocloc-benchmarks-dark.webp",
      /** ocloc 2.1.0 README, 8-vCPU Linux machine */
      benchmark: {
        label: "Time to count the Linux kernel",
        runs: [
          { tool: "ocloc", ms: 236, value: "236 ms" },
          { tool: "scc", ms: 824, value: "824 ms" },
          { tool: "tokei", ms: 1080, value: "1.08 s" },
        ],
      },
      links: [
        {
          label: "Code on GitHub",
          href: "https://github.com/adhishthite/ocloc",
        },
        {
          label: "Package on crates.io",
          href: "https://crates.io/crates/ocloc",
        },
      ],
    },
    {
      title: "MenuStat",
      year: "2026",
      description:
        "I keep one live number in my Mac’s menu bar. A click shows the other four readings and the apps using the most.",
      href: "/blog/menustat/",
      image: "/projects/menustat-panel.webp",
      links: [
        {
          label: "MenuStat website",
          href: "https://menustat.adhishthite.vercel.app/",
        },
      ],
    },
    {
      title: "Observatory",
      year: "2026",
      description:
        "My OpenClaw agent spent $580 in three days. I built a dashboard to see which models ran up the bill.",
      href: "/blog/observatory-dashboard/",
      links: [],
    },
    {
      title: "convex-jina",
      year: "2026",
      description:
        "A Convex component that caches the pages and search results it fetches through Jina AI.",
      href: "/blog/convex-jina/",
      links: [],
    },
    {
      title: "Dyson MCP Server",
      year: "2025",
      description:
        "Claude controls my air purifier over my local network using MQTT.",
      href: "/blog/dyson-mcp-server/",
      links: [],
    },
    {
      title: "GlucoWise",
      year: "2025",
      description:
        "I track my glucose readings alongside meals, workouts and weight.",
      href: "/blog/glucowise/",
      links: [],
    },
  ],
} as const;

/** The current full-time role: first `work` entry still running that isn't a program/badge role. */
export const CURRENT_ROLE: WorkEntry =
  DATA.work.find((w) => w.end === "Present" && w.badges.length === 0) ??
  DATA.work[0];
