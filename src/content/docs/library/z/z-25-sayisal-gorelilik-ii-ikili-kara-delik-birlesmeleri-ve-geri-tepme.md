---
title: "Sayısal görelilik II: ikili kara delik birleşmeleri ve geri tepme"
description: "Sayısal görelilik II: ikili kara delik birleşmeleri ve geri tepme"
contentType: topic
status: ready
topicId: "Z.25"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Sayısal görelilik II: ikili kara delik birleşmeleri ve geri tepme konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.25" data-record-type="topic"></div>

## Birleşmeyi neden bilgisayar çözmek zorunda kaldı?

İki kara delik birbirine yaklaşırken uzayzamanın eğriliği güçlenir, hızlar artar ve doğrusal olmayan Einstein denklemleri önem kazanır. Uzak yörüngelerde post-Newton yaklaşımı, son evrede ise tek kara delik pertürbasyonları yararlıdır; aradaki birleşme için tam sayısal evrim gerekir.

Bu geçişin hesaplanması uzun süre sayısal kararsızlıklarla engellendi. 2005'te Frans Pretorius genelleştirilmiş harmonik denklemler ve uygun sayısal yöntemlerle ikili kara deliğin birleşmesini baştan sona evrimleştirdi [1]. Ardından Campanelli ve çalışma arkadaşları ile Baker ve çalışma arkadaşları, bağımsız olarak **hareketli puncture** yöntemleriyle BSSN temelli başarılı evrimler gösterdiler [2, 3]. Bunlar aynı tekniğin farklı adları değil, farklı formülasyon ve ayar seçimleriyle ulaşılan önemli adımlardır.

## Bir simülasyonun parçaları

Önce kütleler, spinler ve yörüngeye ilişkin başlangıç verisi seçilir; bu veriler Hamiltonyen ve momentum kısıtlarını yaklaşık değil, seçilen çözüm yönteminin hassasiyeti içinde sağlamalıdır. Ardından uzaysal ağ ve zaman adımlarıyla evrim denklemleri çözülür. Son olarak ufukların geometrisi ve uzak bölgedeki dalga çıkarılır.

Hesaplamanın üç temel evresi vardır: **sarmal düşüş**, ortak ufkun ortaya çıktığı **birleşme** ve son kara deliğin pertürbasyonlarının söndüğü **ringdown**. Bu evrelerin sınırları gözlenebilir ve kullanılan tanıma göre belirlenir; tek bir koordinat grafiğindeki görüntü tüm fiziksel süreç demek değildir.

## Geri tepme nereden gelir?

Kütleçekim dalgaları enerjiyle birlikte momentum da taşıyabilir. Yayılan toplam momentum her yönde eşit değilse geriye kalan kara delik ters yönde momentum kazanır. Uzakta uygun bir çerçevede momentum korunumu şematik olarak

$$
\mathbf P_{\rm final}=\mathbf P_{\rm initial}-\mathbf P_{\rm rad}
$$

şeklindedir. Başlangıç kütle merkezi çerçevesinde $\mathbf P_{\rm initial}=0$ seçersek, küçük son hızlar için yaklaşık

$$
\mathbf v_{\rm kick}\simeq-\frac{\mathbf P_{\rm rad}}{M_{\rm final}}.
$$

Bu son ifade $G=c=1$ ve $v_{\rm kick}\ll c$ için yazılmıştır; yüksek hızlarda göreli enerji-momentum bağıntısı kullanılmalıdır. Tam simetrik bir konfigürasyonda ilgili yönlerdeki katkılar birbirini götürebilir. Eşit olmayan kütleler ve uygun spin yönleri anizotropiyi değiştirir; sayısal sonuçlar verilen başlangıç konfigürasyonuna bağlıdır.

## Sonuca neden güvenelim?

Bir dalga biçimi çizmek yeterli değildir. Ağ aralığı küçültülerek **yakınsama**, kısıt ihlalleri, dış sınırın uzaklığı ve dalganın çıkarıldığı yarıçapın etkisi sınanır. Enerji ve açısal momentum dengesi, ufuk ölçümleri ve farklı kodların karşılaştırılması bağımsız kontroller sağlar. Başlangıç verisinin üretebildiği geçici “junk radiation” da fiziksel sinyalden ayrılmalıdır.

Kütleçekim dalgası modeli hazırlarken sayısal görelilik sonuçları PN, EOB ve kara delik pertürbasyon teorisiyle karşılaştırılır. Sayısal model her olası parametre için ayrı simülasyon yapılmasını gerektirdiğinden, kapsanan kütle ve spin aralığı önemlidir.

## Kaynakça

1. F. Pretorius, [“Evolution of Binary Black-Hole Spacetimes”](https://doi.org/10.1103/PhysRevLett.95.121101), *Physical Review Letters* **95** (2005).
2. M. Campanelli ve çalışma arkadaşları, [“Accurate Evolutions of Orbiting Black-Hole Binaries without Excision”](https://doi.org/10.1103/PhysRevLett.96.111101), *Physical Review Letters* **96** (2006).
3. J. G. Baker ve çalışma arkadaşları, [“Gravitational-Wave Extraction from an Inspiraling Configuration of Merging Black Holes”](https://doi.org/10.1103/PhysRevLett.96.111102), *Physical Review Letters* **96** (2006).

<a href="/downloads/topic/z-25.md" download="topic-z-25.md">Markdown olarak indir (.md)</a>
