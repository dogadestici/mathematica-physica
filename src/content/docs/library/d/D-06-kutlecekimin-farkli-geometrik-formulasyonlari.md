---
title: "Kütleçekimin farklı geometrik formülasyonları"
description: "Açıklamalar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "D.06"
groupCode: "D"
prerequisites: ["D.03", "C.06"]
prerequisiteReview: mapped
relatedTopics: ["C.06", "D.03", "H.09"]
scope: |
  Metrik ve Palatini formalizmi, tetrad, birinci mertebe eylemler, Einstein–Cartan, torsiyon, spin kaynakları, bağımsız bağlantı, metrik-afin yaklaşım. Farklı varyasyonların neden aynı veya farklı dinamikler verdiği ve eşdeğerlik koşulları. H.09 ile bağlantı.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="D.06" data-record-type="topic"></div>

## Okuma rehberi

Bir yüzeyi anlatmak için haritadaki mesafeleri verebiliriz. Başka bir yol, her noktaya küçük bir cetvel takıp cetvellerin komşu noktalarda nasıl döndüğünü söylemektir. Genel görelilikte de geometriyi metrik, bağlantı veya yerel dik bazlar üzerinden kurabiliriz. Bu bölümün sorusu şu: Hangi değişkenleri bağımsız seçersek aynı denklemlere ulaşırız; hangi değişiklikler gerçekten yeni fizik getirir? [1, 2]

Kütleçekimi geometriyle anlatmak, geometriyi mutlaka tek bir bağlantıyla kurmak zorunda olduğumuz anlamına gelir mi? Standart genel görelilikte metrikle belirlenen Levi-Civita bağlantısı kullanılır. Élie Cartan 1920’lerde torsiyona da izin veren geometrik yapılar üzerinde çalışarak bu varsayımı genişleten sorulara kapı açtı.

