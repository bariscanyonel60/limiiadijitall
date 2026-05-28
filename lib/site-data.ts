import type { RowDataPacket } from "mysql2";
import { defaultSiteData } from "./content";
import { selectRows } from "./db";
import type {
  AboutItem,
  BlogPost,
  HeroContent,
  ProjectItem,
  ServiceItem,
  SiteData,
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

type ProjectRow = RowDataPacket & {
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
  tag: string;
  title: string;
  excerpt: string;
  read_time: string;
  published_year: string;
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
    if (row.setting_key === "media_label") settings.mediaLabel = row.setting_value;
    if (row.setting_key === "media_url") settings.mediaUrl = row.setting_value;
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

export async function getSiteData(options: SiteDataOptions = {}): Promise<SiteData> {
  try {
    const [settingsRows, heroRows, aboutRows, statsRows, serviceRows, projectRows, blogRows] =
      await Promise.all([
        selectRows<SettingRow[]>("SELECT setting_key, setting_value FROM site_settings"),
        selectRows<HeroRow[]>("SELECT * FROM hero_content WHERE id = 1 LIMIT 1"),
        selectRows<AboutRow[]>(
          `SELECT * FROM about_items ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
        ),
        selectRows<StatRow[]>(
          `SELECT * FROM stats ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
        ),
        selectRows<ServiceRow[]>(
          `SELECT * FROM services ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
        ),
        selectRows<ProjectRow[]>(
          `SELECT * FROM projects ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
        ),
        selectRows<BlogRow[]>(
          `SELECT * FROM blog_posts ${activeClause(options.includeInactive)} ORDER BY sort_order, id`,
        ),
      ]);

    return {
      settings: mapSettings(settingsRows),
      hero: mapHero(heroRows),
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
      projects: projectRows.map<ProjectItem>((row) => ({
        id: row.id,
        sortOrder: row.sort_order,
        title: row.title,
        category: row.category,
        imageUrl: row.image_url,
        imagePublicId: row.image_public_id,
        isActive: toBoolean(row.is_active),
      })),
      blogPosts: blogRows.map<BlogPost>((row) => ({
        id: row.id,
        sortOrder: row.sort_order,
        tag: row.tag,
        title: row.title,
        excerpt: row.excerpt,
        readTime: row.read_time,
        date: row.published_year,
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
