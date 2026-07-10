import type { RowDataPacket } from "mysql2";
import { unstable_cache } from "next/cache";
import { defaultSiteData } from "./content";
import { ensureHeroSlides, ensureServiceHeadlineTable, selectRows } from "./db";
import { PUBLIC_PAGE_REVALIDATE, SITE_DATA_CACHE_TAG } from "./revalidate";
import type {
  AboutItem,
  BlogPost,
  FaqItem,
  GalleryItem,
  HeroContent,
  HeroSlide,
  PartnerSector,
  ProjectItem,
  ReferenceItem,
  SectionContent,
  ServiceHeadlineItem,
  ServiceItem,
  SiteData,
  SiteSections,
  SiteSettings,
  StatItem,
} from "./types";

type SiteDataOptions = {
  includeInactive?: boolean;
  throwOnError?: boolean;
};

type SettingRow = RowDataPacket & {
  setting_key: string;
  setting_value: string;
};

type HeroRow = RowDataPacket & {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  primary_button_label: string;
  primary_button_href: string;
  secondary_button_label: string;
  secondary_button_href: string;
  image_url: string;
  image_public_id: string | null;
  image_alt: string;
};

type HeroSlideRow = RowDataPacket & {
  id: number;
  sort_order: number;
  image_url: string;
  image_public_id: string | null;
  image_alt: string;
  title: string;
  subtitle: string;
  description: string;
  is_active: number;
};

type SectionRow = RowDataPacket & {
  section_key: string;
  eyebrow: string | null;
  heading: string;
  description: string | null;
};

type AboutRow = RowDataPacket & {
  id: number;
  sort_order: number;
  body: string;
  is_active: number;
};

type StatRow = RowDataPacket & {
  id: number;
  sort_order: number;
  value: string;
  label: string;
  icon_key: string;
  is_active: number;
};

type ServiceRow = RowDataPacket & {
  id: number;
  sort_order: number;
  title: string;
  short_description: string;
  details_json: string;
  image_url: string;
  image_public_id: string | null;
  icon_key: string;
  is_active: number;
};

type ServiceHeadlineRow = RowDataPacket & {
  id: number;
  sort_order: number;
  title: string;
  description: string;
  image_url: string;
  image_public_id: string | null;
  is_active: number;
};

type ProjectRow = RowDataPacket & {
  id: number;
  sort_order: number;
  title: string;
  category: string;
  image_url: string;
  image_public_id: string | null;
  is_active: number;
};

type GalleryRow = RowDataPacket & {
  id: number;
  sort_order: number;
  title: string;
  category: string;
  image_url: string;
  image_public_id: string | null;
  is_active: number;
};

type BlogRow = RowDataPacket & {
  id: number;
  sort_order: number;
  slug: string | null;
  tag: string;
  title: string;
  excerpt: string;
  read_time: string;
  published_year: string;
  published_at: string | null;
  keywords: string | null;
  is_active: number;
};

type FaqRow = RowDataPacket & {
  id: number;
  sort_order: number;
  question: string;
  answer: string;
  is_active: number;
};

type ReferenceRow = RowDataPacket & {
  id: number;
  sort_order: number;
  client: string;
  sector: string;
  quote: string;
  rating: number;
  is_active: number;
};

type PartnerRow = RowDataPacket & {
  id: number;
  sort_order: number;
  label: string;
  is_active: number;
};

function toBoolean(value: number | boolean | undefined) {
  return Boolean(value);
}

function parseDetails(value: string) {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
  }
}

function normalizeStatIcon(value: string): StatItem["iconKey"] {
  if (["users", "play", "camera", "smile"].includes(value)) {
    return value as StatItem["iconKey"];
  }

  return "users";
}

function normalizeServiceIcon(value: string): ServiceItem["iconKey"] {
  if (["megaphone", "clapperboard", "palette", "user", "globe", "book"].includes(value)) {
    return value as ServiceItem["iconKey"];
  }

  return "megaphone";
}

function activeClause(includeInactive?: boolean) {
  return includeInactive ? "" : "WHERE is_active = 1";
}