Sonradan geliştirilen Einstein–Cartan yaklaşımında, belirli koşullarda madde spin yoğunluğu torsiyonla ilişkilendirilir [tarihsel ve teknik derleme](https://arxiv.org/abs/gr-qc/0606062). Einstein’ın 1928’de araştırdığı uzak paralellik ise farklı bir birleşik alan girişimiydi; modern teleparallel eşdeğerlik de bu tarihsel modellerle otomatik olarak özdeş değildir. Şimdi metriği ve bağlantıyı nasıl seçtiğimize göre aynı görünen kelimelerin neden farklı denklemler anlatabileceğini göreceğiz.

## Önce neyi ölçmek istiyoruz?

Bir masanın üzerinde iki ok çizelim. Oklar aynı noktadaysa yönlerinin aynı olup olmadığını söylemek kolaydır. Şimdi oklardan birini bir kürenin kuzey kutbuna, diğerini ekvatora yerleştirelim. Birbirinden uzakta duran bu iki oku hangi kurala göre karşılaştıracağız? İşte bağlantı böyle bir soruya cevap verir: Bir vektörü bir eğri boyunca taşırken hangi değişimi “yönünü korumak” sayacağımızı belirtir.

Metrik başka bir soruya cevap verir: Bir vektörün uzunluğu nedir; iki vektör arasındaki iç çarpım nedir? Bunlar farklı sorulardır. Yine de olağan genel görelilikte bağlantıyı öyle seçeriz ki taşıma sırasında metrikle ölçülen uzunluk ve açılar korunur. Bu özelliğe **metrik uyumluluğu** denir. Dahası torsiyonun sıfır olmasını istersek bağlantı artık serbestçe seçilemez: metrik onu tek başına belirler [1].

## Metrik ve bağlantı

Metrik $g_{\mu\nu}$ uzunluk ve açıları belirler. **Bağlantı** $\Gamma^\rho{}_{\mu\nu}$ ise vektörlerin farklı noktalarda nasıl karşılaştırıldığını söyler. Metriğe uyumlu ve torsiyonsuz tek bağlantı, Levi-Civita bağlantısıdır. **Torsiyon**, bağlantının alt indislerinin antisimetrik kısmıdır:

$$
T^\rho{}_{\mu\nu}=\Gamma^\rho{}_{\mu\nu}-\Gamma^\rho{}_{\nu\mu}.
$$

Bu tanımda bağlantı $\nabla_\mu v^\rho=\partial_\mu v^\rho+\Gamma^\rho{}_{\mu\nu}v^\nu$ biçimindedir. Torsiyon ve eğrilik ayrı kavramlardır: biri bağlantının yerel antisimetrik kısmıyla, diğeri paralel taşımanın yol bağımlılığıyla ilgilidir.

**Metrik formülasyonda** $g$ bağımsız değişkendir ve bağlantı baştan Levi-Civita seçilir. Einstein–Hilbert eylemi metrikle değiştirilerek Einstein denklemleri bulunur. **Palatini formülasyonunda** ise metrik ve bağlantı başlangıçta bağımsız değişkenlerdir. Bağlantı denklemi sonradan çözülür; bağımsız seçilmiş olması onun mutlaka bağımsız yayılan bir fiziksel alan olduğu anlamına gelmez [1].

### Küçük bir hesap: düzlemde değişen bağlantı

Düzlemi kutupsal $(r,\varphi)$ koordinatlarıyla yazalım: $ds^2=dr^2+r^2d\varphi^2$. Düzlem eğri değildir ama koordinat doğrultuları konumla değişir; bu yüzden Levi-Civita bağlantısının bazı bileşenleri sıfır değildir. Örneğin

$$
\Gamma^r{}_{\varphi\varphi}=-r,\qquad \Gamma^\varphi{}_{r\varphi}=\Gamma^\varphi{}_{\varphi r}=\frac1r.
$$

Burada $r>0$ alıyoruz; koordinatların kendisi orijinde uygun değildir. Alt indisleri değiştirdiğimizde bileşenler aynı kaldığı için torsiyon sıfırdır. Ayrıca eğrilik tensörü de sıfırdır: bu, düz Öklid düzlemidir. Örnek bize şu uyarıyı yapar: Bağlantı bileşenlerinin sıfırdan farklı olması tek başına eğrilik ya da torsiyon bulunduğunu göstermez. Koordinat seçiminin etkisini geometrik tensörlerden ayırmalıyız.

## Eşdeğerlik hangi koşullarda geçerli?

Dört boyutta, bağlantı torsiyonsuz varsayılır, madde eylemi bağlantıya doğrudan bağlanmaz ve eylem sıradan Einstein–Hilbert eylemi olarak alınırsa bağlantıya göre varyasyon $\nabla_\lambda g_{\mu\nu}=0$ sonucunu verir. Böylece bağlantı Levi-Civita olur ve metrik denklemi bildiğimiz Einstein denklemine döner. Bu sonuç, uygun sınır koşulları ve terslenebilir metrik varsayar.

Bu varsayımları değiştirirsek sonuç otomatik olarak aynı kalmaz. Örneğin eğrilik skalerinin genel bir $f(R)$ fonksiyonu veya bağlantıya doğrudan bağlanan madde kullanıldığında bağlantı denklemi farklıdır. Torsiyona baştan izin verilen genel metrik-afin Palatini yaklaşımında ek projektif serbestlik de görülebilir; eşdeğerlik iddiası o serbestliğin nasıl ele alındığı belirtilmeden kurulmaz [1].

## Tetrad ve birinci mertebe yaklaşımı

**Tetrad** $e^a{}_{\mu}$, her noktadaki yerel Minkowski bazını koordinat bazına bağlayan dört bağımsız bir-form ailesidir. $a,b=0,1,2,3$ yerel indisler ve $\eta_{ab}=\mathrm{diag}(-1,1,1,1)$ ile

$$
g_{\mu\nu}=\eta_{ab}e^a{}_{\mu}e^b{}_{\nu}.
$$

Aynı metrik, tetradın yerel Lorentz dönüşümüyle değişmesi altında korunur. Spin bağlantısı $\omega^a{}_b$, bu yerel bazların birbirine göre değişimini takip eder. Diferansiyel formlarla torsiyon ve eğrilik

$$
T^a=de^a+\omega^a{}_b\wedge e^b,\qquad
R^a{}_b=d\omega^a{}_b+\omega^a{}_c\wedge\omega^c{}_b
$$

olur. $\wedge$ dış çarpımdır. Tetrad ve bağlantının bağımsız değiştirildiği eylem **birinci mertebe** olarak adlandırılır. Tetradlar, yerel Lorentz grubunun spinor gösterimleri üzerinden fermiyonları geometriye bağlamakta özellikle kullanışlıdır [1].

### Aynı metrik, farklı yerel cetveller

Düzlemde bir noktada doğu ve kuzeyi iki dik birim vektörle gösterebiliriz. Aynı iki yönü başka bir araştırmacı aynı noktada birlikte döndürerek seçebilir. İkisinin cetvelleri farklıdır ama ölçtükleri uzunluk aynıdır. Tetraddaki yerel Lorentz serbestliği bu fikrin uzayzaman karşılığıdır: dört yerel baz vektörünü, Minkowski iç çarpımını koruyacak şekilde değiştiririz.

$e^a$ ve $\omega^a{}_b$ formüllerindeki üst ve alt yerel indisler, cetvellerin hangi yönünü kullandığımızı belirtir. $de^a$ tetradın uzayzamanda değişimidir; $\omega^a{}_b\wedge e^b$ ise yerel bazın dönüşünü hesaba katar. İkisi birlikte $T^a$ torsiyonunu verir. Ayrı ayrı terimlere bakıp torsiyon hakkında hüküm vermek yerine toplamın sıfır olup olmadığına bakarız.

## Spin torsiyona kaynak olduğunda

Einstein–Cartan kuramında bağlantının torsiyon taşımasına izin verilir. Maddenin bağlantıya göre varyasyonu **spin yoğunluğu** adı verilen kaynağı verir. Standart en basit kuramda torsiyon denklemi cebirseldir: torsiyon, spin yoğunluğuyla yerel olarak ilişkilidir; bağımsız olarak yayılan bir dalga gibi ele alınmaz. Spin kaynağı yoksa uygun koşullarda torsiyon sıfırlanır ve olağan genel göreliliğe dönülür [2].

Spin sözcüğü burada yalnızca dönen büyük bir cismin açısal momentumu değildir; alanın içsel Lorentz dönüşümüne ilişkin yoğunluktur. Ayrıntılı sonuçlar seçilen madde eylemine ve bağlantının kısıtlarına bağlıdır. Bu farklı formülasyonların sınırları ve genişletilmiş teoriler [ilgili ileri bölümde](/library/h/h-09-torsiyon-teleparallel-ve-metrik-afin-kutlecekim/) ayrıca incelenebilir.

Nikodem Popławski’nin [2025 ön baskısı](https://arxiv.org/abs/2509.11468), belirli spin-akışkanı ve parçacık üretimi varsayımlarıyla Einstein–Cartan çöküş modelini inceliyor. Böyle bir modelde önerilen sıçrama, bütün tekilliklerden kaçışı kanıtlayan genel bir teorem veya deneysel olarak doğrulanmış sonuç değildir.

## Kaynakça

1. Kirill Krasnov ve Roberto Percacci, [“Gravity and Unification: A review”](https://arxiv.org/abs/1712.03061), özellikle klasik tetrad ve birinci mertebe formülasyon tartışması.
2. Andrzej Trautman, [“Einstein–Cartan Theory”](https://arxiv.org/abs/gr-qc/0606062): torsiyon, spin ve Einstein–Cartan denklemleri.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [C.06 — Diferansiyel formlar ve Cartan formalizmi](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/)
### İlgili konular
- [H.09 — Torsiyon, teleparallel ve metrik-afin kütleçekim](/library/h/h-09-torsiyon-teleparallel-ve-metrik-afin-kutlecekim/)

<a href="/downloads/topic/d-06.md" download="topic-d-06.md">Markdown olarak indir (.md)</a>
