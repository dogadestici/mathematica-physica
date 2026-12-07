---
title: "Pertürbasyon teorisinin matematiksel temelleri"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "J.01"
groupCode: "J"
prerequisites: ["A.02"]
prerequisiteReview: mapped
relatedTopics: ["A.02"]
scope: |
  Küçük parametre, düzenli/tekil pertürbasyon, Taylor, mertebe sayımı, lineerleştirme, varyasyon denklemleri, özdeğer ve mod analizi, asimptotik açılımlar, WKB, multiple scales, matched asymptotic expansions, hata ve geçerlilik sınırları.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="J.01" data-record-type="topic"></div>

## Okuma rehberi

Bir sarkacın küçük salınımını hesaplarken önce ideal bir örnek çözer, sonra gerçek sistemin bu örnekten ne kadar saptığını sorarız. **Pertürbasyon**, bir probleme küçük bir değişiklik ekleyip çözümün buna nasıl tepki verdiğini incelemektir. Yöntemin gücü buradan gelir; tehlikesi de aynı yerdedir: “Küçük” dediğimiz şey her zaman ve her bölgede küçük kalmayabilir.

Bu sorular gök mekaniğinde uzun bir geçmişe sahiptir. Bir gezegenin hareketini önce Güneş’le iki cisim problemi olarak ele alıp diğer gezegenlerin etkisini düzeltme olarak eklemek yararlıydı. Fakat Henri Poincaré’nin 19. yüzyıl sonundaki çalışmaları, küçük etkileşimlerin uzun süreli hareket üzerinde beklenenden daha karmaşık sonuçlar doğurabileceğini gösterdi [1]. Bir açılımın ilk birkaç terimini yazmak ile onun bütün zamanlar boyunca geçerli olduğunu kanıtlamak farklı işlerdir.

## Küçük parametre ve mertebe sayımı

$\epsilon$ boyutsuz küçük parametre olsun. Bir çözüm için

$$
x(t;\epsilon)=x_0(t)+\epsilon x_1(t)+\epsilon^2x_2(t)+\cdots
$$

yazdığımızda $x_0$ arka plan, $x_1$ birinci mertebe düzeltmedir. $O(\epsilon^2)$, ilgili limitte uygun sabitle $\epsilon^2$ mertebesinde sınırlı kalan terimleri anlatır. Bu ifade hangi $t$ aralığında geçerli olduğunu belirtmeden tam değildir. Bir fiziksel parametre boyutluysa önce onu problemdeki uygun başka bir ölçeğe bölerek boyutsuzlaştırırız.

Bir denklem $F(x,\epsilon)=0$ olsun. $F(x_0,0)=0$ ve gerekli türevler mevcutsa yerine koyup birinci mertebeyi topladığımızda

$$
(\partial_xF)_{0}\,x_1+(\partial_\epsilon F)_{0}=0
$$

elde ederiz. Alt indis $0$, türevlerin $(x_0,\epsilon=0)$ noktasında alındığını belirtir. Örneğin $x^2+\epsilon-1=0$ ve $x_0=1$ seçimi $2x_1+1=0$, yani $x_1=-1/2$ verir. Gerçekten pozitif kök $\sqrt{1-\epsilon}=1-\epsilon/2+O(\epsilon^2)$ şeklindedir.

## Küçük hata zamanla büyüyebilir

$\ddot x+(1+\epsilon)x=0$, $x(0)=1$, $\dot x(0)=0$ örneğini alalım. Tam çözüm $x=\cos(\sqrt{1+\epsilon}\,t)$'dir. Sabit $t$ için açarsak

$$
x(t)=\cos t-\frac{\epsilon t}{2}\sin t+O(\epsilon^2).
$$

Birinci düzeltmede $\epsilon t$ çarpanı vardır. $t\sim1/\epsilon$ olduğunda bu terim artık küçük değildir. Buna **seküler terim** denir; sistemin gerçek çözümü mutlaka sınırsız büyüyor anlamına gelmez. Burada sorun, gerçek frekans ile sıfırıncı mertebe frekans arasındaki küçük farkın zamanla faz biriktirmesidir. Frekansı da pertürbatif olarak düzelten Poincaré–Lindstedt veya çok ölçekli yöntemler bu tür uzun zaman problemlerinde yararlı olabilir [2].

![Yaklaşımın geçerli olduğu zaman ile seküler terimin büyüdüğü zamanın karşılaştırması.](/illustrations/perturbasyon-zaman-olcegi.svg)

## Düzenli ve tekil pertürbasyon

Küçük parametre en yüksek türevi çarpıyorsa $\epsilon\to0$ limiti diferansiyel denklemin mertebesini düşürebilir. Örneğin $0<\epsilon\ll1$ için

$$
\epsilon y''+y'=0,\quad y(0)=0,\quad y(1)=1
$$

alalım. $\epsilon=0$ dersek dış denklem $y'=0$ olur ve iki sınır koşulunu aynı anda sağlayamaz. Oysa tam çözüm

$$
y(x)=\frac{1-e^{-x/\epsilon}}{1-e^{-1/\epsilon}}
$$

şeklindedir. $x=0$ yakınında genişliği yaklaşık $\epsilon$ olan bir **sınır tabakası** oluşur. $x$ sabit ve pozitifken çözüm $1$'e yaklaşır, ama $x=0$'da değeri hep sıfırdır. Demek ki limit aralığın tamamında aynı biçimde düzgün değildir. Dış ve iç çözümleri uygun örtüşme bölgesinde birleştiren yönteme **eşleştirilmiş asimptotik açılımlar** denir [2].

## Dalgalar ve geçerlilik

WKB yaklaşımında dalganın genliği ve ortam, dalga boyuna göre yavaş değişiyorsa çözüm faz ve genlik için açılabilir. Dönüm noktalarında veya ölçek ayrımı bozulduğunda tek WKB ifadesini kontrol etmeden kullanamayız. 2025’te Antoniou, Gualtieri ve Pani belirli kuadratik kütleçekim kara deliklerinin pertürbasyon modlarını sayısal inceledi [3]. Bu, pertürbasyon hesabının araştırmada kullanımına örnektir; kendi arka plan ve pertürbasyon sınıfı dışına doğrudan genellenmez.

## Kaynakça

1. Poincaré, H. (1890), [Sur le problème des trois corps et les équations de la dynamique](https://doi.org/10.1007/BF02392506).
2. Bender, C. M. ve Orszag, S. A., [Advanced Mathematical Methods for Scientists and Engineers](https://doi.org/10.1007/978-1-4757-3069-2), pertürbasyon ve sınır tabakaları.
3. Antoniou, G., Gualtieri, L. ve Pani, P. (2025), [Gravitational quasinormal modes of black holes in quadratic gravity](https://arxiv.org/abs/2412.15037).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [A.02 — Varyasyonlar hesabı ve durağan eylem ilkesi (Calculus of Variations)](/library/a/a-02-varyasyonlar-hesabi-ve-duragan-eylem-ilkesi-calculus-of-variations/)

<a href="/downloads/topic/j-01.md" download="topic-j-01.md">Markdown olarak indir (.md)</a>
