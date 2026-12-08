---
title: "Kerr hipotezini parametrize etmek: Kerr-benzeri metrikler"
description: "Kerr hipotezini parametrize etmek: Kerr-benzeri metrikler"
contentType: topic
status: ready
topicId: "Z.10"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kerr hipotezini parametrize etmek: Kerr-benzeri metrikler konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.10" data-record-type="topic"></div>

## Bir çözümü sınamak için onu nasıl değiştireceğiz?

Kerr metriği, uygun varsayımlar altında dönen kara deliğin dış geometrisini verir. Gözlemde ise ölçtüğümüz şey doğrudan metrik değil; yıldız yörüngesi, ışık tayfı, görüntü veya kütleçekim dalgasıdır. Bu gözlemlerin Kerr öngörüleriyle uyuşup uyuşmadığını sınamak için bazen metriğe sıfır olduğunda Kerr'e dönen ek parametreler koyarız [1].

Burada ince bir ayrım var: **Kerr-benzeri parametrik metrik**, bir gözlem şablonu olabilir. Onun otomatik olarak Einstein denklemlerinin vakum çözümü, tutarlı bir madde modeli veya kararlı bir kara delik olduğunu varsayamayız. Tim Johannsen'in çalışmaları bu tür parametrik geometrilerde ufuk ve olası patolojilerin ayrıca incelenmesi gerektiğini vurgular [1].

## Önce temel parametreler

$G=c=1$ ile Kerr'de $a=J/M$ uzunluk boyutundadır. Boyutsuz dönüş parametresi $\chi=J/M^2$ kullanıldığında Kerr'in kütle dört-kutbu

$$
Q_{\rm Kerr}=-Ma^2=-\chi^2 M^3
$$

olur. Şimdi yalnızca bir fenomenolojik örnek olarak

$$
Q=-\chi^2M^3+\delta Q
$$

yazalım. $\delta Q=0$ Kerr değeridir; sıfırdan farklı bir değer, seçilen çok-kutup tanımı ve model içinde bu bağıntıdan sapmayı gösterir. Bu denklem kendi başına bütün bir metrik tanımlamaz. Bir metrik yazmak, ek bileşenleri ve sınır koşullarını da belirtmeyi gerektirir.

Bir örnek: $\chi=0.5$ için Kerr sonucu $Q=-0.25M^3$'tür. Bir modelde $\delta Q=0.02M^3$ seçilirse $Q=-0.23M^3$ elde edilir. Bunun gerçek bir gözlemsel sonuç değil, işaret ve birim kontrolü için seçilmiş bir sayı olduğuna dikkat edin.

## Bir parametrik metriğe ne sormalıyız?

Önce sapma parametreleri sıfıra giderken Kerr geri geliyor mu? Ardından $M$ ve $J$ uzak bölgede nasıl tanımlanıyor; koordinat değişikliği gerçek bir fiziksel sapma gibi mi görünüyor; metrikte imza değişimi, kapalı zamansı eğriler veya dış bölgede tekillikler var mı diye sorarız. Aday ufkun gerçek bir null yüzey olup olmadığı da ayrıca kontrol edilir [1].

Parametreleri rastgele büyük seçmek, kullanılan metriğin geçerli olduğu bölgeden çıkmaya yol açabilir. Bazı şablonlar belirli bir kuramın pertürbatif limitinden, bazılarıysa daha genel fenomenolojik varsayımlardan gelir. İkisini aynı kesinlikte yorumlamamak gerekir.

## Gözlemden sonuca

Bir yıldız yörüngesi, disk tayfı veya dalga biçimi; kütle, dönme, uzaklık, eğim, çevredeki madde ve sapma parametrelerinden birden fazlasına bağlı olabilir. Benzer etkiler üreten parametreler arasındaki **dejenerasyon**, yalnızca tek bir sinyalden benzersiz sonuç çıkarılmasını zorlaştırır. Farklı gözlem türlerini birleştirmek yardımcı olabilir; ama her birinin sistematik hatası ve model varsayımları taşınmalıdır.

## Aynı gözlenebilir iki parametreyi ayırabilir mi?

Bir gözlenebilirin Kerr yakınında $O\simeq O_0+A\,\delta\chi+B\,\epsilon$ biçiminde değiştiğini düşünün. $\delta\chi$ dönme düzeltmesi, $\epsilon$ seçtiğimiz metrik deformasyonu olsun. Bir ölçüm, $A\,\delta\chi+B\,\epsilon$ birleşimine bir sınır koyar. Her ikisini ayrı ayrı belirlemek için katsayı oranları farklı ikinci bir gözlenebilir ya da bağımsız bir dönme ölçümü gerekir. Johannsen ve Psaltis 2011'de bu tür güçlü alan sınamalarında kullanılmak üzere Kerr limitini içeren bir parametrik metrik önerdi [3]. Bir parametrenin değeri, seçilen metrik ailesi ve veri modeli içinde anlam taşır.

## Kaynakça

1. T. Johannsen, [“Systematic Study of Event Horizons and Pathologies of Parametrically Deformed Kerr Spacetimes”](https://arxiv.org/abs/1304.7786), *Physical Review D* **87** (2013).
2. P. T. Chruściel, J. Lopes Costa ve M. Heusler, [“Stationary Black Holes: Uniqueness and Beyond”](https://doi.org/10.12942/lrr-2012-7), *Living Reviews in Relativity* (2012).
3. Johannsen ve Psaltis, [A Metric for Rapidly Spinning Black Holes Suitable for Strong-Field Tests of the No-Hair Theorem](https://arxiv.org/abs/1105.3191) (2011).

<a href="/downloads/topic/z-10.md" download="topic-z-10.md">Markdown olarak indir (.md)</a>
