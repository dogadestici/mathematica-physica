---
title: "Skaler-tensör teorileri ve Horndeski kütleçekimi"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.06"
groupCode: "H"
prerequisites: ["H.04", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "H.04"]
scope: |
  Brans–Dicke, değişken etkin kütleçekim sabiti, nonminimal bağlaşım, Jordan/Einstein, conformal/disformal dönüşümler, Horndeski, Galileon, beyond Horndeski ve DHOST, skaler alanlı kara delikler, scalar hair, no-hair varsayımları, spontaneous scalarization, screening mekanizmaları.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.06" data-record-type="topic"></div>

## Okuma rehberi

Bir ölçümde yerçekiminin gücünü belirleyen sayının her yerde aynı olduğunu varsayıyoruz. Peki bu sayı, uzayda ve zamanda değişen bir alanın etkili görünümü olsaydı? Skaler–tensör kuramları, metrikle birlikte böyle bir skaler alanı da dinamik değişken olarak ele alır. Burada **skaler alan**, her uzayzaman noktasına bir sayı atayan $\phi(x)$ fonksiyonudur; dört-hız gibi yön taşıyan bir vektör değildir.

Yerçekiminin gücünü belirleyen $G$ sabitini doğanın her yerinde aynı kabul ediyoruz. 20. yüzyılda bazı araştırmacılar başka bir olasılığı düşünmeye başladı: Bu büyüklük, evrenin geri kalanıyla ilişkili ve uzayzamanda değişebilen bir alanın etkili görünümü olabilir miydi? Pascual Jordan’ın öncü çalışmalarının ardından Carl Brans ve Robert Dicke 1961’de bu fikri belirli bir skaler–tensör kuramında geliştirdi [1].

İlk soru, “$G$ gerçekten değişiyor” diye ilan etmek değildi; böyle bir değişimi denklemlere tutarlı biçimde koyarsak ne gibi sınanabilir sonuçlar elde edeceğimizi görmekti. Gregory Horndeski 1974’te farklı bir genel soru sordu: Bir metrik ve bir skaler alanla kurulan hangi denklemler ikinci mertebede kalabilir [2]? Onun sınıflandırması ile Brans–Dicke’nin özgül kuramı bu nedenle aynı şey değildir. Şimdi daha basit olan Brans–Dicke örneğinden başlayalım.

## Brans–Dicke denklemini okuyalım

$(-,+,+,+)$ işareti ve $c=1$ ile Jordan çerçevesinde, sınır terimleri uygun yönetilerek,

$$
S=\frac{1}{16\pi}\int d^4x\sqrt{-g}\left(\phi R-\frac{\omega}{\phi}\nabla_\mu\phi\nabla^\mu\phi\right)+S_m[g,\psi]
$$

alalım. $R$ Ricci skaleri, $g$ metrik determinantı, $\omega$ boyutsuz sabit, $\psi$ madde alanlarını temsil eder. $\phi R$ **minimal olmayan bağlaşım**dır: skaler doğrudan eğrilik katsayısında bulunur. Bu normalizasyonda $1/\phi$ etkin kütleçekim ölçeği hakkında fikir verir; deneyde ölçülen Newton sabiti genel olarak yalnızca $1/\phi$ değildir, skalerin etkileşimi de katkıda bulunur [3].

Metrik ve $\phi$ bağımsız değiştirildiğinde, sabit $\omega$ ve potansiyelsiz model için iz denklemiyle skaler varyasyonu birleştirerek

$$
(2\omega+3)\Box\phi=8\pi T,\qquad T=g^{\mu\nu}T_{\mu\nu}
$$

buluruz. $\Box=\nabla_\mu\nabla^\mu$, $T$ enerji-momentum tensörünün izidir. $2\omega+3=0$ durumunda bu ifadeyi bu katsayıya bölerek kullanamayız. Denklem, madde izinin skaler alanı kaynaklayabileceğini gösterir; $T=0$ ise alanın mutlaka sabit olması gerektiğini söylemez, çünkü homojen dalga çözümleri bulunabilir.

## Çerçeveler ve fiziksel yorum