function mapSettings(rows: SettingRow[]): SiteSettings {
  const settings = { ...defaultSiteData.settings };

  for (const row of rows) {
    if (row.setting_key === "phone") settings.phone = row.setting_value;
    if (row.setting_key === "whatsapp_url") settings.whatsappUrl = row.setting_value;
    if (row.setting_key === "email") settings.email = row.setting_value;
    if (row.setting_key === "instagram_url") settings.instagramUrl = row.setting_value;
    if (row.setting_key === "location") settings.location = row.setting_value;
    if (row.setting_key === "developer_label" || row.setting_key === "media_label") {
      settings.developerLabel = row.setting_value;
    }
    if (row.setting_key === "developer_url" || row.setting_key === "media_url") {
      settings.developerUrl = row.setting_value;
    }
  }

  return settings;
}

function mapHero(rows: HeroRow[]): HeroContent {
  const row = rows[0];

  if (!row) {
    return defaultSiteData.hero;
  }

  return {
    eyebrow: row.eyebrow,
    title: row.title,
    highlight: row.highlight,
    description: row.description,
    primaryButtonLabel: row.primary_button_label,
    primaryButtonHref: row.primary_button_href,
    secondaryButtonLabel: row.secondary_button_label,
    secondaryButtonHref: row.secondary_button_href,
    imageUrl: row.image_url,
    imagePublicId: row.image_public_id,
    imageAlt: row.image_alt,
  };
}

function mapSections(rows: SectionRow[]): SiteSections {
  const sections = { ...defaultSiteData.sections };

  for (const row of rows) {
    const content: SectionContent = {
      eyebrow: row.eyebrow ?? "",
      heading: row.heading,
      description: row.description ?? "",
    };

    if (row.section_key === "faq") sections.faq = content;
    if (row.section_key === "references") sections.references = content;
    if (row.section_key === "gallery") sections.gallery = content;
    if (row.section_key === "about") sections.about = content;
  }

  return sections;
}

