---
title: "pp-dalgaları, Kundt uzayzamanları ve AdS dalgaları"
description: "pp-dalgaları, Kundt uzayzamanları ve AdS dalgaları"
contentType: topic
status: ready
topicId: "Z.11"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  pp-dalgaları, Kundt uzayzamanları ve AdS dalgaları konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.11" data-record-type="topic"></div>

## Tam dalgalar: küçük pertürbasyon varsaymadan

Kütleçekim dalgalarını çoğu zaman düz uzayzaman üzerine küçük bir pertürbasyon olarak tanıtırız. Einstein denklemlerinin doğrusal olmayan tam çözümleri arasında da dalga benzeri geometriler bulunur. Hans Brinkmann'ın çalışmalarıyla ilişkilendirilen ve daha sonra Ehlers ile Kundt'un incelediği çözümler bu tarihsel çizginin önemli parçalarıdır [1].

**pp-dalgası**, uygun tanımda, kovaryant olarak sabit bir null vektör alanı taşıyan dalga benzeri geometridir: $k^ak_a=0$ ve $\nabla_a k^b=0$. Buradaki “parallel” sözcüğü bu geometrik özelliğe işaret eder. Aşağıda yaygın bir Brinkmann koordinat gösterimini kullanacağız.

## Bir metrik ve vakum koşulu

$$
ds^2=-2\,du\,dv+dx^2+dy^2+H(u,x,y)du^2.
$$

$u$ dalganın null evre koordinatı, $x,y$ enine koordinatlardır; $k=\partial_v$ null ve kovaryant olarak sabittir. Bu işaret seçimiyle sıfır olmayan Ricci bileşeni

$$
R_{uu}=-\frac12(\partial_x^2+\partial_y^2)H
$$

olur. Bu nedenle kozmolojik sabitsiz vakum Einstein denklemi, $H$ için enine düzlemde Laplace denklemini ister:

$$
(\partial_x^2+\partial_y^2)H=0.
$$

Örneğin $H=A(u)(x^2-y^2)$ seçelim. $\partial_x^2H=2A(u)$ ve $\partial_y^2H=-2A(u)$ olduğundan toplam sıfırdır. $A(u)$ dalganın profilini belirler. Bir eğrilik bileşeninin sıfır olmaması mümkündür; Ricci tensörünün sıfır olması uzayzamanın mutlaka düz olduğu anlamına gelmez.

![Enine dalga etkisinin şematik gösterimi](/diagrams/pp-dalga.svg)

Şekil, artı kutuplanmaya benzeyen enine sıkışma ve genişleme etkisini temsil eden bir şemadır; belirli bir başlangıç halkasının tam jeodezik evrimi olarak kullanılmamalıdır.

## Kundt ailesi ve AdS dalgaları

**Kundt uzayzamanları**, null, geodezik bir kongrüansın açılımının, kaymasının ve dönüsünün sıfır olduğu geniş bir sınıftır. pp-dalgaları bu sınıfın özel örnekleri arasındadır; her Kundt geometrisinin kovaryant olarak sabit null vektörü olması gerekmez [1]. Böylece “Kundt” ile “pp” aynı anlamda kullanılmamalıdır.

Negatif kozmolojik sabitli **AdS dalgaları** ise uygun limitlerde anti-de Sitter arka planı üzerinde dalga profili taşır. Tipik bir yazımda $z>0$ için

$$
ds^2=\frac{\ell^2}{z^2}\left[-2du\,dv+dx^2+dz^2+H(u,x,z)du^2\right].
$$

$H=0$ durumunda bu, AdS'nin Poincaré yamasıdır. Genel $H$ için kozmolojik sabitli Einstein denklemleri ayrıca sağlanmalıdır; herhangi bir fonksiyon otomatik olarak çözüm vermez. Konformal çarpan, yukarıdaki düz arka planlı vakum pp-dalgası hesabının doğrudan aynı kalmadığını gösterir.

## Bu çözümleri nasıl yorumlamalı?

Düzlem dalgalar çoğunlukla sonsuz enine uzanım gibi idealleştirmeler taşır. Yerel dalga etkilerini ve tam denklemleri incelemek için yararlıdırlar; doğrudan bir birleşme olayından dedektöre ulaşan sonlu sinyalle özdeşleştirilmemelidirler.

## Bir dalganın gelgit etkisini hesaplayalım

Enine koordinatlar $x,y$ ve null koordinat $u$ ile $H(u,x,y)=A(u)(x^2-y^2)$ seçin. Enine Laplasyen $2A(u)-2A(u)=0$ olduğu için bu bir vakum örneğidir. $ds^2=-2du\,dv+dx^2+dy^2+Hdu^2$ konvansiyonunda $R_{uiuj}=-\partial_i\partial_j H/2$ olur. Böylece $R_{uxux}=-A$ ve $R_{uyuy}=+A$ elde edilir. İki enine doğrultudaki gelgit katkıları zıt işaretlidir. Newtoncu benzetmede bir yönde açılan komşu parçacıklar diğer yönde yaklaşır. $A(u)$ işaret değiştirirse bu roller değişir. Açık bir dalga profili vermemizin faydası, vakum koşulunu ve etkisini ayrı ayrı hesaplayabilmemizdir. Brinkmann'ın 1925 çalışması bu tür koordinat yapısının tarihsel kaynaklarından biridir [3].

## Düz dalga ile AdS dalgasında vakum koşulu

Önceki pp dalgasında enine Laplasyen sıfır olduğunda Ricci tensörü sıfırlanıyordu. Negatif kozmolojik sabitli bir örnekte $z>0$ için $ds^2=(\ell/z)^2[-2du\,dv+dx^2+dz^2+H\,du^2]$ yazalım. Dört boyutta $\Lambda=-3/\ell^2$ ile vakum koşulu $H_{xx}+H_{zz}-(2/z)H_z=0$ olur [4]. Örneğin $H=A(u)z^3$ seçilirse $H_{zz}=6Az$ ve $(2/z)H_z=6Az$ birbirini götürür. Ek türev terimi konformal çarpanın etkisini taşır. Sınır davranışını incelerken $z=0$'ın bu koordinatlarda AdS sınırı olduğunu hatırlayın.

## Kaynakça

1. C. Roche, A. B. Aazami ve C. Cederbaum, [“Exact parallel waves in general relativity”](https://doi.org/10.1007/s10714-023-03083-x), *General Relativity and Gravitation* (2023).
2. H. Stephani ve çalışma arkadaşları, *Exact Solutions of Einstein's Field Equations*, 2. baskı, Cambridge University Press (2003).
3. Brinkmann, [Einstein spaces which are mapped conformally on each other](https://doi.org/10.1007/BF01208647) (1925).
4. Podolský, [Interpretation of the Siklos solutions as exact gravitational waves in the anti-de Sitter universe](https://arxiv.org/abs/gr-qc/9801052) (1998).

<a href="/downloads/topic/z-11.md" download="topic-z-11.md">Markdown olarak indir (.md)</a>
