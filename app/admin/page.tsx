import Link from "next/link";
import {
  ActiveField,
  DeleteButton,
  Field,
  ImageUploadFields,
  SaveButton,
  SectionBlock,
  SelectField,
  TextArea,
  serviceIconOptions,
  statIconOptions,
} from "@/components/admin/AdminFormFields";
import { requireAdmin } from "@/lib/admin-auth";
import { defaultSiteData } from "@/lib/content";
import { getSiteData } from "@/lib/site-data";
import {
  createAboutAction,
  createFaqAction,
  createGalleryItemAction,
  createHeroSlideAction,
  createPartnerSectorAction,
  createReferenceAction,
  deleteAboutAction,
  deleteFaqAction,
  deleteGalleryItemAction,
  deleteHeroImageAction,
  deleteHeroSlideAction,
  deletePartnerSectorAction,
  deleteProjectAction,
  deleteReferenceAction,
  deleteServiceAction,
  initializeDatabaseAction,
  logoutAction,
  updateAboutAction,
  updateBlogPostAction,
  updateFaqAction,
  updateGalleryItemAction,
  updateHeroAction,
  updateHeroSlideAction,
  updatePartnerSectorAction,
  updateProjectAction,
  updateReferenceAction,
  updateSectionAction,
  updateServiceAction,
  updateSettingsAction,
  updateStatAction,
} from "./actions";

export const dynamic = "force-dynamic";

const navItems = [
  { id: "veritabani", label: "Veritabanı" },
  { id: "ayarlar", label: "Ayarlar" },
  { id: "hero", label: "Hero Metin" },
  { id: "hero-slides", label: "Hero Slaytlar" },
  { id: "hakkimizda", label: "Hakkımızda" },
  { id: "istatistikler", label: "İstatistikler" },
  { id: "hizmetler", label: "Hizmetler" },
  { id: "projeler", label: "Projeler" },
  { id: "galeri", label: "Galeri" },
  { id: "referanslar", label: "Referanslar" },
  { id: "sss", label: "SSS" },
  { id: "blog", label: "Blog" },
] as const;

const savedLabels: Record<string, string> = {
  veritabani: "Veritabanı güncellendi.",
  ayarlar: "Genel ayarlar kaydedildi.",
  hero: "Hero metni kaydedildi.",
  "hero-slides": "Hero slaytları kaydedildi.",
  hakkimizda: "Hakkımızda içeriği kaydedildi.",
  istatistikler: "İstatistikler kaydedildi.",
  hizmetler: "Hizmetler kaydedildi.",
  projeler: "Projeler kaydedildi.",
  galeri: "Galeri kaydedildi.",
  referanslar: "Referanslar kaydedildi.",
  sss: "SSS kaydedildi.",
  blog: "Blog kaydedildi.",
  faq: "SSS kaydedildi.",
  references: "Referanslar kaydedildi.",
  gallery: "Galeri kaydedildi.",
  about: "Hakkımızda kaydedildi.",
};