Jordan çerçevesinde yukarıdaki örnekte madde $g_{\mu\nu}$ ile minimal bağlıdır. $\phi>0$ bölgesinde uygun sabit $\phi_0$ ile $\tilde g_{\mu\nu}=(\phi/\phi_0)g_{\mu\nu}$ konformal dönüşümü yapılabilir. Buna karşılık Einstein çerçevesinde eğrilik terimi standart Einstein–Hilbert biçimine getirilirken skalerin ve maddenin bağlaşımı yeniden düzenlenir. Dönüşüm tersinir olduğu ve ölçü birimleriyle madde de tutarlı dönüştürüldüğü sürece yalnızca aynı hesabın farklı değişkenlerle yazılmasından söz ediyoruz; tek bir terimi karşılaştırmak yeterli değildir [3].

## Horndeski ve daha geniş aile

Horndeski kuramında $\phi$, $X=-\tfrac12\nabla_\mu\phi\nabla^\mu\phi$ ve eğrilikle kurulan belirli terimler, alan denklemleri en çok ikinci mertebeden olacak şekilde birleşir [2, 4]. **Galileon**, belirli türev etkileşimleri ve simetrilerle tanımlanan modeller için kullanılan addır. Daha sonra ortaya çıkan beyond-Horndeski ve DHOST kuramlarında denklemler daha yüksek türev içerebilir; fakat uygun **dejenerasyon**, yani kısıtların faz uzayındaki değişkenleri bağımsız bırakmaması, istenmeyen ek kipi engelleyebilir. Bu sonuç her katsayı seçimi için otomatik değildir.

## Gözlem, perdeleme ve kara delikler

Bir skaler alanın yerel deneylerde görünmemesi için bazı modeller çevreye bağlı **perdeleme** mekanizmaları kullanır: örneğin chameleon’da etkin kütle, Vainshtein mekanizmasında ise türev etkileşimleri koşullara göre etkiyi bastırabilir. Bunlar aynı mekanizma değildir ve her modelde çalıştıkları ayrıca gösterilmelidir [3].

GW170817 kütleçekim dalgası ile elektromanyetik karşılığının varış zamanları, uygun varsayımlar altında dalga yayılma hızları arasındaki farkı güçlü biçimde sınırladı [5]. Bu, bütün skaler–tensör kuramlarının dışlandığı anlamına gelmez; bağlaşım ve frekans aralığı önemlidir. 2026’da Chung ve Yunes belirli eğrilik-bağlı skaler ve pseudoskaler alanları kara delik birleşmelerinin sönüm evresinde arayıp model bağımlı sınırlar buldu [6].

Kara deliklerde **skaler saç**, geometrinin yanı sıra önemsiz olmayan skaler alanla ilişkilendirilen özelliğe verilen addır. Saçsızlık teoremleri alanın potansiyeli, durağanlığı, asimptotik koşulları gibi varsayımlar altında geçerlidir. **Kendiliğinden skalerleşme** ise bazı kuramlarda belirli bir arka planın skaler pertürbasyona karşı kararsızlaşmasıyla yeni bir dal oluşmasıdır; her kara deliğin saç taşıdığı anlamına gelmez.

## Kaynakça

1. Brans, C. ve Dicke, R. H. (1961), [Mach’s Principle and a Relativistic Theory of Gravitation](https://doi.org/10.1103/PhysRev.124.925).
2. Horndeski, G. W. (1974), [Second-order scalar-tensor field equations in a four-dimensional space](https://doi.org/10.1007/BF01807638).
3. Fujii, Y. ve Maeda, K. (2003), [The Scalar–Tensor Theory of Gravitation](https://doi.org/10.1017/CBO9780511535093).
4. Kobayashi, T. (2019), [Horndeski theory and beyond: a review](https://arxiv.org/abs/1901.07183).
5. LIGO–Virgo Collaboration ve ark. (2017), [GW170817: Gravitational Waves and Gamma-rays from a Binary Neutron Star Merger](https://arxiv.org/abs/1710.05834).
6. Chung, A. K.-W. ve Yunes, N. (2026), [Black hole ringdown spectroscopy of curvature-coupled scalar and pseudoscalar fields](https://arxiv.org/abs/2506.14695).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [H.04 — f(R) kütleçekimi](/library/h/h-04-f-r-kutlecekimi/)
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/h-06.md" download="topic-h-06.md">Markdown olarak indir (.md)</a>
