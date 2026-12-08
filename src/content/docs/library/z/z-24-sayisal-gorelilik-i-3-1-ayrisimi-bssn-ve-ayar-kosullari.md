---
title: "Sayısal görelilik I: 3+1 ayrışımı, BSSN ve ayar koşulları"
description: "Sayısal görelilik I: 3+1 ayrışımı, BSSN ve ayar koşulları"
contentType: topic
status: ready
topicId: "Z.24"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Sayısal görelilik I: 3+1 ayrışımı, BSSN ve ayar koşulları konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.24" data-record-type="topic"></div>

## Einstein denklemlerini bilgisayarda nasıl ilerletiriz?

Bir uzayzaman çözümü ararken çoğunlukla bütün geometriyi bir seferde yazmaya çalışırız. Bilgisayar ise daha farklı bir soru sormamıza izin verir: Başlangıçta uzayın geometrisini ve değişim hızını verelim; bir sonraki anda ne olur? Fakat Einstein denklemleri, bütün metrik bileşenlerinin bağımsızca ilerletilebildiği sıradan bir diferansiyel denklem sistemi değildir. Bazı denklemler başlangıç verilerini kısıtlar; koordinat seçimi de sayısal davranışı etkiler.

Arnowitt, Deser ve Misner'in 1960'larda geliştirdiği Hamiltonyen yaklaşım, uzay ve zamanı ayrı ele alan 3+1 dilinin önemli bir temelidir. Daha sonra Nakamura, Shibata ve arkadaşları ile Baumgarte ve Shapiro'nun geliştirdiği BSSN değişkenleri, uygun ayar koşullarıyla birlikte sayısal görelilikte yaygın olarak kullanılmaya başlandı [1, 2].

## Bir uzayzamanı kesitlere ayıralım

$\Sigma_t$ ile etiketlenen üç boyutlu uzaysı kesitler seçelim. $\gamma_{ij}$ kesit üzerindeki uzaysal metrik, $\alpha$ **lapse**, $\beta^i$ **shift** olsun. İmza $(-,+,+,+)$ ve $c=1$ ile

$$
ds^2=-\alpha^2dt^2+\gamma_{ij}(dx^i+\beta^i dt)(dx^j+\beta^j dt).
$$

Lapse, komşu kesitler arasında normale göre öz zamanın nasıl ilerlediğini; shift ise koordinat noktalarının kesit boyunca nasıl kaydığını anlatır. Bunlar fiziksel madde alanları değil, seçilen zaman ve uzay koordinatlarıyla ilgili ayar değişkenleridir. “İstenildiği gibi seçilebilir” derken düzgünlük ve denklemlerin iyi kurulmuşluğu gibi koşulları göz ardı edemeyiz.

![Uzayzamanın 3+1 kesitlere ayrılması](/diagrams/3plus1-foliation.svg)

Kesitin uzayzamana gömülmesini anlatan **dış eğrilik**, şu işaret seçimiyle

$$
K_{ij}=-\frac{1}{2\alpha}(\partial_t\gamma_{ij}-\mathcal L_\beta\gamma_{ij})
$$

olarak yazılır. $\mathcal L_\beta$ shift boyunca Lie türevidir. Başka kaynaklarda $K_{ij}$ işareti ters seçilebilir; bu durumda sonraki bazı denklemler de değişir.

## Kısıtlar ve evrim

$D_i$, $\gamma_{ij}$ ile uyumlu türev; $K=\gamma^{ij}K_{ij}$; $\rho$ ve $j^i$ normal gözlemcinin ölçtüğü enerji ve momentum yoğunluğu olsun. $G=c=1$ birimlerinde başlangıç verisi

$$
{}^{(3)}R+K^2-K_{ij}K^{ij}=16\pi\rho,
$$
$$
D_j(K^{ij}-\gamma^{ij}K)=8\pi j^i
$$

kısıtlarını sağlamalıdır. İlki **Hamiltonyen**, ikincisi **momentum kısıtı**dır. Bunlar yalnızca başlangıçta kontrol edilip unutulacak denklemler değildir: sayısal hatalar evrim sırasında kısıt ihlallerini büyütebilir. Çözünürlük arttığında ihlallerin azalması ve bağımsız sınamalar yapılması gerekir.

Düz uzay için $\gamma_{ij}=\delta_{ij}$, $K_{ij}=0$, $\rho=j^i=0$ seçersek iki taraf da sıfırdır. Bu, yazdığımız kısıtların basit bir tutarlılık kontrolüdür; her sıfır kısıtlı verinin düz uzay olduğu anlamına gelmez.

## BSSN neyi değiştirir?

BSSN, aynı geometrik problemi daha uygun evrim değişkenleriyle yeniden düzenler. Örneğin $\gamma=\det\gamma_{ij}$, $\phi=(1/12)\ln\gamma$ ve $\widetilde\gamma_{ij}=e^{-4\phi}\gamma_{ij}$ seçilirse $\det\widetilde\gamma=1$ olur. Dış eğrilik de izi $K$ ve izsiz kısmı olarak ayrılır. Konformal bağlantı fonksiyonları ek değişkenler olarak kullanılır. Koordinat tabanlı bu gösterimde ilgili determinant ve değişken tanımları uygulamanın konvansiyonuna bağlıdır [2].

Pratikte yaygın lapse seçimlerinden biri belirli gösterimde $(\partial_t-\beta^i\partial_i)\alpha=-2\alpha K$ biçimindeki **1+log** koşuludur. Shift için de ayrı evrim koşulları kullanılır. Bir ayar seçimi geometrik çözümü değiştirmemeli, ama koordinatları ve sayısal kararlılığı belirgin biçimde etkileyebilir.

## Bir kısıt kalıntısı nasıl yorumlanır?

Aynı başlangıç verisini $h$, $h/2$ ve $h/4$ ağ aralığında ilerletin. Örneğin Hamiltonyen kısıtının aynı fiziksel bölgede hesaplanan normu düzgün, ikinci mertebeden bir rejimde yaklaşık $C h^2$ ise, ağ aralığı yarılanınca norm yaklaşık dört kat düşer. Bu oranı, sinyalin çıkarıldığı bölgede de kontrol edin. Sınır yansımaları, kaba zaman adımı veya düzgün olmayan alanlar basit ölçeklemeyi bozabilir. Campanelli ve arkadaşları 2006'da hareketli puncture yaklaşımıyla kara delik ikililerini içte yapay bir sınır üzerinden kesip çıkarmadan ilerletti [3]. Bu örnek, evrim değişkenlerinin ve koordinat seçiminin aynı Einstein denklemlerinde sayısal sonuçları nasıl etkilediğini gösterir.

## Kaynakça

1. É. Gourgoulhon, [*3+1 Formalism and Bases of Numerical Relativity*](https://arxiv.org/abs/gr-qc/0703035) (2007).
2. T. W. Baumgarte ve S. L. Shapiro, [“On the numerical integration of Einstein's field equations”](https://doi.org/10.1103/PhysRevD.59.024007), *Physical Review D* **59** (1998).
3. Campanelli ve arkadaşları, [Accurate Evolutions of Orbiting Black-Hole Binaries Without Excision](https://arxiv.org/abs/gr-qc/0511048) (2006).

<a href="/downloads/topic/z-24.md" download="topic-z-24.md">Markdown olarak indir (.md)</a>
