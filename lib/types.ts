export type SiteSettings = {
  phone: string;
  whatsappUrl: string;
  email: string;
  instagramUrl: string;
  location: string;
  developerLabel: string;
  developerUrl: string;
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

export type HeroSlide = {
  id?: number;
  sortOrder: number;
  imageUrl: string;
  imagePublicId?: string | null;
  imageAlt: string;
  title: string;
  subtitle: string;
  description: string;
  isActive?: boolean;
};

export type SectionContent = {
  eyebrow: string;
  heading: string;
  description: string;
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

export type ServiceHeadlineItem = {
  id?: number;
  sortOrder: number;
  title: string;
  description: string;
  imageUrl: string;
  imagePublicId?: string | null;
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

export type GalleryItem = {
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
  slug?: string;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  publishedAt?: string;
  keywords?: string;
  isActive?: boolean;
};

export type FaqItem = {
  id?: number;
  sortOrder: number;
  question: string;
  answer: string;
  isActive?: boolean;
};

export type ReferenceItem = {
  id?: number;
  sortOrder: number;
  client: string;
  sector: string;
  quote: string;
  rating: number;
  isActive?: boolean;
};

export type PartnerSector = {
  id?: number;
  sortOrder: number;
  label: string;
  isActive?: boolean;
};

export type SiteSections = {
  faq: SectionContent;
  references: SectionContent;
  gallery: SectionContent;
  about: SectionContent;
};

export type SiteData = {
  settings: SiteSettings;
  hero: HeroContent;
  heroSlides: HeroSlide[];
  sections: SiteSections;
  aboutItems: AboutItem[];
  stats: StatItem[];
  services: ServiceItem[];
  serviceHeadlineItems: ServiceHeadlineItem[];
  projects: ProjectItem[];
  galleryItems: GalleryItem[];
  references: ReferenceItem[];
  partnerSectors: PartnerSector[];
  faqItems: FaqItem[];
  blogPosts: BlogPost[];
};
