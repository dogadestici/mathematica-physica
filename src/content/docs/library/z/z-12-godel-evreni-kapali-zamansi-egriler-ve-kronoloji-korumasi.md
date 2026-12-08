---
title: "Gödel evreni, kapalı zamansı eğriler ve kronoloji koruması"
description: "Gödel evreni, kapalı zamansı eğriler ve kronoloji koruması"
contentType: topic
status: ready
topicId: "Z.12"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Gödel evreni, kapalı zamansı eğriler ve kronoloji koruması konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.12" data-record-type="topic"></div>

## Einstein denklemleri küresel zamanı garanti eder mi?

1949'da Kurt Gödel, dönen bir evreni anlatan ve Einstein denklemlerini belirli madde ile kozmolojik sabit altında sağlayan bir çözüm sundu [1]. Geometrinin şaşırtıcı özelliği, geleceğe yönelen bazı zamansı yolların başlangıç olayına geri dönebilmesiydi. Çözüm, “genel görelilikte zaman her uzayzamanda bütün evrene yayılmış tek bir saatle sıralanabilir mi?” sorusuna basit bir hayır örneği verdi.

Gödel evreni bugünkü kozmolojik gözlemlerle doğrudan özdeş tutulmaz. Değeri, Einstein denklemlerinin izin verdiği küresel nedensel olasılıkları göstermesindedir. Yerel fizik yasalarının düzgün olması, tek başına küresel bir zaman fonksiyonunun varlığını garanti etmez.

## Kapalı zamansı eğri nedir?

İmzamız $(-,+,+,+)$ olsun. Bir eğri $\gamma(\lambda)$ için her noktada teğet vektör $g(\dot\gamma,\dot\gamma)<0$ ise eğri **zamansı**dır. Teğetleri sürekli biçimde geleceğe yönelmiş ve eğri başlangıç olayına dönüyorsa buna **kapalı zamansı eğri** denir. Olay yalnızca aynı konum değildir: aynı uzayzaman noktasıdır.

Koordinatlarla bir kontrol yapabiliriz. Bir metrikte $\phi$ periyodik açı, $0\leq\phi<2\pi$ olsun. Diğer koordinatları sabit tutarak $\phi$ boyunca dolaşırsak

$$
ds^2=g_{\phi\phi}\,d\phi^2.
$$

Bu kapalı çember boyunca $g_{\phi\phi}<0$ ise çember zamansıdır. Zaman yönlendirmesiyle uyumluysa kapalı zamansı eğri olur. Gödel geometrisinin uygun koordinatlarında yeterince büyük bazı çemberler bu özelliğe sahiptir [1]. Ancak $\phi$ periyodik değilse aynı yerel formül kapalı eğri vermez: küresel topoloji önemlidir.

## Kronoloji koruması ne önerir?

Stephen Hawking 1992'de, kapalı zamansı eğrilerin oluşmasını engelleyen bir fiziksel mekanizma bulunabileceğini **kronoloji koruması sanısı** olarak tartıştı [2]. Bazı yarı-klasik hesaplarda belirli ufukların yakınındaki kuantum alanlarının etkileri büyüyebilir. Fakat bu tek başına bütün uzayzamanları kapsayan genel bir ispat değildir: kuantum alanının durumu, geri tepki ve kullanılan yaklaşım sonuç için önemlidir.

Burada üç soruyu ayırmak gerekir: Matematiksel bir çözümde kapalı zamansı eğri var mı? Böyle bir geometri uygun başlangıç verilerinden fiziksel olarak oluşabilir mi? Kuantum kütleçekimi bu oluşumu engeller mi? Gödel örneği ilk soruya evet cevabını verir; diğer iki soruyu kendiliğinden çözmez.

## Nedensellik merdiveni

Kapalı zamansı eğrilerin yokluğu **kronoloji koşulu**dur. Daha güçlü nedensellik koşulları, örneğin daha kuvvetli küresel davranışları talep eder. **Küresel hiperboliklik**, uygun tanımıyla, nedensel eğrilerin ve Cauchy yüzeylerinin iyi davranmasını sağlayan daha güçlü bir koşuldur. Bu ayrım, Cauchy probleminin neden her uzayzamanda aynı biçimde kurulamadığını anlamamıza yardım eder.

## Yerel saat ile küresel zaman arasındaki fark

