export interface TechBadge {
  label: string;
  icon: string;
}

export interface Project {
  title: string;
  desc: string;
  tags: string[];
  accent: string;
  emoji: string;
  link: string;
}

export interface Skill {
  name: string;
  level: number;
  color: string;
}

export interface Particle {
  w: number;
  h: number;
  top: string;
  left: string;
  color: string;
  dur: string;
  delay: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
  color: string;
  glow: string;
}

export interface InfoItem {
  icon: string;
  label: string;
  value: string;
  href: string | null;
  color: string;
}

export interface PortfolioData {
  skills: Skill[];
  heroParticles: Particle[];
  techBadges: TechBadge[];
  projects: Project[];
  footerParticles: Particle[];
  socials: SocialLink[];
  infoItems: InfoItem[];
  headerParticles: Particle[];
  navLinks: string[];
}
