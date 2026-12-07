# F–H dersleri için tarihsel anlatı ve araştırma notları

Bu notlar ders metni değil, kaynaklı anlatı önerileridir. Her örnekte sonuç ilgili model ve varsayımlarla sınırlıdır. Köşeli parantezli bağlantılar doğrudan araştırma makalesine veya açıkça belirtilen derlemeye gider.

## F — Simetriler ve integrallenebilirlik

### F-01 — Killing vektörleri
- **Tarihsel soru:** Bir geometrinin uzaklıkları koruyan sürekli dönüşümleri parçacık hareketinde hangi niceliği korur? Killing'in sürekli izometrileri geometrik olarak incelemesi ve Noether'in 1918 simetri-korunum ilişkisi burada birleşir.
- **Araştırma örneği:** Kerr geometrisinin durağanlığı ve eksenselliği enerji ve eksenel açısal momentumun korunmasını verir; [Frolov, Krtouš ve Kubizňák (2017), §2–3](https://doi.org/10.1007/s41114-017-0009-9) bu ilişkiyi ve tarihsel kaynakları inceler (hakemli derleme).
- **Sınır:** Bir koordinat bileşeninin metrikte görünmemesi koordinat seçimine bağlı anlatımdır; Killing vektörünün varlığı geometrik ifadedir. Bu iki sabit tek başına Kerr hareketinin tüm integrallenebilirliğini açıklamaz.

### F-02 — Konformal simetriler ve homotetik vektörler
- **Soru ve gelişme:** Metrik tam korunmayıp yerel ölçekle çarpıldığında ışığın yollarından ne kalır? Konformal Killing simetrisi açıları ve nedensel yapıyı koruma fikrini jeodezik hareketin korunmuş niceliklerine taşır.
- **Örnek:** [Frolov ve çalışma arkadaşları (2017), §2](https://doi.org/10.1007/s41114-017-0009-9), konformal Killing tensörlerinin sıfır normlu jeodezikler boyunca sabitler verdiğini açıklar.
- **Sınır:** Genel bir konformal Killing vektörüyle elde edilen niceliği tüm zaman-benzeri jeodezikler için sabit diye sunmayın; homoteti özel bir alt durumdur.

### F-03 — Killing tensörleri ve gizli simetriler
- **Soru:** Açık uzayzaman simetrilerinin vermediği, momentuma ikinci dereceden bağlı bir hareket sabiti nasıl geometrikleştirilir?
- **Örnek:** [Carter (1968)](https://doi.org/10.1103/PhysRev.174.1559) Kerr'de Hamilton–Jacobi denklemini ayırarak ek bir sabit buldu; [2017 derlemesi](https://doi.org/10.1007/s41114-017-0009-9) bunun Killing tensörüyle ilişkisini kurar.
- **Sınır:** Her Killing tensörü yeni ve bağımsız sabit üretmez; metrikten veya Killing vektörlerinin çarpımlarından oluşan indirgenebilir örnekler ayrıca incelenmeli.

### F-04 — Carter sabiti
- **Soru:** Dönen Kerr kara deliğinde genel, ekvator dışı parçacık yörüngeleri ayrılabilir mi? Carter'ın 1968 hesabı Hamilton–Jacobi denkleminin ayrıldığını ve ilave sabiti gösterdi ([özgün makale](https://doi.org/10.1103/PhysRev.174.1559)).
- **Sınır:** Sabitin farklı tanımları enerji ve açısal momentumdan türetilen terimlerle farklılaşabilir; kullanılacak konvansiyon açıkça yazılmalı. Test parçacığı yaklaşımı keyfi etkileşimli hareketi kapsamaz.

### F-05 — Killing–Yano tensörleri
- **Soru:** Kerr'in ikinci dereceden gizli simetrisi daha temel antisimetrik bir yapıdan üretilebilir mi? Floyd ve Penrose'un 1970'lerde Kerr'deki çalışmaları bir Killing–Yano iki-formunun karesini Carter tensörüne bağladı; tarihsel bağlam [2017 derlemesinde](https://doi.org/10.1007/s41114-017-0009-9) verilir.
- **Sınır:** Bir Killing tensörünün her durumda böyle bir karekökü olduğu ileri sürülmemeli; bu Kerr için belirli bir geometrik özelliktir.

### F-06 — Konformal Killing–Yano ve principal tensor
- **Soru:** Bir tek geometrik nesne yüksek boyutta birden çok gizli simetriyi üretebilir mi? [Frolov ve Kubizňák (2008)](https://arxiv.org/abs/0802.0322) Kerr–NUT–(A)dS geometrilerindeki principal konformal Killing–Yano tensöründen simetri kulesinin kuruluşunu açıklar (derleme).
- **Sınır:** Principal tensör sıradan herhangi bir konformal Killing–Yano formu değildir: kapalı ve uygun anlamda dejenere olmayan iki-form koşulları belirtilmeli.

### F-07 — Kerr–NUT–(A)dS ve geometrik integrallenebilirlik
- **Soru:** Dört boyutlu Kerr'in özel düzeni daha yüksek boyutta sürer mi? [Frolov ve Kubizňák (2008)](https://arxiv.org/abs/0802.0322) bu metrik ailesinde principal tensörle korunan nicelikleri ve ayrılabilirliği ilişkilendirir.
- **Sınır:** Sonuç belirtilen Kerr–NUT–(A)dS ailesi ve uygun varsayımlar içindir; her yüksek boyutlu dönen kara deliğe genellenemez.

### F-08 — Alan denklemlerinin ayrılabilirliği
- **Soru:** Parçacık hareketindeki gizli simetri dalga ve elektromanyetik alanların denklemlerini de ayırır mı? [Frolov ve diğerleri (2018)](https://arxiv.org/abs/1803.02485) principal tensör kabul eden geniş bir metrik sınıfında Maxwell denklemlerinin ayrılabilirliğini gösterdi.
- **Sınır:** Bir alan için ayrılabilirlik, bütün spinler, etkileşimler ve sınır koşulları için otomatik kanıt değildir; araştırma test alanları bağlamında sunulmalı.

### F-09 — Gizli simetriler nasıl araştırılır?
- **Soru:** Yeni bir metrikte görünen koordinat simetrilerinin ötesinde bağımsız korunum yasaları var mı? [Gray ve Kubizňák (2024)](https://arxiv.org/abs/2401.03553), Kerr–NUT–AdS üzerinde skaler pertürbasyonlar için değişmeli simetri operatörlerini inceler.
- **Sınır:** Önerilen iş akışında önce metrik ve bağlantı, sonra tensör denklemi, bağımsızlık ve Poisson parantezleri kontrol edilmeli. Bir ansatz altında çözüm bulunamaması yokluk teoremi değildir.

## G — Madde ve kozmoloji

### G-01 — Enerji–momentum tensörü
- **Soru:** Enerji, momentum ve gerilmeler kütleçekime nasıl ortak kaynak olur? Einstein alan denklemlerindeki tensör, akışkan ve alan modellerini aynı geometrik dilde karşılaştırmayı sağlar.
- **Örnek:** [Bellucci ve Faraoni (2001)](https://arxiv.org/abs/hep-th/0106168), eğriliğe minimal olmayan biçimde bağlanan skaler alan için enerji yoğunluğu ve tensör tanımındaki seçenekleri inceler.
- **Sınır:** Çalışma belirli skaler alanlara dairdir; madde ve geometrik katkıların ayrılması tanıma bağlı olabilir. Yerel kovaryant korunum genel olarak küresel toplam enerjinin varlığı anlamına gelmez.

### G-02 — Madde modelleri ve durum denklemleri
- **Soru:** Aynı enerji yoğunluğu farklı basınçlara sahip olduğunda kozmolojik genişleme nasıl değişir? Friedmann denklemleri ile basınç–yoğunluk ilişkisini birleştirmek madde, ışınım ve vakum örneklerini ayırt eder.
- **Örnek:** [Planck Collaboration (2020), kozmolojik parametreler](https://arxiv.org/abs/1807.06209), belirli bir kozmolojik model altında gözlemlerden parametreler çıkarır.
- **Sınır:** Sabit durum parametresi öğretici bir modeldir; her maddenin her koşulda sabit bir değeri olduğu veya parametre çıkarımının modelden bağımsız olduğu söylenmemeli.

### G-03 — İzotropi, anizotropi ve homojenlik
- **Soru:** Evren her yönde benzer görünüyorsa her yerde de aynı mıdır? Gözlemciye ve örneklenen ölçeğe bağlı bu iki özellik kavramsal olarak ayrılmalı.
- **Örnek:** [Planck Collaboration (2020), izotropi ve istatistik](https://arxiv.org/abs/1906.02552) mikrodalga arka planındaki istatistiksel izotropi varsayımını ve anomalileri inceler.
- **Sınır:** Bir gözlem etrafında izotropi tek başına homojenliği kanıtlamaz; istatistiksel izotropi de her yönde tam aynı sıcaklık demek değildir.

### G-04 — Enerji koşulları
- **Soru:** Tekillik teoremleri ve solucan deliği geometrileri hangi madde varsayımlarına dayanır? Enerji koşulları yoğunluk ve basınçlara getirilen eşitsizliklerle bu varsayımları görünür kılar.
- **Örnek:** [Wall (2017)](https://arxiv.org/abs/1701.03196) klasik yerel enerji koşulları ve kuantum kuramdaki sınırlar arasındaki farkı tartışır.
- **Sınır:** Bir klasik koşulun ihlali tek başına tüm fiziğin tutarsızlığı anlamına gelmez; kuantum eşitsizlikleri enerji ihlallerine ayrıca sınırlama getirebilir.

### G-05 — Kozmolojinin temelleri
- **Soru:** Homojen ve izotrop bir evrenin ölçeği zamanla nasıl değişir? Friedmann'ın 1922'deki dinamik çözümleri, statik evren varsayımının zorunlu olmadığını gösteren tarihsel çıkış noktasıdır; [Planck 2018 sonuçları](https://arxiv.org/abs/1807.06209) modern parametre tahminlerine bir örnektir.
- **Sınır:** FLRW bir yaklaşık modeldir; gözlemsel parametreler seçilen modele ve veri birleşimine bağlıdır. Matematiksel başlangıç tekilliği kuantum kütleçekiminin sonucu olarak sunulmamalı.

### G-06 — Anizotropik kozmoloji ve Bianchi
- **Soru:** Her yönde aynı genişleme varsayımı kaldırılırsa uzaysal homojenlik nasıl sınıflandırılır? Bianchi'nin üç boyutlu Lie cebirleri sınıflandırması daha sonra homojen kozmolojik geometriler için kullanıldı.
- **Örnek:** [Planck Collaboration, izotropi analizi](https://arxiv.org/abs/1906.02552), Bianchi türü katkıları gözlemsel izotropi sınamaları bağlamında değerlendirir.
- **Sınır:** Bianchi sınıfları uzaysal homojenlik varsayar; keyfi homojen olmayan evrenleri kapsamaz. Gözlemsel uyum fiziksel Bianchi modelinin keşfi değildir.

### G-07 — Solucan delikleri
- **Soru:** Genel görelilikte iki bölgeyi bağlayan bir boğaz insanın geçebileceği biçimde açık tutulabilir mi? [Morris ve Thorne (1988)](https://doi.org/10.1119/1.15620) geçilebilir statik geometrileri ve bunların madde gereksinimlerini inceledi.
- **Sınır:** Einstein–Rosen köprüsüyle geçilebilir Morris–Thorne modeli ayrılmalı; geometrik çözüm, doğada böyle bir nesnenin gözlendiği veya mühendislikle yapılabileceği anlamına gelmez.

### G-08 — Dinamik, dönen ve değiştirilmiş kuramlarda solucan delikleri
- **Soru:** Statik küresel simetri kaldırıldığında boğaz ve enerji koşulları nasıl değişir? [Teo (1998)](https://arxiv.org/abs/gr-qc/9803098) durağan, eksenel simetrili dönen geçilebilir solucan deliği geometrilerini inceledi.
- **Sınır:** Dönme genel olarak kararlılığı veya sıradan maddeyle gerçekleşebilirliği garanti etmez. Değiştirilmiş kütleçekimde etkili kaynakla fiziksel madde tensörünün enerji koşulları ayrı hesaplanmalı.

## H — Kütleçekim kuramları

### H-01 — Genel göreliliğin sınırları ve alternatifler
- **Soru:** Başarılı bir klasik kuram kuantum düzeltmeleri veya kozmolojik ölçeklerde nasıl sınanır? [Donoghue (1994)](https://arxiv.org/abs/gr-qc/9405057) genel göreliliği düşük enerjili etkin alan kuramı olarak ele alıp hesaplanabilir kuantum düzeltmelerini gösterdi.
- **Sınır:** Etkin kuramın başarısı yüksek enerjili tam kuantum kütleçekimi çözmez; alternatiflerin önerilmesi genel göreliliğin gözlemsel olarak yanlışlandığı anlamına gelmez.

### H-02 — Yüksek eğrilikli ve kuadratik kuramlar
- **Soru:** Eyleme eğriliğin karesi eklendiğinde yayılma ve kuantum davranışı nasıl değişir? [Stelle (1977)](https://doi.org/10.1103/PhysRevD.16.953) dördüncü mertebe kütleçekimin pertürbatif yeniden normalize edilebilirliğini inceledi.
- **Sınır:** Yeniden normalize edilebilirlik tek başına üniterlik ve fiziksel uygulanabilirlik garantisi değildir; ek kiplerin hayalet karakteri ve etkin kuram yorumu ayrılmalı.

### H-03 — Lovelock ve Gauss–Bonnet
- **Soru:** Daha yüksek eğrilik terimleri kullanırken metrik alan denklemleri ikinci mertebede kalabilir mi? [Lovelock (1971)](https://doi.org/10.1063/1.1665613) uygun geometrik varsayımlar altında ilgili tensörleri sınıflandırdı.
- **Sınır:** Sabit katsayılı Gauss–Bonnet terimi dört boyutta yerel metrik alan denklemlerine katkı vermez; sınırlar, madde bağlaşımı ve yüksek boyutlar ayrı durumlardır. [Papallo ve Reall (2017)](https://arxiv.org/abs/1705.04370) belirli ayarlarda iyi konulmuşluk sorunlarını inceler; bu tüm formülasyonlar için imkânsızlık kanıtı değildir.

### H-04 — f(R) kütleçekimi
- **Soru:** Einstein–Hilbert eylemindeki eğrilik skalerini bir fonksiyonla değiştirmek kozmolojik dinamiği nasıl değiştirir? [Starobinsky (1980)](https://doi.org/10.1016/0370-2693(80)90670-X) erken evren için eğrilik düzeltmeleriyle bir senaryo geliştirdi; tarihsel bağlam için [100 Years of Mathematical Cosmology, Part B](https://pmc.ncbi.nlm.nih.gov/articles/PMC9251486/) derlemesine bakılabilir.
- **Sınır:** Metrik ve Palatini varyasyonları genel olarak aynı kuram değildir; herhangi bir f(R) seçimi otomatik olarak gözlemsel veya kararlılık koşullarını karşılamaz.

### H-05 — f(R,T) ve madde–eğrilik bağlaşımı
- **Soru:** Eylem eğrilik skaleri R ile enerji–momentum tensörünün izi T'ye birlikte bağlıysa madde hareketi nasıl etkilenir? [Harko, Lobo, Nojiri ve Odintsov (2011)](https://arxiv.org/abs/1104.2669) bu kuram ailesini ve alan denklemlerini incelemiştir.
- **Sınır:** T, torsiyon skaleri değil tensörün izidir. Madde Lagrange fonksiyonu seçimi ve özel durumlar sonucu etkiler; enerji–momentumun korunmaması her seçim için istisnasız bir iddia olarak verilmemeli.

### H-06 — Skaler–tensör ve Horndeski
- **Soru:** Ek bir skaler alanla dört boyutta ikinci mertebeden alan denklemleri ne kadar genel kurulabilir? [Horndeski ve Silvestri (2024)](https://arxiv.org/abs/2402.07538) 1974 çalışmasının gelişimini yazarın kendi anlatımıyla ve kozmolojik bağlamıyla açıklar.
- **Sınır:** Genellik; tek skaler, dört boyut, kovaryantlık ve ikinci mertebe gibi açık varsayımlara bağlıdır; daha genel dejenere kuramları dışlamaz. İkinci mertebe tek başına bütün arka planlarda iyi konulmuşluk garantisi değildir ([Papallo ve Reall](https://arxiv.org/abs/1705.04370)).

### H-07 — Chern–Simons kütleçekimi
- **Soru:** Pariteyi ayırt eden eğrilik bağlaşımları kütleçekim dalgalarını ve dönen geometrileri nasıl etkiler? [Jackiw ve Pi (2003)](https://arxiv.org/abs/gr-qc/0308071) dört boyutlu genel göreliliğe Chern–Simons değişikliği önerdi.
- **Sınır:** Sabit veya dinamik skaler bağlaşım ve üç boyutlu Chern–Simons kuramları farklı kuramlardır; parite ihlali önerisi gözlemsel keşif olarak anlatılmamalı.

### H-08 — Kütleli kütleçekim ve üç boyut
- **Soru:** Kütlesiz gravitona kütle verilirse ek serbestlik dereceleri ve tutarlılık nasıl etkilenir? [de Rham, Gabadadze ve Tolley (2011)](https://arxiv.org/abs/1011.1232) belirli doğrusal olmayan kütleli kütleçekim etkileşimleri kurdu.
- **Sınır:** Hayaletin yokluğu belirli bir kuram ve analizdeki belirli Boulware–Deser kipi hakkındadır; bütün kararlılık veya gözlemsel uygunluk sorunlarının çözüldüğü anlamına gelmez. Üç boyutlu modeller dört boyutun birebir eşdeğeri değildir.

### H-09 — Torsiyon, teleparalellik ve metrik–afin kuramlar
- **Soru:** Kütleçekim eğrilik yerine torsiyonla ya da bağımsız bağlantıyla betimlenebilir mi? [Pereira'nın teleparalel kütleçekim incelemesi (2013)](https://arxiv.org/abs/1302.6983), teleparalel eşdeğerin geometrik yorumunu ele alır.
- **Sınır:** Genel göreliliğin teleparalel eşdeğerliği belirli eylem ve sınır terimleriyle ilgilidir; bütün f(T) veya metrik–afin modeller genel görelilikle eşdeğer değildir. Torsiyon ve metrik uyumsuzluğu bağımsız kavramlardır.

### H-10 — Bir kuram nasıl değerlendirilir?
- **Soru:** Güzel bir eylemin tahmin gücü ve matematiksel tutarlılığı nasıl sınanır? [Papallo ve Reall (2017)](https://arxiv.org/abs/1705.04370) Lovelock ve Horndeski örneklerinde başlangıç değer problemini belirli ayarlarda inceler; [Donoghue (1994)](https://arxiv.org/abs/gr-qc/9405057) geçerlilik ölçeğinin önemini gösterir.
- **Sınır:** Genel görelilik limiti, serbestlik dereceleri, kararlılık, başlangıç değer problemi ve gözlemsel sınamalar birbirinden farklı kontrollerdir. Tek bir başarılı çözüm veya tek bir gözlem tüm kuram ailesini doğrulamaz.
