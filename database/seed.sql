INSERT INTO site_settings (setting_key, setting_value) VALUES
  ('phone', '+90 542 640 06 03'),
  ('whatsapp_url', 'https://wa.me/905426400603'),
  ('email', 'destek@limiadijital.com'),
  ('instagram_url', 'https://www.instagram.com/limiadijital?igsh=eXhqcWJ5cnJhaTFy'),
  ('location', 'Türkiye / Çanakkale'),
  ('developer_label', 'bariscanyonel60'),
  ('developer_url', 'https://github.com/bariscanyonel60')
ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value);

INSERT INTO hero_content (
  id,
  eyebrow,
  title,
  highlight,
  description,
  primary_button_label,
  primary_button_href,
  secondary_button_label,
  secondary_button_href,
  image_url,
  image_public_id,
  image_alt
) VALUES (
  1,
  'Limia Dijital · Çanakkale',
  'Çanakkale Sosyal Medya Ajansı ile Markanızı Dijitalde Büyütün',
  '',
  'Çanakkale sosyal medya ajansı olarak markanıza özel içerik planı, Reels üretimi, Meta reklamları ve topluluk yönetimi sunuyoruz. Çanakkale sosyal medya ve Instagram yönetiminde yerel işletmeler, emlak ofisleri ve inşaat firmaları için ölçülebilir dijital büyüme sağlıyoruz.',
  'Ücretsiz Teklif Al',
  '/canakkale-sosyal-medya-yonetimi#iletisim',
  'Hizmet Detayları',
  '/canakkale-sosyal-medya-yonetimi',
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2400&q=85',
  NULL,
  'Çanakkale sosyal medya ajansı prodüksiyon ve içerik çekimi'
) ON DUPLICATE KEY UPDATE
  eyebrow = VALUES(eyebrow),
  title = VALUES(title),
  highlight = VALUES(highlight),
  description = VALUES(description),
  primary_button_label = VALUES(primary_button_label),
  primary_button_href = VALUES(primary_button_href),
  secondary_button_label = VALUES(secondary_button_label),
  secondary_button_href = VALUES(secondary_button_href),
  image_alt = VALUES(image_alt);

INSERT INTO about_items (id, sort_order, body, is_active) VALUES
  (1, 1, 'Limia Dijital, Çanakkale''de faaliyet gösteren bir Çanakkale sosyal medya ajansı olarak tanıtım, reklam ve dijital pazarlama alanında markaların dijital dünyada daha güçlü görünmesini sağlar.', 1),
  (2, 2, 'Dönemsel akımları, popüler içerik formatlarını, sosyal medya trendlerini ve dijital pazarlama dinamiklerini yakından takip ederek; her marka için özgün, modern ve sonuç odaklı çözümler üretiriz. Sosyal medya yönetimi, profesyonel çekim, video prodüksiyon, web tasarımı, marka kimliği ve dijital reklam çalışmalarında markanızın ihtiyacına en uygun hizmet anlayışıyla hareket ederiz.', 1),
  (3, 3, 'Limia Dijital olarak önce müşterimizi dinler, ihtiyacını doğru analiz eder ve hedef kitlesine en uygun dijital iletişim dilini oluştururuz. Her işletmenin farklı bir hikayesi ve farklı bir hedefi olduğuna inanır; bu nedenle her projeye özel, esnek ve etkili çözümler geliştiririz.', 1),
  (4, 4, 'Çanakkale merkezli çalışma anlayışımızla, yerel işletmelerden büyümeyi hedefleyen markalara kadar her ihtiyaca uygun dijital çözümler sunarız. Hızlı, yaratıcı ve çözüm odaklı yaklaşımımızla markanızın dijitalde görünür, güvenilir ve akılda kalıcı olmasına destek oluruz.', 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), body = VALUES(body), is_active = VALUES(is_active);

INSERT INTO stats (id, sort_order, value, label, icon_key, is_active) VALUES
  (1, 1, '200+', 'Mutlu Marka', 'users', 1),
  (2, 2, '500+', 'Video Projesi', 'play', 1),
  (3, 3, '1000+', 'Çekim Projesi', 'camera', 1),
  (4, 4, '5+', 'Yıllık Tecrübe', 'smile', 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), value = VALUES(value), label = VALUES(label), icon_key = VALUES(icon_key), is_active = VALUES(is_active);

