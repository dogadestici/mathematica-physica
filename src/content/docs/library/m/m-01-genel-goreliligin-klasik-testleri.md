---
title: "Genel göreliliğin klasik testleri"
description: "Merkür presesyonu, ışık bükülmesi, Shapiro gecikmesi ve Pound–Rebka deneyinin teorik tahminleri ve ölçümlerini ayır."
contentType: topic
status: ready
topicId: "M.01"
groupCode: "M"
prerequisites: ["D.09", "E.01"]
prerequisiteReview: mapped
relatedTopics: ["D.09", "E.01"]
scope: |
  Merkür presesyonu, ışık bükülmesi, Shapiro gecikmesi ve Pound–Rebka deneyinin teorik tahminleri ve ölçümlerini ayır.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="M.01" data-record-type="topic"></div>

## Bir kuramla gözlem nasıl karşılaştırılır?

1915 sonbaharında Einstein'ın elinde yeni bir kütleçekim kuramı vardı. Ama bir denklemin güzel görünmesi, doğayı anlattığını göstermeye yetmez. Denklemin, daha önce açıklanamayan bir ölçümü açıklaması ya da henüz yapılmamış bir gözlem için sınanabilir bir sayı vermesi gerekiyordu. Merkür'ün yörüngesi ve Güneş yakınından geçen ışık bu yüzden önemliydi. Daha sonraki yıllarda radyo sinyallerinin gecikmesi ve laboratuvarda ışığın frekansı da aynı araştırma programına katıldı.

Bu sayfada dört sınamayı bir arada göreceğiz. Her birinde üç soruyu ayrı tutacağız: Kuram hangi koşullar altında ne öngörüyor? Alet gerçekte ne ölçüyor? Ölçümden sonuca ulaşmak için hangi başka etkileri hesaba katıyoruz? Ayrıntılı teorik çerçeve için [post-Newton ve PPN formalizmine](/library/d/d-09-post-newton-ve-ppn-formalizmi/), Güneş çevresindeki ideal çözüm için [Schwarzschild uzayzamanına](/library/e/e-01-schwarzschild-uzayzamani/) bakılabilir.

## Merkür'ün dönmeyen elipsi neden dönüyor?

Newton'un yalnızca Güneş ve Merkür'ü içeren ideal iki cisim probleminde bağlı yörünge kapalı bir elipstir. Gerçek Güneş Sistemi iki cisimden oluşmaz: Diğer gezegenler Merkür'ü çeker ve elipsin Güneş'e en yakın noktasının, yani **günberinin**, yönü yavaşça değişir. Urbain Le Verrier 19. yüzyılda bu hareketi incelediğinde, bilinen etkiler çıkarıldıktan sonra küçük bir artık kalıyordu. Daha sonra gezegen kütleleri ve gözlem yöntemleri iyileşti; günberi sorunu çok sayıda düzeltmenin hassas hesabıydı [1].

Einstein Kasım 1915'te yeni alan denklemlerinin zayıf alan yaklaşımıyla bu artık için yaklaşık 43 yay saniyesi/yüzyıl buldu. Bu sayı Merkür'ün **toplam** günberi hareketi değildir: Diğer gezegenlerin ve referans sistemi gibi etkilerin katkıları hesaba katıldıktan sonra incelenen göreli katkıdır. Teorinin başarısı, önceden bilinen bu farkı o hesapta doğru ölçekle açıklamasıydı.

Küresel, dönmeyen bir merkez ve test parçacığı yaklaşımında bir dolanım başına genel görelilik düzeltmesi

$$
\Delta\varpi=\frac{6\pi GM}{a(1-e^2)c^2}
$$

olur. $M$ merkez kütlesi, $a$ elipsin yarı büyük ekseni, $e$ dışmerkezliği, $G$ kütleçekim sabiti ve $c$ ışık hızıdır. Paydadaki $a(1-e^2)$ küçüldükçe düzeltme büyür. Formülün boyutsuz olduğunu kontrol edin: $GM/c^2$ bir uzunluktur. Bu sonuç ideal bir model içindir; gerçek efemeris hesabı gezegenleri, Güneş'in basıklığını ve başka düzeltmeleri de içerir [1].

## 1919 tutulması: yıldız yerleri ölçülür

Einstein'ın kuramı ışığın Güneş yakınındaki yörüngesinin de büküleceğini öngörüyordu. 29 Mayıs 1919 tam Güneş tutulmasında Arthur Eddington'ın Principe'deki ve Andrew Crommelin ile Charles Davidson'ın Sobral'daki ekipleri, Güneş'e yakın görünen yıldızları fotoğrafladılar. Karşılaştırma fotoğraflarıyla yıldızların görünür konumları arasındaki küçük farktan sapmayı çıkarmaya çalıştılar. Ölçüm kolay değildi: Bulut, odak, plaka kalitesi ve karşılaştırma yıldızları önemliydi [2].

Zayıf alanda, kütlenin merkezinden en küçük yaklaşık uzaklık $b$ olan ışın için genel görelilikte

$$
\alpha\simeq\frac{4GM}{bc^2}.
$$

Güneş yüzeyine teğet ideal ışın için sonuç yaklaşık $1.75$ yay saniyesidir. Gözlenen şey ışının yolunu gökte bir çizgi olarak görmek değil, yıldızın açısal konumundaki farktır. 1919 sonucu tarihsel olarak çok önemliydi; modern radyo girişimölçümü ve uzay aracı verileri sapmayı çok daha hassas sınar. Kütle ve ışın geometrisi bilinmeden tek bir açıyı kuramın bütününe eşitleyemeyiz [1, 2].