Bir gözlemci kendi dünya çizgisi boyunca bir saat taşıyabilir. Saatin ölçtüğü öz zaman, zamansı bir yol boyunca $d\tau^2=-ds^2/c^2$ ile ilişkilidir ve uygun geleceğe yönelim seçildiğinde yol boyunca artar. Fakat bundan, bütün gözlemcilerin olaylarını sıralayan tek bir küresel saat bulunduğu sonucu çıkmaz. Gödel'in örneğinin gücü tam buradadır: Yerel olarak alışık olduğumuz zamansı yönler tanımlı olsa bile uzayzamanın bütününe uzandığımızda nedensel yapı farklı davranabilir [1].

Bir benzetmeyle, küçük bir haritada doğu yönüne gitmek açıktır; ama yeterince büyük bir kürede hep doğuya gidip başladığımız boylama dönebiliriz. Bu yalnızca yerellik ile küresellik arasındaki farkı hatırlatır: Uzayzamanın zamansal geometrisi küre üzerindeki bir yürüyüşle aynı değildir ve benzetme tek başına kapalı zamansı eğri kanıtlamaz.

## Kapalı olmak geodezik olmak demek değildir

Geodezik, uygun anlamda serbest düşen bir cismin izlediği yoldur. Zamansı bir eğri ise bir gözlemcinin ışık hızını aşmadan izleyebileceği yönlere sahip olmasını söyler; bu gözlemci yol boyunca ivmeleniyor olabilir. Bu iki tanım farklıdır. Bir çözümde kapalı zamansı eğri bulmak, o çözümde mutlaka kapalı zamansı **geodezik** de bulunduğunu göstermez; mevcut örnekte de belirli bir yol için ayrıca hesap gerekir.

Benzer biçimde, koordinat zamanının azalıyor görünmesi tek başına geçmişe dönüş kanıtı değildir. Önce metrikle yolun zamansı olduğunu, sonra eğrinin gerçekten aynı uzayzaman olayına kapandığını ve gelecek yönelimiyle tutarlı olduğunu kontrol etmeliyiz. Periyodik bir açı etrafında yapılan yukarıdaki hesap, bu kontrollerin en basit örneklerinden biridir.

## Neden bir başlangıç yüzeyi arıyoruz?

Bir Cauchy yüzeyi, uygun tanımıyla, uzatılamayan her nedensel eğrinin tam bir kez kestiği yüzeydir. Böyle bir yüzey üzerindeki uygun başlangıç verileri, iyi kurulmuş alan denklemleri için geleceği ve geçmişi belirleme problemine temel oluşturur. Kapalı bir zamansı eğri varsa böyle bir yüzeyin varlığıyla çelişki ortaya çıkar: Kapalı eğri yüzeyi bir kez keserse tekrar tekrar da keser. Bu gözlem, nedensellik konusunun neden yalnızca felsefi bir zaman yolculuğu tartışması olmadığını gösterir [2].

## Kuantum kuramı hangi noktada zorlanıyor?

Kapalı zamansı eğrilerin oluşmasına doğru bir başlangıç değeri problemi kurduğumuzu düşünelim. Cauchy ufku, başlangıç verilerinin belirlediği bölgenin sınırıdır. Kay, Radzikowski ve Wald 1997'de kompakt biçimde üretilen Cauchy ufuklarında belirli sınır noktalarında, başlangıçtaki düzgün Hadamard kısa mesafe yapısının korunamadığını gösterdi [3]. Hadamard koşulu, iki noktadaki alan korelasyonunun noktalar yaklaşırken hangi tekil yapıya sahip olacağını belirler. Bu yapı bozulursa standart yerel çıkarma yöntemiyle stres tensörünü tanımlamak da sorunlu hale gelir. Sonuç, teoremin varsayımlarına uyan ufukların altında standart yarı klasik hesabın sınırını belirtir. Gödel çözümü başlı başına farklı bir küresel geometridir.

## Kaynakça

1. K. Gödel, [“An Example of a New Type of Cosmological Solutions of Einstein's Field Equations of Gravitation”](https://doi.org/10.1103/RevModPhys.21.447), *Reviews of Modern Physics* **21** (1949).
2. S. W. Hawking, [“Chronology protection conjecture”](https://doi.org/10.1103/PhysRevD.46.603), *Physical Review D* **46** (1992).
3. Kay, Radzikowski ve Wald, [Quantum Field Theory on Spacetimes with a Compactly Generated Cauchy Horizon](https://arxiv.org/abs/gr-qc/9603012) (1997).

<a href="/downloads/topic/z-12.md" download="topic-z-12.md">Markdown olarak indir (.md)</a>