async function loadSiteData(options: SiteDataOptions = {}): Promise<SiteData> {
  try {
    await ensureServiceHeadlineTable();
    await ensureHeroSlides();

    const [
      settingsRows,
      heroRows,
      heroSlideRows,
      sectionRows,
      aboutRows,
      statsRows,
      serviceRows,
      serviceHeadlineRows,
      projectRows,
      galleryRows,
      referenceRows,
      partnerRows,
      faqRows,
      blogRows,
    ] = await Promise.all([
      selectRows<SettingRow[]>("SELECT setting_key, setting_value FROM site_settings"),
      selectRows<HeroRow[]>("SELECT * FROM hero_content WHERE id = 1 LIMIT 1"),
      selectRows<HeroSlideRow[]>(
        `SELECT * FROM hero_slides ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<SectionRow[]>("SELECT * FROM section_content"),
      selectRows<AboutRow[]>(
        `SELECT * FROM about_items ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<StatRow[]>(
        `SELECT * FROM stats ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<ServiceRow[]>(
        `SELECT * FROM services ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<ServiceHeadlineRow[]>(
        `SELECT * FROM service_headline_items ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<ProjectRow[]>(
        `SELECT * FROM projects ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<GalleryRow[]>(
        `SELECT * FROM gallery_items ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<ReferenceRow[]>(
        `SELECT * FROM reference_items ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<PartnerRow[]>(
        `SELECT * FROM partner_sectors ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<FaqRow[]>(
        `SELECT * FROM faq_items ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
      selectRows<BlogRow[]>(
        `SELECT * FROM blog_posts ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
      ),
    ]);

    const heroSlides =
      heroSlideRows.length > 0
        ? heroSlideRows.map<HeroSlide>((row) => ({
            id: row.id,
            sortOrder: row.sort_order,
            imageUrl: row.image_url,
            imagePublicId: row.image_public_id,
            imageAlt: row.image_alt,
            title: row.title,
            subtitle: row.subtitle,
            description: row.description,
            isActive: toBoolean(row.is_active),
          }))
        : defaultSiteData.heroSlides;

    return {
      settings: mapSettings(settingsRows),
      hero: mapHero(heroRows),
      heroSlides,
      sections: sectionRows.length > 0 ? mapSections(sectionRows) : defaultSiteData.sections,
      aboutItems: aboutRows.map<AboutItem>((row) => ({
        id: row.id,
        sortOrder: row.sort_order,
        body: row.body,
        isActive: toBoolean(row.is_active),
      })),
      stats: statsRows.map<StatItem>((row) => ({
        id: row.id,
        sortOrder: row.sort_order,
        value: row.value,
        label: row.label,
        iconKey: normalizeStatIcon(row.icon_key),
        isActive: toBoolean(row.is_active),
      })),
      services: serviceRows.map<ServiceItem>((row) => ({
        id: row.id,
        sortOrder: row.sort_order,
        title: row.title,
        shortDescription: row.short_description,
        details: parseDetails(row.details_json),
        imageUrl: row.image_url,
        imagePublicId: row.image_public_id,
        iconKey: normalizeServiceIcon(row.icon_key),
        isActive: toBoolean(row.is_active),
      })),
      serviceHeadlineItems:
        serviceHeadlineRows.length > 0
          ? serviceHeadlineRows.map<ServiceHeadlineItem>((row) => ({
              id: row.id,
              sortOrder: row.sort_order,
              title: row.title,
              description: row.description,
              imageUrl: row.image_url,
              imagePublicId: row.image_public_id,
              isActive: toBoolean(row.is_active),
            }))
          : defaultSiteData.serviceHeadlineItems,
      projects: projectRows.map<ProjectItem>((row) => ({
        id: row.id,
        sortOrder: row.sort_order,
        title: row.title,
        category: row.category,
        imageUrl: row.image_url,
        imagePublicId: row.image_public_id,
        isActive: toBoolean(row.is_active),
      })),
      galleryItems:
        galleryRows.length > 0
          ? galleryRows.map<GalleryItem>((row) => ({
              id: row.id,
              sortOrder: row.sort_order,
              title: row.title,
              category: row.category,
              imageUrl: row.image_url,
              imagePublicId: row.image_public_id,
              isActive: toBoolean(row.is_active),
            }))
          : defaultSiteData.galleryItems,
      references:
        referenceRows.length > 0
          ? referenceRows.map<ReferenceItem>((row) => ({
              id: row.id,
              sortOrder: row.sort_order,
              client: row.client,
              sector: row.sector,
              quote: row.quote,
              rating: row.rating,
              isActive: toBoolean(row.is_active),
            }))
          : defaultSiteData.references,
      partnerSectors:
        partnerRows.length > 0
          ? partnerRows.map<PartnerSector>((row) => ({
              id: row.id,
              sortOrder: row.sort_order,
              label: row.label,
              isActive: toBoolean(row.is_active),
            }))
          : defaultSiteData.partnerSectors,
      faqItems:
        faqRows.length > 0
          ? faqRows.map<FaqItem>((row) => ({
              id: row.id,
              sortOrder: row.sort_order,
              question: row.question,
              answer: row.answer,
              isActive: toBoolean(row.is_active),
            }))
          : defaultSiteData.faqItems,
      blogPosts: blogRows.map<BlogPost>((row) => ({
        id: row.id,
        sortOrder: row.sort_order,
        slug: row.slug ?? undefined,
        tag: row.tag,
        title: row.title,
        excerpt: row.excerpt,
        readTime: row.read_time,
        date: row.published_year,
        publishedAt: row.published_at ?? undefined,
        keywords: row.keywords ?? undefined,
        isActive: toBoolean(row.is_active),
      })),
    };
  } catch (error) {
    if (options.throwOnError) {
      throw error;
    }

    return defaultSiteData;
  }
}

export async function getSiteData(options: SiteDataOptions = {}): Promise<SiteData> {
  if (options.includeInactive || options.throwOnError) {
    return loadSiteData(options);
  }

  return unstable_cache(
    () => loadSiteData(options),
    [SITE_DATA_CACHE_TAG],
    {
      revalidate: PUBLIC_PAGE_REVALIDATE,
      tags: [SITE_DATA_CACHE_TAG],
    },
  )();
}
