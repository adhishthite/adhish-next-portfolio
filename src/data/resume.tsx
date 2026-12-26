import type { WorkEntry } from "@/data/types";

export const DATA = {
  name: "Adhish Thite",
  url: "https://www.adhishthite.com",
  description:
    "Sr. Forward Deployed Engineer (AI) at Google. I take AI systems from demo to production, and I build my own tools, including Tok, ocloc and MenuStat.",
  /** The main line under the name and role on the home page */
  intro: "I take AI systems from demo to production.",
  /** What follows it there */
  background:
    "I led AI engineering at Elastic and spent four years building fraud and identity models at Synapse. I also make my own tools, including Tok, ocloc and MenuStat.",
  avatarUrl: "/portrait.jpg",
  /**
   * The six areas the hero drawing switches on. Order matters: it is the bit
   * order of the drawing state in src/lib/motion/geometry.ts.
   */
  areas: [
    { label: "Architecture", effect: "Requests split and rejoin." },
    { label: "Scalability", effect: "Parallel paths carry more requests." },
    { label: "Security", effect: "Security checks requests." },
    { label: "Governance", effect: "Governance records each request." },
    { label: "Evals", effect: "Evals check answers." },
    { label: "Harness engineering", effect: "The harness calls tools." },
  ],
  /** Listed in the structured data beside the six areas */
  expertise: [
    "Enterprise AI Architecture",
    "Agentic AI",
    "Generative AI & LLMs",
    "Machine Learning",
  ],
  /** The writing index and the RSS feed */
  writingDescription:
    "Posts by Adhish Thite about building AI systems and software tools, with a few setup guides.",
  navbar: [
    { href: "/#projects", label: "Projects" },
    { href: "/#experience", label: "Experience" },
    { href: "/#writing", label: "Writing" },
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

  work: [
    {
      company: "Google",
      badges: [],
      location: "Mumbai, India",
      title: "Sr. Forward Deployed Engineer (AI)",
      logoUrl: "/google.svg",
      logoScale: 0.62,
      note: "Taking AI systems from demo to production. Working on architecture, scalability, security, governance, evals, and harness engineering.",
      start: "Jan 2027",
      end: "Present",
      description:
        "• Taking AI systems from demo to production.\n• Working on architecture, scalability, security, governance, evals, and harness engineering.",
    },
    {
      company: "Google",
      badges: [],
      location: "Mumbai, India",
      title: "Sr. AI Architect",
      logoUrl: "/google.svg",
      logoScale: 0.62,
      note: "I helped teams deploy Gemini on Google Cloud.",
      start: "Jun 2026",
      end: "Dec 2026",
      description:
        "• I worked with teams to architect and deliver AI solutions on Google Cloud, centered on Gemini and Google's latest models.\n• I turned Google's AI research and platform capabilities into production systems that fit real business needs.",
    },
    {
      company: "OpenAI",
      badges: ["Ambassador"],
      location: "Remote",
      title: "Codex Ambassador",
      logoUrl: "/openai.svg",
      logoScale: 0.62,
      note: "I test early Codex releases on my own engineering work and give feedback to OpenAI.",
      start: "Apr 2026",
      end: "Present",
      description:
        "• I was selected as an OpenAI Codex Ambassador, in a small group of power users and community builders who support Codex adoption.\n• I test early and pre-release model and Codex changes, then give feedback directly to OpenAI's internal teams.\n• I try new Codex releases on real engineering work and write about how I use them.",
    },
    {
      company: "Elastic Co.",
      badges: [],
      location: "San Francisco Bay Area [Remote]",
      title: "Lead AI Engineer",
      logoUrl: "/elastic.svg",
      logoScale: 0.66,
      heading: "Elastic",
      note: "I helped lead ElasticGPT, our internal assistant, which had passed 80,000 conversations by June 2025.",
      start: "Feb 2024",
      end: "May 2026",
      description:
        "• I helped lead ElasticGPT, Elastic's internal AI assistant, which had passed 80,000 conversations by June 2025.\n• I led the design and deployment of AI solutions for Elastic's generative AI work.\n• I guided teams in combining machine learning techniques with customer-facing software features.\n• I helped shape product strategy and the wider technical roadmap at Elastic.",
    },
    {
      company: "Synapse Financial Technologies Inc.",
      badges: [],
      href: "https://www.linkedin.com/company/synapsepay",
      location: "San Francisco Bay Area",
      title: "Senior Machine Learning Engineer",
      logoUrl: "/synapse.jpeg",
      heading: "Synapse Financial Technologies",
      note: "I built models to assess sign-up risk, detect fraud and verify identities.",
      start: "Nov 2019",
      end: "Feb 2024",
      description:
        "• I started on deep learning systems for risk management and automated ID verification, and went on to lead full-stack, customer-facing ML features.\n• I designed, deployed and tuned pipelines for sign-up risk and fraud detection, mentored teams and refined product strategy.\n• I worked with stakeholders across functions to make ML solutions robust, scalable and ready for production.",
    },
    {
      company: "Gemini Data Inc.",
      badges: [],
      location: "San Francisco Bay Area",
      title: "Machine Learning Engineer",
      logoUrl: "/geminidata.jpeg",
      heading: "Gemini Data",
      compact: true,
      start: "May 2019",
      end: "Nov 2019",
      description:
        "• I built data science pipelines in Python and Apache Calcite to get value out of complex data silos.\n• I delivered insights that improved performance and real-time log analytics.",
    },
    {
      company: "Welch Labs",
      badges: ["Internship"],
      location: "Charlotte, NC",
      title: "Machine Learning Engineer",
      logoUrl: "/welch-labs.jpeg",
      heading: "Welch Labs",
      compact: true,
      start: "Sep 2018",
      end: "April 2019",
      description:
        "• I designed ensemble models that combined convolutional SVMs and CNNs to remove false positives in windshield defect detection, working with partners such as Microsoft.\n• I worked on cutting inference time and making the quality assurance models ready for production.",
    },
    {
      company: "Zuora, Inc.",
      badges: ["Internship"],
      location: "San Francisco, CA",
      title: "Data Scientist",
      logoUrl: "/zuora.jpeg",
      heading: "Zuora",
      compact: true,
      start: "June 2018",
      end: "Aug 2018",
      description:
        "• I built ML models that matched support tickets to internal knowledge bases, using topic modeling and deep learning.\n• I improved access validation so tickets were resolved faster and live support was more efficient.",
    },
    {
      company: "UNC Charlotte",
      badges: ["Assistantship"],
      location: "Charlotte, NC",
      title: "Graduate Research Assistant",
      logoUrl: "/uncc.png",
      logoScale: 0.66,
      compact: true,
      start: "Feb 2018",
      end: "June 2018",
      description:
        "• I analyzed and visualized data with Tableau and statistical methods to predict student outcomes and improve engagement.\n• I automated data extraction, which cut analysis time and supported operational decisions.",
    },
    {
      company: "Accenture Services Pvt Ltd",
      badges: [],
      location: "Pune, India",
      title: "Application Development Analyst",
      logoUrl: "/accenture.svg",
      logoScale: 0.56,
      heading: "Accenture",
      compact: true,
      start: "April 2015",
      end: "July 2017",
      description:
        "• I helped deliver eCommerce platforms from start to finish through Salesforce customization and Java development.\n• I led teams that automated testing, managed agile projects and reworked sales and service processes.\n• I delivered scalable software that improved client and internal business processes.",
    },
    {
      company: "Tata Research Development and Design Center",
      badges: ["Internship"],
      location: "Pune, India",
      title: "Software Engineer",
      compact: true,
      start: "July 2013",
      end: "April 2014",
      description:
        "• I designed and built a web portal for tracking internal parcels.\n• The internship gave me hands-on full-stack experience.",
    },
  ],
  education: [
    {
      school: "University of North Carolina at Charlotte",
      degree: "Master of Science in Computer Science",
      logoUrl: "/uncc.png",
      logoScale: 0.66,
      start: "2017",
      end: "2019",
    },
    {
      school: "University of Pune",
      degree: "Bachelor of Engineering in Computer Engineering",
      logoUrl: "/unipune.jpg",
      logoScale: 0.72,
      start: "2010",
      end: "2014",
    },
  ],
  /**
   * Display order. The first two sit side by side, the third takes a full row,
   * the rest are one line each. `href` is what the whole entry opens; `links`
   * are the extra destinations shown under the description.
   */
  projects: [
    {
      title: "Tok",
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
      description:
        "ocloc was the fastest lines-of-code counter in my December 2026 benchmarks. It beat scc and tokei in 35 of 35 runs on Linux and macOS.",
      href: "/blog/ocloc/",
      /** ocloc 2.1.0 README, 8-vCPU Linux machine */
      benchmark: {
        label: "Counting the Linux kernel",
        detail: "85,300 files on 8 vCPUs",
        runs: [
          { tool: "ocloc", ms: 236, value: "236 ms" },
          { tool: "scc", ms: 824, value: "824 ms" },
          { tool: "tokei", ms: 1080, value: "1.08 s" },
        ],
      },
      links: [
        { label: "How I built the first version", href: "/blog/ocloc/" },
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
      description:
        "I keep one live number in my Mac’s menu bar. A click shows the other four readings and which apps are using the most CPU and memory.",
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
      description:
        "My OpenClaw agent spent $580 in three days. I built a dashboard to see which models ran up the bill.",
      href: "/blog/observatory-dashboard/",
      links: [],
    },
    {
      title: "convex-jina",
      description:
        "Convex caches the pages and search results I fetch with Jina.",
      href: "/blog/convex-jina/",
      links: [],
    },
    {
      title: "Dyson MCP Server",
      description:
        "Claude controls my air purifier over my local network using MQTT.",
      href: "/blog/dyson-mcp-server/",
      links: [],
    },
    {
      title: "GlucoWise",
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
