# Değişiklik günlüğü

## 2026-12-07

- B.01 Hamilton–Jacobi teorisi ve B.02 İntegrallenebilirlik nedir? iskeletten kaynaklı konu metinlerine dönüştürüldü; serbest parçacık, harmonik osilatör ve düzenli kompakt torus örnekleri eklendi.
- Hamilton, Liouville, MIT Press açık ders kitabı ve Cambridge ders notlarıyla altı kaynak kaydı; dört tanımlı kavram B.01/B.02 sayfalarına bağlandı.
- Bilimsel kaynak ve türetim kontrolleri docs/b-01-b-02-kaynak-arastirmasi.md dosyasında kaydedildi.
- A.08 geometrik indirgeme sayfası iskeletten kaynaklı konu metnine dönüştürüldü; momentum haritası, Marsden–Weinstein indirgemesi, merkezî kuvvet örneği ve Poisson/singular indirgeme eklendi.
- Yedi bibliyografik kayıt ve üç kaynaklı kavram A.08 ile karşılıklı bağlandı; araştırma kaynak notu eklendi.
- Akademik metin boyutu masaüstünde 1.2rem, küçük ekranda 1.15rem olarak büyütüldü; satır aralığı 1.8 yapıldı.
- 0.03 ve A.01–A.08/B.01–B.02 arasındaki temel matematiksel ve fiziksel kavramlar ilk kullanıldıkları yerde açık “Tanım” satırlarıyla belirtildi; faz uzayı, simplektik manifold, Hamiltonyen etki, momentum haritası ve indirgenmiş faz uzayı gibi kavramların varsayımları netleştirildi.
- Tanım ve işaret konvansiyonu denetimi, ücretsiz birincil/açık ders kaynaklarının sayfa ve denklem konumlarıyla `docs/temel-kavramlar-kaynak-arastirmasi.md` dosyasına kaydedildi.

## 2026-12-06

- Aşama 7 prototipi: splash düzeninde, SVG/CSS ile çizilmiş özgün kara delik giriş sahnesi; atlanabilir gezinme, reduced-motion desteği ve sanatsal temsil notu eklendi.
- Aşama 6: Worker düzeyinde fail-closed Cloudflare Access kapısı ve kullanıcı seçimine bağlı çevrimdışı konu/laboratuvar sayfası cache'i eklendi; canlı hesap bağlantısı henüz yapılmadı.
- Astro + Starlight yerel iskeleti oluşturuldu.
- Markdown/MDX ve KaTeX gösterim hattı eklendi.
- Astro TypeScript denetimi eklendi.
- Türkçe kök dil ve İngilizce dil kaydı hazırlandı.
- Deneme sayfaları, Markdown indirme örneği ve proje durum belgeleri eklendi.
- Sade TR/EN ana sayfa ve 0–L konu gruplu kütüphane sayfası eklendi.
- Beş kalıcı okuma teması, serif gövde yazısı, responsive kurallar ve kalıcı odak modu eklendi.
- Teknik deneme sayfaları ana gezinme menüsünden gizlendi.
- Şartnameden 100 ayrı konu iskeleti ve 10 laboratuvar sayfası eklendi.
- Matematiksel araçlar, integrallenebilir sistemler, alternatif kütleçekim, uzayzaman ve sözlük katalogları ile okuma rotaları eklendi.
- Kütüphane listesi içerik koleksiyonundan üretilecek biçimde güncellendi; müfredat kimlik ve bağlantı doğrulayıcısı eklendi.
- Pagefind için Killing/anizotropi eş terimleri görünür kavram bağlantılarıyla eklendi.
- 100 konu ve 10 laboratuvar sayfası için Markdown indirme uçları oluşturuldu.
- Kaynak, bilim tarihi kronolojisi, tarihsel araştırmacılar ve kavram dizinleri ile iki yönlü topic bağlantıları eklendi; başlangıç kayıtları kısmi olarak etiketlendi.
- Kronolojiye araştırmacı/konu filtreleri, tüm indirme bağlantılarına statik siteyle uyumlu `download` özniteliği eklendi.
- İndirilen Markdown'da kaynaklar dış URL ile, site içi hedefler okunabilir rota metniyle korunuyor.
- Aşama 5: IndexedDB tabanlı yerel ilerleme, sayfa/bölüm yer imleri, son okuma geçmişi, notlar ve bağlam kontrollü metin işaretlemeleri eklendi.
- Aşama 5: TR/EN kişisel çalışma alanı, JSON yedekleme/birleştirerek geri yükleme, geçmiş/veri temizleme ve kütüphane devam bağlantısı eklendi.
- Aşama 5: 100 konu ve 10 laboratuvara kalıcı kimlik yer tutucuları eklendi; kişisel arayüz öğeleri dışa aktarılan Markdown'dan çıkarıldı.
- Aşama 5 için `pnpm validate:stage5` kaynak ve derlenmiş çıktıda konu/lab araç kimliklerini, iki çalışma alanı rotasını ve temiz Markdown indirmelerini denetliyor.
