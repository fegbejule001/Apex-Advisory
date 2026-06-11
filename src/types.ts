export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  detailedDescription: string;
  category: "Audit" | "Risk & Compliance" | "Tax Advisory" | "Business Advisory" | "Forensic";
  keyBenefits: string[];
  subServices: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  certifications: string[];
  linkedin?: string;
  email?: string;
}

export interface IndustryCard {
  id: string;
  name: string;
  icon: string;
  shortDesc: string;
  complianceBrief: string;
  challenges: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "Audit" | "Compliance" | "Risk Management" | "Tax Updates" | "Business Growth" | "Corporate Governance";
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  clientType: string;
  industry: string;
  serviceCategory: string;
  challenge: string;
  approach: string;
  solution: string;
  result: string;
  metrics: {
    label: string;
    value: string;
  }[];
  imageUrl: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: "Audit & Assurance" | "Tax Advisory" | "Consulting & Risk" | "Corporate Services";
  location: string;
  type: string;
  experienceLevel: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export type ActiveTab = 
  | "home" 
  | "about" 
  | "services" 
  | "industries" 
  | "case-studies" 
  | "careers" 
  | "contact";
