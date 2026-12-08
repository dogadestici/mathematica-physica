---
title: "Brown–Henneaux 1986: AdS sınır simetrileri"
description: "Üç boyutlu AdS sınır koşulları ve merkezi genişlemeli simetri cebiri."
contentType: topic
status: ready
topicId: "P.10"
groupCode: "P"
prerequisites: ["I.06", "E.07"]
prerequisiteReview: mapped
relatedTopics: ["I.06", "E.07"]
scope: |
  Üç boyutlu AdS sınır koşulları ve merkezi genişlemeli simetri cebiri.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.10" data-record-type="topic"></div>

## Üç boyutta kütleçekimin sınırı neden hareketli?

Üç uzayzaman boyutunda saf Einstein kütleçekimi yerel kütleçekim dalgası taşımaz. Yine de uzak sınırda yapılan her koordinat dönüşümünü aynı şekilde silemeyiz. Bazıları sınır koşullarını korur ve ölçülebilir bir yüzey yüküne sahip olabilir. Brown ve Henneaux 1986'da bu farkı AdS$_3$ için hesapladı [1]. Makale, sınır simetrilerinin klasik yük cebirinde bile merkezi terim doğurabileceğini gösterdi.

## Sınır koşullarından iki fonksiyona

$\Lambda=-1/\ell^2$ ve $\phi\sim\phi+2\pi$ olsun. $x^\pm=t/\ell\pm\phi$ ışınsal sınır koordinatlarıdır. Uzak radyal koordinat $r$ için metrik başta $\ell^2dr^2/r^2-r^2dx^+dx^-$ davranışındadır. Brown–Henneaux sınır koşulları teğetsel düzeltmelerin $O(1)$, radyal sapmanın $g_{rr}-\ell^2/r^2=O(r^{-4})$ ve karışık bileşenlerin $g_{r\pm}=O(r^{-3})$ olmasına izin verir [1].

Önce $\xi^+=f(x^+)$ ve $\xi^-=g(x^-)$ dönüşümlerini düşünün. $dx^+$ ve $dx^-$ önde gelen mertebede $f'$ ve $g'$ kadar ölçeklenir. Buna karşılık $\xi^r=-r(f'+g')/2$ seçersek $r^2$ çarpanındaki değişim bu etkiyi götürür. Lie türevinde $g_{+-}\propto r^2$ için bu iptal açıkça görülür:

$$
2\frac{\xi^r}{r}+f'(x^+)+g'(x^-)=0.
$$

Alt mertebedeki bileşenler kalan düşüş koşullarını koruyacak biçimde tamamlanır. İki bağımsız periyodik fonksiyon, iki ayrı yön boyunca dönüşüm demektir.

## Vektör alanlarının cebirinden yüklerin cebirine

Tek yönde $v_n=i e^{inx}\partial_x$ seçelim. $[u\partial_x,v\partial_x]=(uv'-vu')\partial_x$ kuralı $[v_m,v_n]=(m-n)v_{m+n}$ verir. Buna Witt cebiri denir. Dönüşümlerin yüzey yükü üreteçleri $L_m$ ise, standart kuantum komütatör gösteriminde

$$
[L_m,L_n]=(m-n)L_{m+n}
 +\frac{c}{12}m(m^2-1)\delta_{m+n,0},
\qquad c=\frac{3\ell}{2G_3}
$$

ilişkisini sağlar ($\hbar=1$). Klasik yüklerde karşılığı Poisson parantezinde görünür. $G_3$ üç boyutlu Newton sabiti, $\delta_{m+n,0}$ ise indisler zıt olduğunda bir olan Kronecker deltasıdır. İkinci yön de aynı $c$ değerini taşır ve iki yön birbiriyle komüte eder. **Merkezi terim**, diğer üreteçlerle komüte eden sayısal katkıdır. Örneğin $m=2,n=-2$ için $4L_0+c/2$ elde edilir. $m=0,\pm1$ için merkezi katkı sıfırdır. $L_0$ seçimi değiştirilirse $m$'de doğrusal parça yer değiştirebilir. $m^3$ katsayısı merkez genişlemesinin içeriğini taşır.

Vektör alanı hesabı Witt kısmını verir. $c$'yi bulmak için Brown ve Henneaux, sınır terimleriyle tanımlanmış kanonik yükün ikinci bir izinli dönüşüm altında değişimini referans AdS üzerinde değerlendirir [1]. Böylece yükün dönüşümü ile vektörlerin Lie parantezinden beklenen yük arasındaki fark ölçülür. Merkezi katsayı bu farktan gelir.

## Sonraki adım

1992'de BTZ çözümü, aynı negatif kozmolojik sabitli üç boyutlu kuramda kara deliklerin varlığını gösterdi [2]. Strominger 1998'de Brown–Henneaux merkezi yükünü ve Cardy durum sayımını kullanarak uygun rejimde kara delik entropisini yeniden elde etti [3]. Bu bağ, yerel dalga dereceleri bulunmasa bile sınır verilerinin niçin fiziksel bilgi taşıdığını gösterir. Sonucun kapsamını sınır koşulları belirler. Bunları değiştirince izinli dönüşümler ve yük cebiri de değişebilir [4].

## Kaynakça

1. Brown ve Henneaux, [Central Charges in the Canonical Realization of Asymptotic Symmetries](https://doi.org/10.1007/BF01211590) (1986).
2. Bañados, Teitelboim ve Zanelli, [The Black Hole in Three-Dimensional Space-Time](https://arxiv.org/abs/hep-th/9204099) (1992).
3. Strominger, [Black Hole Entropy from Near-Horizon Microstates](https://arxiv.org/abs/hep-th/9712251) (1998).
4. Compère, Song ve Strominger, [New Boundary Conditions for AdS$_3$](https://arxiv.org/abs/1303.2662) (2013).

## Bağlantılı okumalar

- [Asimptotik simetriler ve sınır cebirleri](/library/i/i-06-asimptotik-simetriler-ve-sinir-cebirleri/)
- [(Anti-)de Sitter, NUT ve yüksek boyutlu geometriler](/library/e/e-07-anti-de-sitter-nut-ve-yuksek-boyutlu-geometriler/)

<a href="/downloads/topic/p-10.md" download="topic-p-10.md">Markdown olarak indir (.md)</a>
