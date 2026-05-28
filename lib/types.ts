export type SiteSettings = {
  phone: string;
  whatsappUrl: string;
  email: string;
  instagramUrl: string;
  location: string;
  mediaLabel: string;
  mediaUrl: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  primaryButtonLabel: string;
  primaryButtonHref: string;
  secondaryButtonLabel: string;
  secondaryButtonHref: string;
  imageUrl: string;
  imagePublicId?: string | null;
  imageAlt: string;
};

export type AboutItem = {
  id?: number;
  sortOrder: number;
  body: string;
  isActive?: boolean;
};

export type StatItem = {
  id?: number;
  sortOrder: number;
  value: string;
  label: string;
  iconKey: "users" | "play" | "camera" | "smile";
  isActive?: boolean;
};

export type ServiceItem = {
  id?: number;
  sortOrder: number;
  title: string;
  shortDescription: string;
  details: string[];
  imageUrl: string;
  imagePublicId?: string | null;
  iconKey: "megaphone" | "clapperboard" | "palette" | "user" | "globe" | "book";
  isActive?: boolean;
};

export type ProjectItem = {
  id?: number;
  sortOrder: number;
  title: string;
  category: string;
  imageUrl: string;
  imagePublicId?: string | null;
  isActive?: boolean;
};

export type BlogPost = {
  id?: number;
  sortOrder: number;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  isActive?: boolean;
};

export type SiteData = {
  settings: SiteSettings;
  hero: HeroContent;
  aboutItems: AboutItem[];
  stats: StatItem[];
  services: ServiceItem[];
  projects: ProjectItem[];
  blogPosts: BlogPost[];
};