## Shapiro gecikmesi: bir sinyal neden geç döner?

Irwin Shapiro 1964'te radar sinyalinin Güneş yakınından geçerken ek bir zaman gecikmesi yaşayacağını önerdi. Sinyali gezegene veya uzay aracına gönderip dönüşünü zamanlayarak, Güneş doğrultusuna yakın geçişlerle daha uzak geçişleri karşılaştırabiliriz. Düz uzaydaki geometrik yol süresi çıkarıldıktan sonra kütleçekim alanına bağlı bir ek süre kalır.

Parametrik post-Newtoncu (PPN) çerçevede basit tek yönlü yaklaşımda gecikme

$$
\Delta t\simeq(1+\gamma)\frac{GM}{c^3}\ln\!\left(\frac{4r_1r_2}{b^2}\right)
$$

şeklinde yazılabilir. $r_1,r_2$ uç noktaların merkeze uzaklıkları, $b$ yakın geçiş ölçeğidir; kullanılan yaklaşık geometri ve koordinat koşulları önemlidir. $\gamma$, birim kütlenin uzaysal eğrilik katkısını parametrize eder; genel görelilikte $\gamma=1$'dir. Cassini radyo bağlantısının 2002 geçişine ilişkin analizinde $\gamma-1=(2.1\pm2.3)\times10^{-5}$ raporlandı [3]. Bu belirsizlik ölçüm modelinin kapsamıyla okunmalıdır; bütün alternatif kuramlar için tek bir evrensel yasak değildir.

## Pound–Rebka: kulede frekans ölçümü

Robert Pound ve Glen Rebka 1960'ta Harvard'daki bir kulede demir-57'nin dar gama çizgisinden yararlandı. Kaynak ile soğurucu yaklaşık 22.5 metre yükseklik farkındaydı. Kütleçekimsel kaymanın bozduğu rezonansı, kaynağa kontrollü hız verip Doppler kayması oluşturarak karşılaştırdılar [4]. Ölçülen şey doğrudan “zamanın yavaşladığını gösteren bir saat görüntüsü” değil; rezonans koşulunu değiştiren frekans farkıydı.

Dünya yüzeyine yakın zayıf alanda, yüksekteki ve alçaktaki durağan saatler için

$$
\frac{\nu_{\rm yüksek}-\nu_{\rm alçak}}{\nu}\simeq\frac{g\Delta h}{c^2}.
$$

$g\simeq9.8\,\mathrm{m/s^2}$ ve $\Delta h=22.5\,\mathrm m$ konursa büyüklük yaklaşık $2.5\times10^{-15}$ çıkar. Yukarı çıkan bir fotonun yüksekteki durağan alıcıya göre frekansı azalır; saatlerin yerel frekanslarını karşılaştırırken hangi saatin ve hangi referansın kullanıldığı açıklanmalıdır. Bu test Einstein eşdeğerlik ilkesinin yerel konum bağımsızlığıyla ilişkilidir; tek başına Einstein alan denklemlerini bütün alternatiflerinden ayırt etmez.

## Aynı kuram, farklı gözlemler

| Sınama | Gözlenen veri | Modelden çıkarılan etki | Başlıca ek etkiler |
| --- | --- | --- | --- |
| Merkür | Zamana bağlı konumlar | Günberi yönündeki göreli artık | Gezegenler, Güneş basıklığı, efemeris |
| Işık sapması | Açısal konumlar | Kütle yakınında ışın sapması | Optik sistem, atmosfer/plazma, kaynak konumu |
| Shapiro | Radyo frekansı ve gidiş–dönüş zamanı | Geçişe bağlı ek gecikme | Yörüngeler, Güneş plazması, saatler |
| Pound–Rebka | Rezonans soğurma ve Doppler ayarı | Potansiyele bağlı frekans farkı | Sıcaklık, titreşim, çizgi profili |

Ortak nokta, geometriyle ilgili bir öngörünün saat, açı veya yörünge verisine çevrilmesidir. Fark ise ölçülen nicelikte ve kontrol edilmesi gereken sistematik hatalardadır. Daha hassas eşdeğerlik ilkesi ve saat testleri [sonraki sayfada](/library/z/z-53-laboratuvar-ve-gunes-sistemi-testleri-microscope-ay-lazer-menzil-olcumu-ato/) ele alınır.

## Kaynakça

1. C. M. Will, [“The Confrontation between General Relativity and Experiment”](https://arxiv.org/abs/1403.7377), *Living Reviews in Relativity* **17** (2014).
2. C. M. Will, [“The 1919 measurement of the deflection of light”](https://arxiv.org/abs/1409.7812), *Classical and Quantum Gravity* **32** (2015).
3. B. Bertotti, L. Iess ve P. Tortora, [“A test of general relativity using radio links with the Cassini spacecraft”](https://doi.org/10.1038/nature01997), *Nature* **425** (2003).
4. R. V. Pound ve G. A. Rebka Jr., [“Apparent Weight of Photons”](https://doi.org/10.1103/PhysRevLett.4.337), *Physical Review Letters* **4** (1960).

<a href="/downloads/topic/m-01.md" download="topic-m-01.md">Markdown olarak indir (.md)</a>
