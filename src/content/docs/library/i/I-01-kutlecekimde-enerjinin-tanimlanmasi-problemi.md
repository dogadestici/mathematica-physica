---
title: "Kütleçekimde enerjinin tanımlanması problemi"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "I.01"
groupCode: "I"
prerequisites: ["D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03"]
scope: |
  Eşdeğerlik ilkesi, yerel kütleçekim enerjisi sorunu, genel kovaryans, madde T_mu_nu ve kütleçekim alanı, Einstein/Landau–Lifshitz pseudotensörleri, koordinat bağımlılığı, global/quasi-local nicelikler, Noether akımı ve potansiyeli, superpotential, asimptotik simetri.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="I.01" data-record-type="topic"></div>

## Okuma rehberi

Bir odada duran bir cismin enerjisini ölçmek için bir gözlemci ve bir ölçüm düzeni seçebiliriz. Peki bir kara deliğin çevresindeki **kütleçekim alanının enerjisi** tam olarak nerede bulunur? Genel görelilikte bu soru, elektromanyetik alanın enerjisini hesaplamaktan daha inceliklidir. Madde ve ışınımın enerji-momentum tensörü $T_{\mu\nu}$ vardır; fakat bu tensörün kütleçekim alanının bütün enerjisini tek başına içerdiğini söyleyemeyiz.

Einstein 1915’te kütleçekimini uzayzaman geometrisiyle ilişkilendirdiğinde korunum yasasının nasıl ifade edileceği hemen önemli hâle geldi. 1916’daki çalışmalarında koordinata bağlı enerji ifadeleri kullandı. Sorun yalnızca bir formül bulmak değildi: Aynı fiziksel durumu anlatan farklı koordinatlarda bu formülün ne anlama geldiğini açıklamak gerekiyordu [1].

Göttingen’de David Hilbert de genel görelilikte enerji ve korunumun rolüyle ilgileniyordu. Emmy Noether’in 1918 çalışması, bu tartışmaya daha genel bir matematiksel kapı açtı: Eylemin sürekli simetrileriyle korunum bağıntıları arasında nasıl bir ilişki vardır ve dönüşümler keyfî fonksiyonlara bağlı olduğunda ne değişir [2]? Modern kütleçekim yükleri bu iki hikâyenin —geometrinin ve simetrinin— devamında gelişti. Noether’in teoremi tek başına her uzayzamanda benzersiz bir toplam enerji bulunduğu anlamına gelmez.

## Yerel ölçüm ve eşdeğerlik ilkesi

$(-,+,+,+)$ işaretini kullanacağız. Bir gözlemcinin birim zamansı dört-hızı $u^\mu$ ise o gözlemcinin ölçtüğü madde enerjisi yoğunluğu

$$
\rho=T_{\mu\nu}u^\mu u^\nu
$$

olur. Bu ifadenin değeri genel olarak gözlemciye bağlıdır; buna rağmen tensör geometrik bir nesnedir. Genel görelilikte madde alanlarının denklemleri ve Einstein denklemleriyle uyumlu olarak

$$
\nabla_\mu T^{\mu\nu}=0
$$

elde edilir. $\nabla$ metrikle uyumlu Levi-Civita kovaryant türevidir. Bu, yerel bir korunum denklemidir. Fakat kovaryant türevde bağlantı terimleri bulunduğundan, ifadeyi genel olarak sıradan bir $\partial_\mu$ diverjansına dönüştürüp keyfî bir bölgede değişmeyen toplam enerji çıkaramayız.

Serbest düşen bir gözlemcinin çevresinde uygun koordinatlarla tek bir noktada bağlantı katsayıları sıfırlanabilir. Bu, o noktada fiziksel eğriliğin ve gelgit etkilerinin mutlaka yok olduğu anlamına gelmez: Eğrilik tensörü genel olarak sıfır değildir. Bu yerel koordinat özgürlüğü, evrensel ve sıradan yerel bir kütleçekim enerji yoğunluğu bulmanın neden zor olduğunu anlamaya yardımcı olur; tek başına bütün olası enerji tanımlarına karşı bir teorem değildir [3].

## Pseudotensör neyi başarıyor, neyi başaramıyor?

Bazı gösterimlerde madde ve kütleçekimi temsil eden ifadeler bir araya getirilerek şematik olarak

$$
\partial_\mu\!\left[\sqrt{-g}\,(T^{\mu\nu}+t^{\mu\nu})\right]=0
$$

