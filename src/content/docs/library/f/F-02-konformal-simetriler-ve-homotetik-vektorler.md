---
title: "Konformal simetriler ve homotetik vektörler"
description: "Kavramlar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "F.02"
groupCode: "F"
prerequisites: ["F.01", "C.03"]
prerequisiteReview: mapped
relatedTopics: ["C.03", "F.01"]
scope: |
  İzometri/konformal dönüşüm ayrımı, conformal Killing vektörleri ve denklem, homotetik vektör alanları, özbenzerlik, konformal gruplar, null geodeziklerde korunum, metrik ölçekleme ve eğrilik, kozmolojik homotetik simetriler, dinamik uzayzamanlar, konformal simetri ve alan denklemleri.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.02" data-record-type="topic"></div>

## Okuma rehberi

Bir haritayı fotokopi makinesinde büyüttüğümüzde uzunluklar değişir, fakat küçük açıların biçimi korunur. Elbette genel bir eğri uzayda ölçek noktadan noktaya değişebilir. **Konformal simetri**, metrik tam sabit kalmasa bile onun her noktada aynı yönde, ortak bir çarpanla değişmesini anlatır. Neden bu tür bir simetrinin özellikle ışık yollarıyla ilgili olduğunu adım adım göreceğiz [1, 2].

