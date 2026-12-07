---
title: "Kepler problemi, Runge–Lenz vektörü ve gizli simetriler"
description: "Kepler hareketi ve Laplace–Runge–Lenz korunum yasası."
contentType: topic
status: ready
topicId: "B.05"
groupCode: "B"
prerequisites: ["A.04", "A.05"]
prerequisiteReview: mapped
relatedTopics: ["A.04", "A.05"]
scope: |
  Merkezî kuvvet, Kepler yörüngeleri, açısal momentum, Laplace–Runge–Lenz vektörünün türetimi ve korunumu, yörüngenin geometrik belirlenmesi, bağlı/bağsız hareket, Bertrand teoremi, izotropik harmonik osilatör, dinamik SO(3), SO(4), SO(3,1) simetrileri ve enerjiye bağlı yapı, hidrojen atomundaki dejenerasyon, Killing tensörleriyle bağlantı.
outline: ["0. Okuma rehberi", "1. Hikâye", "2. Kalem ve kâğıt", "3. Konunun alandaki yeri", "4. Güncel literatür haritası", "5. Araştırmacının not defteri", "6. Kaynakça ve doğrulama kaydı"]
---

<div data-reading-tools data-record-id="B.05" data-record-type="topic"></div>

## Okuma rehberi

Kepler problemi ters kare merkezî kuvvet altında hareketi ele alır. Açısal momentum yörünge düzlemini, Laplace–Runge–Lenz vektörü ise konik yörüngenin yönünü belirler. Aşağıda $m,k>0$ ve $r=|\mathbf r|>0$ alınır [1, 2].

Bir gezegenin Güneş çevresindeki ideal Kepler yörüngesi yalnızca bir düzlem içinde kalmaz; elipsin bu düzlemde hangi yöne baktığı da sabittir. Açısal momentum düzlemi belirler, fakat elipsin uzun ekseninin yönünü tek başına söylemez. O yönü gösteren ek vektör işte burada ortaya çıkar.