yazılır. Burada $t^{\mu\nu}$ seçilen yapıya bağlı bir **enerji-momentum pseudotensörüdür**; $g$ metrik determinantıdır. Farklı tanımlar farklı yoğunluk ağırlıkları ve indis düzenleri kullanabildiğinden bu ifade belirli bir formülün yerine geçen evrensel tanım değildir. Önemli nokta şudur: $t^{\mu\nu}$ genel koordinat dönüşümlerinde bir tensör gibi davranmaz. Bununla birlikte uygun koordinat ve sınır koşullarında yararlı toplam yükler elde edilebilir [3].

## Simetri ile yük arasındaki köprü

Şimdi $\xi^\mu$ bir Killing vektörü, yani metriğin sürekli bir izometrisinin üreteci olsun: $\nabla_{(\mu}\xi_{\nu)}=0$. Madde akımını $j^\mu=T^{\mu\nu}\xi_\nu$ tanımlayalım. $T^{\mu\nu}$ simetrik ve kovaryant korunmuşsa

$$
\nabla_\mu j^\mu=(\nabla_\mu T^{\mu\nu})\xi_\nu
+T^{\mu\nu}\nabla_\mu\xi_\nu=0.
$$

İlk terim korunumdan, ikincisi simetrik tensörle antisimetrik türevin çarpılmasından sıfır olur. Akımı uygun hacim üzerinde integre etmek, sınırdan akı yoksa korunmuş bir nicelik verir. Ancak genel bir dinamik uzayzamanda zamansı Killing vektörü bulunmayabilir; bu yapıyı orada varmış gibi kullanamayız. Ayrıca bu $j$, tek başına yerel kütleçekim enerjisinin tanımı değildir.

![Kütleçekimde enerji sorusunda yerel, sonlu bölge ve sonsuzdaki yükler.](/illustrations/kutlecekim-enerji-yukleri.svg)

## Sonsuzda ve sonlu bölgede enerji

1960’ların başında Arnowitt, Deser ve Misner (ADM), asimptotik olarak düz bir uzayzamanda uzaysal sonsuzdaki enerji ve momentumu Hamiltonyen yaklaşımla tanımladı [4]. Bondi ve çalışma arkadaşları ise ışınımın uzaklara ulaştığı **ışıksı sonsuzda** zamanla değişen bir kütleyi inceledi [5]. İki soru farklıdır: Biri uygun bir uzaysal dilimin sonsuzdaki yükünü, diğeri dışarı taşınan radyasyonla değişen yükü ele alır.

Sonlu bir kapalı yüzeye iliştirilen **yarı-yerel** tanımlar da vardır. Bunlar yüzey geometrisi, referans seçimi ve önerilen yapıya göre farklılaşabilir. İleride Komar, ADM, Bondi ve Brown–York yüklerini karşılaştırırken önce “hangi yüzey, hangi simetri ve hangi sınır koşulu?” diye soracağız.

2025’te Rignon-Bret ve Speziale, kütleçekim dalgaları için gelecek ışıksı sonsuzda uzaysal olarak yerel bir enerji yoğunluğu önerisini inceledi [6]. Buradaki yerellik, seçilen asimptotik sınır ve zaman boyunca yapılan ölçüm koşullarıyla ilgilidir; bütün uzayzamanda evrensel bir yerel kütleçekim enerji tensörü bulunduğu iddiası değildir.

## Kaynakça

1. Einstein, A. (1916), [The Foundation of the General Theory of Relativity](https://einsteinpapers.press.princeton.edu/vol6-trans/146).
2. Noether, E. (1918; İngilizce çeviri), [Invariant Variation Problems](https://arxiv.org/abs/physics/0503066).
3. Szabados, L. B. (2009), [Quasi-Local Energy-Momentum and Angular Momentum in General Relativity](https://doi.org/10.12942/lrr-2009-4).
4. Arnowitt, R., Deser, S. ve Misner, C. W. (1962), [The Dynamics of General Relativity](https://arxiv.org/abs/gr-qc/0405109).
5. Bondi, H., van der Burg, M. G. J. ve Metzner, A. W. K. (1962), [Gravitational waves in general relativity VII](https://doi.org/10.1098/rspa.1962.0161).
6. Rignon-Bret, A. ve Speziale, S. (2025), [Spatially local energy density of gravitational waves](https://doi.org/10.1007/JHEP03(2025)048).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/i-01.md" download="topic-i-01.md">Markdown olarak indir (.md)</a>