Bir dünya haritası hazırlarken küreyi düzleme aktardığımızda bütün uzaklıkları korumak genellikle mümkün değildir. Ama en azından küçük şekillerin açılarını korumayı isteyebiliriz. Carl Friedrich Gauss’un 1822’de eğri yüzeylerin konformal gösterimi üzerine çalışması ve Riemann’ın 1851’deki katkıları, bu sorunun tarihindeki önemli adımlardır [tarihsel kaynak](https://mathshistory.st-andrews.ac.uk/Extras/Caratheodory_conformal/).

Uzayzamanda benzer bir soru ışık yollarında ortaya çıkar: Metrik yerel bir ölçekle çarpıldığında bütün uzunluklar korunmasa bile ışık konilerine ne olur? Konformal Killing alanları bu ölçekli simetrilerin sonsuz küçük biçimini anlatır. Aşağıda bunun özellikle ışıksı jeodeziklerle neden doğal bir ilişkisi olduğunu göstereceğiz; aynı sonucu her zamansı yol için otomatik varsaymayacağız.

## Uzunluk korunmasa da açı korunabilir

Bir dönüşüm altında metrik $g$ yerine $\widetilde g=\Omega^2g$ gelsin; $\Omega$ düzgün ve pozitif bir fonksiyondur. Her $v,w$ için

$$
\widetilde g(v,w)=\Omega^2g(v,w),\qquad
\frac{\widetilde g(v,w)}{\sqrt{\widetilde g(v,v)\widetilde g(w,w)}}
=\frac{g(v,w)}{\sqrt{g(v,v)g(w,w)}}
$$

olur; açı formülü paydadaki normların tanımlı olduğu uzaysı/pozitif tanımlı durum için yazılmıştır. Lorentz metriğinde null vektörün uzunluğu sıfır olduğundan bu açı ifadesini ona uygulamayız. Fakat $g(k,k)=0$ ise $\widetilde g(k,k)=\Omega^2g(k,k)=0$: ışık konileri yön olarak korunur. $\Omega=1$ ise dönüşüm izometridir ve uzunluk da korunur.

## Konformal Killing denklemi

Bir $\xi$ vektör alanının akışı için metrikteki sonsuz küçük değişim

$$
\mathcal L_\xi g_{\mu\nu}=2\psi\,g_{\mu\nu}
$$

biçimindeyse $\xi$ bir **konformal Killing vektörüdür**. $\psi$ konuma bağlı ölçeklenme hızıdır; $\psi=0$ ise önceki bölümdeki Killing denklemi geri gelir. Lie türevi açılırsa

$$
\nabla_\mu\xi_\nu+\nabla_\nu\xi_\mu=2\psi g_{\mu\nu}.
$$

$n$ boyutta iki tarafın izini alalım: $2\nabla_\mu\xi^\mu=2n\psi$. Dolayısıyla $\psi=(1/n)\nabla_\mu\xi^\mu$. Bu, yeni $\psi$ fonksiyonunun bağımsızca keyfî seçilmediğini gösterir [1].

## Örnek: düzlemde büyütme

Öklid düzleminde $\xi=x\partial_x+y\partial_y$ alanına bakalım. Akışı $\Phi_s(x,y)=(e^sx,e^sy)$'dir: noktalar orijinden uzaklıklarına orantılı hızla dışarı taşınır. $dx$ ve $dy$ aynı $e^s$ çarpanını aldığından $\Phi_s^*g=e^{2s}g$. Türevi $s=0$'da alırsak $\mathcal L_\xi g=2g$, yani $\psi=1$ bulunur.

![Düzlemde ölçekleme: şekil büyürken karşılık gelen açılar korunur.](/illustrations/konformal-olcek.svg)

Şekilde iki üçgenin köşeleri aynı sabit ölçekle ilişkilidir. Genel konformal dönüşümde ölçek konumdan konuma değişebilir; bu resim yalnız sabit ölçekli en basit örneği gösterir.

## Homotetik alan ve özbenzerlik

$\psi$ sabitse $\xi$'ye **homotetik** alan denir. $\psi=0$ özel durumunda alan Killing'dir; bazı kaynaklar “uygun homoteti” diyerek $\psi\ne0$ koşulunu ekler. Sabit $\psi$ için akış boyunca $\Phi_s^*g=e^{2\psi s}g$ olur. Kozmolojide veya çöküş modellerinde bu tip ölçek simetrisi **özbenzer** çözümleri araştırmakta kullanılır. Bir çözümün yaklaşık olarak farklı ölçeklerde benzemesi, tek başına tam bir homotetik alan bulunduğunu ispatlamaz.

Örneğin Minkowski uzayında $\xi=x^\mu\partial_\mu$ için $\mathcal L_\xi\eta=2\eta$; bu alan bir homotetidir. Uzay ve zaman koordinatları aynı sabit çarpanla büyür, ışık konisinin yönleri değişmez. Kullanılan $x^0$ zaman koordinatı da uygun uzunluk birimiyle ($x^0=ct$) yazılmalıdır.

## Işık yolunda ne korunur?

$k^\mu$ afin parametreli bir null geodeziğin teğeti olsun: $k^\nu\nabla_\nu k^\mu=0$ ve $g_{\mu\nu}k^\mu k^\nu=0$. Önceki bölümdeki hesabı tekrarlayalım:

$$
\frac{d}{d\lambda}(\xi_\mu k^\mu)
=\frac12 k^\mu k^\nu(\nabla_\mu\xi_\nu+\nabla_\nu\xi_\mu)
=\psi\,g_{\mu\nu}k^\mu k^\nu=0.
$$

Demek ki konformal Killing alanı da null geodezik boyunca $\xi\cdot k$ korunumu verir. Zamansı birim geodezikte aynı türev $-\psi$ olur; $\psi\ne0$ ise genellikle sabit değildir. Bu hesapta $k$'nın **afin** parametreyle tanımlanması kullanıldı. Konformal olarak ilişkili iki metrikte null geodeziklerin izleri uygun koşullarda aynıdır, ancak afin parametreleri genel olarak değişir [1].

## Ölçek değişince eğrilik ne olur?

Açıları korumak, eğriliği korumak demek değildir. Örneğin Öklid düzleminde $\widetilde g=e^{2\omega(x,y)}(dx^2+dy^2)$ için Gauss eğriliği

$$
\widetilde K=-e^{-2\omega}(\partial_x^2+\partial_y^2)\omega
$$

olur. $\omega=x^2+y^2$ seçersek $\widetilde K=-4e^{-2(x^2+y^2)}$: başlangıçtaki düz metrikle konformal ilişkili olmasına rağmen eğrilik sıfır değildir. Bu, yerel pozitif çarpanın geometrik uzunluk ve eğrilik bilgisini değiştirebildiğini açıkça gösterir.

Benzer şekilde, bir metriğin konformal simetrisi bulunması, o metriğin belirli madde modeliyle Einstein denklemlerini otomatik olarak çözdüğü anlamına gelmez. Alanlar ve kaynakların da dönüşüm altında nasıl davrandığı ayrıca incelenmelidir.

Gray ve Kubizňák’ın [2024 çalışması](https://arxiv.org/abs/2401.03553), dönen kara delik geometrilerindeki alan pertürbasyonları için simetri operatörlerini inceliyor. Bu, konformal yapı ve dalga denklemleri arasındaki ilişkinin ileri bir araştırma bağlamıdır; her dalga denkleminin otomatik aynı simetriye sahip olduğu anlamına gelmez.

## Kaynakça

1. Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019): simetriler, konformal yapı ve null yollar.
2. David Tong, [*General Relativity*, §4](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html): konformal dönüşümler ve uzayzamanın nedensel yapısı.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)
- [C.03 — Tensörler ve metrik geometrisi](/library/c/c-03-tensorler-ve-metrik-geometrisi/)

<a href="/downloads/topic/f-02.md" download="topic-f-02.md">Markdown olarak indir (.md)</a>
