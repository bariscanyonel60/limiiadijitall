INSERT INTO site_settings (setting_key, setting_value) VALUES
  ('phone', '+90 542 640 06 03'),
  ('whatsapp_url', 'https://wa.me/905426400603'),
  ('email', 'destek@limiadijital.com'),
  ('instagram_url', 'https://www.instagram.com/limiadijital?igsh=eXhqcWJ5cnJhaTFy'),
  ('location', 'Türkiye / Çanakkale'),
  ('media_label', 'BARIŞ CAN YÖNEL'),
  ('media_url', 'https://bariscanyonel.com')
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
  'Çanakkale Dijital Pazarlama Ajansı',
  'Dijitalde Görünür Olun,',
  'Değerinizi Yansıtın.',
  'Limia Dijital; Çanakkale Sosyal Medya Yönetimi, Çanakkale Gayrimenkul Pazarlama, video prodüksiyon ve yaratıcı içeriklerle markanızın her temas noktasında güçlü bir algı inşa eder.',
  'Hizmetlerimiz',
  '#hizmetlerimiz',
  'Projeleri İncele',
  '#projeler',
  'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2400&q=85',
  NULL,
  'Profesyonel prodüksiyon kamerası ve set ışıkları'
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
  (1, 1, 'Limia Dijital, Çanakkale''de yeni nesil tanıtım, reklam ve dijital pazarlama anlayışıyla markaların dijital dünyada daha güçlü görünmesini sağlayan yaratıcı bir dijital ajanstır.', 1),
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

INSERT INTO projects (id, sort_order, title, category, image_url, image_public_id, is_active) VALUES
  (1, 1, 'Villa Tanıtım Filmi', 'Gayrimenkul Tanıtım Filmi', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (2, 2, 'Sosyal Medya Yönetimi', 'Çanakkale Emlak Sosyal Medya', 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (3, 3, 'Drone Çekimi', 'Çanakkale Drone Çekimi', 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (4, 4, 'İşletme Tanıtım Filmi', 'Çanakkale Video Çekimi', 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80', NULL, 1),
  (5, 5, 'Arsa Tanıtım Çekimi', 'Çanakkale Gayrimenkul Pazarlama', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80', NULL, 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), title = VALUES(title), category = VALUES(category), is_active = VALUES(is_active);

INSERT INTO blog_posts (id, sort_order, tag, title, excerpt, read_time, published_year, is_active) VALUES
  (1, 1, 'Sosyal Medya', 'Çanakkale Sosyal Medya Yönetimi ile Yerel Markalar Nasıl Büyür?', 'Çanakkale Emlak Sosyal Medya stratejileriyle emlak ofisleri, inşaat firmaları ve yerel işletmeler için güven veren içerik planları oluşturuyoruz.', '4 dk okuma', '2026', 1),
  (2, 2, 'Dijital Strateji', 'Çanakkale Dijital Pazarlama Ajansı Seçerken Nelere Bakılmalı?', 'Google reklamları, kreatif içerik ve dönüşüm odaklı kampanya yapısını tek merkezden yöneten bir ajansla dijital yatırımınız daha ölçülebilir hale gelir.', '5 dk okuma', '2026', 1),
  (3, 3, 'Prodüksiyon', 'Çanakkale Profesyonel Fotoğrafçı ve Çanakkale Video Çekimi Rehberi', 'Kurumsal tanıtım, villa çekimi, ürün fotoğrafı ve Gayrimenkul Tanıtım Filmi projelerinde doğru çekim planı marka algısını doğrudan güçlendirir.', '6 dk okuma', '2026', 1),
  (4, 4, 'Gayrimenkul', 'Çanakkale Gayrimenkul Pazarlama ve Çanakkale Drone Çekimi', 'Arsa, tarla, villa ve konut projelerinde havadan görüntüleme; lokasyon, çevre ve yatırım değerini alıcıya daha hızlı anlatır.', '4 dk okuma', '2026', 1)
ON DUPLICATE KEY UPDATE sort_order = VALUES(sort_order), tag = VALUES(tag), title = VALUES(title), excerpt = VALUES(excerpt), read_time = VALUES(read_time), published_year = VALUES(published_year), is_active = VALUES(is_active);
