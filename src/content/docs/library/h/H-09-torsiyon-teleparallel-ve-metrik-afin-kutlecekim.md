---
title: "Torsiyon, teleparallel ve metrik-afin kütleçekim"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.09"
groupCode: "H"
prerequisites: ["H.01", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["C.04", "H.01"]
scope: |
  Eğrilik, torsiyon, nonmetricity, Einstein–Cartan ve spin, Weitzenböck bağlantısı, TEGR, torsion scalar, f(T), symmetric teleparallel, nonmetricity scalar, f(Q), geometrik kütleçekim üçlüsü, metrik/torsiyon/nonmetricity karşılaştırması ve eşdeğerlik sınırları. Torsiyon skalerini enerji-momentum iziyle karıştırma.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.09" data-record-type="topic"></div>

## Okuma rehberi

Bir paralel taşıma işleminin sonucu seçtiğimiz yola bağlı olabilir. Ama bir bağlantıyı tanımlayan tek özellik eğrilik değildir: taşımanın yerel simetrisizliği olan torsiyon ve metriğin bağlantıya göre değişimi olan metrik-uyumsuzluk da incelenebilir. Bu üç kavramı birbiriyle özdeşleştirmemek, alternatif geometrik kütleçekim kuramlarını anlamanın ilk adımıdır.

Einstein 1915’te genel göreliliğin alan denklemlerine ulaştığında kütleçekimi uzayzaman geometrisiyle anlatıyordu. Bugünkü dilimizde bu kuramın standart geometrisinde metrikle belirlenen Levi-Civita bağlantısı kullanılır: bu bağlantının torsiyonu ve metrik-uyumsuzluğu sıfırdır, fakat eğriliği sıfır olmak zorunda değildir. Madde ve ışınımın enerji-momentumu ile eğrilik arasındaki ilişki Einstein denklemlerinde ifade edilir. Peki geometrinin başka özellikleri de fiziksel bir rol üstlenebilir miydi?

Élie Cartan 1920’lerin başında bu soruya giden farklı bir yol açtı. Torsiyona izin veren bir geometri üzerinde çalıştı ve 1923’te maddenin içsel açısal momentum yoğunluğunu torsiyonla ilişkilendiren bir kütleçekim yaklaşımı önerdi [1]. Buradaki tarih sırasına dikkat edelim: elektronun kuantum spini daha sonra, 1925’te ortaya kondu. Cartan’ın kullandığı içsel açısal momentum kavramını bugünkü parçacık spiniyle düşünmeden özdeşleştirmek onun tarihsel çıkış noktasını geriye doğru yeniden yazmak olur. Sonraki yıllarda spinli maddeyle torsiyon ilişkisi Einstein–Cartan kuramı içinde yeniden ele alındı.

Einstein ise 1928’de başka bir sorunla uğraşıyordu: kütleçekimi ve elektromanyetizmayı tek bir geometrik çatı altında birleştirmek. Bunun için uzak paralellik ya da *Fernparallelismus* adı verilen yaklaşımı kullandı [2]. Yerel çerçeveler, yani tetradlar yardımıyla farklı noktalardaki yönleri karşılaştırmanın yeni bir yolunu araştırdı. Bu yapıda uygun bağlantının eğriliği sıfır olabilirken torsiyonu sıfır olmak zorunda değildir. Einstein’ın hedeflediği birleşik alan kuramı kabul görmüş bir fizik kuramına dönüşmedi; fakat uzak paralellik fikri yaşamaya devam etti.

Bugünkü teleparallel ve simetrik teleparallel formülasyonlarla tarihsel çalışmalar arasında bu nedenle bir akrabalık vardır. Uygun bağlantı, eylem, sınır ve madde koşullarıyla genel göreliliğin denklemleri torsiyon veya metrik-uyumsuzluk kullanan değişkenlerle de ifade edilebilir. Cartan’ın ve Einstein’ın özgün modelleriyle bu modern eşdeğer formülasyonların amaç ve ayrıntıları aynı değildir. Şimdi bu üç geometrik özelliği birbirinden ayıralım.

## Üç geometrik nicelik

Bir afin bağlantının katsayılarını $\Gamma^\rho{}_{\mu\nu}$, metriği $g_{\mu\nu}$ ile gösterelim. Bu bölümde $\nabla_\mu v^\rho=\partial_\mu v^\rho+\Gamma^\rho{}_{\mu\nu}v^\nu$ seçiyoruz: ilk alt indis türev yönüdür. Torsiyon ve metrik-uyumsuzluk

$$
T^\rho{}_{\mu\nu}=\Gamma^\rho{}_{\mu\nu}-\Gamma^\rho{}_{\nu\mu},\qquad
Q_{\alpha\mu\nu}=\nabla_\alpha g_{\mu\nu}
$$

olsun. $R^\rho{}_{\sigma\mu\nu}(\Gamma)$ ise aynı bağlantının eğrilik tensörüdür. Bazı kaynaklar $Q$ için ters işaret kullanır. Levi-Civita bağlantısı $\mathring\Gamma$, verilen metriğin torsiyonsuz ve metrikle uyumlu bağlantısıdır; eğriliği genel olarak sıfır değildir.

![Üç geometrik anlatımın bağlantı koşulları.](/illustrations/geometrik-uclu.svg)

## Aynı Einstein denklemleri, farklı anlatımlar

**TEGR**, genel göreliliğin teleparallel eşdeğeridir: uygun düz ($R^\rho{}_{\sigma\mu\nu}(\Gamma)=0$), metrik uyumlu bağlantı kullanılır ve torsiyon sıfır olmak zorunda değildir. Uygun işaret seçiminde Levi-Civita Ricci skaleri ile torsiyon skaleri $\mathbb T$ arasında

$$
\mathring R=-\mathbb T+\mathcal B
$$

özdeşliği vardır [3]. Burada $\mathcal B$ torsiyon izinden kurulan bir toplam diverjanstır; tanımındaki işaretler bağlantı ve torsiyon konvansiyonuna bağlıdır. İlgili sınır koşulları ve madde bağlaşımları tutarlı seçildiğinde iki eylem aynı yerel metrik dinamiğini verir. Düz olan teleparallel bağlantıdır; bu, aynı metriğin Levi-Civita eğriliğinin de sıfır olduğu anlamına gelmez.

**Simetrik teleparallel** yaklaşımda seçilen afin bağlantının eğriliği ve torsiyonu sıfır, metrik-uyumsuzluğu genel olarak sıfırdan farklıdır. Uygun kuadratik $\mathbb Q$ skaleriyle kurulan eşdeğer eylem de Einstein–Hilbert eyleminden bir sınır terimi kadar ayrılır [4]. Bağlantı, koordinat seçimi, sınırlar ve maddeye bağlaşım açıkça belirtildiğinde bu eşdeğerlik anlaşılır; her genelleştirme eşdeğer değildir.

## Doğrusal olmayan fonksiyon neyi değiştirir?

$f(\mathbb T)$, torsiyon skalerinin doğrusal olmayan bir fonksiyonunu; $f(\mathbb Q)$ ise metrik-uyumsuzluk skalerinin bir fonksiyonunu eyleme koyar. $f(\mathbb T)=\mathbb T$ eşdeğer kuramın özel bir seçimidir, fakat örneğin $f(\mathbb T)=\mathbb T+\alpha\mathbb T^2$ için sınır terimi doğrusal olmayan fonksiyonun içine girdiğinden otomatik olarak $f(\mathring R)$ kuramı elde edilmez. Bağlantı veya tetrad ve spin bağlantısının tutarlı seçimi önemlidir.

H.05’teki $f(R,T)$ içindeki $T$ **enerji-momentum iziydi**; buradaki $\mathbb T$ torsiyon skaleridir. Aynı harfin yaygın kullanılması bunları aynı nesne yapmaz.

## Einstein–Cartan ve metrik-afin yapı

Einstein–Cartan kuramında metrik uyumlu bağlantının torsiyonuna izin verilir. En basit biçiminde maddenin içsel spin yoğunluğu torsiyonu cebirsel olarak kaynaklar; bu, torsiyonun her modelde bağımsız yayılan bir dalga olduğu anlamına gelmez [1]. **Metrik-afin** yaklaşımda metrik ve bağlantı bağımsız ele alınır; hangi torsiyon, eğrilik veya metrik-uyumsuzluk bileşenlerinin dinamik olduğu eyleme ve kısıtlara bağlıdır.

2023’te yayımlanan metrik-afin kuramlar üzerine bir araştırma [5], eğrilik skalerinin hacim ve sınır katkıları üzerinden farklı formülasyonları ortak bir çerçevede inceler. 2024’te $f(Q)$ kuramının Hamiltonyen yapısı üzerine yapılan çalışma [6], kısıt analizinin teknik güçlüklerini tartışır. Bu çalışmalar, tüm $f(Q)$ modellerinin aynı sayıda sağlıklı kip taşıdığını kanıtlamaz.

## Kaynakça

1. Hehl, F. W. ve ark. (1976), [General Relativity with Spin and Torsion: Foundations and Prospects](https://doi.org/10.1103/RevModPhys.48.393).
2. Sauer, T. (2006), [Field equations in teleparallel spacetime: Einstein’s Fernparallelismus approach toward unified field theory](https://arxiv.org/abs/physics/0405142).
3. Aldrovandi, R. ve Pereira, J. G. (2013), [Teleparallel Gravity: An Introduction](https://doi.org/10.1007/978-94-007-5143-9).
4. Jiménez, J. B., Heisenberg, L. ve Koivisto, T. (2018), [Coincident General Relativity](https://arxiv.org/abs/1710.03116).
5. [Modified gravity: A unified approach to metric-affine models](https://doi.org/10.1063/5.0150038) (2023).
6. [Hamiltonian Analysis of f(Q) Gravity and the Failure of the Dirac–Bergmann Algorithm for Teleparallel Theories of Gravity](https://doi.org/10.1002/prop.202300185) (2024).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [H.01 — Genel göreliliğin sınırları ve alternatif teorilerin doğuşu](/library/h/h-01-genel-goreliligin-sinirlari-ve-alternatif-teorilerin-dogusu/)
- [C.04 — Bağlantılar, paralel taşıma ve geodezikler](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/)

<a href="/downloads/topic/h-09.md" download="topic-h-09.md">Markdown olarak indir (.md)</a>
