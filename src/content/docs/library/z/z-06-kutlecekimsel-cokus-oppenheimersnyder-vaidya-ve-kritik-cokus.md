---
title: "Kütleçekimsel çöküş: Oppenheimer–Snyder, Vaidya ve kritik çöküş"
description: "Kütleçekimsel çöküş: Oppenheimer–Snyder, Vaidya ve kritik çöküş"
contentType: topic
status: ready
topicId: "Z.06"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kütleçekimsel çöküş: Oppenheimer–Snyder, Vaidya ve kritik çöküş konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.06" data-record-type="topic"></div>

## Bir yıldızın sonunu hesaplamak

1939'da Oppenheimer ve Snyder basıncı ihmal edilen ideal bir yıldızın genel görelilikte nasıl çöktüğünü inceledi. Başlangıç koşulları ve madde modeli basitti; buna rağmen bulunan sonuç çarpıcıydı: Maddeyle birlikte düşen bir gözlemcinin saatinde çöküş sonlu sürede gerçekleşirken, uzak gözlemcinin Schwarzschild zamanıyla yapılan anlatım yüzeye ait sinyallerin giderek gecikmesini ve kırmızıya kaymasını gösteriyordu [1]. Bu iki ifade farklı saatleri ve koordinatları kullanır; biri diğerinin yanlış olduğu anlamına gelmez.

Aynı dönemde basınçlı yıldızların dengesi üzerine Oppenheimer–Volkoff çalışması da vardı. Oppenheimer–Snyder modeli basıncı sıfır alan bir idealleştirmedir: gerçek yıldızın ısısı, basıncı, dönmesi ve manyetik alanları kendiliğinden hesaba katılmaz.

## Homojen toz küresinin basit hesabı

Toz, basıncı sıfır kabul edilen ve yerel kütle yoğunluğu $\rho$ olan maddedir. Küresel, homojen iç bölgenin fiziksel yarıçapı $R(\tau)$ olsun; $\tau$ maddeyle birlikte hareket eden gözlemcinin öz zamanıdır. Sınırda Schwarzschild dış çözümüyle uygun eşleştirme yapılır. Başlangıçta yarıçap $R_0$'da durgun ve kütle $M$ ise hareket denklemi

$$
\left(\frac{dR}{d\tau}\right)^2=2GM\left(\frac1R-\frac1{R_0}\right)
$$

olur. Burada kolaylık için uzunluk ve zamanın uyumlu kullanıldığı biçim alınmıştır; $R$ fiziksel uzunluk, $M$ kütledir. Çöküş dalında türev negatiftir. $R=R_0\cos^2\eta$ değişken dönüşümüyle $R_0$'dan $R=0$'a öz zaman

$$
\tau_{\rm çöküş}=\frac\pi2\sqrt{\frac{R_0^3}{2GM}}
$$

bulunur. Bu sonucun koşulu başlangıçta durgun, basınçsız ve homojen ideal modeldir. $R_0$ Schwarzschild yarıçapından büyükse yüzey önce $R=2GM/c^2$'yi geçer, ardından ideal modelde merkezde tekilliğe ulaşır. Ufku geçişin öz zamanda sonlu olması, uzaktaki Schwarzschild koordinat zamanının sınırdaki davranışıyla çelişmez [1].

## Işınım taşıyan model: Vaidya

Çöken maddeyi basınçsız toz yerine ışık benzeri akıyla modellemek de mümkündür. İçeri yönelen Vaidya çözümünde $G=c=1$ ile

$$
ds^2=-\left(1-\frac{2M(v)}r\right)dv^2+2dv\,dr+r^2d\Omega^2.
$$

$M(v)$ artıyorsa içeri enerji taşıyan null akı söz konusudur. Ancak Vaidya metriği Oppenheimer–Snyder yıldızının aynı madde modeli değildir; birinde null akı, diğerinde zamansı dünya çizgilerine sahip toz kullanılır. $r=2M(v)$ küresel marjinal yüzeydir; olay ufku tüm geleceğe bağlı olduğundan genel olarak bununla aynı yerde değildir.

## Eşik davranışı: kritik çöküş

1993'te Matthew Choptuik, küresel simetrili kütlesiz skaler alanın sayısal çöküşünde bir başlangıç verisi ailesini parametreyle ayarladı. Bir tarafta alan dağılırken diğer tarafta kara delik oluşuyordu. Kara delik oluşan tarafta eşik $p_*$'a yaklaşıldığında belirli koşullarda

$$
M_{\rm BH}\propto(p-p_*)^\gamma
$$

ölçeklenmesi görüldü [2]. $p$ başlangıç verisini etiketler; $\gamma$ söz konusu madde modeli ve kritik çözüm sınıfıyla ilgilidir. Kütlesiz skaler alan örneğinde yaklaşık $0.37$ bulunur; bu sayı her madde modeli ve her kritik davranış için evrensel değildir. Kritik çözümler ve eşiğe yakın hesaplar özel sayısal dikkat gerektirir.

## Kaynakça

1. J. R. Oppenheimer ve H. Snyder, [“On Continued Gravitational Contraction”](https://doi.org/10.1103/PhysRev.56.455), *Physical Review* **56** (1939).
2. M. W. Choptuik, [“Universality and Scaling in Gravitational Collapse of a Massless Scalar Field”](https://doi.org/10.1103/PhysRevLett.70.9), *Physical Review Letters* **70** (1993).
3. C. Gundlach ve J. M. Martín-García, [“Critical Phenomena in Gravitational Collapse”](https://doi.org/10.12942/lrr-2007-5), *Living Reviews in Relativity* (2007).

<a href="/downloads/topic/z-06.md" download="topic-z-06.md">Markdown olarak indir (.md)</a>
