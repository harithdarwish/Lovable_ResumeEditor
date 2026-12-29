import autobavariaImg from "@/assets/Autobavaria.jpg";
import ecImg from "@/assets/EC.jpeg";
import grafanaDashboardImg from "@/assets/Grafana.png";
import iiumImg from "@/assets/IIUM.jpg";
import kridentiaImg from "@/assets/Kridentia.jpg";
import leMeridienImg from "@/assets/LeMeridien.jpg";
import myrRateDashboardImg from "@/assets/MYRrateDashboard.png";
import nexagateImg from "@/assets/Nexagate.jpg";
import profilePhoto from "@/assets/Profile_picture.jpg";
import smssImg from "@/assets/SMSS.jpeg";

export const profile = {
  name: "Harith Darwish",
  role: "IT Protege",
  company: "Kridentia Tech",
  location: "Bangi, Selangor",
  email: "harithdarwish49@gmail.com",
  phone: "+60 19-279 0284",
  phoneHref: "tel:+60192790284",
  notes: "notion.harithwish.com",
  notesHref: "https://notion.harithwish.com",
  intro:
    "IT Protege at Kridentia Tech with a background in Information Assurance & Security (IIUM), SOC operations, infrastructure monitoring, and data/automation workflows based in Selangor, Malaysia.",
  reference: "Zaid Raman, System Administrator, Kridentia Tech Sdn. Bhd.",
} as const;

