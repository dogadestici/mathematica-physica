---
title: "Düzenli kara delikler ve doğrusal olmayan elektrodinamik"
description: "Düzenli kara delikler ve doğrusal olmayan elektrodinamik"
contentType: topic
status: ready
topicId: "Z.07"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Düzenli kara delikler ve doğrusal olmayan elektrodinamik konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.07" data-record-type="topic"></div>

## Ufuk varsa merkez mutlaka tekil midir?

Schwarzschild çözümünün $r=0$ merkezinde eğrilik değişmezleri ıraksar. Bunun her kara delik modelinde kaçınılmaz olup olmadığını sormak doğaldır. James Bardeen 1968'de merkezde düzenli davranan bir kara delik metriği önerdi. Daha sonra Ayón-Beato ve García, Bardeen modelinin doğrusal olmayan bir manyetik elektrodinamik kaynağıyla ilişkisini ortaya koydular [1].

Bu bir gözlem sonucu değil, belirli bir madde modeliyle oluşturulmuş kuramsal bir örnektir. “Düzenli” sözcüğünün kapsamını da belirtmeliyiz: belli eğrilik değişmezlerinin sonlu olması önemli bir kontroldür; tek başına bütün geodeziklerin uzatılabildiğini veya tüm fiziksel kararlılık sorularının çözüldüğünü garanti etmez.

## Kütle fonksiyonu ile metrik

$G=c=1$ ve $d\Omega^2=d\theta^2+\sin^2\theta\,d\phi^2$ ile şu statik küresel ansatzı alalım:

$$ds^2=-f(r)dt^2+\frac{dr^2}{f(r)}+r^2d\Omega^2,\qquad f(r)=1-\frac{2m(r)}r.$$

Buradaki $m(r)$, yarıçapa bağlı kütle fonksiyonudur; sabit $m=M$ seçimi Schwarzschild'i verir. Bardeen modelinde bir parametre $g>0$ için

$$m(r)=M\frac{r^3}{(r^2+g^2)^{3/2}},\qquad f(r)=1-\frac{2Mr^2}{(r^2+g^2)^{3/2}}.$$

Bu örnekte $M>0$ ve $g>0$ alıyoruz. $r\gg g$ iken $m(r)\to M$; merkez yakınında ise

$$m(r)=\frac{M}{g^3}r^3+O(r^5),\qquad f(r)=1-\frac{2M}{g^3}r^2+O(r^4).$$

Yani merkez yakınındaki metrik, uygun bir pozitif etkin kozmolojik sabitle de Sitter tipinde davranır. Burada $g$ parametresinin sıfır limitini $r\to0$ limitiyle gelişigüzel değiştirmemeliyiz.

![Bardeen modelinde kütle fonksiyonunun şematik davranışı](/diagrams/bardeen-kutle.svg)

## Eğriliği kontrol edelim

Bu metrik ansatzında Ricci skaler eğriliği

$$\mathcal R=\frac{4m'(r)}{r^2}+\frac{2m''(r)}r$$

olur. Bu modelde açık sonuç $\mathcal R=6Mg^2(4g^2-r^2)/(r^2+g^2)^{7/2}$ biçimindedir. $m(r)\sim Mr^3/g^3$ yerine konursa $\mathcal R\to24M/g^3$ bulunur. Sınır sonludur. Bu, yalnızca Ricci skalerinin kontrolüdür: tam düzenlilik incelemesinde diğer değişmezler ve geometrinin uzatılması da incelenir.

## Ufuklar her parametrede var mı?

Ufuk adayları $f(r)=0$ kökleridir. $r^2/(r^2+g^2)^{3/2}$ ifadesi türevlenirse pozitif yarıçaptaki en büyük değerinin $r=\sqrt2\,g$'de olduğu görülür. Burada

$$f_{\min}=1-\frac{4M}{3\sqrt3\,g}.$$

Dolayısıyla $M>3\sqrt3\,g/4$ ise iki pozitif kök, eşitlikte çakışık bir kök, daha küçük $M$'de pozitif kök yoktur. Bu nedenle “düzenli metrik” demek otomatik olarak “kara delik ufku var” demek değildir. Çakışık kök ekstremal sınırdır.

## Doğrusal olmayan elektrodinamik ne değiştirir?

Maxwell kuramının eylem yoğunluğu alan değişmezine doğrusal bağlıdır. **Doğrusal olmayan elektrodinamikte** bunun yerine alan değişmezinin daha genel bir fonksiyonu seçilir. Ayón-Beato ve García'nın yorumu Bardeen geometrisini böyle bir kuramdaki manyetik çözümle ilişkilendirir [1]. Belirli bir çözümün mümkün olması, gereken alanın doğada gözlendiğini veya kuantum kütleçekimin kesin sonucunun bu olduğunu göstermez. Enerji koşulları, iç ufuk kararlılığı ve dinamik çöküşle oluşum ayrıca araştırılır.

## Kaynakça

1. E. Ayón-Beato ve A. García, [“The Bardeen Model as a Nonlinear Magnetic Monopole”](https://arxiv.org/abs/gr-qc/0009077), *Physics Letters B* **493** (2000), 149–152.
2. E. Ayón-Beato ve A. García, [“Regular Black Hole in General Relativity Coupled to Nonlinear Electrodynamics”](https://arxiv.org/abs/gr-qc/9911046), *Physical Review Letters* **80** (1998), 5056–5059.

<a href="/downloads/topic/z-07.md" download="topic-z-07.md">Markdown olarak indir (.md)</a>