Bugün ona sık sık Runge–Lenz vektörü denir. Fakat onunla ilişkili yörünge özellikleri Runge ve Lenz’den daha eski çalışmalara, Laplace’a ve başka araştırmacılara kadar uzanır. [2025 tarihli Kepler çalışmasının tarihsel girişinde](https://arxiv.org/pdf/2507.11428) bu farklı katkılar izlenebilir. Tek bir isimden tek bir keşif hikâyesi çıkarmak yerine, vektörün neden işe yaradığını soralım: Onu türeterek hem korunduğunu hem de elipsin yönünü nasıl kodladığını göreceğiz.

## Hamiltonyen ve korunan vektörler

Güneş çevresindeki bir gezegeni düşünelim ve Güneş'i başlangıç noktası seçelim. Gezegenin konumu $\mathbf r$, momentumu $\mathbf p$ olsun. Kuvvet her an merkeze yöneldiği için gezegenin hareketi bir düzlemde kalır. Bu tanıdık sonucun arkasında açısal momentumun korunması vardır.

Kepler probleminde bundan fazlası da olur: yörüngenin uzaydaki yönünü gösteren başka bir vektör daha sabittir. Aşağıdaki ifadede $k$ çekimin şiddetini belirleyen pozitif sabittir; $H$ toplam enerji, $\mathbf L$ açısal momentum ve $\mathbf A$ aradığımız ek vektördür.

$$
H=\frac{|\mathbf p|^2}{2m}-\frac{k}{r},\qquad
\mathbf L=\mathbf r\times\mathbf p,\qquad
\mathbf A=\mathbf p\times\mathbf L-mk\frac{\mathbf r}{r}.
$$

Bu üç ifade aynı işi yapmaz. $H$ hareketin enerji düzeyini belirler. $\mathbf L$ yörüngenin düzlemine diktir; yönü değişmiyorsa düzlem de değişmez. $\mathbf A$ ise yörünge düzleminin içindedir ve sıfırdan farklı olduğunda merkeze en yakın noktanın yönünü gösterir. Şimdi son iddianın dayandığı korunumu hesaplayalım.

**Tanım — Laplace–Runge–Lenz vektörü.** Yukarıdaki $\mathbf A$, Kepler probleminde büyüklüğü ve yönü hareket boyunca sabit kalan vektördür. Hamilton denklemleri $\dot{\mathbf r}=\mathbf p/m$, $\dot{\mathbf p}=-k\mathbf r/r^3$ verir. Kuvvet radyal olduğu için $\dot{\mathbf L}=0$. Ayrıca

$$
\dot{\mathbf p}\times\mathbf L
=\frac{k}{r^3}\left(r^2\mathbf p-\mathbf r(\mathbf r\cdot\mathbf p)\right)
=mk\frac{d}{dt}\left(\frac{\mathbf r}{r}\right),
$$

ve böylece $\dot{\mathbf A}=0$ bulunur. Hesap $r=0$ çarpışma noktasının dışında geçerlidir.

Son adımı açıkça yazalım. $\mathbf A$'nın türevinde çarpım kuralı

$$
\dot{\mathbf A}=\dot{\mathbf p}\times\mathbf L+\mathbf p\times\dot{\mathbf L}-mk\frac{d}{dt}\left(\frac{\mathbf r}{r}\right)
$$

verir. Ortadaki terim $\dot{\mathbf L}=0$ olduğu için sıfırdır. Üstte hesapladığımız ilk terim de son terimi tam olarak götürür. Yani korunumu “formüle bakarak” değil, hareket denklemini kullanarak bulduk. Üstelik korunan yalnız $|\mathbf A|$ büyüklüğü değildir; bütün vektör sabit kaldığından yönü de sabittir.

## Yörüngenin biçimi

Şimdi korunmuş bir vektörün bize gerçekten ne kazandırdığını görelim. Elipsin uzun ekseni rastgele dönseydi gezegen her turda farklı bir elips çizerdi. $\mathbf A$'nın yönü sabit olduğundan, ideal Kepler probleminde elipsin merkeze en yakın noktası da sabit bir yön gösterir. $\mathbf A=0$ olduğunda bu özel yön seçilemez; karşılığı çembersel yörüngedir.

![Kepler elipsinde çekim merkezi bir odaktadır; konum vektörü odaktan gezegene, Runge–Lenz vektörünün yönü en yakın noktaya uzanır.](/illustrations/kepler-elips.svg)

Elipsin geometrik merkezi ile çekim merkezinin bulunduğu odak farklı noktalardır. $\mathbf r$ odaktan gezegene uzanır; $\phi$ açısını, odaktan en yakın noktaya giden doğrultuyla $\mathbf r$ arasında ölçüyoruz. Şemadaki $\mathbf A$ oku yalnız yönü anlatır, büyüklüğü ölçekli çizilmemiştir. Bu resim bağlı eliptik hareket içindir; aşağıdaki bağıntı uygun koşullarla parabolik ve hiperbolik hareketi de kapsar.

$\mathbf L\ne0$ olduğunda hareket $\mathbf L$'ye dik düzlemdedir. $\mathbf A\cdot\mathbf r=L^2-mkr$ olduğundan, $\phi$ açısını $\mathbf A$ yönünden ölçersek

$$
r(\phi)=\frac{L^2/(mk)}{1+e\cos\phi},\qquad e=\frac{|\mathbf A|}{mk}.
$$

Bu formülün nasıl çıktığını da görelim. $\mathbf A\cdot\mathbf r=|\mathbf A|r\cos\phi$ olduğundan $|\mathbf A|r\cos\phi=L^2-mkr$. $r$ içeren terimleri bir araya getirip $mk$'ye bölersek $r(1+|\mathbf A|\cos\phi/(mk))=L^2/(mk)$ bulunur. Yukarıdaki $e$ tanımını koymak yeterlidir. Paydadaki $1+e\cos\phi$ fiziksel yörünge üzerinde pozitif olan aralıkta alınır.

**Tanım — Dışmerkezlik.** $e$ koniğin biçimini belirleyen boyutsuz sayıdır. $e<1$ elips, $e=1$ parabol, $e>1$ hiperbol verir; $e=0$ çemberdir. Ayrıca

$$
\mathbf A\cdot\mathbf L=0,\qquad A^2=m^2k^2+2mHL^2.
$$

Dolayısıyla $L\ne0$ için negatif enerji bağlı elipse, sıfır enerji parabole, pozitif enerji hiperbole karşılık gelir. $L=0$ radyal hareketi ve çarpışma ayrıca ele alınmalıdır [1].

## Gizli simetri ve sınırları

Kanonik Poisson parantezleri

$$
\{L_i,L_j\}=\epsilon_{ijk}L_k,\quad
\{L_i,A_j\}=\epsilon_{ijk}A_k,\quad
\{A_i,A_j\}=-2mH\epsilon_{ijk}L_k
$$

bağıntılarını verir. Sabit $H<0$ yüzeyinde $\mathbf A/\sqrt{-2mH}$ ile cebir $\mathfrak{so}(4)$ biçimine getirilir; $H>0$ için karşılık gelen yapı $\mathfrak{so}(3,1)$'dir. Altı bileşen iki bağıntıyla kısıtlıdır; $H$ ile birlikte genel bölgede beş bağımsız integral elde edilir. Bu üç serbestlik derecesinde maksimal süperintegrallenebilirliktir [2]. Kuantum Coulomb problemindeki ek enerji dejenerasyonu aynı simetriyle ilişkilidir; spektrum için operatörlerin tanım alanı ayrıca gerekir.

Shen ve Sun [2024 ön baskılarında](https://arxiv.org/abs/2411.15846), Kepler problemini sayısal çözerken Runge–Lenz vektörünün davranışını da inceliyor. Soru, yalnız formülün kâğıt üzerinde korunması değil, ayrık hesapta bu geometrik bilginin nasıl değiştiğidir.

## Kaynakça

1. MIT OpenCourseWare, *Classical Mechanics II*, Lecture 8, “Kepler’s laws.” [Açık ders notu](https://ocw.mit.edu/courses/8-223-classical-mechanics-ii-january-iap-2017/9875b46d4a49c3e6bd50f00aac768fef_MIT8_223IAP17_Lec8.pdf).
2. W. Miller Jr., S. Post ve P. Winternitz, “Classical and quantum superintegrability with applications” (2013). [Açık makale](https://arxiv.org/abs/1309.2694).


<a href="/downloads/topic/b-05.md" download="topic-b-05.md">Markdown olarak indir (.md)</a>
