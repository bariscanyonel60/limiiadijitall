import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  Globe2,
  Megaphone,
  Palette,
  UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";

type Service = {
  title: string;
  shortDescription: string;
  details: string[];
  image: string;
  Icon: LucideIcon;
};

const services: Service[] = [
  {
    title: "Sosyal Medya Yönetimi",
    shortDescription:
      "Markanıza özel içerik planı, Reels fikirleri ve profesyonel sosyal medya yönetimiyle dijital görünürlüğünüzü güçlendiriyoruz.",
    details: [
      "Markanızın dijital dünyada daha görünür, güvenilir ve profesyonel bir duruşa sahip olması için sosyal medya hesaplarınızı stratejik bir bakış açısıyla yönetiyoruz.",
      "İçerik planlama, kreatif tasarım, Reels fikirleri, paylaşım takvimi ve marka diline uygun içerik üretimiyle hedef kitlenizle güçlü bir iletişim kurmanızı sağlıyoruz.",
    ],
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80",
    Icon: Megaphone,
  },
  {
    title: "Tanıtım Film Çekimleri ve Kurgusu",
    shortDescription:
      "Drone çekimi, gayrimenkul tanıtımı, ürün ve mekan çekimleriyle markanızı profesyonel videolarla öne çıkarıyoruz.",
    details: [
      "Markanızı, işletmenizi, ürünlerinizi veya projelerinizi profesyonel çekim ve etkileyici kurgu diliyle dijital platformlara hazır hale getiriyoruz.",
      "Özellikle gayrimenkul sektöründe öncü üretim anlayışımızla villa, arsa, konut, ticari alan ve proje tanıtımlarınızı güçlü görsel hikayelerle sunuyoruz.",
      "Drone çekimi, gayrimenkul çekimi, ürün çekimi, mekan çekimi, işletme tanıtım filmi, sosyal medya videosu, Reels içerikleri ve kurgu-montaj süreçlerinde markanızın değerini en doğru şekilde yansıtıyoruz.",
    ],
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
    Icon: Clapperboard,
  },
  {
    title: "Kurumsal Marka Kimliği Oluşturma",
    shortDescription:
      "Firmanızın sosyal medya, çekim, tasarım, baskı, web sitesi ve dijital tüm ihtiyaçlarını kurumsal bir bütünlükle oluşturuyoruz.",
    details: [
      "Firmanızın A'dan Z'ye kurumsal marka kimliğini oluşturuyoruz. Sektörünüze, hedef kitlenize ve marka duruşunuza uygun şekilde sosyal medya yönetimi, tanıtım film çekimleri, portföy çekimleri, ürün çekimleri, afiş, branda, kartvizit tasarımı, baskı süreci desteği, web sitesi tasarımı ve tüm dijital çözümleri tek çatı altında sunuyoruz.",
      "Amacımız yalnızca güzel görünen tasarımlar üretmek değil; markanızın güven veren, profesyonel ve akılda kalıcı bir kimliğe sahip olmasını sağlamaktır.",
    ],
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80",
    Icon: Palette,
  },
  {
    title: "Bireysel Marka Oluşturma",
    shortDescription:
      "Kişisel markanızı sosyal medya, profesyonel çekim, tasarım ve web çözümleriyle dijitalde güçlü şekilde konumlandırıyoruz.",
    details: [
      "Kişisel markanızı dijital dünyada profesyonel, güvenilir ve etkileyici bir şekilde konumlandırıyoruz. Gayrimenkul danışmanları, girişimciler, uzmanlar, yöneticiler ve kendi alanında görünür olmak isteyen kişiler için A'dan Z'ye bireysel marka kimliği oluşturuyoruz.",
      "Sosyal medya yönetimi, kişisel tanıtım filmi, portföy çekimi, profesyonel fotoğraf ve video içerikleri, kartvizit, afiş, katalog, web sitesi tasarımı ve dijital iletişim çözümleriyle bireysel markanızı güçlü bir yapıya kavuşturuyoruz.",
    ],
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    Icon: UserRound,
  },
  {
    title: "Web Sitesi Tasarımı",
    shortDescription:
      "Modern, mobil uyumlu ve SEO odaklı web sitesi tasarımlarıyla markanızın dijital vitrinini profesyonel hale getiriyoruz.",
    details: [
      "Markanızın dijital vitrini olan web sitenizi modern, hızlı, mobil uyumlu ve kullanıcı odaklı bir yapıyla tasarlıyoruz.",
      "Kurumsal web sitesi, gayrimenkul web sitesi, portföy sitesi, hizmet tanıtım sitesi ve kişisel marka web siteleriyle dijitalde profesyonel bir ilk izlenim oluşturmanızı sağlıyoruz.",
      "Web tasarımlarımızda estetik görünümün yanında kullanıcı deneyimi, marka dili, SEO uyumlu içerik ve dönüşüm odaklı sayfa yapısına önem veriyoruz.",
    ],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80",
    Icon: Globe2,
  },
  {
    title: "Tanıtım Katalogları",
    shortDescription:
      "Portföyünüze, ürünlerinize veya hizmetlerinize özel dijital ve baskıya uygun profesyonel tanıtım katalogları hazırlıyoruz.",
    details: [
      "Portföyünüze, ürünlerinize veya hizmetlerinize özel profesyonel tanıtım katalogları hazırlıyoruz.",
      "Gayrimenkul portföy katalogları, ürün katalogları, hizmet tanıtım dosyaları ve kurumsal sunum kataloglarıyla markanızın değerini daha düzenli, şık ve etkili bir şekilde sunmanıza destek oluyoruz.",
      "Dijital ve baskıya uygun katalog tasarımlarımızla satış süreçlerinizi destekleyen, güven veren ve profesyonel bir tanıtım materyali oluşturuyoruz.",
    ],
    image:
      "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80",
    Icon: BookOpen,
  },
];

