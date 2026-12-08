---
title: "Killing tensörleri ve gizli simetriler"
description: "Killing tensörleri, ikinci dereceden korunumlar ve geodezik hareketin gizli simetrileri."
contentType: topic
status: ready
topicId: "F.03"
groupCode: "F"
prerequisites: ["F.01", "B.02"]
prerequisiteReview: mapped
relatedTopics: ["B.02", "F.01"]
scope: |
  Açık/gizli simetri, simetrik rank-2 ve yüksek rank Killing tensörleri, denklem, momentumda polinom ilk integraller, geodezik Hamiltonian ve Poisson parantezi, Schouten–Nijenhuis parantezi, indirgenebilir/indirgenemez tensörler, metrik ve Killing vektörü çarpımları, özdeğer/özvektör yapıları, Killing denklemlerinin sistematik çözümü, eğrilik koşulları ve integrallenebilirlik. Afin geodezikte K_mu_nu u^mu u^nu korunumu ispatı.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.03" data-record-type="topic"></div>

## Okuma rehberi

Bir taşın hareketinde enerji korunuyorsa, her an yeniden ölçmek zorunda kalmadan hareket hakkında bilgi ediniriz. [Killing vektörleri](/library/f/f-01-killing-vektorleri/) bize momentuma göre doğrusal böyle nicelikler vermişti. Şimdi bir adım daha atalım: Hıza ya da momentuma göre **ikinci dereceden** bir nicelik de korunabilir mi? Cevap evet; bunu sağlayan geometrik nesnelerden biri Killing tensörüdür [1, 2].

Carter 1968’de Kerr geometrisindeki parçacık hareketini ayırdığında beklenmedik bir sabit bulmuştu. Bu sabit, zaman ötelemesi veya eksen çevresindeki dönme gibi açık bir simetriden hemen okunmuyordu. O hâlde yeni korunum yasasının geometrik arkasında ne vardı?

