---
title: "Killing–Yano tensörleri"
description: "Killing–Yano tensörleri, paralel taşıma ve Kerr geometrisindeki gizli simetri."
contentType: topic
status: ready
topicId: "F.05"
groupCode: "F"
prerequisites: ["F.01", "C.06"]
prerequisiteReview: mapped
relatedTopics: ["C.06", "F.01"]
scope: |
  Kentaro Yano'nun çalışmaları, antisimetrik tensörler ve formlar, KY denklemi, genel rank/p-form, kovaryant türev, eğrilik koşulları, KY formundan Killing tensörü üretimi, geodezik hareket ve paralel taşımada rol, spinli parçacıklar, Dirac simetrileri, Schwarzschild ve Kerr örnekleri.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.05" data-record-type="topic"></div>

## Okuma rehberi

Killing tensörü simetrikti: İki indisin yeri değişince değer aynı kalıyordu. Şimdi ters davranan bir nesneyle karşılaşacağız. İlk bakışta antisimetrik bir tensörün, simetrik bir hız çarpımıyla sıfırdan farklı bir şey vermesi zor görünür. Gerçekten de doğrudan $f_{\mu\nu}u^\mu u^\nu=0$ olur. Ama bu tensörü iki kez kullanınca yeni ve yararlı bir simetrik tensör elde edebiliriz. Killing–Yano fikrinin merkezinde bu gözlem vardır [1, 2].

Kerr’deki Carter sabitini ikinci dereceden bir Killing tensörüyle yazabiliyoruz. Fakat burada yeni bir soru beliriyor: Bu simetrik tensör, daha temel ve antisimetrik bir geometrik nesneden üretilebilir mi? Bir sayının karesinden kareköküne gitmek gibi düşünmek çekici olsa da, tensörlerde böyle bir kökün her zaman var olacağını söyleyemeyiz.

