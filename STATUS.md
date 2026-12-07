# Proje durumu

## Aşama 7 — Özgün kara delik girişi

**Durum: Ana sayfaya prototip eklendi; kullanıcı görsel değerlendirmesi bekleniyor.** M87*/Sgr A* referansları kaldırıldı. Giriş, dış varlık veya bağımlılık kullanmadan SVG/CSS ile çizilen özgün bir kara delik sahnesi gösteriyor. Birikim diski, ışık halkası ve az sayıda yıldız hafifçe hareket ediyor; `prefers-reduced-motion` açıkken duruyor. Kütüphaneye giriş/atlama bağlantıları hemen kullanılabiliyor. Görsel sanatsal temsil olarak etiketlendi, fiziksel simülasyon iddiası taşımıyor.

## Aşama 6 — GitHub Pages ve yerel okuma verileri

**Durum: Yayında.** Site, kullanıcının açık onayıyla public yapılan `dogadestici/mathematica-physica` deposundan GitHub Actions ile yayımlanıyor: [dogadestici.github.io/mathematica-physica](https://dogadestici.github.io/mathematica-physica/).

- GitHub Pages dağıtımı `/mathematica-physica/` alt yolunu kullanır. Kaynak depo da public olduğundan içerik ve repository belgeleri anonim ziyaretçilere açıktır.
- Daha önce geliştirilen Cloudflare Access Worker'ı ve özel erişim planı GitHub Pages yayınının parçası değildir. Pages şu an public statik yayındır.
- İlerleme, yer imleri, okuma konumu ve notlar ziyaretçinin tarayıcısında kalır; site bunları sunucuya göndermez ve cihazlar arasında eşitlemez.
- Konu/lab indirmeleri ham Markdown yerine yayıma uygun statik çıktıyla korunur.

## Aşama 5 — Kişisel çalışma araçları

**Durum: Uygulandı; derleme, statik çıktı ve temel tarayıcı etkileşimi doğrulaması başarılı.** 100 konu ve 10 laboratuvar sayfasına tarayıcı içi ilerleme, sayfa/bölüm yer imleri, okuma konumu, not ve metin işaretleme araçları eklendi. `/workspace/` ve `/en/workspace/` sayfaları kayıtları, JSON yedeğini ve silme seçeneklerini gösteriyor.

- Veri `mathematica-physica-reading` adlı sürümlü IndexedDB veritabanında tutulur. Hiçbir kişisel kayıt siteye, Git'e veya üçüncü tarafa gönderilmez; cihazlar arası otomatik eşitleme yoktur.
- İlerleme elle seçilir; ziyaret sayfayı tamamlandı işaretlemez. Son okuma konumu sayfa, başlık ve kaydırma yeri içerir.
- Metin işaretlemeleri kararlı konu/lab kimliğine, başlık kimliğine ve alıntı çevresine bağlanır. Eşsiz bağlam eşleşmesi yoksa eski/eşleşmeyen uyarısı gösterilir; başka metne otomatik işaretleme yapılmaz.
- Çalışma alanı JSON dışa aktarma, şema doğrulamalı birleştirerek içe aktarma, geçmişi temizleme ve kişisel çalışma verisini bu tarayıcıdan silme seçenekleri sunar.
- Kütüphane dizinindeki “Kaldığın yerden devam et” bağlantısı son okuma rotasına/bölümüne götürür. Ana sayfa iki dilde çalışma alanına bağlantı verir.
- İndirilen Markdown dosyaları kişisel araç yer tutucularını içermez.
- Plan ve tasarım: `docs/superpowers/plans/2026-12-06-personal-reading-tools.md`, `docs/superpowers/specs/2026-12-06-personal-reading-tools-design.md`. Tasarım için teknik gözden geçirme önemli bir açık bulmadı.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm check` — başarılı; 0 hata, 0 uyarı, 0 ipucu.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH CI=true pnpm validate:curriculum` ve `pnpm validate:stage4` — ikisi de başarılı; önceki müfredat/kaynak işlevleri sağlam.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm build` — başarılı; 256 HTML sayfası ve iki dilde Pagefind indeksi. Var olan `/404` çakışması ve `site` tanımlı olmadığı için sitemap atlama uyarıları sürüyor.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH CI=true pnpm validate:stage5` — başarılı; 100 konu, 10 laboratuvar, iki çalışma alanı rotası ve tüm 110 Markdown çıktısı denetlendi.
- `git diff --check` — başarılı; boşluk/patch hatası yok.
- `http://127.0.0.1:4321/` yerel önizlemesinde sayfa ziyaretinin `tamamlandı` yapmadığı, elle durum seçimi, sayfa/bölüm yer imi, not ve işaretlemenin yenileme sonrasında korunması, ayrıca aynı kayıtların EN rotasında açılması kontrol edildi.
- JSON içe/dışa aktarma tıklaması ve değiştirilmiş başlıkta eski işaret uyarısı bu tarayıcı oturumunda ayrıca denenmedi. Gerçek Safari/iPad ve cihazlar arası eşitleme de bu aşamada test edilmedi.
- Kullanıcının “Hayır, bırak” yanıtı üzerine yalnızca önizleme tarayıcısında oluşturulan 6 A.07 doğrulama kaydı (tamamlandı durumu, iki yer imi, geçici not, işaretleme, geçmiş) bırakıldı. Bunlar kaynak dosyalara veya Git'e yazılmadı.

## Aşama 2 — Ana sayfa, kütüphane ve okuma arayüzü

**Durum: Uygulandı; görsel kullanıcı değerlendirmesi ve tarayıcıdaki etkileşim denemesi bekliyor.** Ana sayfa ile kütüphane TR/EN olarak oluşturuldu. Kütüphane 0–L gruplarını kart kullanmadan açılır metin listesi şeklinde sunuyor. Beş tema, Georgia tabanlı serif gövde yazısı ve tercihleri saklanan odak modu eklendi. Test sayfaları gezinme menüsünden çıkarıldı.

### Aşama 2 denetimleri

- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm check` — başarılı; 0 hata, 0 uyarı, 0 ipucu.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm build` — başarılı; 10 sayfa ve Pagefind dizini üretildi. `/404` çakışması ve `site` değeri olmadan sitemap atlama uyarıları devam ediyor.
- Statik HTML denetimi: Türkçe ve İngilizce ana/kütüphane sayfaları var; iki kütüphane sayfasında 13 açılır grup ve her iki dilde beş tema seçeneği üretilmiş. Menü işaretlemesinde test sayfası bağlantısı bulunmuyor.
- Grup verisi denetimi: `0, A–L` kodları ve kayıtlı sayılar toplam 100.
- Tarayıcıda önizleme açılamadı: mevcut Astro preview başka bir ortamın sahip olduğu 4321 sürecini gösterdi ve bu süreçten erişim vermedi; yeni yerel port açma da ortam izni tarafından engellendi. Dolayısıyla tema/odak düğmelerinin gerçek tarayıcı etkileşim testi ve görsel kullanıcı değerlendirmesi yapılmadı.

### Aşama 2 çıktıları

- TR: `/` ve `/library/`; EN: `/en/` ve `/en/library/`.
- Tema seçimi: doğal beyaz, sıcak, soğuk, tam siyah ve mat karanlık.
- Odak modu sol menüyü ve sayfa içindekiler alanını gizler; seçim sayfalar arasında hatırlanır.
- Bu aşamada ders kayıtları ve konu sayfaları henüz yer almıyordu; Aşama 3'te 100 konu iskeleti eklendi.

## Aşama 3 — Akademik iskelet

**Durum: Uygulandı; akademik içerik üretimine hazır bir iskelet olarak kaydedildi.** Şartnamedeki 100 ana konu ayrı Markdown rotalarında, 10 araştırma laboratuvarı ayrı rotalarda oluşturuldu. Konu sayfalarında kaynak belgedeki kapsam metni, ortak bölüm başlıkları, önerilen ön koşullar ve ilgili konu bağlantıları bulunuyor. Tüm sayfalar açıkça `skeleton` durumunda; tam ders metni, kaynakça veya doğrulanmış sonuç izlenimi vermiyor.

### Aşama 3 çıktıları ve denetimleri

- Kütüphane dizini artık içerik koleksiyonundan besleniyor; 13 grup altında konu başlıkları ve iskelet durumu listeleniyor. TR ve EN kütüphane rotalarında tüm 100 bağlantı üretiliyor. EN akademik sayfaları Starlight fallback ile Türkçe gövdeyi açıkça bildiriyor.
- Ön koşullar öneri olarak eşleştirildi; katı okuma sırası olarak sunulmuyor. Kapsam metinlerindeki konu kodları ilişkili bağlantılara dönüştürüldü.
- 10 laboratuvar kaydına beklenen çıktı, ilgili konu bağlantıları, hesap/çapraz kontrol planı ve henüz yapılmamış kaynak doğrulaması notu eklendi.
- Beş katalog sayfası: 15 matematiksel araç, 20 integrallenebilir sistem genişleme adı, 14 alternatif kütleçekim teorisi, 31 uzayzaman ve 15 sözlük terimi. Katalog bilgi alanları doldurulacak şablon olarak gösteriliyor; araştırılmış veri eklenmedi.
- `/reading-paths/` sayfası, şartnamedeki genel okuma sırası ile dört araştırma rotasını bağlantılı ve öneri niteliğinde sunuyor.
- `CI=true pnpm validate:curriculum` — başarılı; 100 konu, 10 laboratuvar, 5 katalog, doğru grup dağılımı ve çözümlenen iç bağlantılar.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm check` — başarılı; 0 hata, 0 uyarı, 0 ipucu.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm build` — başarılı; 246 sayfa ve Pagefind dizini. Önceki `/404` rota çakışması ve `site` ayarı olmadan sitemap atlama uyarıları sürüyor.
- Derlenmiş kütüphane sayfalarında 13 grup ve 100 konu bağlantısı, EN kütüphane fallback rotasında 100 konu bağlantısı statik olarak doğrulandı.

### Aşama 3 sınırı

Bu çıktı müfredat planıdır; 100 konu veya 10 laboratuvarın akademik anlatımı, kaynak araştırması ve bağımsız doğrulaması yapılmadı. Bu işler sonraki içerik aşamalarında tek tek ele alınacak.

## Aşama 4 — Okuma ve kaynak işlevleri

**Durum: Uygulandı; kaynaklı örnek kayıtlar kısmi kapsam olarak etiketlendi.** Pagefind aramasına gerekli İngilizce/Türkçe terim eşleri eklendi. Her konu ve laboratuvar sayfasından temiz Markdown dosyası indirilebilir. Kaynak, kronoloji, araştırmacı ve kavram kayıtları kararlı kimliklerle birbirine bağlandı.

### Aşama 4 çıktıları ve denetimleri

- Ana sayfadan erişilen `/research/` dizini; `/sources/`, `/timeline/`, `/people/` ve `/catalogs/glossary/` rotaları.
- 100 konu ve 10 laboratuvar için toplam 110 Markdown indirme rotası ve statik sitede de çalışan aynı-kökenli `download` bağlantısı. Kalıcı `0.01` kimliği dışa aktarılan ön bilgide korunur; URL güvenli `0-01` slug'ı kullanır. Dış kaynaklar dış bağlantı, site içi sayfa bağlantıları rota metni olarak korunur.
- Beş kaynak kaydı, üç tarihsel araştırmacı, üç kaynaklı zaman çizelgesi olayı ve 19 kavram/terim kaydı. Kaynak-konu, kişi-konu ve kavram-konu bağlantıları iki yönde doğrulanıyor.
- Kronoloji kişi ve konu seçicileriyle filtrelenebilir; JavaScript olmadan varsayılan tüm olaylar görünür kalır.
- Arama eşleri F.01 için `Killing`/`Killing vector`, G.03 için `anisotropy`/`anizotropi`; üretilen Pagefind parçalarında yer alıyor.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm check` — başarılı; 0 hata, 0 uyarı, 0 ipucu.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH CI=true pnpm validate:stage4` — başarılı; 100 konu, 10 laboratuvar, 5 kaynak, 3 kişi, 3 olay, 19 kavram; karşılıklı bağlantılar ve slug çakışmaları denetlendi.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH CI=true pnpm validate:curriculum` — başarılı; 100 konu, 10 laboratuvar, 5 katalog ve yerel Markdown rotaları.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm build` — başarılı; 254 HTML sayfası ve Türkçe/İngilizce Pagefind indeksleri üretildi. Derleme öncesinde var olan `/404` rota çakışması ve `site` değeri olmadan sitemap atlama uyarıları sürüyor.
- Üretilen 110 indirme dosyası, örnek `0.01` çıktısı, araştırma dizinlerinin statik rotaları, aynı-kökenli `download` işaretlemesi ve arama terimlerinin Pagefind parçalarına girdiği denetlendi. Gerçek tarayıcı arama etkileşimi bu ortamda ayrıca denenmedi; Starlight geliştirme sunucusu aramayı kapatır, aramayı `pnpm build` ardından `pnpm preview` ile denemek gerekir.

### Aşama 4 sınırı

Kişi, kronoloji ve kaynak dizinleri seçilmiş tarihsel bir örnek kümesidir; 100 konunun tam kaynakçası veya 0.01'in tamamlanmış bilim tarihi anlatısı değildir. Terim tanımları da araştırma aşamasındadır. Markdown indirme yerel prototip işlevi olarak çalışır; Aşama 6 kimlik doğrulaması/özel yayın henüz kurulmadığı için üretim gizliliği veya yetkisiz indirmeye karşı koruma iddiası yoktur.

## Aşama 1 — Yerel temel altyapı

**Durum: Tamamlandı, 6 Aralık 2026.** Proje ayrı bir `mathematica-physica` dizininde ve yerel Git deposunda kuruldu. Ana şartname `PROJECT.md` olarak kopyalandı. README, karar günlüğü, değişiklik günlüğü ve bu durum kaydı eklendi.

## Kurulan altyapı

- Astro 7.4.14, Starlight 0.43.2, TypeScript 6.0.3 ve `@astrojs/check` 0.9.12.
- Markdown ve MDX içerik desteği. Matematik için Unified, `remark-math`, `rehype-katex` ve KaTeX 0.19.1 kullanılıyor.
- Starlight'ta Türkçe kök dil ve İngilizce ek dil. Arayüz metinleri için TypeScript veri yapısı ve Starlight i18n koleksiyonu hazır. Tam çeviri henüz yapılmadı.
- Test sayfaları satır içi ifade, blok denklem, çok satırlı hizalama, tensör indisleri, Türkçe karakterler ve kaynak bağlantısı içeriyor.
- MDX test sayfasındaki indirme bağlantısı `public/markdown-example.md` dosyasına gidiyor.
- Starlight araması Pagefind ile derleniyor.

## Denetimler

- `CI=true XDG_CACHE_HOME=/private/tmp/mathematica-pnpm-cache pnpm install --no-frozen-lockfile --store-dir=/private/tmp/mathematica-pnpm-store` — başarılı; paketler kuruldu ve lockfile güncellendi.
- `CI=true XDG_CACHE_HOME=/private/tmp/mathematica-pnpm-cache pnpm install --frozen-lockfile --offline --store-dir=/private/tmp/mathematica-pnpm-store` — başarılı; lockfile ile kurulum tutarlı.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm check` — başarılı; 0 hata, 0 uyarı, 0 ipucu.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm build` — başarılı; 8 sayfa ve Pagefind arama dizini üretildi.
- Üretilen HTML'de Markdown ve MDX için hem satır içi hem blok KaTeX çıktısı doğrulandı. İngilizce rotalar ve indirilebilir Markdown hedefi bulundu.
- `PATH=/private/tmp/node-v24.22.3-darwin-arm64/bin:$PATH ASTRO_TELEMETRY_DISABLED=1 CI=true pnpm astro preview --host 127.0.0.1 --port 4321` — yerel önizleme başlatıldı. Ana sayfa, Markdown/MDX deneme sayfaları, İngilizce test rotası ve Markdown dosyası `http://127.0.0.1:4321` üzerinde HTTP 200 döndürdü.

## Ortam notu ve kalan uyarılar

- Araç ortamında `npm` komutu yoktu; pnpm 11.25.0 kullanıldı. Araç tarafından sunulan Node.js 24.22.3, macOS imza denetimi nedeniyle npm'den gelen native Rolldown modülünü yükleyemedi. Doğrulama aynı Node.js sürümünün resmi macOS arm64 paketinden çıkarılan çalıştırıcıyla yapıldı ve SHA-256 toplamı resmi checksum dosyasıyla eşleşti. Bu geçici çalıştırıcı proje dosyalarına eklenmedi. Normal kullanımda Node.js 22.23.4 veya üzeri bir kurulum gereklidir.
- Derlemedeki `/404` rota çakışması uyarısına rağmen özel 404 içeriği `/404.html` çıktısında üretiliyor.
- Alan adı/site URL'si henüz seçilmediği için Astro sitemap entegrasyonu sitemap üretimini atlıyor. Alan adı kararı geldiğinde `astro.config.mjs` içindeki `site` değeri eklenmeli.
- Yerel preview işlemi bu oturumda başlatıldı. Terminalden yeniden başlatmak için `pnpm preview` kullanın.

## Sonraki aşama

Aşama 6'nın kalan işi özel site yayını için sağlayıcı ve hedef repository'yi netleştirmek, kullanıcının kendi GitHub hesabıyla yetkilendirmek ve yayın sonrası anonim erişim/offline temizleme denetimlerini tamamlamak. Aşama 2 için görsel düzeltmeler kullanıcı değerlendirmesiyle ayrıca ele alınabilir.

## Aşama 8 — 0.03 pilot yazımı

**Durum: Devam ediyor, 6 Aralık 2026.** Kullanıcı 0.03 için `docs/0-03-notasyon-pilot-plani.md` içindeki ayrıntılı planı onayladı. 0.03 kaydı `draft` durumuna geçirildi; okuma rehberi, notasyon ihtiyacı, indisler, Einstein toplamı, serbest/kukla indisler, metrik ve Minkowski örneği yazıldı. Eğrilik, diferansiyel formlar, birimler ve diğer planlı bölümler bekliyor. Carroll §1'deki imza ve toplam kuralı ile karşılaştırma ve iki sayısal örnek için hesap kontrolü ilgili sayfada ayrı kaydedildi; bağımsız kapsamlı bilimsel inceleme henüz yapılmadı.

- `node scripts/validate-curriculum.mjs` — başarılı: 100 konu, 10 laboratuvar ve 5 katalog. Konular için `skeleton`, `draft`, `ready` durumları kabul ediliyor; laboratuvar ve katalog denetimleri değiştirilmedi.
- `node scripts/validate-stage4.mjs` — başarılı: 100 konu, 10 laboratuvar ve kaynak/katalog ilişkileri.
- Sayısal çarpım ve Minkowski normu Node ile kontrol edildi: sırasıyla 11 ve −3.
- `MP_GITHUB_PAGES=1 …/node node_modules/astro/bin/astro.mjs build` — başarılı: 256 sayfa; 0.03 HTML çıktısı üretildi. Gerçek tarayıcı ve Markdown indirme bağlantısı bu oturumda ayrıca denenmedi.

### 0.03 — Tamamlanan not ve kontrol, 6 Aralık 2026

0.03 notu çerçeveler, simetrizasyon, yönelim ve Hodge yıldızı, eğrilik işareti, birim ve boyut analizi, asimptotik gösterim ve araştırmacı kontrolü ile tamamlandı; kullanıcı isteği doğrultusunda içerik durumu `ready` olarak güncellendi. Kaynakça ve kaynak/matematik kontrol kapsamları sayfanın sonunda belirtilmiştir. Carroll §1 ve §3, Andriot Ek A.1 ve CODATA 2022 tablosu ilgili tanım ve değerlerle karşılaştırıldı. Kontroller aynı çalışma oturumunda yapıldı; bağımsız uzman hakemliği yapılmadı.

- `node scripts/validate-curriculum.mjs` ve `node scripts/validate-stage4.mjs` — başarılı.
- Sayısal örnekler, Hodge işareti ve boyut üsleri Node ile kontrol edildi — başarılı.
- `MP_GITHUB_PAGES=1 …/node node_modules/astro/bin/astro.mjs build` — başarılı, 256 sayfa. 0.03 çıktısında denklem numaraları, kaynakça ve KaTeX HTML'i bulundu; `katex-error` bulunmadı. Gerçek tarayıcı ve yayın sonrası bağlantı kontrolleri bu aşamada yapılmadı.

## Okuma arayüzü — 6 Aralık 2026

Konu ve laboratuvar başlıklarında görünen kodlar kaldırıldı, rotalar ve kayıt kimlikleri korundu. Sol menü anlamlı grup adlarıyla yeniden düzenlendi; masaüstünde menüyü açıp kapatan düğme, mobilde mevcut menü denetimi kullanılır. Dil seçici geçici olarak gizlendi, İngilizce rotalar silinmedi. Metin seçiminin yanında işaretleme düğmesi açılır; mevcut işaretleme deposu kullanılır. Başlık rengi griye ve metin fontu Palatino ailesine ayarlandı.

Doğrulama: müfredat, aşama 4 ve aşama 5 doğrulayıcıları, 15 aşama 6 testi ve GitHub Pages derlemesi başarılı. Yerel tarayıcıda masaüstü menüsü açılıp kapatıldı, seçimden işaretleme ekleme ve silme denendi; 390 piksel mobil yerleşim görsel kontrol edildi. Fiziksel cihazda dokunmatik seçim ayrıca denenmedi. Değişiklikler canlıya gönderilmedi.

## A.08 içeriği ve yazı ölçüsü — 7 Aralık 2026

A.08 “Geometrik indirgeme ve momentum map” `ready` durumunda tamamlandı. Metin; momentum haritası ve eşdeğişimlilik, Marsden–Weinstein koşulları, açısal momentumla merkezî kuvvet indirgemesi, Poisson indirgemesi, tekil bölüm uzayları ve geodezik simetriler konularını içeriyor. Yedi bibliyografik kayıt ve üç kavram kaynak dizinine bağlandı; iddia/konum notu `docs/a-08-kaynak-arastirmasi.md` içinde.

Akademik gövde yazısı masaüstünde 1.2rem, 36rem altındaki ekranda 1.15rem; satır yüksekliği 1.8. GitHub Pages'e gönderilmedi.

## B.01 ve B.02 içerikleri — 7 Aralık 2026

B.01 “Hamilton–Jacobi teorisi” ile B.02 “İntegrallenebilirlik nedir?” iskeletten çıkarılıp yayıma hazır konu metinleri olarak düzenlendi. B.01; kanonik dönüşümden Hamilton–Jacobi denkleminin türetimini, tam integralin rank koşulunu, serbest parçacık ve harmonik osilatör çözümlerini, Kepler problemindeki değişkenlerine ayırmayı ve yerel/geometrik sınırları içeriyor. B.02; bağımsız ilk integral ile involüsyon koşullarını, Liouville tanımını, Liouville–Arnold teoreminin düzenli/bağlı/kompakt seviye varsayımlarını, eylem-açı hareketini ve iki osilatör örneğini açıklıyor.

Altı bibliyografik kayıt iki konuya bağlandı; Hamilton–Jacobi denklemi, tam integral, Liouville integrallenebilirliği ve Poisson involüsyonu kavramları tanımlandı. Kaynakların ve matematiksel türetimlerin konum notu [docs/b-01-b-02-kaynak-arastirmasi.md](docs/b-01-b-02-kaynak-arastirmasi.md) dosyasına eklendi.

İki sayfa yerel Astro önizlemesinde açılarak içerik ve kaynakça bağlantıları kontrol edildi. `pnpm validate:curriculum`, `pnpm validate:stage4`, `pnpm check` ve `pnpm build` başarılı; derlemede 256 HTML sayfası üretildi. Astro denetimi sıfır hata ve sıfır uyarı verdi; `scripts/prepare-github-pages.mjs:27` satırında kullanılmayan parametre için bir ipucu kaldı. Derleme, projedeki `/404` rota çakışması ve Astro `site` ayarı olmadığından sitemap'in atlanması uyarılarını verdi. Henüz GitHub Pages'e gönderilmedi.

## Temel tanımlar — 7 Aralık 2026

0.03 ile A.01–A.08 ve B.01–B.02 sayfalarında, okurun terimle ilk karşılaştığı yerde açık tanım satırları eklendi veya netleştirildi. Kapsam; indis ve metrikten kısıt/konfigürasyon uzayına, fonksiyonel ve durağan eylemden faz uzayı ve Hamiltonyene, Poisson parantezi ve simplektik manifolddan Noether simetrisi, momentum haritası, simplektik/Hamiltonyen grup etkisi ve indirgenmiş faz uzayına; oradan Hamilton–Jacobi denklemi ve Liouville integrallenebilirliğine uzanıyor. Düzenlilik, kompaktlık ve işaret konvansiyonları ilgili tanımların yanında açıkça tutuldu.

Tanım ve kaynak konumlarının denetimi [docs/temel-kavramlar-kaynak-arastirmasi.md](docs/temel-kavramlar-kaynak-arastirmasi.md) içinde kaydedildi. Kaynaklar ücretsiz açık ders notları ve açık erişimli birincil çalışmalardır.

- `git diff --check` — başarılı.
- `node scripts/validate-curriculum.mjs` — başarılı: 100 konu, 10 laboratuvar ve 5 katalog.
- `node scripts/validate-stage4.mjs` — başarılı: 100 konu, 10 laboratuvar, 18 kaynak, 3 kişi, 3 zaman çizelgesi olayı ve 24 kavram.
- `pnpm check` — 0 hata, 0 uyarı; `scripts/prepare-github-pages.mjs:27` için mevcut bir kullanılmayan-parametre ipucu.
- `pnpm build` — başarılı: 256 sayfa. Var olan `/404` rota çakışması ve Astro `site` ayarı olmadığı için sitemap'in atlanması uyarıları sürüyor.
