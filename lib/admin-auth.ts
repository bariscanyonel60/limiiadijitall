import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  adminCookieName,
  createSessionToken,
  verifySessionToken,
} from "@/lib/admin-session";

export { adminCookieName, createSessionToken, safeCompareStrings, verifySessionToken } from "@/lib/admin-session";

export async function getAdminSession() {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(adminCookieName)?.value);
}

export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}
