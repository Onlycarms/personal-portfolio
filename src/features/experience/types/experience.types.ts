export interface ExperienceItem {
  id: string;
  initials: string;
  year: string;
  company: string;
  employmentType: string;
  duration?: string;
  location?: string;
  role: string;
  dates: string;
  description: string;
  skills: readonly string[];
}