Kentaro Yano’nun [1952 çalışması](https://doi.org/10.2307/1969782) bugün Killing–Yano tensörleriyle ilişkili tarihsel kaynaklardandır. Kerr geometrisine ilişkin sonraki araştırmalarda Floyd ve Penrose’un çalışmaları, uygun bir antisimetrik yapının Carter tensörüyle ilişkisini ortaya koydu [tarihsel ve teknik derleme](https://arxiv.org/abs/1705.05482). Şimdi bu iki-formun denklemini tanımlayıp “karesinin” ne anlama geldiğini açıklayacağız.

## Antisimetrik tensör nedir?

Bir iki-form $f$ için $f_{\mu\nu}=-f_{\nu\mu}$'dur. Bu yüzden $f_{\mu\mu}=0$ ve iki vektörün sırası değişince $f(v,w)=-f(w,v)$. Düzlemde $dx\wedge dy$, yönlü alanı ölçen basit bir iki-formdur: iki vektörün oluşturduğu paralelkenarın yönünü ters çevirirsek işaret değişir.

Tensörlerin kovaryant türevi, bu yerel bilgiyi eğri uzayda karşılaştırmamıza yarar. Antisimetrik bir $f_{\mu\nu}$ **Killing–Yano iki-formu** ise

$$
\nabla_\alpha f_{\mu\nu}+\nabla_\mu f_{\alpha\nu}=0.
$$

Bunu $\nabla_{(\alpha}f_{\mu)\nu}=0$ diye de yazarız. $f$'nin kendi iki indisi antisimetrikken, türev indisi ile ilk indis üzerindeki **simetrik** toplam sıfırdır. Bu iki özelliği karıştırmamak gerekir. Daha genel bir $p$-form için aynı fikir, $\nabla_Xf$'nin $(p+1)$-form gibi tamamen antisimetrik davranmasıyla ifade edilir [1].

## Bir örneği tamamen hesaplayalım

Düz Öklid düzleminde $f=dx\wedge dy$ seçelim. Kartezyen koordinatlarda tek bağımsız bileşen $f_{xy}=1$'dir; $f_{yx}=-1$. Bileşenler sabit ve bağlantı sıfır olduğu için $\nabla f=0$: Killing–Yano denklemi sağlanır.

Şimdi

$$
K_{ij}=f_{ik}f_j{}^k
$$

kuralını uygulayalım. Düzlemde indisleri $\delta_{ij}$ ile yükseltince $K_{xx}=1$, $K_{yy}=1$, $K_{xy}=0$ çıkar; yani $K=g$'dir. Bu örnek yöntemi gösterir, ancak verdiği $K_{ij}u^iu^j$ sadece hız normudur: otomatik olarak yeni, bağımsız bir integral elde etmedik.

![İki-formun iki vektöre atadığı yönlü alan.](/illustrations/iki-form-alan.svg)

İki okun oluşturduğu paralelkenarın yönünü ters çevirince iki-formun değeri işaret değiştirir. Resim Öklid düzlemindeki $dx\wedge dy$ örneğine aittir; genel Lorentz uzayında “alan” sözcüğü aynı sıradan görsel anlamla kullanılmamalıdır.

## İki-formdan Killing tensörüne

Genel bir Killing–Yano iki-formu için

$$
K_{\mu\nu}=f_{\mu\rho}f_\nu{}^\rho
$$

simetrik bir tensördür ve Killing tensörü denklemini sağlar. Simetriklik, çarpımdaki ortak indisin toplanmasından görülür. Killing denklemini kontrol ederken çarpım kuralını uygular ve $\nabla_\alpha f_{\mu\nu}=-\nabla_\mu f_{\alpha\nu}$ özelliğini kullanırız; simetrikleştirilmiş terimler birbirini götürür. Böylece afin geodezikte $K_{\mu\nu}u^\mu u^\nu$ sabit olur. Bazı yazarlar ikinci $f$'nin indis sırasını ters aldığından $K$'yı eksi işaretle tanımlar; tanımların birbirine göre kontrol edilmesi gerekir [1].

## Geodezik boyunca taşınan vektör

Bir geodeziğin teğeti $u$ için $w_\mu=f_{\mu\nu}u^\nu$ tanımlayalım. $u$ geodezik olduğunda

$$
u^\alpha\nabla_\alpha w_\mu
=u^\alpha u^\nu\nabla_\alpha f_{\mu\nu}=0.
$$

Sonuç sıfırdır; çünkü Killing–Yano denklemiyle türev indisi ile $\nu$ üzerindeki ilgili kısım antisimetriktir, $u^\alpha u^\nu$ ise simetriktir. Dolayısıyla $w$ geodezik boyunca paralel taşınır. Ayrıca $w_\mu u^\mu=0$: simetrik hız çarpımı ile antisimetrik $f$'nin büzülmesi sıfırdır. Bu, yol boyunca uygun bazların kurulmasında somut bir yarardır.

## Kerr ve daha ileri kullanım

Kerr geometrisinin uygun Killing–Yano iki-formunun karesi, Carter korunumuyla ilişkili Killing tensörünü üretir [1, 2]. Schwarzschild limitinde simetri yapısı daha da özelleşir; koordinatlarda alınan limit ile kullanılan bazın düzenliliği birlikte değerlendirilmelidir.

Spinli test cisimlerinde paralel taşınan yönler ve yaklaşık korunmuş nicelikler önem kazanır. Kuantum alanları için de Killing–Yano formları Dirac denkleminin bazı simetri operatörlerinin kurulmasında rol oynar. Bunlar, yukarıda ispatladığımız **spinsiz afin geodezik** korunumundan daha ileri sonuçlardır; spin-kuvveti olan her hareketin aynı $Kuu$ sabitine sahip olduğu sonucu doğrudan çıkmaz [1].

Gray ve Kubizňák [2024 çalışmalarında](https://arxiv.org/abs/2401.03553), asal Killing–Yano yapısıyla ilişkili simetri operatörlerini dönen kara delik pertürbasyonları için ele alıyor. Bu dalga problemi, aşağıdaki spinsiz parçacık geodeziğiyle aynı problem değildir.

## Kaynakça

1. Valeri P. Frolov, Pavel Krtouš ve David Kubizňák, [“Black holes, hidden symmetries, and complete integrability”](https://arxiv.org/abs/1705.05482): Killing–Yano formları ve geodezikler.
2. Martin Walker ve Roger Penrose, [“On quadratic first integrals of the geodesic equations for type [22] spacetimes”](https://doi.org/10.1007/BF01649445), *Communications in Mathematical Physics* 18 (1970), 265–274.
3. Kentaro Yano, [“Some Remarks on Tensor Fields and Curvature”](https://doi.org/10.2307/1969782), *Annals of Mathematics* 55 (1952), 328–347.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)
- [C.06 — Diferansiyel formlar ve Cartan formalizmi](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/)

<a href="/downloads/topic/f-05.md" download="topic-f-05.md">Markdown olarak indir (.md)</a>
