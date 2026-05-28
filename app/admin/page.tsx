import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { defaultSiteData } from "@/lib/content";
import { getSiteData } from "@/lib/site-data";
import type { BlogPost, ProjectItem } from "@/lib/types";
import {
  initializeDatabaseAction,
  deleteHeroImageAction,
  deleteProjectAction,
  deleteServiceAction,
  logoutAction,
  updateAboutAction,
  updateBlogPostAction,
  updateHeroAction,
  updateProjectAction,
  updateServiceAction,
  updateSettingsAction,
  updateStatAction,
} from "./actions";

export const dynamic = "force-dynamic";

const inputClass =
  "rounded-2xl border border-limia-dark/10 bg-white px-4 py-3 text-sm outline-none transition-all duration-300 focus:border-primary";
const textareaClass =
  "min-h-28 rounded-2xl border border-limia-dark/10 bg-white px-4 py-3 text-sm leading-6 outline-none transition-all duration-300 focus:border-primary";
const cardClass =
  "rounded-4xl border border-limia-dark/10 bg-white p-6 shadow-[0_18px_60px_rgba(63,64,63,0.08)]";

function Field({
  label,
  name,
  defaultValue,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue: string | number;
  type?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-limia-dark">
      {label}
      <input name={name} type={type} defaultValue={defaultValue} className={inputClass} />
    </label>
  );
}

function TextArea({
  label,
  name,
  defaultValue,
}: {
  label: string;
  name: string;
  defaultValue: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-limia-dark">
      {label}
      <textarea name={name} defaultValue={defaultValue} className={textareaClass} />
    </label>
  );
}

function ActiveField({ defaultChecked = true }: { defaultChecked?: boolean }) {
  return (
    <label className="inline-flex items-center gap-2 text-sm font-bold text-limia-dark/70">
      <input name="isActive" type="checkbox" defaultChecked={defaultChecked} />
      Yayında
    </label>
  );
}

function SaveButton() {
  return (
    <button
      type="submit"
      className="rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-soft-orange transition-all duration-300 hover:-translate-y-0.5 hover:bg-limia-dark"
    >
      Kaydet
    </button>
  );
}

function DeleteButton({
  label = "Sil",
  formAction,
}: {
  label?: string;
  formAction?: (formData: FormData) => void | Promise<void>;
}) {
  return (
    <button
      type="submit"
      formAction={formAction}
      className="rounded-full border border-red-200 bg-red-50 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-red-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-600 hover:text-white"
    >
      {label}
    </button>
  );
}

function ImageUploadFields({
  imageUrl,
  imagePublicId,
}: {
  imageUrl: string;
  imagePublicId?: string | null;
}) {
  return (
    <div className="grid gap-4">
      <input type="hidden" name="currentImageUrl" value={imageUrl} />
      <input type="hidden" name="currentImagePublicId" value={imagePublicId ?? ""} />
      <div className="overflow-hidden rounded-2xl border border-limia-dark/10 bg-limia-light">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl} alt="" className="h-48 w-full object-cover" />
      </div>
      <Field label="Görsel URL" name="imageUrl" defaultValue={imageUrl} />
      <label className="grid gap-2 text-sm font-bold text-limia-dark">
        Cloudinary&apos;ye Yeni Görsel Yükle
        <input
          name="imageFile"
          type="file"
          accept="image/*"
          className="rounded-2xl border border-dashed border-limia-dark/20 bg-white px-4 py-3 text-sm font-normal"
        />
      </label>
      <p className="text-xs leading-5 text-limia-dark/50">
        Public ID: {imagePublicId || "Bu görsel Cloudinary kaydı değil."}
      </p>
    </div>
  );
}

