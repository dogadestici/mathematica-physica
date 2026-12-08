---
title: "Şişme: yavaş yuvarlanma, kuantum dalgalanmalar ve tensör modları"
description: "Şişme: yavaş yuvarlanma, kuantum dalgalanmalar ve tensör modları"
contentType: topic
status: ready
topicId: "Z.30"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Şişme: yavaş yuvarlanma, kuantum dalgalanmalar ve tensör modları konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.30" data-record-type="topic"></div>

## Neden çok erken bir hızlanma düşünülüyor?

Kozmik mikrodalga arka planın farklı yönlerde benzer sıcaklıkta olması ve uzaysal eğriliğin gözlemlerle sınırlanması, erken evrenin başlangıç koşulları hakkında sorular doğurur. Alan Guth'un 1981'de öne çıkardığı **şişme** fikri, erken bir dönemde ölçek faktörünün hızlanarak büyümesinin bu sorunlara nasıl yaklaşabileceğini gösterdi [1]. Sonraki modeller Guth'un ilk örneğinin yeniden ısınma ve kabarcıklarla ilgili güçlüklerini farklı yollarla ele aldı.

Şişme bir tek model değildir. Burada yalnızca genel görelilikte, tek kanonik skaler alanın oluşturduğu en basit yavaş yuvarlanma örneğini inceleyeceğiz. Gözlemler ilkel dalgalanmaların özelliklerini sınar; bu, her şişme modelinin doğrulandığı anlamına gelmez.

## Hızlanmanın koşulu

Düz FLRW evreninde $H=\dot a/a$ ve indirgenmiş Planck kütlesi $M_{\rm Pl}^2=(8\pi G)^{-1}$ olsun; bu bölümde $c=\hbar=1$ kullanıyoruz. Homojen $\phi(t)$ skaler alanı ve potansiyeli $V(\phi)$ için

$$
\rho_\phi=\frac12\dot\phi^2+V,\qquad p_\phi=\frac12\dot\phi^2-V,
$$
$$
H^2=\frac{\rho_\phi}{3M_{\rm Pl}^2},\qquad
\ddot\phi+3H\dot\phi+V_{,\phi}=0.
$$

İvme denklemi $\ddot a/a=-(\rho+3p)/(6M_{\rm Pl}^2)$ olduğundan, potansiyel enerji $\dot\phi^2$'den yeterince büyükse $\ddot a>0$ olur. Genel koşul $\rho+3p<0$'dır; pozitif potansiyelin varlığı tek başına yeterli değildir.

## Yavaş yuvarlanma ve e-katlanma

$\dot\phi^2\ll V$ ve $|\ddot\phi|\ll|3H\dot\phi|$ koşullarında

$$
H^2\simeq\frac{V}{3M_{\rm Pl}^2},\qquad 3H\dot\phi\simeq-V_{,\phi}.
$$

Potansiyele bağlı yavaş yuvarlanma parametreleri

$$
\epsilon_V=\frac{M_{\rm Pl}^2}{2}\left(\frac{V_{,\phi}}V\right)^2,\qquad
\eta_V=M_{\rm Pl}^2\frac{V_{,\phi\phi}}V
$$

olarak tanımlanır. Uygun bölgede $\epsilon_V\ll1$ ve $|\eta_V|\ll1$ yavaş yuvarlanmanın tutarlılığına işaret eder; başlangıç koşulları da önemlidir. Genişleme miktarını $N=\ln(a_{\rm son}/a_{\rm ilk})=\int Hdt$ **e-katlanma sayısı** ile ölçeriz. Gerekli $N$ yeniden ısınma ve modele bağlıdır; evrensel tek bir sayı değildir [2].

## Dalgalanmalar ve tensörler

Kuantum alan dalgalanmaları genişleyen arka planda klasik istatistiksel pertürbasyonların kökeni için bir mekanizma sağlar. En basit tek alanlı yavaş yuvarlanma modelinde, ufuk geçişi yakınında skaler eğrilik tayfının boyutsuz genliği yaklaşık

$$
\mathcal P_{\mathcal R}(k)\simeq\frac{H_*^2}{8\pi^2M_{\rm Pl}^2\epsilon_*}
$$

şeklindedir. $*$ ilgili $k$ kipinin yaklaşık $k=aH$ koşulunu sağladığı zamanı, $\epsilon=-\dot H/H^2$ ise Hubble yavaş yuvarlanma parametresini gösterir. Uygun vakum ve kanonik alan varsayımları altında tensör/skaler oranı önde gelen mertebede $r\simeq16\epsilon_*$ olur [2]. Bu ilişkiler çok alanlı veya kanonik olmayan bütün modellere genellenemez.

Şişmenin sonrasında enerjinin sıcak parçacık plazmasına aktarılması **yeniden ısınma**dır. Mekanizması ve süresi modele bağlıdır; hesaplanan gözlenebilirlerin erken evrendeki bu evreye duyarlılığı unutulmamalıdır.

## Kaynakça

1. A. H. Guth, [“Inflationary universe: A possible solution to the horizon and flatness problems”](https://doi.org/10.1103/PhysRevD.23.347), *Physical Review D* **23** (1981).
2. D. Baumann, [“TASI Lectures on Inflation”](https://arxiv.org/abs/0907.5424) (2009).
3. Planck Collaboration, [“Planck 2018 results. X. Constraints on inflation”](https://arxiv.org/abs/1807.06211), *Astronomy & Astrophysics* **641** (2020).

<a href="/downloads/topic/z-30.md" download="topic-z-30.md">Markdown olarak indir (.md)</a>
