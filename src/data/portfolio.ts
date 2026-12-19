// Edit this file to update the website. The PDF in public/ is a separate download.
import type { ContactLink, ExperienceRole } from "@/types/portfolio";

export const personalInfo = {
  name: "Junaid Lone",
  headline: "Financial Crime Specialist",
  location: "Manchester, UK",
  email: "junaidlone2305@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/junaid-lone/",
  githubUrl: "https://github.com/JunaidxLone",
  substackUrl: "https://junaidlone.substack.com/",
  cv: "/Junaid-Lone-CV.pdf"
};

export const navItems = [
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
  { id: "skills", label: "Skills" }
] as const;

// Newest role first. Leave out "url" for roles without a company link.
export const experience: ExperienceRole[] = [
  {
    period: "Apr 2026 – Present",
    title: "Financial Crime Specialist",
    company: "Zopa Bank",
    url: "https://www.zopa.com/",
    summary: "I review around 30 transaction monitoring cases a day, comparing payment patterns with account histories and customer profiles. I investigate suspected money mule activity and document decisions to restrict accounts.",
    detail: "I use Tableau to analyse customer data. In a review with management, I proposed changes to our internal systems to automate routine tasks.",
    tags: ["Tableau", "Amplitude", "CIFAS", "OSINT"]
  },
  {
    period: "Sep 2025 – Apr 2026",
    title: "Junior Financial Crime Analyst",
    company: "Kroo Bank",
    url: "https://www.kroo.com/",
    summary: "Kroo promoted me within a year and selected me for a specialist team investigating a backlog of complex transaction monitoring cases. I reviewed high-value payments in real time and advised colleagues on difficult escalations.",
    tags: ["Transaction monitoring", "Payments", "Remediation"]
  },
  {
    period: "Oct 2024 – Sep 2025",
    title: "Graduate Financial Crime Analyst",
    company: "Kroo Bank",
    url: "https://www.kroo.com/",
    summary: "I investigated identity risks and watchlist matches during customer due diligence reviews. My case reviews and escalations consistently scored above 90% in quality assurance checks.",
    tags: ["KYC", "EDD", "ThreatMetrix", "Moody’s Analytics RDC"]
  },
  {
    period: "Jul 2021 – Aug 2021",
    title: "Forensic Accounting Intern",
    company: "Abram & Co. Accountants",
    summary: "I traced the movement of funds in criminal cases by reconciling bank statements with financial records. I prepared figures and schedules for the forensic accounting team’s case reports.",
    tags: ["Financial analysis", "Reconciliation"]
  }
];

export const education = {
  institution: "The University of Manchester",
  degree: "BSc (Hons) Accounting",
  period: "Sep 2021 – Jun 2024",
  url: "https://www.manchester.ac.uk/",
  modules: [
    "Business Decision Analytics",
    "Quantitative Methods for Accounting and Finance",
    "Financial Statement Analysis"
  ]
};

// Use the public article URL from your Substack publication.
export const writing = [
  {
    date: "27 Oct 2026",
    title: "How to perform Principal Component Analysis (PCA) using PLINK",
    url: "https://junaidlone.substack.com/p/how-to-perform-principal-component"
  },
  {
    date: "10 May 2026",
    title: "Phasing Human Genomes With Shapeit4 and Admixture Simulator",
    url: "https://junaidlone.substack.com/p/phasing-human-genomes-with-shapeit4"
  }
];

export const projects = [
  {
    title: "Data integration and quality checks",
    summary: "I built a Python tool to merge files from four consumer DNA providers into one reference dataset. It flags conflicting records, reports missing data by sample and lets users preview each batch before changing any files.",
    tags: ["Python", "NumPy", "PLINK"],
    image: "/integration.svg",
    url: "https://github.com/JunaidxLone/consumer-dna-to-plink"
  },
  {
    title: "Principal component analysis",
    summary: "I used PLINK to analyse variation in genetic data and plotted the results in Python. I published a step-by-step guide so others could reproduce the analysis.",
    tags: ["Python", "PLINK"],
    image: "/pca.svg",
    url: "https://junaidlone.substack.com/p/how-to-perform-principal-component"
  }
];

export const skills = [
  { label: "Data tools", text: "SQL, Python and Tableau" },
  { label: "Financial crime", text: "Anti-money laundering investigations, PEP screening and suspicious activity reports" },
  { label: "Interests", text: "Archaeogenetics and writing practical guides to genetic data analysis" }
];

export const certifications = [
  { name: "SQL Developer", issuer: "W3Schools", url: "https://verify.w3schools.com/1R7AV4QZIA" },
  { name: "Python Developer", issuer: "W3Schools", url: "https://verify.w3schools.com/1QZPLS448P" }
];

export const contactLinks: ContactLink[] = [
  { icon: "github", label: "GitHub", href: personalInfo.githubUrl },
  { icon: "linkedin", label: "LinkedIn", href: personalInfo.linkedInUrl },
  { icon: "substack", label: "Substack", href: personalInfo.substackUrl },
  { icon: "email", label: "Email Junaid", href: "mailto:" + personalInfo.email }
];