type AdminPageProps = {
  searchParams: Promise<{ saved?: string }>;
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const session = await requireAdmin();
  const { saved } = await searchParams;
  let data = defaultSiteData;
  let dbError = "";

  try {
    data = await getSiteData({ includeInactive: true, throwOnError: true });
  } catch (error) {
    dbError = error instanceof Error ? error.message : "Veritabanı bağlantısı kurulamadı.";
  }

  return (
    <main className="min-h-screen bg-limia-light text-limia-dark">
      <div className="border-b border-limia-dark/10 bg-limia-dark text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
              Limia Dijital CMS
            </p>
            <h1 className="mt-2 text-2xl font-bold md:text-3xl">Yönetici Paneli</h1>
            <p className="mt-1 text-sm text-white/60">{session.username}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              target="_blank"
              className="rounded-full border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] transition hover:border-primary hover:text-primary"
            >
              Siteyi Gör
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white hover:text-primary"
              >
                Çıkış
              </button>
            </form>
          </div>
        </div>
      </div>

      {saved && savedLabels[saved] ? (
        <div className="border-b border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-800">
          {savedLabels[saved]}
        </div>
      ) : null}

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <nav className="rounded-3xl border border-limia-dark/10 bg-white p-4 shadow-[0_12px_40px_rgba(14,17,28,0.06)]">
            <p className="px-2 text-xs font-bold uppercase tracking-[0.2em] text-limia-dark/50">
              Bölümler
            </p>
            <ul className="mt-3 grid gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-limia-dark/80 transition hover:bg-limia-light hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0 pb-16">
          {dbError ? (
            <SectionBlock
              id="veritabani"
              title="Veritabanı Kurulumu"
              description={dbError}
            >
              <form action={initializeDatabaseAction}>
                <SaveButton label="Tabloları Oluştur ve Seed Yükle" />
              </form>
            </SectionBlock>
          ) : (
            <SectionBlock
              id="veritabani"
              title="Veritabanı"
              description="Yeni tabloları ve güncel seed verilerini yüklemek için kullanın. Mevcut kayıtların metin alanları güncellenir."
            >
              <form action={initializeDatabaseAction}>
                <SaveButton label="Şemayı ve Seed Verilerini Güncelle" />
              </form>
            </SectionBlock>
          )}

          <SectionBlock id="ayarlar" title="Genel Ayarlar">
            <form action={updateSettingsAction} className="grid gap-4 md:grid-cols-2">
              <Field label="Telefon" name="phone" defaultValue={data.settings.phone} />
              <Field label="WhatsApp URL" name="whatsappUrl" defaultValue={data.settings.whatsappUrl} />
              <Field label="E-posta" name="email" defaultValue={data.settings.email} />
              <Field label="Instagram URL" name="instagramUrl" defaultValue={data.settings.instagramUrl} />
              <Field label="Konum" name="location" defaultValue={data.settings.location} />
              <Field label="Medya Etiketi" name="mediaLabel" defaultValue={data.settings.mediaLabel} />
              <Field label="Medya URL" name="mediaUrl" defaultValue={data.settings.mediaUrl} />
              <div className="md:col-span-2">
                <SaveButton />
              </div>
            </form>
          </SectionBlock>

          <SectionBlock
            id="hero"
            title="Hero Metin ve Butonlar"
            description="Ana sayfa sol taraftaki başlık, açıklama ve CTA butonları."
          >
            <form action={updateHeroAction} encType="multipart/form-data" className="grid gap-4 md:grid-cols-2">
              <Field label="Üst Başlık" name="eyebrow" defaultValue={data.hero.eyebrow} />
              <Field label="Başlık" name="title" defaultValue={data.hero.title} />
              <Field label="Turuncu Vurgu" name="highlight" defaultValue={data.hero.highlight} />
              <Field label="Ana Buton" name="primaryButtonLabel" defaultValue={data.hero.primaryButtonLabel} />
              <Field label="Ana Buton Link" name="primaryButtonHref" defaultValue={data.hero.primaryButtonHref} />
              <Field label="İkinci Buton" name="secondaryButtonLabel" defaultValue={data.hero.secondaryButtonLabel} />
              <Field label="İkinci Buton Link" name="secondaryButtonHref" defaultValue={data.hero.secondaryButtonHref} />
              <Field label="Varsayılan Görsel Alt Metni" name="imageAlt" defaultValue={data.hero.imageAlt} />
              <div className="md:col-span-2">
                <TextArea label="Açıklama" name="description" defaultValue={data.hero.description} />
              </div>
              <div className="md:col-span-2">
                <ImageUploadFields imageUrl={data.hero.imageUrl} imagePublicId={data.hero.imagePublicId} />
              </div>
              <div className="md:col-span-2 flex flex-wrap gap-3">
                <SaveButton />
                {data.hero.imagePublicId ? (
                  <button
                    formAction={deleteHeroImageAction}
                    type="submit"
                    className="rounded-full border border-red-200 bg-red-50 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-red-700"
                  >
                    Cloudinary Görselini Sil
                  </button>
                ) : null}
              </div>
            </form>
          </SectionBlock>

          <SectionBlock
            id="hero-slides"
            title="Hero Carousel Slaytları"
            description="Sağ taraftaki dönen görseller ve slayt metinleri."
            action={
              <form action={createHeroSlideAction}>
                <SaveButton label="+ Yeni Slayt" />
              </form>
            }
          >
            <div className="grid gap-6">
              {data.heroSlides.map((slide) => (
                <form
                  key={slide.id}
                  action={updateHeroSlideAction}
                  encType="multipart/form-data"
                  className="rounded-3xl border border-limia-dark/10 bg-limia-light/40 p-5"
                >
                  <input type="hidden" name="id" value={slide.id} />
                  <p className="text-sm font-bold text-primary">Slayt #{slide.sortOrder}</p>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <Field label="Sıra" name="sortOrder" type="number" defaultValue={slide.sortOrder} />
                    <Field label="Görsel Alt Metni" name="imageAlt" defaultValue={slide.imageAlt} />
                    <Field label="Başlık" name="title" defaultValue={slide.title} />
                    <Field label="Alt Başlık" name="subtitle" defaultValue={slide.subtitle} />
                    <div className="md:col-span-2">
                      <TextArea label="Açıklama" name="description" defaultValue={slide.description} />
                    </div>
                    <div className="md:col-span-2">
                      <ImageUploadFields imageUrl={slide.imageUrl} imagePublicId={slide.imagePublicId} />
                    </div>
                    <ActiveField defaultChecked={slide.isActive} />
                    <div className="flex flex-wrap gap-3 md:col-span-2">
                      <SaveButton />
                      <DeleteButton label="Slaytı Sil" formAction={deleteHeroSlideAction} />
                    </div>
                  </div>
                </form>
              ))}
            </div>
          </SectionBlock>

          <SectionBlock
            id="hakkimizda"
            title="Hakkımızda"
            action={
              <form action={createAboutAction}>
                <SaveButton label="+ Yeni Paragraf" />
              </form>
            }
          >
            <form action={updateSectionAction} className="mb-6 grid gap-4 rounded-3xl border border-primary/20 bg-primary/5 p-5">
              <input type="hidden" name="sectionKey" value="about" />
              <Field label="Üst Etiket" name="eyebrow" defaultValue={data.sections.about.eyebrow} />
              <Field label="Bölüm Başlığı" name="heading" defaultValue={data.sections.about.heading} />
              <TextArea label="Kısa Açıklama" name="description" defaultValue={data.sections.about.description} />
              <SaveButton label="Bölüm Başlıklarını Kaydet" />
            </form>
            <div className="grid gap-6 lg:grid-cols-2">
              {data.aboutItems.map((item) => (
                <form key={item.id} action={updateAboutAction} className="rounded-3xl border border-limia-dark/10 p-5">
                  <input type="hidden" name="id" value={item.id} />
                  <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                  <div className="mt-4">
                    <TextArea label="Paragraf" name="body" defaultValue={item.body} />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <ActiveField defaultChecked={item.isActive} />
                    <SaveButton />
                    <DeleteButton label="Sil" formAction={deleteAboutAction} />
                  </div>
                </form>
              ))}
            </div>
          </SectionBlock>

          <SectionBlock id="istatistikler" title="İstatistikler">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {data.stats.map((item) => (
                <form key={item.id} action={updateStatAction} className="rounded-3xl border border-limia-dark/10 p-5">
                  <input type="hidden" name="id" value={item.id} />
                  <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                  <div className="mt-3 grid gap-3">
                    <Field label="Değer" name="value" defaultValue={item.value} />
                    <Field label="Etiket" name="label" defaultValue={item.label} />
                    <SelectField label="İkon" name="iconKey" defaultValue={item.iconKey} options={statIconOptions} />
                    <ActiveField defaultChecked={item.isActive} />
                    <SaveButton />
                  </div>
                </form>
              ))}
            </div>
          </SectionBlock>

          <SectionBlock id="hizmetler" title="Hizmetler">
            <div className="grid gap-6 lg:grid-cols-2">
              {data.services.map((item) => (
                <form
                  key={item.id}
                  action={updateServiceAction}
                  encType="multipart/form-data"
                  className="rounded-3xl border border-limia-dark/10 p-5"
                >
                  <input type="hidden" name="id" value={item.id} />
                  <h3 className="font-bold">{item.title}</h3>
                  <div className="mt-4 grid gap-4">
                    <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                    <Field label="Başlık" name="title" defaultValue={item.title} />
                    <TextArea label="Kısa Açıklama" name="shortDescription" defaultValue={item.shortDescription} />
                    <TextArea label="Detaylar (satır satır)" name="details" defaultValue={item.details.join("\n")} />
                    <SelectField label="İkon" name="iconKey" defaultValue={item.iconKey} options={serviceIconOptions} />
                    <ImageUploadFields imageUrl={item.imageUrl} imagePublicId={item.imagePublicId} />
                    <ActiveField defaultChecked={item.isActive} />
                    <div className="flex flex-wrap gap-3">
                      <SaveButton />
                      <DeleteButton label="Hizmeti Sil" formAction={deleteServiceAction} />
                    </div>
                  </div>
                </form>
              ))}
            </div>
          </SectionBlock>

          <SectionBlock id="projeler" title="Projeler">
            <div className="grid gap-6 lg:grid-cols-2">
              {data.projects.map((item) => (
                <form
                  key={item.id}
                  action={updateProjectAction}
                  encType="multipart/form-data"
                  className="rounded-3xl border border-limia-dark/10 p-5"
                >
                  <input type="hidden" name="id" value={item.id} />
                  <div className="grid gap-4">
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
            </div>
          </SectionBlock>

          <SectionBlock
            id="galeri"
            title="Galeri"
            description="Projeler bölümündeki görseller otomatik olarak galeriye de eklenir. Buradan ekstra galeri görselleri yönetilir."
            action={
              <form action={createGalleryItemAction}>
                <SaveButton label="+ Yeni Görsel" />
              </form>
            }
          >
            <form action={updateSectionAction} className="mb-6 grid gap-4 rounded-3xl border border-primary/20 bg-primary/5 p-5">
              <input type="hidden" name="sectionKey" value="gallery" />
              <Field label="Üst Etiket" name="eyebrow" defaultValue={data.sections.gallery.eyebrow} />
              <Field label="Bölüm Başlığı" name="heading" defaultValue={data.sections.gallery.heading} />
              <TextArea label="Açıklama" name="description" defaultValue={data.sections.gallery.description} />
              <SaveButton label="Bölüm Başlıklarını Kaydet" />
            </form>
            <div className="grid gap-6 lg:grid-cols-2">
              {data.galleryItems.map((item) => (
                <form
                  key={item.id}
                  action={updateGalleryItemAction}
                  encType="multipart/form-data"
                  className="rounded-3xl border border-limia-dark/10 p-5"
                >
                  <input type="hidden" name="id" value={item.id} />
                  <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                  <div className="mt-3 grid gap-3">
                    <Field label="Başlık" name="title" defaultValue={item.title} />
                    <Field label="Kategori" name="category" defaultValue={item.category} />
                    <ImageUploadFields imageUrl={item.imageUrl} imagePublicId={item.imagePublicId} />
                    <ActiveField defaultChecked={item.isActive} />
                    <div className="flex flex-wrap gap-3">
                      <SaveButton />
                      <DeleteButton label="Sil" formAction={deleteGalleryItemAction} />
                    </div>
                  </div>
                </form>
              ))}
            </div>
          </SectionBlock>

          <SectionBlock
            id="referanslar"
            title="Referanslar ve Sektörler"
            action={
              <div className="flex flex-wrap gap-2">
                <form action={createReferenceAction}>
                  <SaveButton label="+ Referans" />
                </form>
                <form action={createPartnerSectorAction}>
                  <SaveButton label="+ Sektör" />
                </form>
              </div>
            }
          >
            <form action={updateSectionAction} className="mb-6 grid gap-4 rounded-3xl border border-primary/20 bg-primary/5 p-5">
              <input type="hidden" name="sectionKey" value="references" />
              <Field label="Üst Etiket" name="eyebrow" defaultValue={data.sections.references.eyebrow} />
              <Field label="Bölüm Başlığı" name="heading" defaultValue={data.sections.references.heading} />
              <TextArea label="Açıklama" name="description" defaultValue={data.sections.references.description} />
              <SaveButton label="Bölüm Başlıklarını Kaydet" />
            </form>

            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-limia-dark/50">
              Müşteri Yorumları
            </p>
            <div className="grid gap-6 lg:grid-cols-2">
              {data.references.map((item) => (
                <form key={item.id} action={updateReferenceAction} className="rounded-3xl border border-limia-dark/10 p-5">
                  <input type="hidden" name="id" value={item.id} />
                  <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                  <div className="mt-3 grid gap-3">
                    <Field label="Müşteri / Marka" name="client" defaultValue={item.client} />
                    <Field label="Sektör" name="sector" defaultValue={item.sector} />
                    <TextArea label="Yorum" name="quote" defaultValue={item.quote} />
                    <Field label="Yıldız (1-5)" name="rating" type="number" defaultValue={item.rating} />
                    <ActiveField defaultChecked={item.isActive} />
                    <div className="flex flex-wrap gap-3">
                      <SaveButton />
                      <DeleteButton label="Sil" formAction={deleteReferenceAction} />
                    </div>
                  </div>
                </form>
              ))}
            </div>

            <p className="mb-4 mt-10 text-sm font-bold uppercase tracking-[0.2em] text-limia-dark/50">
              Referans Sektörleri
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.partnerSectors.map((item) => (
                <form key={item.id} action={updatePartnerSectorAction} className="rounded-3xl border border-limia-dark/10 p-5">
                  <input type="hidden" name="id" value={item.id} />
                  <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                  <div className="mt-3">
                    <Field label="Sektör Adı" name="label" defaultValue={item.label} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <ActiveField defaultChecked={item.isActive} />
                    <SaveButton />
                    <DeleteButton label="Sil" formAction={deletePartnerSectorAction} />
                  </div>
                </form>
              ))}
            </div>
          </SectionBlock>

          <SectionBlock
            id="sss"
            title="Sıkça Sorulan Sorular (SSS)"
            action={
              <form action={createFaqAction}>
                <SaveButton label="+ Yeni Soru" />
              </form>
            }
          >
            <form action={updateSectionAction} className="mb-6 grid gap-4 rounded-3xl border border-primary/20 bg-primary/5 p-5">
              <input type="hidden" name="sectionKey" value="faq" />
              <Field label="Üst Etiket" name="eyebrow" defaultValue={data.sections.faq.eyebrow} />
              <Field label="Bölüm Başlığı" name="heading" defaultValue={data.sections.faq.heading} />
              <TextArea label="Giriş Metni" name="description" defaultValue={data.sections.faq.description} />
              <SaveButton label="Bölüm Başlıklarını Kaydet" />
            </form>
            <div className="grid gap-6">
              {data.faqItems.map((item) => (
                <form key={item.id} action={updateFaqAction} className="rounded-3xl border border-limia-dark/10 p-5">
                  <input type="hidden" name="id" value={item.id} />
                  <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                  <div className="mt-3 grid gap-3">
                    <TextArea label="Soru" name="question" defaultValue={item.question} />
                    <TextArea label="Cevap" name="answer" defaultValue={item.answer} />
                    <ActiveField defaultChecked={item.isActive} />
                    <div className="flex flex-wrap gap-3">
                      <SaveButton />
                      <DeleteButton label="Sil" formAction={deleteFaqAction} />
                    </div>
                  </div>
                </form>
              ))}
            </div>
          </SectionBlock>

          <SectionBlock id="blog" title="Blog Yazıları">
            <div className="grid gap-6 lg:grid-cols-2">
              {data.blogPosts.map((item) => (
                <form key={item.id} action={updateBlogPostAction} className="rounded-3xl border border-limia-dark/10 p-5">
                  <input type="hidden" name="id" value={item.id} />
                  <Field label="Sıra" name="sortOrder" type="number" defaultValue={item.sortOrder} />
                  <div className="mt-3 grid gap-3">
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
            </div>
          </SectionBlock>
        </div>
      </div>
    </main>
  );
}