export function Services() {
  return (
    <section id="hizmetlerimiz" className="section-padding bg-limia-light py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-primary">
              Hizmetlerimiz
            </p>
            <h2 className="mt-4 text-balance text-3xl font-bold leading-tight text-limia-dark md:text-5xl">
              Markanızı Dijitalde Güçlü, Etkili ve Profesyonel Anlatıyoruz.
            </h2>
          </div>
          <div>
            <p className="text-base leading-8 text-limia-dark/70">
              Çanakkale merkezli Limia Dijital olarak; özellikle gayrimenkul
              tanıtımı, sosyal medya yönetimi, profesyonel çekim ve dijital
              marka oluşturma alanlarında markalara uçtan uca çözümler
              sunuyoruz. Her sektörün ihtiyacını analiz ediyor, markanıza özel
              içerik, tasarım ve dijital iletişim stratejileri geliştiriyoruz.
            </p>
            <a
              href="#iletisim"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-primary transition-all duration-300 hover:gap-4 hover:text-limia-dark"
            >
              Tüm Hizmetler
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, shortDescription, image, Icon }) => (
            <article
              key={title}
              className="group relative min-h-[460px] overflow-hidden rounded-4xl bg-limia-dark shadow-[0_24px_80px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-2"
            >
              <Image
                src={image}
                alt={title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover opacity-75 transition-all duration-300 group-hover:scale-105 group-hover:opacity-85"
              />
              <div className="absolute inset-0 bg-black/25" />
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white transition-all duration-300 group-hover:scale-110">
                  <Icon size={25} />
                </span>
                <h3 className="text-2xl font-bold">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/75">
                  {shortDescription}
                </p>
                <span className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 group-hover:border-primary group-hover:bg-primary">
                  <ArrowRight size={18} />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {services.map(({ title, details }, index) => (
            <article
              key={`${title}-details`}
              className="rounded-[1.75rem] border border-limia-dark/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft-orange md:p-8"
            >
              <span className="text-sm font-bold text-primary">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-2xl font-bold text-limia-dark">
                {title}
              </h3>
              <div className="mt-4 grid gap-4">
                {details.map((detail) => (
                  <p
                    key={detail}
                    className="text-sm leading-7 text-limia-dark/70"
                  >
                    {detail}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
