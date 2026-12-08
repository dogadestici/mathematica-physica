---
title: "Eliptik integraller ve eliptik fonksiyonlar"
description: "Eliptik integraller, Jacobi ve Weierstrass fonksiyonları; dal ve kök sıralaması; Kerr geodezikleri."
contentType: topic
status: ready
topicId: "Q.01"
groupCode: "Q"
prerequisites: ["E.04"]
prerequisiteReview: mapped
relatedTopics: ["E.04"]
scope: |
  Eliptik integraller, Jacobi ve Weierstrass fonksiyonları; dal ve kök sıralaması; Kerr geodezikleri.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Q.01" data-record-type="topic"></div>

## Bir yayın uzunluğundan yeni fonksiyonlara

Bir çemberin yay uzunluğunu hesaplamak için açı yeterlidir. Peki bir elipsin çevresini aynı rahatlıkla yazabilir miyiz? Yüzyıllar boyunca bu soru, sarkaç hareketi ve eğri yaylarının hesabıyla birlikte matematikçileri uğraştırdı. Euler dönüşümleri inceledi; Legendre 19. yüzyıl başında integralleri standart biçimlere ayırdı. Abel ile Jacobi ise 1820'lerde bakış açısını çevirdiler: İntegralin kendisini yalnızca hesaplamaya çalışmak yerine onu tersine çevirip yeni fonksiyonlar tanımladılar [1, 2].

Bu dönüşün bugün Kerr geometrisiyle ilgisi vardır. Geodezik denklemler ayrıldığında radyal hareket, kökleri fiziksel dönüm noktalarını belirleyen bir polinomun karekökünü içeren integrallere indirgenebilir. Eliptik fonksiyonlar, uygun durumlarda bu integrallerin tersini açık biçimde ifade eder [3].

## İlk tür integral

$0\le k<1$ için **birinci tür eksik eliptik integral**

$$
F(\phi,k)=\int_0^\phi\frac{d\theta}{\sqrt{1-k^2\sin^2\theta}}
$$

olarak tanımlanır. $k$'ye modül denir; bazı kaynaklar bunun yerine $m=k^2$ parametresini kullanır. Bir formülü karşılaştırırken hangi gösterimin seçildiğine bakmak şarttır. $\phi=\pi/2$ için $K(k)=F(\pi/2,k)$, tam integraldir. $k=0$ alırsak $F(\phi,0)=\phi$ ve $K(0)=\pi/2$ buluruz: yeni tanım bildiğimiz bir duruma döndü.

## Tersine çevirelim: Jacobi fonksiyonları

$u=F(\phi,k)$ eşitliğinde $\phi$'yi $u$ cinsinden düşünelim. Bu açıya Jacobi genliği $\operatorname{am}(u,k)$ denir. Ardından

$$
\operatorname{sn}(u,k)=\sin\phi,\quad \operatorname{cn}(u,k)=\cos\phi,\quad \operatorname{dn}(u,k)=\sqrt{1-k^2\sin^2\phi}
$$

olarak tanımlarız. Tanımlar hemen $\operatorname{sn}^2+\operatorname{cn}^2=1$ ve $\operatorname{dn}^2+k^2\operatorname{sn}^2=1$ özdeşliklerini verir. Ayrıca $du/d\phi=1/\operatorname{dn}$ olduğundan zincir kuralıyla

$$
\frac{d}{du}\operatorname{sn}(u,k)=\operatorname{cn}(u,k)\operatorname{dn}(u,k).
$$

$k=0$ sınırında bunlar sırasıyla $\sin u$, $\cos u$ ve $1$ olur. Böylece eliptik fonksiyonları tanıdığımız trigonometrinin bir uzantısı gibi düşünebiliriz; fakat genel durumda kompleks düzlemde iki bağımsız periyoda sahip olmaları yeni bir özelliktir [2].

## Bir hareket denklemini çözelim

Başlangıçta $x(0)=0$ ve artan dal üzerinde

$$
\left(\frac{dx}{d\lambda}\right)^2=(1-x^2)(1-k^2x^2)
$$

olsun. Değişkenleri ayırıp $x=\sin\theta$ koyarsak

$$
\lambda=\int_0^x\frac{ds}{\sqrt{(1-s^2)(1-k^2s^2)}}=F(\arcsin x,k).
$$

Öyleyse ilk artan parçada $x(\lambda)=\operatorname{sn}(\lambda,k)$. Daha sonra hareketin dönüm noktalarından geçmesi, karekök dalının ve işaretin süreklilikle seçilmesini gerektirir; sadece kare alınmış denklem işareti belirlemez. Kerr hesabında polinomun kök sıralaması ve gözlenen hareket aralığı aynı nedenle önemlidir.

Bir başka gösterimde Weierstrass $\wp$ fonksiyonu kullanılır ve $(\wp')^2=4\wp^3-g_2\wp-g_3$ denklemini sağlar. Bu biçimle Jacobi biçimi uygun değişken dönüşümleriyle ilişkilidir; her durumda hangi köklerin ve parametrelerin kullanıldığını söylemek gerekir [2].

## Kaynakça

1. NIST DLMF, [Bölüm 19: Eliptik integraller](https://dlmf.nist.gov/19).
2. NIST DLMF, [Bölüm 22: Jacobi eliptik fonksiyonları](https://dlmf.nist.gov/22) ve [Bölüm 23: Weierstrass fonksiyonları](https://dlmf.nist.gov/23).
3. W. Schmidt, “Celestial mechanics in Kerr spacetime”, *Classical and Quantum Gravity* **19** (2002), [doi:10.1088/0264-9381/19/10/314](https://doi.org/10.1088/0264-9381/19/10/314).

<a href="/downloads/topic/q-01.md" download="topic-q-01.md">Markdown olarak indir (.md)</a>