// href null = address not provided yet; the icon shows but is not clickable.
export const socials: { label: "GitHub" | "LinkedIn" | "Notion"; href: string | null }[] = [
  { label: "GitHub", href: "https://github.com/harithdarwish" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/harith-darwish-236163285/" },
  { label: "Notion", href: profile.notesHref },
];

export const navLinks = [
  { label: "Home", hash: "home" },
  { label: "About", hash: "about" },
  { label: "Experience", hash: "experience" },
  { label: "Projects", hash: "projects" },
  { label: "Skills", hash: "skills" },
  { label: "Contact", hash: "contact" },
] as const;

export const coreTools = [
  "Linux",
  "Python",
  "SQL",
  "Splunk",
  "Grafana",
  "PRTG",
  "Cisco Meraki",
  "OSINT",
] as const;

export const stats = [
  { value: "IT L1", label: "Passion" },
  { value: "1+ Yr", label: "Tech Experience" },
  { value: "4+", label: "Mini Projects" },
  { value: "24/7", label: "Ops & Monitoring" },
] as const;

export type TimelineEntry = {
  org: string;
  // Initials shown in the logo tile until logoUrl is set.
  mark: string;
  // Logo or photo asset URL; omit to show the initials tile.
  logoUrl?: string;
  place: string;
  title: string;
  period: string;
  points: string[];
};

export const work: TimelineEntry[] = [
  {
    org: "Kridentia Tech Sdn. Bhd.",
    mark: "KT",
    logoUrl: kridentiaImg,
    place: "Cyberjaya",
    title: "IT Protege",
    period: "June 2026 – Present",
    points: [
      "Escalated network incidents to L2, ISP, and Field Engineering teams to uphold enterprise network stability and availability.",
      "Monitored multi-host server health and system performance in accordance with daily operational checklists.",
      "Resolved database transaction issues to ensure uninterrupted and accurate ingestion of NRIC records.",
      "Developed a foundation in enterprise network restoration and database transaction workflows for NRIC creation.",
    ],
  },
  {
    org: "Nexagate Sdn. Bhd.",
    mark: "NX",
    logoUrl: nexagateImg,
    place: "KL Eco City",
    title: "SOC Trainee",
    period: "Nov 2025 – Apr 2026",
    points: [
      "Prepared documentation on potential threats affecting client web applications from WAF and assisted on alert triage to Tier 2 analysts.",
      "Practiced cyber threats investigation using simple SPL use case for Splunk BOTS datasets, identifying attack timeline through MITRE ATT&CK techniques (TTPs) and investigate key indicators of compromise (IOCs).",
      "Assisted Cyber Threat Intelligence (CTI) report for client awareness on recent Cyber threats to ensure third-party risk management best practices.",
      "Strengthened fundamentals across the core pillars of cybersecurity, Risk Compliance, Manage Security and Offensive Security methodologies to mitigate vulnerabilities within IT asset environments.",
    ],
  },
  {
    org: "SM Auto Bavaria Retail",
    mark: "SM",
    logoUrl: autobavariaImg,
    place: "Ara Damansara",
    title: "Digitalisation Intern",
    period: "Mar 2025 – Sept 2025",
    points: [
      "Supported end-to-end deployment of digital forms for internal stakeholders by translating BRS into approval matrices and coordinating UAT sign-offs to transition forms from Staging to Production.",
      "Coordinated IT asset renewals by streamlining financial documentation, ensuring all CAPEX, OPEX, PR, and PO requirements met Finance Department standards.",
      "Cleaned and visualised legacy system datasets to streamline after-sales operations, improving overall process efficiency and the customer experience.",
      "Gained an understanding of the automotive sales lifecycle and the digital tools required for enterprise-level operations.",
    ],
  },
  {
    org: "Le Meridien Hotel",
    mark: "LM",
    logoUrl: leMeridienImg,
    place: "Putrajaya",
    title: "Banquet Part-Time",
    period: "Oct 2022 – Oct 2024",
    points: [
      "Managed the setup for diverse events, including table settings, decorations and service stations according to hotel standards.",
      "Served food and beverages during weddings, conferences, and private functions following the scheduled food flow and service sequence.",
      "Worked collaboratively with the kitchen and service staff to ensure smooth event operations and timely service delivery.",
      "Gained insight into banquet operations by managing the full event cycle, from stage and food setup through to the final turnover.",
    ],
  },
];

export const education: TimelineEntry[] = [
  {
    org: "International Islamic University Malaysia",
    mark: "IIUM",
    logoUrl: iiumImg,
    place: "Gombak",
    title: "BIT — Specialization in Information Assurance & Security",
    period: "Oct 2020 – Sept 2025",
    points: [
      "Bachelor of Information Technology (Information Assurance & Security) — CGPA 3.6.",
      "Foundation in Engineering & Computer Science — CGPA 3.3.",
    ],
  },
  {
    org: "SMS Selangor",
    mark: "SS",
    logoUrl: smssImg,
    place: "Cheras",
    title: "Upper Form",
    period: "Jan 2018 – Dec 2019",
    points: ["SPM: 4A 4B 1C."],
  },
  {
    org: "MSAB (EC)",
    mark: "MS",
    logoUrl: ecImg,
    place: "Johor Bahru",
    title: "Lower Form",
    period: "Jan 2015 – Dec 2017",
    points: ["PT3: Pass"],
  },
];

export const skillGroups = [
  {
    title: "Security & Monitoring",
    items: ["Splunk", "OSINT", "Grafana", "PRTG", "Cisco Meraki"],
  },
  {
    title: "Systems, Data & Tools",
    items: ["Linux", "Python", "SQL", "Figma", "Salesforce", "Tableau"],
    links: {
      Tableau: "https://public.tableau.com/app/profile/harith.darwish/vizzes",
    },
  },
  {
    title: "Certifications",
    items: ["CompTIA Security+", "Cisco Cyber Threat"],
    links: {
      "CompTIA Security+": "https://www.credly.com/badges/9288a39d-e43c-4282-a7c6-feb656998670/public_url",
      "Cisco Cyber Threat": "https://www.credly.com/badges/b8c172eb-55b1-40b8-b646-85afb48bec2b/public_url",
    },	
  },
] as const;

export type Project = {
  id: string;
  title: string;
  category: string;
  summary: string;
  tools: string[];
  visual: "report" | "pipeline" | "terminal" | "chart" | "grafana";
  previewImage?: string;
  fullImage?: string;
  href?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "sme-threat-awareness",
    title: "SME Cyber Threat Awareness",
    category: "Risk & Awareness",
    summary:
      "Used SOCRadar and RiskRecon reports to highlight exposure and support early risk mitigation for SMEs.",
    tools: ["SOCRadar", "RiskRecon"],
    visual: "report",
  },
  {
    id: "threat-ip-correlation",
    title: "Threat IP Correlation Pipeline",
    category: "Threat Intelligence",
    summary:
      "Correlated raw IP datasets with GitHub feeds, AbuseIPDB, and VirusTotal APIs to flag malicious inbound traffic.",
    tools: ["GitHub feeds", "AbuseIPDB", "VirusTotal API"],
    visual: "pipeline",
  },
  {
    id: "linux-proxmox-host",
    title: "Self-Host Monitoring",
    category: "Host Monitoring",
    summary:
      "Monitored telemetry and logs across self-hosted nodes and containers.",
    tools: ["Grafana telemetry"],
    visual: "grafana",
    previewImage: grafanaDashboardImg,
    liveUrl: "https://grafana.harithwish.com",
  },
  {
    id: "opendosm-MYRcurrency-trends",
    title: "MYR Middle Rates",
    category: "Data Visualisation",
    summary:
      "Visualised daily MYR exchange rates from open-source data.",
    tools: ["OpenDOSM datasets"],
    visual: "chart",
    previewImage: myrRateDashboardImg,
    liveUrl: "https://harithdarwish.github.io/dashboard_ExchangeRates/",
  },
];

// Set to the CV asset URL once the PDF is provided; null disables the Download CV buttons.
export const cvUrl: string | null = null;
// Profile photo asset shown in the hero; null falls back to the placeholder frame.
export const photoUrl: string | null = profilePhoto;