export default async function AdminPage() {
  const session = await requireAdmin();
  let data = defaultSiteData;
  let dbError = "";

  try {
    data = await getSiteData({ includeInactive: true, throwOnError: true });
  } catch (error) {
    dbError = error instanceof Error ? error.message : "Veritabanı bağlantısı kurulamadı.";
  }

  return (
    <main className="min-h-screen bg-limia-light px-4 py-8 text-limia-dark">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 rounded-4xl bg-limia-dark p-6 text-white md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
              Limia Dijital
            </p>
            <h1 className="mt-3 text-3xl font-bold">Yönetici Paneli</h1>
            <p className="mt-2 text-sm text-white/60">Giriş yapan kullanıcı: {session.username}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="rounded-full border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:border-primary hover:text-primary"
            >
              Siteyi Gör
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:bg-white hover:text-primary"
              >
                Çıkış Yap
              </button>
            </form>
          </div>
        </div>

        {dbError ? (
          <div className="mt-6 rounded-4xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
            <h2 className="text-xl font-bold">Veritabanı hazır değil</h2>
            <p className="mt-2 text-sm leading-6">
              {dbError} Aşağıdaki buton tabloları oluşturup mevcut içerikleri seed olarak yükler.
            </p>
            <form action={initializeDatabaseAction} className="mt-5">
              <SaveButton />
            </form>
          </div>
        ) : (
          <form action={initializeDatabaseAction} className="mt-6 rounded-4xl bg-white p-5">
            <p className="text-sm text-limia-dark/60">
              Tabloları ve başlangıç verilerini yeniden garanti altına almak için bu işlemi
              çalıştırabilirsiniz.
            </p>
            <div className="mt-4">
              <SaveButton />
            </div>
          </form>
        )}

        <section className={`${cardClass} mt-6`}>
          <h2 className="text-2xl font-bold">Genel Ayarlar</h2>
          <form action={updateSettingsAction} className="mt-6 grid gap-4 md:grid-cols-2">
            <Field label="Telefon" name="phone" defaultValue={data.settings.phone} />
            <Field label="WhatsApp URL" name="whatsappUrl" defaultValue={data.settings.whatsappUrl} />
            <Field label="E-posta" name="email" defaultValue={data.settings.email} />
            <Field label="Instagram URL" name="instagramUrl" defaultValue={data.settings.instagramUrl} />
            <Field label="Konum" name="location" defaultValue={data.settings.location} />
            <Field label="Media Etiketi" name="mediaLabel" defaultValue={data.settings.mediaLabel} />
            <Field label="Media URL" name="mediaUrl" defaultValue={data.settings.mediaUrl} />
            <div className="md:col-span-2">
              <SaveButton />
            </div>
          </form>
        </section>

        <section className={`${cardClass} mt-6`}>
          <h2 className="text-2xl font-bold">Hero</h2>
          <form
            action={updateHeroAction}
            encType="multipart/form-data"
            className="mt-6 grid gap-4 md:grid-cols-2"
          >
            <Field label="Üst Başlık" name="eyebrow" defaultValue={data.hero.eyebrow} />
            <Field label="Başlık" name="title" defaultValue={data.hero.title} />
            <Field label="Turuncu Vurgu" name="highlight" defaultValue={data.hero.highlight} />
            <Field label="Ana Buton" name="primaryButtonLabel" defaultValue={data.hero.primaryButtonLabel} />
            <Field label="Ana Buton Link" name="primaryButtonHref" defaultValue={data.hero.primaryButtonHref} />
            <Field label="İkinci Buton" name="secondaryButtonLabel" defaultValue={data.hero.secondaryButtonLabel} />
            <Field label="İkinci Buton Link" name="secondaryButtonHref" defaultValue={data.hero.secondaryButtonHref} />
            <Field label="Görsel Alt Metni" name="imageAlt" defaultValue={data.hero.imageAlt} />
            <div className="md:col-span-2">
              <TextArea label="Açıklama" name="description" defaultValue={data.hero.description} />
            </div>
            <div className="md:col-span-2">
              <ImageUploadFields
                imageUrl={data.hero.imageUrl}
                imagePublicId={data.hero.imagePublicId}
              />
            </div>
            <div className="md:col-span-2">
              <div className="flex flex-wrap gap-3">
                <SaveButton />
                {data.hero.imagePublicId ? (
                  <button
                    formAction={deleteHeroImageAction}
                    className="rounded-full border border-red-200 bg-red-50 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-red-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-600 hover:text-white"
                  >
                    Cloudinary Görselini Sil
                  </button>
                ) : null}
              </div>
            </div>
          </form>
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {data.aboutItems.map((item) => (
            <form key={item.id} action={updateAboutAction} className={cardClass}>
              <input type="hidden" name="id" value={item.id} />
              <h2 className="text-xl font-bold">Hakkımızda #{item.sortOrder}</h2>
              <div className="mt-5 grid gap-4">
                <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                <TextArea label="Metin" name="body" defaultValue={item.body} />
                <ActiveField defaultChecked={item.isActive} />
                <SaveButton />
              </div>
            </form>
          ))}
        </section>

        <section className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {data.stats.map((item) => (
            <form key={item.id} action={updateStatAction} className={cardClass}>
              <input type="hidden" name="id" value={item.id} />
              <h2 className="text-xl font-bold">Sayaç</h2>
              <div className="mt-5 grid gap-4">
                <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                <Field label="Değer" name="value" defaultValue={item.value} />
                <Field label="Etiket" name="label" defaultValue={item.label} />
                <Field label="İkon Key" name="iconKey" defaultValue={item.iconKey} />
                <ActiveField defaultChecked={item.isActive} />
                <SaveButton />
              </div>
            </form>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {data.services.map((item) => (
            <form
              key={item.id}
              action={updateServiceAction}
              encType="multipart/form-data"
              className={cardClass}
            >
              <input type="hidden" name="id" value={item.id} />
              <h2 className="text-xl font-bold">Hizmet: {item.title}</h2>
              <div className="mt-5 grid gap-4">
                <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                <Field label="Başlık" name="title" defaultValue={item.title} />
                <TextArea label="Kısa Açıklama" name="shortDescription" defaultValue={item.shortDescription} />
                <TextArea
                  label="Detaylar (her satır bir paragraf)"
                  name="details"
                  defaultValue={item.details.join("\n")}
                />
                <ImageUploadFields imageUrl={item.imageUrl} imagePublicId={item.imagePublicId} />
                <Field label="İkon Key" name="iconKey" defaultValue={item.iconKey} />
                <ActiveField defaultChecked={item.isActive} />
                <div className="flex flex-wrap gap-3">
                  <SaveButton />
                  <DeleteButton label="Hizmeti Sil" formAction={deleteServiceAction} />
                </div>
              </div>
            </form>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {data.projects.map((item: ProjectItem) => (
            <form
              key={item.id}
              action={updateProjectAction}
              encType="multipart/form-data"
              className={cardClass}
            >
              <input type="hidden" name="id" value={item.id} />
              <h2 className="text-xl font-bold">Proje: {item.title}</h2>
              <div className="mt-5 grid gap-4">
                <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                <Field label="Başlık" name="title" defaultValue={item.title} />
                <Field label="Kategori" name="category" defaultValue={item.category} />
                <ImageUploadFields imageUrl={item.imageUrl} imagePublicId={item.imagePublicId} />
                <ActiveField defaultChecked={item.isActive} />
                <div className="flex flex-wrap gap-3">
                  <SaveButton />
                  <DeleteButton label="Projeyi Sil" formAction={deleteProjectAction} />
                </div>
              </div>
            </form>
          ))}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {data.blogPosts.map((item: BlogPost) => (
            <form key={item.id} action={updateBlogPostAction} className={cardClass}>
              <input type="hidden" name="id" value={item.id} />
              <h2 className="text-xl font-bold">Blog: {item.title}</h2>
              <div className="mt-5 grid gap-4">
                <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                <Field label="Kategori" name="tag" defaultValue={item.tag} />
                <Field label="Başlık" name="title" defaultValue={item.title} />
                <TextArea label="Özet" name="excerpt" defaultValue={item.excerpt} />
                <Field label="Okuma Süresi" name="readTime" defaultValue={item.readTime} />
                <Field label="Yıl" name="date" defaultValue={item.date} />
                <ActiveField defaultChecked={item.isActive} />
                <SaveButton />
              </div>
            </form>
          ))}
        </section>
      </div>
    </main>
  );
}
