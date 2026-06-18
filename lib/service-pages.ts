/** Dedicated SEO landing pages for core services. */
export const SERVICE_PAGE_PATHS: Record<string, string> = {
  "Sosyal Medya Yönetimi": "/canakkale-sosyal-medya-yonetimi",
};

export const SOCIAL_MEDIA_LANDING_PATH = "/canakkale-sosyal-medya-yonetimi";

export function getServicePageHref(title: string, fallbackAnchor: string) {
  return SERVICE_PAGE_PATHS[title] ?? fallbackAnchor;
}
