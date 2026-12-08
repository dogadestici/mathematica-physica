---
title: "Kaluza–Klein ve ek boyutlar"
description: "Kaluza–Klein ve ek boyutlar"
contentType: topic
status: ready
topicId: "Z.49"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kaluza–Klein ve ek boyutlar konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.49" data-record-type="topic"></div>

## Görmediğimiz bir yön olabilir mi?

Bir hortuma uzaktan baktığınızda onu bir çizgi gibi görebilirsiniz. Yaklaştığınızda ise yalnızca hortum boyunca değil, çevresinde de hareket edebileceğinizi fark edersiniz. Bu benzetme, ek bir boyutun neden yeterince düşük çözünürlükte görünmeyebileceği hakkında fikir verir. Elbette hortumun üzerinde yaşamakla uzayzamanın gerçek boyutları aynı şey değildir; sorunun fiziksel yanıtı deney ve denklemler gerektirir.

Theodor Kaluza 1921'de beş boyutlu genel göreliliğin denklemlerinden dört boyutlu kütleçekim ve elektromanyetizmaya benzeyen alanlar çıkabileceğini gösterdi. 1926'da Oskar Klein, fazladan yönün küçük bir çember gibi kapanmış olabileceği düşüncesini geliştirdi [1, 2]. Böylece soru ikiye ayrıldı: Beş boyutlu geometrinin dört boyutta hangi alanlar olarak göründüğü ve ek yönün neden günlük deneyimde fark edilmediği.

## Bir metriğin içindeki farklı alanlar

Koordinatları $(x^\mu,y)$ alalım; $\mu=0,1,2,3$, $y$ ise ek yön olsun. Beş boyutlu metrik bileşenlerini dört boyuttan bakarak ayırdığımızda $g_{\mu\nu}$ bir tensör, $g_{\mu y}$ bir vektör alanı, $g_{yy}$ ise bir skaler alan gibi davranır. Basitleştirilmiş bir yazılış

$$
ds_5^2=g_{\mu\nu}(x)dx^\mu dx^\nu+\phi(x)^2[dy+\kappa A_\mu(x)dx^\mu]^2
$$

şeklindedir. Burada $\phi$ ek boyutun fiziksel ölçeğiyle ilişkili skaler, $A_\mu$ ayar alanı ve $\kappa$ seçilen normalizasyon sabitidir. Alanların $y$'den bağımsız alındığı bu sade örnekte $y'=y+\kappa\lambda(x)$ koordinat değişimi yapılırsa aynı geometrik ifade $A'_\mu=A_\mu-\partial_\mu\lambda$ ile korunur. Yani dört boyuttaki ayar dönüşümü, beş boyutlu bir koordinat değişimi olarak ortaya çıkar [1].

Bu gözlem bütün elektromanyetizma ve madde fiziğinin otomatik olarak açıklandığı anlamına gelmez. Skaler alanın davranışı, madde yükleri, kuantum düzeltmeleri ve ek boyutun nasıl kararlı kaldığı ayrıca ele alınmalıdır.

## Çemberde dalga: Kaluza–Klein kulesi

$y\sim y+2\pi R$ olan çembersel bir ek boyutta bir alanın periyodik olması gerekir. Dolayısıyla Fourier açılımı

$$
\Phi(x,y)=\sum_{n\in\mathbb Z}\phi_n(x)e^{iny/R}
$$

şeklindedir. $n=0$ sabit kip, $n\ne0$ ise çember etrafında salınan kiplerdir. Beş boyutlu kütlesiz bir skaler için, düz çarpım geometrisinde dört boyutlu kütleler $m_n=|n|\hbar/(Rc)$ olur. $R$ küçüldükçe ilk uyarılmış kipin enerjisi artar. Yeterince düşük enerjili bir deneyde yalnızca sıfır kipinin etkili görünmesinin nedeni budur.

Bu basit formül düz çember ve serbest alan varsayımına dayanır; eğri iç uzaylar ve alanların sınır koşulları farklı tayflar verir. Dolayısıyla her ek boyut için aynı kütle aralığı iddia edilmez.

## Bugün ne aranıyor?

Ek boyutlar kısa mesafe kütleçekimi, parçacık çarpışmaları ve kozmoloji üzerinden farklı modellerde sınanır. Bir gözlemin verdiği sınır; boyut sayısı, geometri, madde alanlarının nerede bulunduğu ve diğer varsayımlara bağlıdır. Kompakt boyutun yarıçapı $\phi$ gibi bir alanla değişebiliyorsa bunun neden sabit kaldığını açıklayan **modül kararlılığı** sorusu da çözülmelidir. Ek boyutlar gözlemsel olarak doğrulanmış değildir [2, 3].

## Kaynakça

1. T. Kaluza, [“On the Unification Problem in Physics”](https://arxiv.org/abs/1803.08616), 1921 makalesinin İngilizce çevirisi.
2. J. M. Overduin ve P. S. Wesson, [“Kaluza–Klein Gravity”](https://arxiv.org/abs/gr-qc/9805018), *Physics Reports* **283** (1997).
3. Y. M. Cho, [“Higher-dimensional unifications of gravitation and gauge theories”](https://doi.org/10.1063/1.522508), *Journal of Mathematical Physics* **16** (1975).

<a href="/downloads/topic/z-49.md" download="topic-z-49.md">Markdown olarak indir (.md)</a>
