"use server";

import { readFile } from "fs/promises";
import path from "path";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  adminCookieName,
  createSessionToken,
  requireAdmin,
  safeCompareStrings,
} from "@/lib/admin-auth";
import { deleteImage, getUploadFile, uploadImage } from "@/lib/cloudinary";
import { defaultSiteData } from "@/lib/content";
import { executeQuery, runSqlScript } from "@/lib/db";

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
  const imageUrl = getString(formData, "imageUrl");

  if (!file) {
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

function refreshAdminAndSite() {
  revalidatePath("/");
  revalidatePath("/admin");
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
  refreshAdminAndSite();
}

export async function updateSettingsAction(formData: FormData) {
  await requireAdmin();
  const settings = [
    ["phone", getString(formData, "phone")],
    ["whatsapp_url", getString(formData, "whatsappUrl")],
    ["email", getString(formData, "email")],
    ["instagram_url", getString(formData, "instagramUrl")],
    ["location", getString(formData, "location")],
    ["media_label", getString(formData, "mediaLabel")],
    ["media_url", getString(formData, "mediaUrl")],
  ];

  for (const [key, value] of settings) {
    await executeQuery(
      "INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)",
      [key, value],
    );
  }

  refreshAdminAndSite();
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
  refreshAdminAndSite();
}

export async function deleteHeroImageAction(formData: FormData) {
  await requireAdmin();
  await deleteImage(getString(formData, "currentImagePublicId"));
  await executeQuery("UPDATE hero_content SET image_url = ?, image_public_id = NULL WHERE id = 1", [
    defaultSiteData.hero.imageUrl,
  ]);
  refreshAdminAndSite();
}

export async function updateAboutAction(formData: FormData) {
  await requireAdmin();
  await executeQuery(
    "UPDATE about_items SET sort_order = ?, body = ?, is_active = ? WHERE id = ?",
    [getNumber(formData, "sortOrder"), getString(formData, "body"), getActive(formData), getNumber(formData, "id")],
  );
  refreshAdminAndSite();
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
  refreshAdminAndSite();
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
  refreshAdminAndSite();
}

export async function deleteServiceAction(formData: FormData) {
  await requireAdmin();
  await deleteImage(getString(formData, "currentImagePublicId"));
  await executeQuery("DELETE FROM services WHERE id = ?", [getNumber(formData, "id")]);
  refreshAdminAndSite();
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
  refreshAdminAndSite();
}

export async function deleteProjectAction(formData: FormData) {
  await requireAdmin();
  await deleteImage(getString(formData, "currentImagePublicId"));
  await executeQuery("DELETE FROM projects WHERE id = ?", [getNumber(formData, "id")]);
  refreshAdminAndSite();
}

export async function updateBlogPostAction(formData: FormData) {
  await requireAdmin();
  await executeQuery(
    `UPDATE blog_posts
     SET sort_order = ?, tag = ?, title = ?, excerpt = ?, read_time = ?, published_year = ?, is_active = ?
     WHERE id = ?`,
    [
      getNumber(formData, "sortOrder"),
      getString(formData, "tag"),
      getString(formData, "title"),
      getString(formData, "excerpt"),
      getString(formData, "readTime"),
      getString(formData, "date"),
      getActive(formData),
      getNumber(formData, "id"),
    ],
  );
  refreshAdminAndSite();
}
