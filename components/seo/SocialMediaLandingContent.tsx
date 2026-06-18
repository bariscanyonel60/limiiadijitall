import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import {
  socialMediaAudienceItems,
  socialMediaDistricts,
  socialMediaLandingFaq,
  socialMediaServiceItems,
} from "@/lib/social-media-landing";

type SocialMediaLandingContentProps = {
  settings: SiteSettings;
};

export function SocialMediaLandingContent({ settings }: SocialMediaLandingContentProps) {
  return (
    <article className="section-padding py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Breadcrumb"
          className="text-sm font-bold uppercase tracking-[0.16em] text-limia-dark/55"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="transition hover:text-primary">
                Ana Sayfa
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-primary">Çanakkale Sosyal Medya Yönetimi</li>
          </ol>
        </nav>

        <header className="mx-auto mt-10 max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-primary">
            Limia Dijital · Çanakkale
          </p>
          <h1 className="mt-4 text-balance text-4xl font-bold leading-tight text-limia-dark md:text-6xl">
            Çanakkale Sosyal Medya Ajansı ile Profesyonel Yönetim Hizmeti
          </h1>
          <p className="mt-6 text-lg leading-8 text-limia-dark/70">
            <strong>Çanakkale sosyal medya ajansı</strong> arayan işletmeler için
            strateji, içerik üretimi, Reels prodüksiyonu ve Meta reklam yönetimini tek
            çatı altında sunuyoruz. <strong>Çanakkale sosyal medya</strong> ve{" "}
            <strong>Çanakkale sosyal medya yönetimi</strong> ihtiyaçlarınız için yerel
            pazarı bilen ekibimizle markanızı Instagram&apos;da güvenilir ve profesyonel
            konumlandırıyoruz.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={settings.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-limia-dark"
            >
              WhatsApp ile Teklif Al
            </a>
            <Link
              href="/blog/canakkale-sosyal-medya-yonetimi-yerel-markalar"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-limia-dark/15 px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-limia-dark transition hover:border-primary hover:text-primary"
            >
              Büyüme Rehberini Oku
              <ArrowRight size={16} />
            </Link>
          </div>
        </header>

        <section className="mx-auto mt-20 max-w-4xl">
          <h2 className="text-3xl font-bold text-limia-dark">
            Çanakkale Sosyal Medya Yönetimi Neden Kritik?
          </h2>
          <p className="mt-6 text-base leading-8 text-limia-dark/70">
            Çanakkale&apos;de müşteriler satın alma kararını çoğu zaman Google aramasından
            sonra Instagram profilinize bakarak veriyor. Düzensiz paylaşım, düşük görsel
            kalite veya boş bir profil; sahada güçlü bir marka olsanız bile dijitalde güven
            kaybettirir. Profesyonel <strong>Çanakkale sosyal medya yönetimi</strong> ile
            hedef kitlenize düzenli ulaşır, etkileşimi artırır ve reklam bütçenizi veriye
            dayalı optimize edersiniz.
          </p>
          <p className="mt-4 text-base leading-8 text-limia-dark/70">
            Limia Dijital olarak emlak ofisleri, inşaat firmaları, restoranlar ve yerel
            işletmeler için <strong>Çanakkale sosyal medya</strong> stratejileri
            geliştiriyor; içerik üretiminden sponsorlu reklamlara kadar tüm süreci
            yönetiyoruz.
          </p>
        </section>

        <section className="mt-20 rounded-4xl border border-primary/20 bg-white p-8 md:p-12">
          <h2 className="text-3xl font-bold text-limia-dark">
            Çanakkale Sosyal Medya Ajansı Hizmet Kapsamımız
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {socialMediaServiceItems.map((item) => (
              <li key={item} className="flex items-start gap-3 text-limia-dark/75">
                <CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={20} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto mt-20 max-w-4xl">
          <h2 className="text-3xl font-bold text-limia-dark">
            Kimler İçin Çanakkale Sosyal Medya Ajansı Hizmeti?
          </h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {socialMediaAudienceItems.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-limia-dark/10 bg-white px-5 py-4 text-sm leading-7 text-limia-dark/75"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto mt-20 max-w-4xl">
          <h2 className="text-3xl font-bold text-limia-dark">
            Çanakkale Sosyal Medya ve İlçelerde Yönetim
          </h2>
          <p className="mt-6 text-base leading-8 text-limia-dark/70">
            Hizmet ağımız yalnızca Çanakkale merkezle sınırlı değildir. Aşağıdaki
            ilçelerde de sosyal medya danışmanlığı ve içerik üretimi sunuyoruz:
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {socialMediaDistricts.map((district) => (
              <span
                key={district}
                className="rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-bold text-primary"
              >
                {district}
              </span>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-4xl">
          <h2 className="text-3xl font-bold text-limia-dark">
            Çanakkale Sosyal Medya Ajansı SSS
          </h2>
          <div className="mt-8 grid gap-4">
            {socialMediaLandingFaq.map((item) => (
              <details
                key={item.question}
                className="group rounded-3xl border border-limia-dark/10 bg-white p-6 open:border-primary/30"
              >
                <summary className="cursor-pointer list-none text-lg font-bold text-limia-dark marker:content-none">
                  {item.question}
                </summary>
                <p className="mt-4 text-sm leading-7 text-limia-dark/70">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          id="iletisim"
          className="mt-20 rounded-4xl bg-limia-dark p-8 text-white md:p-12"
        >
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">
            Ücretsiz keşif görüşmesi
          </p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Çanakkale Sosyal Medya Ajansı Teklifi Alın
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">
            Markanızın hedeflerini dinleyelim; Çanakkale sosyal medya ajansı olarak size
            özel içerik planı ve bütçe dostu teklif hazırlayalım.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href={settings.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white hover:text-primary"
            >
              WhatsApp: {settings.phone}
            </a>
            <a
              href={`mailto:${settings.email}?subject=Çanakkale%20Sosyal%20Medya%20Yönetimi%20Teklifi`}
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-[0.16em] text-white transition hover:border-primary hover:text-primary"
            >
              {settings.email}
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}
