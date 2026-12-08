---
title: "Öz-kuvvet ve aşırı kütle oranlı sarmallar"
description: "Öz-kuvvet, alanın düzenlileştirilmesi, Kerr yörüngelerinin yavaş evrimi ve EMRI modellemesinin LISA ile ilişkisi."
contentType: topic
status: ready
topicId: "E.12"
groupCode: "E"
prerequisites: ["E.04", "F.04", "J.02"]
prerequisiteReview: mapped
relatedTopics: ["E.04", "F.04", "J.02"]
scope: |
  Öz-kuvvet, alanın düzenlileştirilmesi, Kerr yörüngelerinin yavaş evrimi ve EMRI modellemesinin LISA ile ilişkisi.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="E.12" data-record-type="topic"></div>

## Yörünge neden geodezikten yavaşça ayrılır?

Büyük bir kara delik çevresindeki çok hafif bir cismi önce deneme parçacığı olarak ele alırız. Kütle oranı sıfıra giderken cisim arka planın geodeziğini izler. Fakat kütlesi tam sıfır değildir: Kendi oluşturduğu pertürbasyon çevre geometriyi değiştirir ve bu değişim hareketine geri etki eder. Bu düzeltmeye **kütleçekimsel öz-kuvvet** denir [1].

Problem uzun süre zor kaldı; çünkü parçacık noktasal idealleştirildiğinde kendi alanı dünya çizgisinde ıraksar. 1990'larda Mino–Sasaki–Tanaka ile Quinn–Wald'ın çalışmaları birinci mertebe öz-kuvvet denklemlerinin temelini kurdu. Detweiler ve Whiting daha sonra tekil ve düzenli alan ayrımının etkili bir formülasyonunu geliştirdi [1, 2]. Bu farklı yaklaşımları tek bir basit “parçacık kendi dalgasını iter” resmiyle bütünüyle açıklayamayız.

## Ölçekler ve EMRI

Büyük kara deliğin kütlesi $M$, küçük cismin kütlesi $\mu$ ve $q=\mu/M\ll1$ olsun. Böyle bir sisteme **aşırı kütle oranlı sarmal düşüş**, kısaca EMRI denir. Alanı şematik olarak

$$
g_{\mu\nu}=g^{(0)}_{\mu\nu}+q\,h^{(1)}_{\mu\nu}+O(q^2)
$$

şeklinde düzenleyebiliriz. $g^{(0)}$ büyük kara deliğin arka planı, $h^{(1)}$ seçilen normalizasyondaki birinci mertebe pertürbasyondur. Geodezikten sapmanın ivme olarak ilk katkısı tipik olarak $O(q)$ ölçeğindedir. Çok sayıda yörünge boyunca küçük bir anlık hata birikerek dalga fazında büyük bir fark üretebilir.

![Aşırı kütle oranlı sarmal hareketin şeması](/diagrams/emri-olcekleri.svg)

## Tekil alan ve düzenli alan

Noktasal kaynağın pertürbasyonunu $h^{\rm ret}_{\mu\nu}$ ile gösterelim. Detweiler–Whiting yaklaşımında uygun bir tekil alan $h^{\rm S}_{\mu\nu}$ çıkarılarak

$$
h^{\rm R}_{\mu\nu}=h^{\rm ret}_{\mu\nu}-h^{\rm S}_{\mu\nu}
$$

şeklinde düzenli alan tanımlanır [2]. Bu ayrım belirli yerel geometrik ve ayar koşulları altında yapılır. Tekil alanı “yalnızca sonsuz bir sayı” sanıp keyfî biçimde silmeyiz: Uygun tanımı ve çıkarma yöntemi fiziksel sonucu elde etmek için gereklidir.

Şematik olarak birinci mertebe hareket denklemi, uygun düzgün ayarda, cismin $g^{(0)}+h^{\rm R}$ etkin metriğinin geodeziği gibi ifade edilebilir. Genel koordinatlarda öz-kuvvet bileşenleri ayara bağlıdır; doğrudan karşılaştırılabilir sonuçlar için aynı ayar veya uygun değişmez gözlenebilirler kullanılmalıdır.

## Dağıtıcı ve korunumlu katkı

Işınımın enerji ve açısal momentum taşıması yörüngenin uzun vadeli değişimini belirler. Buna bağlı dağıtıcı katkı, uygun ortalamalarla uzaklara ve ufka giden akılarla karşılaştırılabilir. Öz-kuvvetin **korunumlu** parçası da yörüngesel frekans ve faz gibi nicelikleri değiştirir; yalnızca enerji akısını hesaplamak bütün öz-kuvvet bilgisini sağlamaz.

Örneğin dairesel bir yörüngede enerjinin frekansa bağlılığı $E(\Omega)$ ve dışarı artı ufka giden ortalama toplam güç $\mathcal F>0$ biliniyorsa adyabatik sınırda

$$
\frac{dE}{dt}=-\mathcal F,\qquad
\frac{d\Omega}{dt}=-\frac{\mathcal F}{dE/d\Omega}.
$$

Bu basit denge bağıntısı, $E(\Omega)$ düzgün ve tek parametreli dairesel aile uygunken geçerlidir; genel Kerr yörüngelerindeki çok frekanslı hareketin ve rezonansların tümünü içermez. Kerr'de enerji ve açısal momentum yanında Carter sabiti ve onun evrimi de önem taşır [1].

EMRI'ler LISA gibi uzay tabanlı dalga gözlemevleri için önemli hedefler arasındadır. Gözlem öngörüsü yapılırken kaynak popülasyonu, gürültü ve görevin gerçekleşecek duyarlılığı ayrı varsayımlardır.

## Kaynakça

1. L. Barack ve A. Pound, [“Self-force and radiation reaction in general relativity”](https://arxiv.org/abs/1805.10385), *Reports on Progress in Physics* **82** (2019).
2. S. Detweiler ve B. F. Whiting, [“Self-force via a Green's function decomposition”](https://doi.org/10.1103/PhysRevD.67.024025), *Physical Review D* **67** (2003).
3. T. Hinderer ve É. É. Flanagan, [“Two timescale analysis of extreme mass ratio inspirals in Kerr”](https://doi.org/10.1103/PhysRevD.78.064028), *Physical Review D* **78** (2008).

<a href="/downloads/topic/e-12.md" download="topic-e-12.md">Markdown olarak indir (.md)</a>
