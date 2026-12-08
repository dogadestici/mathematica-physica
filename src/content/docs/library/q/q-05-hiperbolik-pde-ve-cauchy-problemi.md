---
title: "Hiperbolik PDE ve Cauchy problemi"
description: "Karakteristikler, başlangıç verisi, iyi kurulmuşluk ve enerji tahminleri."
contentType: topic
status: ready
topicId: "Q.05"
groupCode: "Q"
prerequisites: ["D.05"]
prerequisiteReview: mapped
relatedTopics: ["D.05"]
scope: |
  Karakteristikler, başlangıç verisi, iyi kurulmuşluk ve enerji tahminleri.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Q.05" data-record-type="topic"></div>

## Başlangıçtaki bilgi geleceği nasıl belirler?

Bir ipin bugünkü biçimini biliyoruz; yarınki biçimini bulabilir miyiz? Yalnızca bugünkü yer değiştirme yetmez: ipin hangi hızla hareket ettiğini de bilmeliyiz. 18. yüzyılda titreşen tel problemi d'Alembert, Euler ve diğer matematikçiler arasında fonksiyon ve başlangıç verisi kavramlarını da etkileyen bir tartışma doğurdu. Modern **Cauchy problemi**, bir denklemin çözümünü başlangıç yüzeyinde verilen verilerden belirleme problemidir [1].

Bir problemin **iyi kurulmuş** olması, seçilen fonksiyon uzaylarında çözümün var olması, tek olması ve verideki küçük değişimlere sürekli bağlı olması demektir. Bu üç koşuldan biri bile otomatik değildir; denklemi ve verinin hangi anlamda alındığını belirtmek gerekir.

## Dalga denklemi örneği

Sonsuz bir doğru üzerindeki sabit hızlı dalga denklemini alalım:

$$
u_{tt}-c^2u_{xx}=0,\qquad u(0,x)=f(x),\quad u_t(0,x)=g(x),\quad c>0.
$$

Burada $u$ yer değiştirme, $f$ başlangıç şekli ve $g$ başlangıç hızıdır. $\xi=x-ct$, $\eta=x+ct$ değişkenlerinde denklem $u_{\xi\eta}=0$ olur. Bu nedenle yeterince düzgün çözümler $u=F(x-ct)+G(x+ct)$ biçimindedir: iki dalga ters yönlerde ilerler.

Başlangıç koşullarından $F+G=f$ ve $-cF'+cG'=g$ elde edilir. Bu ilişkileri çözdüğümüzde **d'Alembert formülü** çıkar:

$$
u(t,x)=\frac{f(x-ct)+f(x+ct)}{2}+\frac{1}{2c}\int_{x-ct}^{x+ct}g(s)\,ds.
$$

Kontrol edelim: $t=0$'da integral sıfırdır ve ilk terim $f(x)$ verir. Zamana göre türev alıp $t=0$ koyunca iki $f'$ terimi birbirini götürür; integralin hareketli uçlarından $g(x)$ elde edilir [1].

## Bağımlılık bölgesi

Formüle bakın: $(t_0,x_0)$ olayındaki çözüm, başlangıç verisinin yalnızca $[x_0-ct_0,x_0+ct_0]$ aralığına bağlıdır. Bu aralığın dışındaki bir değişiklik o ana kadar bu olayı etkileyemez. Kenar doğrularına **karakteristikler** denir; eğimleri sinyal hızını gösterir.

![Dalga denkleminin bağımlılık bölgesi](/diagrams/dalga-bagimlilik.svg)

Örneğin $g=0$ ve $f$ yalnızca orijine yakınsa başlangıç şekli sağa ve sola ilerleyen iki yarım genlikli parçaya ayrılır. Bu kesin sonuç sonsuz doğru ve sabit $c$ varsayımına dayanır; duvarlar varsa yansımaları ve sınır koşullarını eklemeliyiz.

## Hiperboliklik ve genel görelilik

İki değişkenli ikinci mertebe bir denklemin baş terimleri $Au_{tt}+2Bu_{tx}+Cu_{xx}$ olsun. $B^2-AC>0$ koşulu o noktada iki farklı gerçek karakteristik yön verir; bu durumda denklem hiperboliktir. Katsayıların değiştiği ve birden çok denklemden oluşan sistemlerde tanım daha dikkatli yapılır.

Genel görelilikte metrik ve madde verileri serbestçe seçilemez: başlangıç yüzeyinde Einstein denklemlerinin kısıtlarını sağlamalıdırlar. Evrim denklemlerini kullanırken koordinat özgürlüğü için uygun ayar seçimi de gerekir. Choquet-Bruhat'nın 1952'deki yerel varlık sonucu ve Choquet-Bruhat–Geroch'un 1969'daki çalışması, uygun başlangıç verilerinden evrimin geometrik anlamda anlaşılmasının temel adımlarındandır [2, 3]. Teklik ifadesi koordinatların keyfî seçimini değil, uygun anlamda aynı geometriyi ifade eder.

## Kaynakça

1. J. Kinnunen, [*Partial Differential Equations*, dalga denklemi ve d'Alembert formülü](https://www.math.aalto.fi/~jkkinnun/files/pde.pdf).
2. Y. Choquet-Bruhat, “Théorème d'existence pour certains systèmes d'équations aux dérivées partielles non linéaires”, *Acta Mathematica* **88** (1952), [doi:10.1007/BF02392131](https://doi.org/10.1007/BF02392131).
3. Y. Choquet-Bruhat ve R. Geroch, “Global aspects of the Cauchy problem in general relativity”, *Communications in Mathematical Physics* **14** (1969), [doi:10.1007/BF01645389](https://doi.org/10.1007/BF01645389).

<a href="/downloads/topic/q-05.md" download="topic-q-05.md">Markdown olarak indir (.md)</a>
