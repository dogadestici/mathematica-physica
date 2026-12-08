---
title: "Kara delik kimyası: genişletilmiş faz uzayı ve Hawking–Page geçişi"
description: "Kara delik kimyası: genişletilmiş faz uzayı ve Hawking–Page geçişi"
contentType: topic
status: ready
topicId: "Z.43"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kara delik kimyası: genişletilmiş faz uzayı ve Hawking–Page geçişi konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.43" data-record-type="topic"></div>

## Kozmolojik sabiti değiştirirsek ne değişir?

Kara delik mekaniğinin ilk yasasında kütle, sıcaklık ve entropi arasındaki ilişki termodinamiğe benzer. Negatif kozmolojik sabitli anti-de Sitter (AdS) uzayzamanında, $\Lambda$'yı da kuramlar arasında değişen bir termodinamik değişken olarak ele alırsak yeni bir basınç–hacim çifti ortaya çıkar. Bu genişletilmiş çerçeveye **kara delik kimyası** denir [1].

İsim, kara deliğin atomlardan oluştuğunu ya da gerçek bir kimyasal madde olduğunu anlatmaz. Ad, faz geçişleri ve basınç–hacim diyagramlarının sıradan termodinamikteki yapılara benzemesinden gelir. Hawking ve Page 1983'te AdS'deki termal ışınımla kara delik çözümü arasında bir faz geçişini incelemişti [2]. Daha sonraki çalışmalar kozmolojik sabiti değişken kabul ederek termodinamik sözlüğü genişletti.

## Basınç, hacim ve birinci yasa

$G=c=\hbar=k_B=1$ birimlerinde negatif kozmolojik sabit için

$$
P=-\frac{\Lambda}{8\pi}>0.
$$

Dönen ve yüklü bir örnek için genişletilmiş birinci yasa, uygun tanımlarla,

$$
dM=T\,dS+\Omega\,dJ+\Phi\,dQ+V\,dP
$$

şeklindedir. $T$ sıcaklık, $S$ entropi, $J$ açısal momentum, $Q$ yük ve $V=(\partial M/\partial P)_{S,J,Q}$ termodinamik hacimdir. Bu çerçevede $M$ genellikle iç enerjiden çok **entalpi** olarak yorumlanır [1]. $V$ tanımı termodinamik türevdir; genel dönen ve yüklü çözümlerde bir koordinat hacmiyle otomatik özdeşleştirilmemelidir.

## Schwarzschild–AdS örneği

Dört boyutta $\Lambda=-3/\ell^2$ olsun. Ufuk yarıçapı $r_+$ ile

$$
M=\frac{r_+}{2}\left(1+\frac{r_+^2}{\ell^2}\right),\quad
T=\frac{1}{4\pi r_+}\left(1+\frac{3r_+^2}{\ell^2}\right),\quad S=\pi r_+^2.
$$

Basınç $P=3/(8\pi\ell^2)$ olduğundan kütle $M=r_+/2+(4\pi/3)Pr_+^3$ biçiminde yazılır. $S$ sabitken $r_+$ da sabittir; dolayısıyla

$$
V=\left(\frac{\partial M}{\partial P}\right)_S=\frac{4\pi r_+^3}{3}.
$$

Bu özel dönmesiz örnekte termodinamik hacim alışıldık küre hacmine eşittir. Aynı eşitlik her kara delik çözümü için varsayılamaz.

## Hawking–Page geçişi

Sabit basınç ve sıcaklıkta, aynı sınır koşullarındaki termal AdS ile Schwarzschild–AdS kara deliği karşılaştırıldığında, uygun arka plan çıkarımıyla kara deliğin Gibbs serbest enerjisi $F=M-TS$ olarak

$$
F=\frac{r_+}{4}\left(1-\frac{r_+^2}{\ell^2}\right)
$$

bulunur. $r_+=\ell$ noktasında $F=0$ ve $T=1/(\pi\ell)$ olur. İdeal kanonik toplulukta büyük kara delik dalı bu sıcaklığın üzerinde termodinamik olarak tercih edilir [2]. Küçük kara delik dalının varlığı ile baskın olması aynı şey değildir; hangi topluluk ve sınır koşullarının seçildiği önemlidir.

![Schwarzschild–AdS serbest enerjisinin işaretini gösteren şema](/diagrams/hawking-page.svg)

Bu geçiş AdS sınır koşullarına ve karşılaştırılan termal arka plana bağlıdır. Astrofiziksel, yaklaşık asimptotik düz bir kara deliğin aynı laboratuvar faz geçişini geçirdiği sonucunu bundan doğrudan çıkaramayız.

## Aynı sıcaklıktaki iki adaydan hangisi seçilir?

Dört boyutlu Schwarzschild–AdS çözümünde $G=1$ ve $x=r_+/\ell$ yazalım. $M=r_+(1+x^2)/2$, $S=\pi r_+^2$ ve $T=(1+3x^2)/(4\pi r_+)$ değerlerini $G_{\rm Gibbs}=M-TS$ ifadesine yerleştirince $G_{\rm Gibbs}=r_+(1-x^2)/4$ çıkar. Termal AdS'nin serbest enerjisi aynı çıkarma reçetesinde sıfır alınırsa, kara delik dalı $r_+>\ell$ olduğunda daha düşük serbest enerjiye sahiptir. $r_+=\ell$ sınırında $T=1/(\pi\ell)$ elde edilir. Kastor, Ray ve Traschen 2009'da kozmolojik sabit değiştiğinde $M$'yi entalpi olarak yorumlamayı birinci yasayla ilişkilendirdi [3]. Serbest enerji hesabı belirli bir termodinamik topluluğa aittir.

## Kaynakça

1. D. Kubizňák, R. B. Mann ve M. Teo, [“Black hole chemistry: thermodynamics with Lambda”](https://arxiv.org/abs/1608.06147), *Classical and Quantum Gravity* **34** (2017).
2. S. W. Hawking ve D. N. Page, [“Thermodynamics of Black Holes in anti-de Sitter Space”](https://doi.org/10.1007/BF01208266), *Communications in Mathematical Physics* **87** (1983).
3. Kastor, Ray ve Traschen, [Enthalpy and the Mechanics of AdS Black Holes](https://arxiv.org/abs/0904.2765) (2009).

<a href="/downloads/topic/z-43.md" download="topic-z-43.md">Markdown olarak indir (.md)</a>
