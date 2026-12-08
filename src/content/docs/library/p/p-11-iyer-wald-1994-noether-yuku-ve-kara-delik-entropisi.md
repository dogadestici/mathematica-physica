---
title: "Iyer–Wald 1994: Noether yükü ve kara delik entropisi"
description: "Kovaryant faz uzayı, Noether yükü ve seçilen kuramda entropi ifadesi."
contentType: topic
status: ready
topicId: "P.11"
groupCode: "P"
prerequisites: ["I.05", "E.10"]
prerequisiteReview: mapped
relatedTopics: ["I.05", "E.10"]
scope: |
  Kovaryant faz uzayı, Noether yükü ve seçilen kuramda entropi ifadesi.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.11" data-record-type="topic"></div>

## Eylemi değiştirirsek entropi formülü değişir mi?

Einstein kütleçekiminde durağan kara deliğin entropisini alanından hesaplarız. Maddeye ya da geometriye ait ek terimler içeren bir kütleçekim kuramı yazarsak, yine yalnızca alanı mı kullanacağız? Wald 1993'te durağan kara delikler için entropinin bir Noether yükü olarak okunabileceğini gösterdi. Iyer ve Wald 1994'te bu yolu kovaryant faz uzayı ve daha genel pertürbasyonlar üzerinden ayrıntılandırdı [1, 2].

## Hacim varyasyonundan bir sınır özdeşliğine

$\boldsymbol L$ uzayzaman üzerinde entegre edilen Lagrange formu, $\phi$ tüm dinamik alanlar olsun. İlk varyasyon

$$
\delta\boldsymbol L=\boldsymbol E\cdot\delta\phi+d\boldsymbol\theta(\phi;\delta\phi)
$$

biçimindedir. $\boldsymbol E=0$ alan denklemlerini, $\boldsymbol\theta$ parçalı integrasyonla çıkan sınır formunu gösterir. $d$ dış türevdir. Bir $\xi$ vektör alanının oluşturduğu difeomorfizm altında $\delta_\xi\phi=\mathcal L_\xi\phi$ ve $\delta_\xi\boldsymbol L=d(\xi\cdot\boldsymbol L)$ olur. Bu iki ifadeyi eşitlersek

$$
\boldsymbol J_\xi=\boldsymbol\theta(\phi;\mathcal L_\xi\phi)-\xi\cdot\boldsymbol L,
\qquad d\boldsymbol J_\xi=-\boldsymbol E\cdot\mathcal L_\xi\phi.
$$

Nokta burada vektörün diferansiyel forma iç çarpımını gösterir. Çözümler üzerinde akım kapalıdır ve yerel olarak $\boldsymbol J_\xi=d\boldsymbol Q_\xi$ yazılır. Vektörü sabit tutup doğrusal alan denklemlerini sağlayan bir varyasyon seçince $\delta\boldsymbol Q_\xi-\xi\cdot\boldsymbol\theta$ sınır integrandını elde ederiz. Arka planın simetrisi bu formun dış türevini sıfırlar. Stokes teoremi, aynı uzay diliminin iç ve dış sınırlarında hesaplanan integralleri eşitler [2].

![Kovaryant faz uzayında iç ve dış sınırların şeması.](/illustrations/iyer-wald-akis.svg)

Çatallanma yüzeyi $B$, gelecek ve geçmiş Killing ufuklarının kesişimidir. Ufuk üreteci $\chi$ burada sıfır olur, fakat türevi $\nabla_a\chi_b=\kappa\epsilon_{ab}$ genellikle sıfır değildir. $\epsilon_{ab}$ iki normal yönün binormalidir ve $\epsilon_{ab}\epsilon^{ab}=-2$ seçilir. İç sınırda kalan Noether yükü entropi terimini verir. Dış sınırda, nötr dönen örnekte, $\delta M-\Omega_H\delta J$ vardır. Böylece $\hbar=k_B=c=1$ ile $\delta M-\Omega_H\delta J=(\kappa/2\pi)\delta S$ elde edilir.

## Hesap: Alan yasası ve bir düzeltme

Lagrange yoğunluğunu $\boldsymbol L=L\,\boldsymbol\varepsilon$ biçiminde yazalım. $L$ eğrilik tensörüne bağlı olsun ve eğriliğin türevlerini içermesin. O zaman durağan entropi

$$
S=-2\pi\int_B \frac{\partial L}{\partial R_{abcd}}\epsilon_{ab}\epsilon_{cd}\,dA
$$

olur. Einstein kuramında $L=R/(16\pi G)$ ve türev $(g^{ac}g^{bd}-g^{ad}g^{bc})/(32\pi G)$'dir. Binormalle iki terimin daralması sırasıyla $-2$ ve $+2$ olur. Fark $-4$ verir ve böylece $S=A/(4G)$ çıkar.

Şimdi örnek olarak $L=(R+\alpha R^2)/(16\pi G)$ seçelim. Türev zincir kuralı gereği önceki ifadeye $1+2\alpha R$ çarpanını ekler:

$$
S=\frac{1}{4G}\int_B(1+2\alpha R)\,dA.
$$

$\alpha$ uzunluk karesi boyutundadır. $R$ ufuk kesiti boyunca sabitse çarpanı integral dışına alabiliriz. $R=0$ olan bir çözümde düzeltme sıfırdır. Bu örnek, önce kurama ait bir çözüm seçip sonra onun ufkunda eğrilik hesaplamamız gerektiğini gösterir.

## Hesabın sınırları

Yukarıdaki durağan hesapta çatallanma yüzeyi ve düzgün alanlar önemlidir. Dinamik ufuklarda entropi adayları ve Noether yükündeki belirsizlikler ayrıca incelenir [2, 3]. Iyer ve Wald'ın 1995 çalışmasında farklı entropi reçeteleri aynı mesele açısından karşılaştırıldı [4].

## Kaynakça

1. Wald, [Black Hole Entropy is Noether Charge](https://arxiv.org/abs/gr-qc/9307038) (1993).
2. Iyer ve Wald, [Some Properties of Noether Charge and a Proposal for Dynamical Black Hole Entropy](https://arxiv.org/abs/gr-qc/9403028) (1994).
3. Jacobson, Kang ve Myers, [On Black Hole Entropy](https://arxiv.org/abs/gr-qc/9312023) (1994).
4. Iyer ve Wald, [A Comparison of Noether Charge and Euclidean Methods for Computing the Entropy of Stationary Black Holes](https://arxiv.org/abs/gr-qc/9503052) (1995).

## Bağlantılı okumalar

- [Kovaryant faz uzayı ve Iyer–Wald formalizmi](/library/i/i-05-kovaryant-faz-uzayi-ve-iyerwald-formalizmi/)
- [Kara delik mekaniği ve termodinamiği](/library/e/e-10-kara-delik-mekanigi-ve-termodinamigi/)

<a href="/downloads/topic/p-11.md" download="topic-p-11.md">Markdown olarak indir (.md)</a>
