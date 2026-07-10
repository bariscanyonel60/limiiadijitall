"use server";

import { readFile } from "fs/promises";
import path from "path";
import type { RowDataPacket } from "mysql2";
import { cookies } from "next/headers";
import { revalidatePath, revalidateTag } from "next/cache";
import { SITE_DATA_CACHE_TAG } from "@/lib/revalidate";
import { redirect } from "next/navigation";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import {
  adminCookieName,
  createSessionToken,
  requireAdmin,
  safeCompareStrings,
} from "@/lib/admin-auth";
import { deleteImage, getUploadFile, uploadImage } from "@/lib/cloudinary";
import { defaultSiteData } from "@/lib/content";
import { ensureHeroSlides, ensureServiceHeadlineTable, executeQuery, runSqlScript, selectRows } from "@/lib/db";

function getString(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function getNumber(formData: FormData, key: string) {
  return Number(getString(formData, key) || 0);
}

function getActive(formData: FormData) {
  return formData.get("isActive") === "on" ? 1 : 0;
}

function getDetailsJson(formData: FormData) {
  const details = getString(formData, "details")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return JSON.stringify(details);
}

async function resolveImageUpload(formData: FormData, section: string) {
  const file = getUploadFile(formData);
  const currentPublicId = getString(formData, "currentImagePublicId");
  const currentImageUrl = getString(formData, "currentImageUrl");
  const imageUrl = getString(formData, "imageUrl") || currentImageUrl;

  if (!file) {
    if (!imageUrl) {
      throw new Error("Lütfen bir görsel URL girin veya dosya yükleyin.");
    }

    if (currentPublicId && imageUrl !== currentImageUrl) {
      await deleteImage(currentPublicId);
      return {
        imageUrl,
        imagePublicId: null,
      };
    }

    return {
      imageUrl,
      imagePublicId: currentPublicId || null,
    };
  }

  const uploaded = await uploadImage(file, section);
  await deleteImage(currentPublicId);

  return {
    imageUrl: uploaded.secure_url,
    imagePublicId: uploaded.public_id,
  };
}

function failAdmin(section: string, message: string): never {
  redirect(`/admin?error=${encodeURIComponent(message)}#${section}`);
}

async function runAdminMutation(section: string, mutation: () => Promise<void>) {
  try {
    await mutation();
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    const message =
      error instanceof Error ? error.message : "Kayıt sırasında beklenmeyen bir hata oluştu.";
    failAdmin(section, message);
  }
}

function finishAdmin(section: string) {
  revalidateTag(SITE_DATA_CACHE_TAG, "max");
  revalidatePath("/", "layout");
  revalidatePath("/galeri");
  revalidatePath("/blog", "layout");
  revalidatePath("/admin");
  redirect(`/admin?saved=${encodeURIComponent(section)}#${section}`);
}

export async function loginAction(formData: FormData) {
  const username = getString(formData, "username");
  const password = getString(formData, "password");
  const expectedUsername = process.env.ADMIN_USERNAME ?? "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD;

  const isValidLogin =
    typeof expectedPassword === "string" &&
    expectedPassword.length > 0 &&
    safeCompareStrings(username, expectedUsername) &&
    safeCompareStrings(password, expectedPassword);

  if (!isValidLogin) {
    redirect("/admin/login?error=1");
  }

  const cookieStore = await cookies();
  cookieStore.set(adminCookieName, createSessionToken(username), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  redirect("/admin");
}

export async function logoutAction() {
  await requireAdmin();
  const cookieStore = await cookies();
  cookieStore.delete(adminCookieName);
  redirect("/admin/login");
}

export async function initializeDatabaseAction() {
  await requireAdmin();
  const schemaPath = path.join(process.cwd(), "database/schema.sql");
  const seedPath = path.join(process.cwd(), "database/seed.sql");
  const [schema, seed] = await Promise.all([readFile(schemaPath, "utf8"), readFile(seedPath, "utf8")]);

  await runSqlScript(schema);
  await runSqlScript(seed);
  finishAdmin("veritabani");
}

export async function updateSettingsAction(formData: FormData) {
  await requireAdmin();
  const settings = [
    ["phone", getString(formData, "phone")],
    ["whatsapp_url", getString(formData, "whatsappUrl")],
    ["email", getString(formData, "email")],
    ["instagram_url", getString(formData, "instagramUrl")],
    ["location", getString(formData, "location")],
    ["developer_label", getString(formData, "developerLabel")],
    ["developer_url", getString(formData, "developerUrl")],
  ];

  for (const [key, value] of settings) {
    await executeQuery(
      "INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)",
      [key, value],
    );
  }

  finishAdmin("ayarlar");
}

export async function updateHeroAction(formData: FormData) {
  await requireAdmin();
  const image = await resolveImageUpload(formData, "hero");

  await executeQuery(
    `INSERT INTO hero_content (
      id, eyebrow, title, highlight, description, primary_button_label, primary_button_href,
      secondary_button_label, secondary_button_href, image_url, image_public_id, image_alt
    ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      eyebrow = VALUES(eyebrow),
      title = VALUES(title),
      highlight = VALUES(highlight),
      description = VALUES(description),
      primary_button_label = VALUES(primary_button_label),
      primary_button_href = VALUES(primary_button_href),
      secondary_button_label = VALUES(secondary_button_label),
      secondary_button_href = VALUES(secondary_button_href),
      image_url = VALUES(image_url),
      image_public_id = VALUES(image_public_id),
      image_alt = VALUES(image_alt)`,
    [
      getString(formData, "eyebrow"),
      getString(formData, "title"),
      getString(formData, "highlight"),
      getString(formData, "description"),
      getString(formData, "primaryButtonLabel"),
      getString(formData, "primaryButtonHref"),
      getString(formData, "secondaryButtonLabel"),
      getString(formData, "secondaryButtonHref"),
      image.imageUrl,
      image.imagePublicId,
      getString(formData, "imageAlt"),
    ],
  );
  finishAdmin("hero");
}

export async function deleteHeroImageAction(formData: FormData) {
  await requireAdmin();
  await deleteImage(getString(formData, "currentImagePublicId"));
  await executeQuery("UPDATE hero_content SET image_url = ?, image_public_id = NULL WHERE id = 1", [
    defaultSiteData.hero.imageUrl,
  ]);
  finishAdmin("hero");
}

export async function updateAboutAction(formData: FormData) {
  await requireAdmin();
  await executeQuery(
    "UPDATE about_items SET sort_order = ?, body = ?, is_active = ? WHERE id = ?",
    [getNumber(formData, "sortOrder"), getString(formData, "body"), getActive(formData), getNumber(formData, "id")],
  );
  finishAdmin("hakkimizda");
}

export async function createAboutAction() {
  await requireAdmin();
  const rows = await selectRows<(RowDataPacket & { next_order: number })[]>(
    "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM about_items",
  );
  const nextOrder = rows[0]?.next_order ?? 1;
  await executeQuery("INSERT INTO about_items (sort_order, body, is_active) VALUES (?, '', 1)", [
    nextOrder,
  ]);
  finishAdmin("hakkimizda");
}

export async function deleteAboutAction(formData: FormData) {
  await requireAdmin();
  await executeQuery("DELETE FROM about_items WHERE id = ?", [getNumber(formData, "id")]);
  finishAdmin("hakkimizda");
}

export async function updateSectionAction(formData: FormData) {
  await requireAdmin();
  const sectionKey = getString(formData, "sectionKey");
  await executeQuery(
    `INSERT INTO section_content (section_key, eyebrow, heading, description)
     VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE eyebrow = VALUES(eyebrow), heading = VALUES(heading), description = VALUES(description)`,
    [
      sectionKey,
      getString(formData, "eyebrow"),
      getString(formData, "heading"),
      getString(formData, "description"),
    ],
  );
  finishAdmin(sectionKey === "about" ? "hakkimizda" : sectionKey);
}

export async function updateStatAction(formData: FormData) {
  await requireAdmin();
  await executeQuery(
    "UPDATE stats SET sort_order = ?, value = ?, label = ?, icon_key = ?, is_active = ? WHERE id = ?",
    [
      getNumber(formData, "sortOrder"),
      getString(formData, "value"),
      getString(formData, "label"),
      getString(formData, "iconKey"),
      getActive(formData),
      getNumber(formData, "id"),
    ],
  );
  finishAdmin("istatistikler");
}

export async function updateServiceAction(formData: FormData) {
  await requireAdmin();
  const image = await resolveImageUpload(formData, "services");

  await executeQuery(
    `UPDATE services
     SET sort_order = ?, title = ?, short_description = ?, details_json = ?, image_url = ?, image_public_id = ?, icon_key = ?, is_active = ?
     WHERE id = ?`,
    [
      getNumber(formData, "sortOrder"),
      getString(formData, "title"),
      getString(formData, "shortDescription"),
      getDetailsJson(formData),
      image.imageUrl,
      image.imagePublicId,
      getString(formData, "iconKey"),
      getActive(formData),
      getNumber(formData, "id"),
    ],
  );
  finishAdmin("hizmetler");
}

export async function deleteServiceAction(formData: FormData) {
  await requireAdmin();
  await deleteImage(getString(formData, "currentImagePublicId"));
  await executeQuery("DELETE FROM services WHERE id = ?", [getNumber(formData, "id")]);
  finishAdmin("hizmetler");
}

export async function updateServiceHeadlineAction(formData: FormData) {
  await requireAdmin();

  await runAdminMutation("hizmet-basliklari", async () => {
    await ensureServiceHeadlineTable();
    const image = await resolveImageUpload(formData, "service-headlines");

    await executeQuery(
      `UPDATE service_headline_items
       SET sort_order = ?, title = ?, description = ?, image_url = ?, image_public_id = ?, is_active = ?
       WHERE id = ?`,
      [
        getNumber(formData, "sortOrder"),
        getString(formData, "title"),
        getString(formData, "description"),
        image.imageUrl,
        image.imagePublicId,
        getActive(formData),
        getNumber(formData, "id"),
      ],
    );
  });

  finishAdmin("hizmet-basliklari");
}

export async function createServiceHeadlineAction() {
  await requireAdmin();

  await runAdminMutation("hizmet-basliklari", async () => {
    await ensureServiceHeadlineTable();
    const rows = await selectRows<(RowDataPacket & { next_order: number })[]>(
      "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM service_headline_items",
    );
    const nextOrder = rows[0]?.next_order ?? 1;
    const fallbackImage = defaultSiteData.serviceHeadlineItems[0]?.imageUrl ?? "";
    await executeQuery(
      `INSERT INTO service_headline_items (sort_order, title, description, image_url, is_active)
       VALUES (?, 'Yeni Hizmet Başlığı', '', ?, 1)`,
      [nextOrder, fallbackImage],
    );
  });

  finishAdmin("hizmet-basliklari");
}

export async function deleteServiceHeadlineAction(formData: FormData) {
  await requireAdmin();

  await runAdminMutation("hizmet-basliklari", async () => {
    await ensureServiceHeadlineTable();
    await deleteImage(getString(formData, "currentImagePublicId"));
    await executeQuery("DELETE FROM service_headline_items WHERE id = ?", [getNumber(formData, "id")]);
  });

  finishAdmin("hizmet-basliklari");
}

export async function updateProjectAction(formData: FormData) {
  await requireAdmin();
  const image = await resolveImageUpload(formData, "projects");

  await executeQuery(
    "UPDATE projects SET sort_order = ?, title = ?, category = ?, image_url = ?, image_public_id = ?, is_active = ? WHERE id = ?",
    [
      getNumber(formData, "sortOrder"),
      getString(formData, "title"),
      getString(formData, "category"),
      image.imageUrl,
      image.imagePublicId,
      getActive(formData),
      getNumber(formData, "id"),
    ],
  );
  finishAdmin("projeler");
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdmin();
  await deleteImage(getString(formData, "currentImagePublicId"));
  await executeQuery("DELETE FROM projects WHERE id = ?", [getNumber(formData, "id")]);
  finishAdmin("projeler");
}

export async function updateBlogPostAction(formData: FormData) {
  await requireAdmin();
  const slug = getString(formData, "slug").trim() || null;
  const publishedAt = getString(formData, "publishedAt").trim() || null;
  const keywords = getString(formData, "keywords").trim() || null;

  await executeQuery(
    `UPDATE blog_posts
     SET sort_order = ?, slug = ?, tag = ?, title = ?, excerpt = ?, read_time = ?, published_year = ?, published_at = ?, keywords = ?, is_active = ?
     WHERE id = ?`,
    [
      getNumber(formData, "sortOrder"),
      slug,
      getString(formData, "tag"),
      getString(formData, "title"),
      getString(formData, "excerpt"),
      getString(formData, "readTime"),
      getString(formData, "date"),
      publishedAt,
      keywords,
      getActive(formData),
      getNumber(formData, "id"),
    ],
  );

  if (slug) {
    revalidatePath(`/blog/${slug}`);
  }
  finishAdmin("blog");
}

export async function updateHeroSlideAction(formData: FormData) {
  await requireAdmin();

  await runAdminMutation("hero-slides", async () => {
    await ensureHeroSlides();
    const image = await resolveImageUpload(formData, "hero-slides");

    const result = await executeQuery(
      `UPDATE hero_slides
       SET sort_order = ?, image_url = ?, image_public_id = ?, image_alt = ?, title = ?, subtitle = ?, description = ?, is_active = ?
       WHERE id = ?`,
      [
        getNumber(formData, "sortOrder"),
        image.imageUrl,
        image.imagePublicId,
        getString(formData, "imageAlt"),
        getString(formData, "title"),
        getString(formData, "subtitle"),
        getString(formData, "description"),
        getActive(formData),
        getNumber(formData, "id"),
      ],
    );

    if (result.affectedRows === 0) {
      throw new Error("Slayt kaydı bulunamadı. Sayfayı yenileyip tekrar deneyin.");
    }
  });

  finishAdmin("hero-slides");
}

export async function createHeroSlideAction() {
  await requireAdmin();

  await runAdminMutation("hero-slides", async () => {
    const rows = await selectRows<(RowDataPacket & { next_order: number })[]>(
      "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM hero_slides",
    );
    const nextOrder = rows[0]?.next_order ?? 1;
    await executeQuery(
      `INSERT INTO hero_slides (sort_order, image_url, image_alt, title, subtitle, description, is_active)
       VALUES (?, ?, '', 'Yeni Slayt', '', '', 1)`,
      [nextOrder, defaultSiteData.hero.imageUrl],
    );
  });

  finishAdmin("hero-slides");
}

export async function deleteHeroSlideAction(formData: FormData) {
  await requireAdmin();

  await runAdminMutation("hero-slides", async () => {
    await deleteImage(getString(formData, "currentImagePublicId"));
    await executeQuery("DELETE FROM hero_slides WHERE id = ?", [getNumber(formData, "id")]);
  });

  finishAdmin("hero-slides");
}

export async function updateFaqAction(formData: FormData) {
  await requireAdmin();
  await executeQuery(
    "UPDATE faq_items SET sort_order = ?, question = ?, answer = ?, is_active = ? WHERE id = ?",
    [
      getNumber(formData, "sortOrder"),
      getString(formData, "question"),
      getString(formData, "answer"),
      getActive(formData),
      getNumber(formData, "id"),
    ],
  );
  finishAdmin("sss");
}

export async function createFaqAction() {
  await requireAdmin();
  const rows = await selectRows<(RowDataPacket & { next_order: number })[]>(
    "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM faq_items",
  );
  const nextOrder = rows[0]?.next_order ?? 1;
  await executeQuery(
    "INSERT INTO faq_items (sort_order, question, answer, is_active) VALUES (?, 'Yeni soru', '', 1)",
    [nextOrder],
  );
  finishAdmin("sss");
}

export async function deleteFaqAction(formData: FormData) {
  await requireAdmin();
  await executeQuery("DELETE FROM faq_items WHERE id = ?", [getNumber(formData, "id")]);
  finishAdmin("sss");
}

export async function updateReferenceAction(formData: FormData) {
  await requireAdmin();
  await executeQuery(
    "UPDATE reference_items SET sort_order = ?, client = ?, sector = ?, quote = ?, rating = ?, is_active = ? WHERE id = ?",
    [
      getNumber(formData, "sortOrder"),
      getString(formData, "client"),
      getString(formData, "sector"),
      getString(formData, "quote"),
      getNumber(formData, "rating"),
      getActive(formData),
      getNumber(formData, "id"),
    ],
  );
  finishAdmin("referanslar");
}

export async function createReferenceAction() {
  await requireAdmin();
  const rows = await selectRows<(RowDataPacket & { next_order: number })[]>(
    "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM reference_items",
  );
  const nextOrder = rows[0]?.next_order ?? 1;
  await executeQuery(
    "INSERT INTO reference_items (sort_order, client, sector, quote, rating, is_active) VALUES (?, 'Yeni Referans', '', '', 5, 1)",
    [nextOrder],
  );
  finishAdmin("referanslar");
}

export async function deleteReferenceAction(formData: FormData) {
  await requireAdmin();
  await executeQuery("DELETE FROM reference_items WHERE id = ?", [getNumber(formData, "id")]);
  finishAdmin("referanslar");
}

export async function updatePartnerSectorAction(formData: FormData) {
  await requireAdmin();
  await executeQuery(
    "UPDATE partner_sectors SET sort_order = ?, label = ?, is_active = ? WHERE id = ?",
    [getNumber(formData, "sortOrder"), getString(formData, "label"), getActive(formData), getNumber(formData, "id")],
  );
  finishAdmin("referanslar");
}

export async function createPartnerSectorAction() {
  await requireAdmin();
  const rows = await selectRows<(RowDataPacket & { next_order: number })[]>(
    "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM partner_sectors",
  );
  const nextOrder = rows[0]?.next_order ?? 1;
  await executeQuery("INSERT INTO partner_sectors (sort_order, label, is_active) VALUES (?, 'Yeni Sektör', 1)", [
    nextOrder,
  ]);
  finishAdmin("referanslar");
}

export async function deletePartnerSectorAction(formData: FormData) {
  await requireAdmin();
  await executeQuery("DELETE FROM partner_sectors WHERE id = ?", [getNumber(formData, "id")]);
  finishAdmin("referanslar");
}

export async function updateGalleryItemAction(formData: FormData) {
  await requireAdmin();
  const image = await resolveImageUpload(formData, "gallery");

  await executeQuery(
    "UPDATE gallery_items SET sort_order = ?, title = ?, category = ?, image_url = ?, image_public_id = ?, is_active = ? WHERE id = ?",
    [
      getNumber(formData, "sortOrder"),
      getString(formData, "title"),
      getString(formData, "category"),
      image.imageUrl,
      image.imagePublicId,
      getActive(formData),
      getNumber(formData, "id"),
    ],
  );
  finishAdmin("galeri");
}

export async function createGalleryItemAction() {
  await requireAdmin();
  const rows = await selectRows<(RowDataPacket & { next_order: number })[]>(
    "SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM gallery_items",
  );
  const nextOrder = rows[0]?.next_order ?? 1;
  await executeQuery(
    "INSERT INTO gallery_items (sort_order, title, category, image_url, is_active) VALUES (?, 'Yeni Görsel', '', ?, 1)",
    [nextOrder, defaultSiteData.galleryItems[0]?.imageUrl ?? ""],
  );
  finishAdmin("galeri");
}

export async function deleteGalleryItemAction(formData: FormData) {
  await requireAdmin();
  await deleteImage(getString(formData, "currentImagePublicId"));
  await executeQuery("DELETE FROM gallery_items WHERE id = ?", [getNumber(formData, "id")]);
  finishAdmin("galeri");
}
