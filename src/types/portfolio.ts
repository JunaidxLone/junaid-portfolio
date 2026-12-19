export interface ExperienceRole {
  period: string;
  title: string;
  company: string;
  url?: string;
  summary: string;
  detail?: string;
  tags: string[];
}

export interface ContactLink {
  icon: "email" | "linkedin" | "github" | "substack";
  label: string;
  href: string;
}