Walker ve Penrose’un [1970 çalışması](https://doi.org/10.1007/BF01649445), belirli uzayzamanlarda momentuma göre ikinci dereceden ilk integrallerin geometrik yapısını inceleyen önemli adımlardan biridir. Modern dilde bir Killing tensörü böyle bir nicelik üretebilir. Fakat her Killing tensörü bağımsız yeni bilgi sunmaz: Bazıları zaten bildiğimiz metrik ve Killing vektörlerinden kurulabilir. Bu farkı örneklerle test edeceğiz.

## Açık ve gizli simetri

Bir geometrinin zaman boyunca değişmemesi, uygun koordinatlarda zaman ötelemesiyle görülür. Ona karşılık gelen enerji $E=-p_t$, momentuma göre doğrusaldır. Fakat her korunmuş nicelik doğrudan uzayzamanın böyle bir noktasal dönüşümünden gelmez. Momentuma göre ikinci dereceden bir korunum, uzayzaman noktalarının görünür bir ötelemesi ya da dönmesiyle hemen okunamadığında çoğu zaman **gizli simetri** olarak adlandırılır.

“Gizli” demek fiziksel olarak gözlenemez demek değildir. Yörüngenin hangi bölgelere ulaşabileceğini belirleyen somut bir sabitten söz ediyoruz; yalnızca bu sabidin, bir Killing vektörünün verdiği doğrusal biçimden çıkması zorunlu değildir. Kerr geometrisindeki Carter sabiti, sonraki bölümde inceleyeceğimiz önemli örnektir.

## Tanım: Killing tensörü

Simetrik bir $K_{\mu\nu}=K_{\nu\mu}$ tensörünü düşünelim. **İkinci mertebeden Killing tensörü** olması için

$$
\nabla_{(\alpha}K_{\mu\nu)}=0
$$

olmalıdır. Parantezler indisler üzerinde simetrikleştirmeyi gösterir: Bütün farklı sıralamaları toplayıp uygun sayıya böleriz. Burada $K$ simetrik olduğu için denklem, üç ayrı terimin toplamı olarak da yazılabilir:

$$
\nabla_\alpha K_{\mu\nu}+\nabla_\mu K_{\nu\alpha}+\nabla_\nu K_{\alpha\mu}=0.
$$

$\nabla$ metrikle uyumlu Levi-Civita türevidir. Bir tensörün her bileşeninin sıfır olması istenmiyor; türevlerin bu **simetrik toplamının** sıfır olması isteniyor. Bu ayrım, denklemi okumak için önemlidir [1].

## Neden bir sabit verir?

$u^\mu=dx^\mu/ds$ afin parametreli bir geodeziğin teğeti olsun. Yani $u^\alpha\nabla_\alpha u^\mu=0$. Şu niceliği deneyelim:

$$
I=K_{\mu\nu}u^\mu u^\nu.
$$

Yol boyunca türev alıp çarpım kuralını uygulayınca

$$
\frac{dI}{ds}=u^\alpha u^\mu u^\nu\nabla_\alpha K_{\mu\nu}
+2K_{\mu\nu}u^\mu u^\alpha\nabla_\alpha u^\nu
$$

bulunur. İkinci terim geodezik denkleminden sıfırdır. İlk terimde üç $u$ çarpımı indislerde simetrik olduğundan $\nabla K$'nin yalnız simetrik kısmı katkı verir; bu kısım da Killing denkleminden sıfırdır. Dolayısıyla $dI/ds=0$. İspatta afin parametre ve kuvvetsiz geodezik kullandık; dış kuvvet varsa ilave terim genel olarak sıfır olmaz.

## İlk örnek: düzlemde iki korunmuş büyüklük

Öklid düzleminde $ds^2=dx^2+dy^2$ ve $K=dx\otimes dx$ seçelim. Kartezyen koordinatlarda $K$'nin bileşenleri sabit, bağlantı sıfır olduğundan $\nabla K=0$. Düz çizgi $x=x_0+v_xs$, $y=y_0+v_ys$ üzerinde

$$
I=K_{ij}u^iu^j=v_x^2
$$

sabit çıkar. Burada $K$, $x$ öteleme Killing alanının indisi indirilmiş biçiminin kendisiyle çarpımıdır. Yani bulduğumuz ikinci dereceden sabit, zaten bildiğimiz doğrusal sabidin karesidir. Bu örnek doğru bir Killing tensörüdür ama yeni bağımsız bilgi taşıması gerekmez.

![Düzlemde iki sabit hız bileşeninin bir doğru üzerindeki gösterimi.](/illustrations/killing-tensor-hiz.svg)

Şekilde hız okunun yatay bileşeni $v_x$'tir. Öklid düzlemindeki bu basit örnek, Kerr'in gerçek bir yörüngesinin çizimi değildir.

## İndirgenebilir ve indirgenemez

Metrik uyumluluğundan $g_{\mu\nu}$ de Killing tensörüdür; verdiği $g(u,u)$ sabidi geodeziğin normudur. Killing vektörlerinin simetrik tensör çarpımları ve bunların **sabit katsayılı** toplamları da Killing tensörleri verir. Böyle bilinen nesnelerle ifade edilebilenlere indirgenebilir denir. Seçilen uzaydaki metrik ve Killing vektörlerinin bu tür çarpımlarıyla yazılamayan bir tensör ise indirgenemezdir. Bu, yeni bir ikinci dereceden sabit bulmayı mümkün kılar; fakat yeni sabidin mevcut diğer sabitlerden fonksiyonel bağımsızlığı ayrıca kontrol edilmelidir [1].

## Hamiltonyen bakış ve daha yüksek derece

Kotanjant faz uzayında koordinatlar $(x^\mu,p_\mu)$, geodezik Hamiltonyen $H=\tfrac12g^{\mu\nu}p_\mu p_\nu$ olsun. $I=K^{\mu\nu}p_\mu p_\nu$ için Killing denklemi, doğal Poisson parantezinde

$$
\{I,H\}=0
$$

koşuluna karşılık gelir. Böylece $I$, Hamilton akışı boyunca korunur. Genel simetrik $r$-tensör $K_{\mu_1\cdots\mu_r}$ için $\nabla_{(\alpha}K_{\mu_1\cdots\mu_r)}=0$ ise momentuma göre $r$'inci dereceden integral elde edilir. Simetrik tensörlerin Schouten–Nijenhuis parantezi, bu tür polinom fonksiyonların Poisson parantezini geometrik dilde incelemeye yarar; işaret ve normalizasyon kullanılan tanıma göre değişebilir.

## Bir aday nasıl sınanır?

Önce tensörün simetrisini ve $\nabla_{(\alpha}K_{\mu\nu)}=0$ denkleminin bütün bağımsız bileşenlerini kontrol ederiz. Bu denklem bir kısmi diferansiyel denklem sistemidir: Bir noktada sağlanması bütün bölgede çözüm olduğunu göstermez. Türevleri birbirinin yerine geçirince eğrilik içeren uyumluluk koşulları ortaya çıkar. Bir de ikinci dereceden formun özvektörlerine bakmak, uygun koordinatlarda Hamilton–Jacobi denkleminin ayrılması için yol gösterebilir; bunun yeterli olması için ayrıca uygun koşullar gerekir [2].

He ve Li [2024 ön baskısında](https://arxiv.org/abs/2407.11178), alışılmış yönü tersine çevirerek önce bir Killing tensörü seçip ona uygun metrikleri arıyor. Aşağıdaki denklem böylece sadece verilmiş bir geometride test edilen bir koşul değil, geometri kurmak için de kullanılabiliyor.

## Kaynakça

1. Valeri P. Frolov, Pavel Krtouš ve David Kubizňák, [“Black holes, hidden symmetries, and complete integrability”](https://arxiv.org/abs/1705.05482), özellikle Killing tensörleri ve jeodezik integraller.
2. Martin Walker ve Roger Penrose, [“On quadratic first integrals of the geodesic equations for type [22] spacetimes”](https://doi.org/10.1007/BF01649445), *Communications in Mathematical Physics* 18 (1970), 265–274.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)
- [B.02 — İntegrallenebilirlik nedir?](/library/b/b-02-integrallenebilirlik-nedir/)

<a href="/downloads/topic/f-03.md" download="topic-f-03.md">Markdown olarak indir (.md)</a>