INSERT INTO services (id, sort_order, title, short_description, details_json, image_url, image_public_id, icon_key, is_active) VALUES
  (1, 1, 'Sosyal Medya Yönetimi', 'Markanıza özel içerik planı, Reels fikirleri ve profesyonel sosyal medya yönetimiyle dijital görünürlüğünüzü güçlendiriyoruz.', '["Markanızın dijital dünyada daha görünür, güvenilir ve profesyonel bir duruşa sahip olması için sosyal medya hesaplarınızı stratejik bir bakış açısıyla yönetiyoruz.","İçerik planlama, kreatif tasarım, Reels fikirleri, paylaşım takvimi ve marka diline uygun içerik üretimiyle hedef kitlenizle güçlü bir iletişim kurmanızı sağlıyoruz."]', 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80', NULL, 'megaphone', 1),
  (2, 2, 'Tanıtım Film Çekimleri ve Kurgusu', 'Drone çekimi, gayrimenkul tanıtımı, ürün ve mekan çekimleriyle markanızı profesyonel videolarla öne çıkarıyoruz.', '["Markanızı, işletmenizi, ürünlerinizi veya projelerinizi profesyonel çekim ve etkileyici kurgu diliyle dijital platformlara hazır hale getiriyoruz.","Özellikle gayrimenkul sektöründe öncü üretim anlayışımızla villa, arsa, konut, ticari alan ve proje tanıtımlarınızı güçlü görsel hikayelerle sunuyoruz.","Drone çekimi, gayrimenkul çekimi, ürün çekimi, mekan çekimi, işletme tanıtım filmi, sosyal medya videosu, Reels içerikleri ve kurgu-montaj süreçlerinde markanızın değerini en doğru şekilde yansıtıyoruz."]', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80', NULL, 'clapperboard', 1),
  (3, 3, 'Kurumsal Marka Kimliği Oluşturma', 'Firmanızın sosyal medya, çekim, tasarım, baskı, web sitesi ve dijital tüm ihtiyaçlarını kurumsal bir bütünlükle oluşturuyoruz.', '["Firmanızın A''dan Z''ye kurumsal marka kimliğini oluşturuyoruz. Sektörünüze, hedef kitlenize ve marka duruşunuza uygun şekilde sosyal medya yönetimi, tanıtım film çekimleri, portföy çekimleri, ürün çekimleri, afiş, branda, kartvizit tasarımı, baskı süreci desteği, web sitesi tasarımı ve tüm dijital çözümleri tek çatı altında sunuyoruz.","Amacımız yalnızca güzel görünen tasarımlar üretmek değil; markanızın güven veren, profesyonel ve akılda kalıcı bir kimliğe sahip olmasını sağlamaktır."]', 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80', NULL, 'palette', 1),
  (4, 4, 'Bireysel Marka Oluşturma', 'Kişisel markanızı sosyal medya, profesyonel çekim, tasarım ve web çözümleriyle dijitalde güçlü şekilde konumlandırıyoruz.', '["Kişisel markanızı dijital dünyada profesyonel, güvenilir ve etkileyici bir şekilde konumlandırıyoruz. Gayrimenkul danışmanları, girişimciler, uzmanlar, yöneticiler ve kendi alanında görünür olmak isteyen kişiler için A''dan Z''ye bireysel marka kimliği oluşturuyoruz.","Sosyal medya yönetimi, kişisel tanıtım filmi, portföy çekimi, profesyonel fotoğraf ve video içerikleri, kartvizit, afiş, katalog, web sitesi tasarımı ve dijital iletişim çözümleriyle bireysel markanızı güçlü bir yapıya kavuşturuyoruz."]', 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80', NULL, 'user', 1),
  (5, 5, 'Web Sitesi Tasarımı', 'Modern, mobil uyumlu ve SEO odaklı web sitesi tasarımlarıyla markanızın dijital vitrinini profesyonel hale getiriyoruz.', '["Markanızın dijital vitrini olan web sitenizi modern, hızlı, mobil uyumlu ve kullanıcı odaklı bir yapıyla tasarlıyoruz.","Kurumsal web sitesi, gayrimenkul web sitesi, portföy sitesi, hizmet tanıtım sitesi ve kişisel marka web siteleriyle dijitalde profesyonel bir ilk izlenim oluşturmanızı sağlıyoruz.","Web tasarımlarımızda estetik görünümün yanında kullanıcı deneyimi, marka dili, SEO uyumlu içerik ve dönüşüm odaklı sayfa yapısına önem veriyoruz."]', 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80', NULL, 'globe', 1),
  (6, 6, 'Tanıtım Katalogları', 'Portföyünüze, ürünlerinize veya hizmetlerinize özel dijital ve baskıya uygun profesyonel tanıtım katalogları hazırlıyoruz.', '["Portföyünüze, ürünlerinize veya hizmetlerinize özel profesyonel tanıtım katalogları hazırlıyoruz.","Gayrimenkul portföy katalogları, ürün katalogları, hizmet tanıtım dosyaları ve kurumsal sunum kataloglarıyla markanızın değerini daha düzenli, şık ve etkili bir şekilde sunmanıza destek oluyoruz.","Dijital ve baskıya uygun katalog tasarımlarımızla satış süreçlerinizi destekleyen, güven veren ve profesyonel bir tanıtım materyali oluşturuyoruz."]', 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80', NULL, 'book', 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), title = VALUES(title), short_description = VALUES(short_description), details_json = VALUES(details_json), icon_key = VALUES(icon_key), is_active = VALUES(is_active);

INSERT INTO service_headline_items (id, sort_order, title, description, image_url, image_public_id, is_active) VALUES
  (1, 1, 'Web Tasarım', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (2, 2, 'Çanakkale Sosyal Medya Ajansı', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (3, 3, 'Dijital Pazarlama', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (4, 4, 'Kurumsal Kimlik Tasarımı', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (5, 5, 'SEO', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1432888622747-4eb9a8f2c293?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (6, 6, 'Mobil Uygulama Geliştirme', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (7, 7, 'Medya Satın Alma', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (8, 8, 'Influencer Marketing', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (9, 9, 'Video Prodüksiyon', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (10, 10, '3D Modelleme ve Animasyon', 'Strateji, kreatif üretim ve performans odaklı dijital uygulamaları uçtan uca yönetiyoruz.', 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80', NULL, 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), title = VALUES(title), description = VALUES(description), is_active = VALUES(is_active);

INSERT INTO projects (id, sort_order, title, category, image_url, image_public_id, is_active) VALUES
  (1, 1, 'Villa Tanıtım Filmi', 'Gayrimenkul Tanıtım Filmi', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (2, 2, 'Çanakkale Sosyal Medya Ajansı Projesi', 'Çanakkale Emlak Sosyal Medya', 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (3, 3, 'Drone Çekimi', 'Çanakkale Drone Çekimi', 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (4, 4, 'İşletme Tanıtım Filmi', 'Çanakkale Video Çekimi', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (5, 5, 'Arsa Tanıtım Çekimi', 'Çanakkale Gayrimenkul Pazarlama', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80', NULL, 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), title = VALUES(title), category = VALUES(category), is_active = VALUES(is_active);

INSERT INTO blog_posts (id, sort_order, slug, tag, title, excerpt, read_time, published_year, published_at, keywords, is_active) VALUES
  (5, 1, 'canakkale-drone-cekimi-emlak-satis-hizi', 'Drone Çekimi', 'Çanakkale Drone Çekimi: Emlak ve Gayrimenkul Satışını Hızlandıran Havadan Tanıtım Rehberi', 'Çanakkale''de villa, arsa ve konut projelerinde profesyonel drone çekimi; ilanlarınızın daha hızlı ilgi görmesini sağlar.', '9 dk okuma', '12 Haziran 2026', '2026-06-12', 'Çanakkale drone çekimi, emlak drone çekimi, gayrimenkul drone çekimi', 1),
  (1, 2, 'canakkale-sosyal-medya-yonetimi-yerel-markalar', 'Sosyal Medya', 'Çanakkale Sosyal Medya Ajansı: Yerel Markalar ve Emlak Ofisleri İçin Büyüme Rehberi', 'Çanakkale sosyal medya ajansı arayan emlak ofisleri ve yerel işletmeler için Instagram Reels ve içerik planı rehberi.', '10 dk okuma', '15 Ocak 2026', '2026-01-15', 'Çanakkale sosyal medya ajansı, Çanakkale sosyal medya, Çanakkale emlak sosyal medya', 1),
  (2, 3, 'canakkale-dijital-pazarlama-ajansi-secimi', 'Dijital Strateji', 'Çanakkale Dijital Pazarlama Ajansı Seçimi: 2026 Rehberi ve Kontrol Listesi', 'Çanakkale dijital pazarlama ajansı ararken portföy, raporlama ve yerel pazar deneyimini nasıl değerlendirirsiniz?', '9 dk okuma', '10 Şubat 2026', '2026-02-10', 'Çanakkale dijital pazarlama ajansı, Google Ads Çanakkale', 1),
  (3, 4, 'canakkale-profesyonel-fotograf-video-cekimi', 'Prodüksiyon', 'Çanakkale Profesyonel Fotoğrafçı ve Video Çekimi: Prodüksiyon Rehberi', 'Villa, kurumsal tanıtım ve gayrimenkul prodüksiyonu için çekim planı ve teslim formatları.', '9 dk okuma', '5 Mart 2026', '2026-03-05', 'Çanakkale profesyonel fotoğrafçı, Çanakkale video çekimi', 1),
  (4, 5, 'canakkale-gayrimenkul-pazarlama-drone', 'Gayrimenkul', 'Çanakkale Gayrimenkul Pazarlama: Drone, İlan ve Dijital Satış Stratejisi', 'Arsa, villa ve konut projelerinde drone çekimi ve ilan optimizasyonu ile hızlı satış stratejileri.', '10 dk okuma', '20 Nisan 2026', '2026-04-20', 'Çanakkale gayrimenkul pazarlama, Çanakkale drone çekimi', 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), slug = VALUES(slug), tag = VALUES(tag), title = VALUES(title), excerpt = VALUES(excerpt), read_time = VALUES(read_time), published_year = VALUES(published_year), published_at = VALUES(published_at), keywords = VALUES(keywords), is_active = VALUES(is_active);

INSERT INTO faq_items (id, sort_order, question, answer, is_active) VALUES
  (1, 1, 'Çanakkale sosyal medya ajansı hizmetiniz neleri kapsıyor?', 'Limia Dijital olarak Çanakkale sosyal medya ajansı kapsamında Instagram, Facebook hesap yönetimi, içerik planı, Reels üretimi, topluluk yönetimi ve Meta reklam kampanyaları sunuyoruz. Çanakkale sosyal medya ve sosyal medya yönetimi ihtiyaçlarınız için Biga, Gelibolu, Ezine ve tüm çevre ilçelerde hizmet veriyoruz.', 1),
  (2, 2, 'İşletmem için nasıl bir web sitesi yaptırabilirim?', 'İşletmenizin ihtiyaçlarına özel, mobil cihazlarla tam uyumlu (responsive), hızlı açılan ve SEO altyapısı güçlü modern web siteleri geliştiriyoruz. Kurumsal tanıtım sitelerinden, gelişmiş listeleme altyapılarına kadar markanızı dijital dünyada en iyi şekilde temsil edecek, güncel yazılım teknolojileriyle desteklenen web tasarım çözümleri sunuyoruz.', 1),
  (3, 3, 'Gayrimenkul tanıtımı ve drone çekimi hizmetleriniz emlak satışlarını nasıl etkiler?', 'Profesyonel gayrimenkul çekimleri ve yüksek çözünürlüklü (4K) drone çekimleri, ilanlarınızın potansiyel alıcılar üzerinde çok daha etkileyici ve güven verici bir ilk izlenim bırakmasını sağlar. Çanakkale ve çevresindeki emlak projelerinizin, arazilerinizin ve villalarınızın havadan ve karadan profesyonel tanıtım videolarını hazırlayarak, satış sürecinizi hızlandırıyor ve portföyünüzün değerini ön plana çıkarıyoruz.', 1),
  (4, 4, 'Sadece Çanakkale merkeze mi hizmet veriyorsunuz, çevre ilçelerdeki projelere de geliyor musunuz?', 'Hizmet ağımız Çanakkale merkez ile sınırlı değildir. İl sınırı içerisindeki tüm çevre ilçelere (Biga, Çan, Gelibolu, Ayvacık, Bayramiç vb.) web tasarım, sosyal medya danışmanlığı ve özellikle sahada fiziki çalışma gerektiren drone ile gayrimenkul ve mekan çekimi hizmetlerimizi kesintisiz olarak ulaştırıyoruz.', 1),
  (5, 5, 'Emlak ofisleri ve gayrimenkul danışmanları için özel dijital pazarlama çalışmalarınız var mı?', 'Evet, özellikle gayrimenkul sektörünün dinamiklerine uygun özelleştirilmiş çözümlerimiz bulunmaktadır. Gayrimenkul portföylerinin drone ile detaylı görüntülenmesi, emlak ilanlarının sosyal medyada doğru alıcı kitlesine sponsorlu reklamlarla ulaştırılması ve emlak ofisine özel, hızlı çalışan web sitelerinin kurulumunu entegre bir şekilde sunuyoruz.', 1),
  (6, 6, 'Dijital pazarlama ve çekim hizmetlerinizin fiyatları nasıl belirleniyor?', 'Fiyatlandırmamız; markanızın hedeflerine, projenin kapsamına ve tercih ettiğiniz hizmet paketlerine (örneğin sadece sosyal medya yönetimi veya web sitesi + drone çekimi entegre paketi) göre değişiklik göstermektedir. İşletmenize en uygun dijital çözümü belirlemek ve bütçe dostu bir teklif sunmak için bizimle iletişime geçerek ücretsiz bir ön görüşme planlayabilirsiniz.', 1),
  (7, 7, 'Web sitemin Çanakkale bölgesel aramalarında (Google) üst sıralarda çıkması için çalışmalar yapıyor musunuz?', 'Kesinlikle. Geliştirdiğimiz tüm web sitelerinde temel SEO (Arama Motoru Optimizasyonu) kurallarını titizlikle uyguluyoruz. Çanakkale''deki potansiyel müşterileriniz yerel aramalar yaptığında (örneğin; "Çanakkale inşaat firması", "Çanakkale emlak" veya "Çanakkale butik otel") web sitenizin Google''da organik olarak üst sıralarda yer alması için gerekli teknik altyapıyı, hız optimizasyonunu ve içerik düzenlemelerini sağlıyoruz.', 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), question = VALUES(question), answer = VALUES(answer), is_active = VALUES(is_active);

INSERT INTO reference_items (id, sort_order, client, sector, quote, rating, is_active) VALUES
  (1, 1, 'Gayrimenkul Danışmanlığı', 'Emlak & Gayrimenkul', 'Villa ve arsa tanıtım çekimlerimizde Limia Dijital ekibi hem hızlı hem de çok profesyonel bir süreç yönetti. Sosyal medya dönüşümlerimiz belirgin şekilde arttı.', 5, 1),
  (2, 2, 'Yerel İşletme', 'Hizmet Sektörü', 'Marka kimliğimizden sosyal medya yönetimine kadar tüm dijital süreci tek elden çözdüler. İletişim dili ve görsel kalite tam istediğimiz seviyede.', 5, 1),
  (3, 3, 'İnşaat & Proje Geliştirme', 'İnşaat', 'Proje tanıtım filmleri ve drone çekimleri sayesinde satış süreçlerimizde müşterilere çok daha güçlü bir ilk izlenim sunabiliyoruz.', 5, 1),
  (4, 4, 'Kişisel Marka', 'Bireysel Danışmanlık', 'Portföy çekimleri, web sitesi ve sosyal medya içerikleriyle dijitalde çok daha güvenilir bir algı oluşturduk. Süreç boyunca her adımda yanımızdalar.', 5, 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), client = VALUES(client), sector = VALUES(sector), quote = VALUES(quote), rating = VALUES(rating), is_active = VALUES(is_active);

INSERT INTO partner_sectors (id, sort_order, label, is_active) VALUES
  (1, 1, 'Gayrimenkul Markaları', 1),
  (2, 2, 'İnşaat Projeleri', 1),
  (3, 3, 'Yerel İşletmeler', 1),
  (4, 4, 'Turizm ve Konaklama', 1),
  (5, 5, 'Kurumsal Markalar', 1),
  (6, 6, 'Kişisel Markalar', 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), label = VALUES(label), is_active = VALUES(is_active);

INSERT INTO gallery_items (id, sort_order, title, category, image_url, image_public_id, is_active) VALUES
  (1, 1, 'Villa Çekimi', 'Gayrimenkul Prodüksiyon', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (2, 2, 'Kurumsal Tanıtım', 'Video Prodüksiyon', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (3, 3, 'Sosyal Medya Kreatif', 'İçerik Üretimi', 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (4, 4, 'Ürün Fotoğrafçılığı', 'Stüdyo Çekimi', 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80', NULL, 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), title = VALUES(title), category = VALUES(category), image_url = VALUES(image_url), is_active = VALUES(is_active);

INSERT INTO hero_slides (id, sort_order, image_url, image_public_id, image_alt, title, subtitle, description, is_active) VALUES
  (1, 1, 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1800&q=85', NULL, 'Çanakkale sosyal medya ajansı Reels ve içerik çekimi', 'Sosyal Medya ve İçerik Üretimi', 'Dijital görünürlüğünüzü artırın', 'Kreatif içerikler, reels planları ve marka diliyle hedef kitlenizin dikkatini düzenli olarak yakalıyoruz.', 1),
  (2, 2, 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80', NULL, 'Çanakkale sosyal medya ajansı reklam performans analiz ekranı', 'Performans Odaklı Dijital Pazarlama', 'Veriyle büyüyen kampanyalar', 'Reklam, optimizasyon ve dönüşüm odaklı stratejilerle marka yatırımlarınızı daha ölçülebilir hale getiriyoruz.', 1),
  (3, 3, 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80', NULL, 'Prodüksiyon ve ekip çalışması', 'Prodüksiyon ve Marka Hikayesi', 'Etkileyici görsel anlatım', 'Fotoğraf, video ve kurgu süreçlerini profesyonel ekip akışıyla yönetip güçlü bir marka algısı oluşturuyoruz.', 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), image_alt = VALUES(image_alt), title = VALUES(title), subtitle = VALUES(subtitle), description = VALUES(description), is_active = VALUES(is_active);

INSERT INTO section_content (section_key, eyebrow, heading, description) VALUES
  ('faq', 'SSS', 'Çanakkale Sosyal Medya Ajansı SSS', 'Çanakkale sosyal medya ajansı, Instagram, web tasarımı, gayrimenkul tanıtımı ve drone çekimi hizmetlerimizle ilgili en çok merak edilen soruların yanıtlarını aşağıda bulabilirsiniz.'),
  ('references', 'Referanslar', 'Birlikte Çalıştığımız Markaların Deneyimleri', 'Çanakkale ve çevresinde farklı sektörlerde yürüttüğümüz dijital ve prodüksiyon projelerinden geri bildirimler.'),
  ('gallery', 'Galeri', 'Prodüksiyon ve Dijital Çalışmalarımızdan Seçilmiş Kareler', 'Gayrimenkul, marka tanıtımı, sosyal medya ve kurumsal prodüksiyon projelerimizden öne çıkan görselleri inceleyin.'),
  ('about', 'Hakkımızda', 'Çanakkale Sosyal Medya Ajansı ile Markalara Yaratıcı Dijital Güç Katıyoruz', 'Çanakkale sosyal medya ajansı olarak sosyal medya, prodüksiyon ve dijital pazarlama süreçlerinde markanızın görünürlüğünü ve güven algısını birlikte güçlendiriyoruz.')
ON DUPLICATE KEY UPDATE eyebrow = VALUES(eyebrow), heading = VALUES(heading), description = VALUES(description);
