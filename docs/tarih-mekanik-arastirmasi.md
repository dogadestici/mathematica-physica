# Başlangıç, analitik mekanik ve integrallenebilirlik: kaynak araştırması

Bu dosya 0.01–0.03, A.01–A.08 ve B.01–B.09 içeriklerini tarihsel ve güncel bağlama yerleştirmek için kaynak notudur. Tarihler eserin ortaya çıktığı yılı veya önbaskının arşive gönderildiği yılı gösterir; bir araştırmacının bugün mutlaka aynı kurumda çalıştığı ya da araştırmasının sürdüğü iddia edilmez. Makale bulguları araştırmacıların belirli model ve hipotezleri çerçevesinde aktarılmalıdır. ArXiv önbaskılarında dergi/hakemlik durumu ayrıca doğrulanmadıkça kesin kabul edilmemelidir.

## İlk kaynaklar ve dikkat edilmesi gerekenler

- William Rowan Hamilton, [*On a General Method in Dynamics*](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf), *Philosophical Transactions*, 1834, 247–308. Trinity College Dublin'in bu açık nüshası, makalenin düzeltilmiş dizgisidir. Başlıkta bile problem belirgindir: çekici/itici noktalardan oluşan sistemlerin hareketini karakteristik fonksiyon arayışına indirgemek. A.04 ve B.01'de tarih, problem ve bugünkü $H$ ile Hamilton–Jacobi dilini bu esere eşitlemeden ilişkilendirilebilir.
- Joseph Liouville, [1853'te sunulan dinamik denklemlerinin integrasyonu üzerine not](https://www.numdam.org/item/JMPA_1855_1_20__137_0/), *Journal de Mathématiques Pures et Appliquées* 20 (1855), 137–138. Sunum yılı 1853, yayın yılı 1855'tir. Modern kompakt değişmez torus ve etki–açı değişkenleri biçimini tek başına bu iki sayfalık notun içerdiği gibi sunmayın; Liouville'in özgün sonucu ile sonraki Arnold–Liouville kuramını ayırın.
- Peter D. Lax, [“Integrals of nonlinear equations of evolution and solitary waves”](https://doi.org/10.1002/cpa.3160210503), 1968. Yayıncı özetinde, doğrusal operatörlerin özdeğerlerinden doğrusal olmayan evrim için integraller elde etme fikri ve KdV örneği açıkça geçer. KdV denkleminin kökenini veya solitonların tüm tarihini Lax'a mal etmeyin.
- 26. Ölçüler ve Ağırlıklar Genel Konferansı, [2018 tarihli SI revizyonu kararı](https://www.bipm.org/en/committees/cg/cgpm/26-2018/resolution-1): yeni tanımlar 20 Mayıs 2019'da yürürlüğe girdi; Planck sabitinin sayısal değeri SI tanımlayıcı sabitlerinden biridir. 0.03'te birimin tanımı ile bir büyüklüğün ölçülmesini ayırmak için birincil kaynak.
- Şeklin tarihsel kökleri için dikkat: [2025 tarihli Kepler üzerine çalışma](https://arxiv.org/pdf/2507.11428) girişinde Lenz'in 1924, Runge'nin 1919, Laplace'ın 1799 tartışmasına ve daha eski Hermann–Bernoulli çalışmalarına işaret eder. Tek bir kişiyi Runge–Lenz vektörünün tartışmasız ilk kâşifi ilan etmekten kaçının; makalenin asıl konusu kuantizasyon, tarih kısmı ise yazarın kaynaklarına dayalı anlatıdır.

## Konu bazında önerilen tarih → soru → çağdaş bağlantı

### 0.01 — Matematiksel fiziğin doğuşu ve tarihi

Zaten kapsamlı kronolojik metin var. Lagrange'ın 1788'deki *Mécanique analytique*'i ve Hamilton'ın 1834 karakteristik fonksiyon makalesi, hareketin farklı matematiksel dillerle yeniden kurulması olarak mevcut anlatıyla ilişkilendirilebilir. Hamilton'ın özgün makalesi yukarıda; [Lagrange çalışmasının Bibliothèque nationale de France künyesi](https://catalogue.bnf.fr/ark:/12148/cb307191158) baskıyı doğrular. Tek bir Avrupa merkezli zincirin tüm matematik tarihi olmadığı, mevcut metnin başka gelenekleriyle birlikte korunmalı.

### 0.02 — Araştırma haritası

Bugün matematiksel fizik tek bir yöntem değil, matematik ve fiziğin birden çok problem etrafında buluştuğu bir alandır. Somut ve çok yeni bir kesişim: Yihan Shen ve Yajuan Sun, [2024 önbaskılarında](https://arxiv.org/abs/2411.15846) varyasyonlu integratörler kurup Kepler problemi ve Runge–Lenz vektörünün sayısal davranışını inceliyor. Makale, eski bir gök mekaniği sorusunun sayısal analizle nasıl karşılaştığını gösterir; bütün alanın temsilcisi olduğu öne sürülmemeli.

### 0.03 — Notasyon ve birimler

BIPM'nin yukarıdaki 2018 kararı ve 2019 uygulaması, ölçüm diliyle fizik arasındaki ilişki için doğrulanabilir yakın tarihli örnektir. Kullanılan $c=1$'in yeni bir fizik yasası değil, birim seçimi olduğu; SI'da sayısal sabitlerin tanımlarıyla bunun farklı şeyler olduğu açıklanabilir.

### A.01 — Newton'dan Lagrange'a

Hamilton kendi 1834 makalesinin girişinde Lagrange'ın daha önce sistemlerin hareketini ortak bir formülden türetme başarısına açıkça atıf yapar. Bu birincil belge, Newton sonrası yeniden formülasyonun bir gerekçesi olarak doğrudan kullanılabilir: [Hamilton 1834](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf). 2024'te [Shen–Sun](https://arxiv.org/abs/2411.15846) benzer bir anlatıyı ters yönden güncellemek için iyi örnektir: belirli ikinci mertebe sistemlere Lagrange fonksiyonları bulunması ve ayrık sayısal yöntemler.

### A.02 — Varyasyonlar hesabı

Euler ve Lagrange'ın çalışmalarının erken evrelerine dair [MacTutor/Lagrange yazısı](https://mathshistory.st-andrews.ac.uk/Biographies/Lagrange/) 1756 iletişimini belgeler. Bu kaynak ikincildir; kesin tarihsel açıklamanın gerektiği yerde asıl mektuplar/çalışmalar ayrıca incelenmeli. Güncel doğrudan araştırma [Shen–Sun 2024](https://arxiv.org/abs/2411.15846): varyasyon ilkesinin ayrıklaştırılması, Kepler hesapları.

### A.03 — Lagrange formalizmi

[Lagrange'ın 1788 kitabının BnF künyesi](https://catalogue.bnf.fr/ark:/12148/cb307191158) ve [Hamilton'ın 1834 girişindeki değerlendirmesi](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf) yayın tarihi ve Hamilton'ın Lagrange'ı nasıl gördüğü için güvenilir. [Shen–Sun 2024](https://arxiv.org/abs/2411.15846) ters problem olan “hangi ikinci mertebe denklemler Lagrange fonksiyonundan doğar?” sorusuna da odaklanır; bu ayrım konunun devamı için anlamlı.

### A.04 — Hamilton formalizmi

Hamilton'ın [1834 özgün makalesi](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf), karakteristik fonksiyon ve hareketin yeniden ifade edilmesinin gerekçesini doğrudan verir. Çağdaş örnekte [Mei, Wu ve Jiang 2025](https://arxiv.org/abs/2504.12567), ayrılmayan Hamiltonyen sistemler için açık simplektik integratör inşası iddiasını ve örneklerini sunar; makale varsayımlarını görmeden bütün Hamiltonyenler için koşulsuz pratik çözüm diye tanıtmayın.

### A.05 — Poisson parantezleri

Tarihsel parantez anlatısı için bölümde zaten listelenen Poisson tarih kaynağının içeriği ayrıca okunmalı; sayfa adı ve parantezin ilk kullanımı bir kişiye ya da kesin tarihe doğrulanmadan bağlanmamalı. Güncel açıdan [Escobar-Ruiz, Azuaje ve Gordiano'nun 2025 önbaskısı](https://arxiv.org/abs/2506.17519), iki boyutlu süperintegrallenebilir sistemlerde korunumların Poisson parantezinden polinom cebirleri kuruyor. Çalışma, parantezin salt notasyon olmadığını gösterir.

### A.06 — Simplektik geometri

Hamilton'ın 1834 formülasyonu bir tarihsel öncül, modern simplektik manifold terminolojisi ise çok daha sonraki geometrik gelişmedir: [özgün makale](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf) modern terminolojiyle bire bir özdeşleştirilmemeli. [Gay-Balmaz ve Wu 2024](https://arxiv.org/abs/2412.19368), Lie gruplarında stokastik Hamiltonyen sistemler için simplektik/Lie–Poisson yapıları koruyan varyasyonlu integratörler öneriyor; yakınsama ispatının kapsadığı durumlar makalede sınırlıdır.

### A.07 — Noether teoremi

[Emmy Noether'in 1918 özgün makalesinin İngilizce çevirisi](https://arxiv.org/abs/physics/0503066), sürekli simetriler ve korunumlardan hangi koşullarda söz edildiğini ve alan kuramı bağlamını gösterir. [Gay-Balmaz ve Wu 2024](https://arxiv.org/abs/2412.19368) grup üzerindeki ayrık/sayısal sistemlerde bir ayrık Noether teoremi de tartışıyor. Her sayısal yöntemin korunumları otomatik koruduğu iddia edilmemeli.

### A.08 — Geometrik indirgeme

Marsden–Weinstein ve bağımsız Meyer indirgemesinin düzgünlük/simetri şartları [Ortega–Ratiu'nun açıklamasında](https://arxiv.org/abs/math/0501098) açık biçimde ayrılır; genel bir momentum değeri için bölen grup $G$ değil, uygun eşdeğişimlilik altında $G_\mu$'dür. [Diez–Rudolph 2024](https://arxiv.org/abs/2409.05829), sonsuz boyutlu ve tekil indirgemede sonlu boyutlu Darboux/normal form araçlarının neden doğrudan aktarılamadığını ele alıyor; Yang–Mills ve Teichmüller örneklerini uyguluyor.

### B.01 — Hamilton–Jacobi

Hamilton'ın [1834 makalesi](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf) karakteristik fonksiyonun hareket problemini düzenleme amacını açıklar; Hamilton ve Jacobi'nin ayrı katkılarını tek bir kişi icat etmiş gibi sunmayın. [Azuaje–Tempesta 2025](https://arxiv.org/abs/2507.11715) sönümlü sistemleri kapsayan contact/Jacobi–Haantjes yapılara geçip yüksek boyutlu simplektikleştirmede Hamilton–Jacobi ayrılmasını inceliyor; temel dersin doğrudan sonucu değil, ileri örnek olarak tanımlanmalı.

### B.02 — İntegrallenebilirlik

Liouville'in [1853 sunumu, 1855 yayını](https://www.numdam.org/item/JMPA_1855_1_20__137_0/) ile bugünkü Hamiltonyen integrallenebilirlik tanımı arasındaki zaman farkı açık tutulmalı. [Šnobl 2024](https://arxiv.org/abs/2408.04457), üç boyutlu Öklid uzayında kuadratik integral taşıyan ama Hamilton–Jacobi/Schrödinger denklemleri herhangi bir ortogonal koordinat sisteminde ayrılmayan bir örnek verir: integrallenebilirliği belirli türden ayrılabilirlikle özdeşleştirmemenin somut nedeni.

### B.03 — Liouville–Arnold

Liouville'in [özgün notu](https://www.numdam.org/item/JMPA_1855_1_20__137_0/) tarihsel başlangıçtır; modern teoremde düzenlilik, kompaktlık ve bağlantılılık gibi hipotezlerin rolü önceki ders metnindeki kaynaklarla doğrulanmalıdır. [Fernández-Mora, Haro ve Mondelo'nun 2024 önbaskısı, 2025 güncellemesi](https://arxiv.org/abs/2411.11772) yaklaşık değişmez toruslardan uygun koşullarla tam toruslara geçişi inceliyor; bu araştırma klasik teoremin tüm toruslar için koşulsuz geçerli olduğu anlamına gelmez.

### B.04 — Süperintegrallenebilirlik

[Escobar-Ruiz, Azuaje ve Gordiano 2025](https://arxiv.org/abs/2506.17519) iki boyutta üç fonksiyonel bağımsız integralin Poisson cebirini inceliyor; Kepler dahil farklı sistemlere uyguluyor ve ayrılabilirliği baştan varsaymıyor. Çalışma önbaskı olarak açıkça tarihlendirilmeli, araştırmacıların bugün hâlâ aynı konu üzerinde çalıştığı çıkarımı yapılmamalı.

### B.05 — Kepler ve Runge–Lenz

Runge–Lenz adının ve daha eski Hermann, Bernoulli, Laplace katkılarının tarihsel karmaşıklığı için [John Baez'in 2025 Kepler makalesi, giriş](https://arxiv.org/pdf/2507.11428). Yalnız “Runge ve Lenz vektörü keşfetti” demek yanıltıcı. [Shen ve Sun 2024](https://arxiv.org/abs/2411.15846), Kepler sayısal hesabında Laplace–Runge–Lenz vektörünün korunma davranışını araştırıyor; güncel örnek doğrudan konuya bağlı.

### B.06 — Sınıflandırma

[Marquette ve Parr 2025](https://arxiv.org/abs/2502.06384), Kartezyen koordinatlarda ayrılabilir süperintegrallenebilir Hamiltonyenlerin ek integralleri için bir yöntem geliştiriyor; klasik ve kuantum hesaplarını ve dördüncü dereceden örnekleri ele alıyor. [Šnobl 2024](https://arxiv.org/abs/2408.04457) üç boyutlu belirli bir eski sınıflandırmanın ortogonal ayrılma varsayımından kaçan örnekle eksik kaldığını gösteriyor: sınıflandırmanın hipotezleri önemlidir.

### B.07 — Stäckel ve ayrılabilirlik

[Jonathan Kress ve Vladimir Matveev 2025](https://arxiv.org/abs/2501.18082), Stäckel sistemlerinden gelen involüsyondaki kuadratik Hamiltonyenler için kendi seçtikleri bağlamda komütatif öz-eşlenik operatörler kuruyor ve çarpımsal ayrılmayı gösteriyor; yayın bilgisi *Journal of Physics A* 58, 345202 (2025). Bu, klasik–kuantum geçişindeki sıralama sorununun neden matematiksel bir sorun olduğunu açıklar. [Šnobl 2024](https://arxiv.org/abs/2408.04457) her integrallenebilir sistemin ortogonal ayrılabilir olduğu sonucuna karşı bağımsız bir uyarıdır.

### B.08 — KAM ve kaos

[Fernández-Mora, Haro ve Mondelo'nun 2024/2025 çalışması](https://arxiv.org/abs/2411.11772), analitik Hamiltonyen sistemlerde kısmen hiperbolik değişmez toruslar için a posteriori teorem ve bilgisayar destekli ispatta kullanılacak sabitler veriyor. [Calleja, Haro ve Porras 2025](https://arxiv.org/abs/2503.09740), zamana yarı-periyodik bağlı Hamiltonyenler için belirli Diophantine ve yozlaşmazlık koşulları altında KAM yöntemi kuruyor. Sonuçlar “küçük pertürbasyonda bütün toruslar korunur” diye genellenmemeli.

### B.09 — Modern integrallenebilirlik

[Lax'ın 1968 makalesi](https://doi.org/10.1002/cpa.3160210503) doğrusal operatörlerin spektrumuyla doğrusal olmayan evrimin korunumlarını ilişkilendirir. [Antonopoulou ve Kamvissis'in 2026 önbaskısı](https://arxiv.org/abs/2603.09224) Lax çiftleri, KdV ve başlangıç/sınır değer problemlerindeki farklı davranışları gözden geçiriyor; yazarlar yayına davetli çalışma olduğunu belirtiyor. Bir Lax çifti yazılmış olmasının tek başına her sınır problemi için tam integrallenebilirlik anlamına gelmediği bağlantısı özellikle yararlı.
