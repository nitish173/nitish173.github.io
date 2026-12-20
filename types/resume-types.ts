export interface ResumeContactItem {
  label: string;
  href?: string;
}

export interface ResumeSkillGroup {
  label: string;
  items: string;
}

export interface ResumeJob {
  company: string;
  location: string;
  title: string;
  dates: string;
  context?: string;
  bullets: string[];
}

export interface ResumeProject {
  title: string;
  bullets: string[];
}

export interface ResumeEducation {
  school: string;
  degree: string;
  dates: string;
  activities: string;
}

export interface ResumeData {
  name: string;
  role: string;
  contactRows: ResumeContactItem[][];
  summary: string;
  skillGroups: ResumeSkillGroup[];
  experience: ResumeJob[];
  projects: ResumeProject[];
  education: ResumeEducation;
  volunteer: string;
}
