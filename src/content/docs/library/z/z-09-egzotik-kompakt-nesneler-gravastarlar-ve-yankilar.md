---
title: "Egzotik kompakt nesneler, gravastarlar ve yankılar"
description: "Egzotik kompakt nesneler, gravastarlar ve yankılar"
contentType: topic
status: ready
topicId: "Z.09"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Egzotik kompakt nesneler, gravastarlar ve yankılar konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.09" data-record-type="topic"></div>

## Ufka çok benzeyen ama ufuk olmayan bir cisim

Uzakta gözlenen kompakt bir cismin yakınındaki kütleçekim alanı bir kara deliğinkine benzeyebilir. Bu, cismin olay ufku taşıdığının doğrudan fotoğrafını çektiğimiz anlamına gelmez. Bu nedenle fizikçiler farklı iç yapılara sahip **egzotik kompakt nesne** modellerini inceler. Bunlar gözlenmiş yeni bir nesne sınıfı değil, karşılaştırılabilecek kuramsal önerilerdir [1].

2000'lerin başında Mazur ve Mottola'nın önerdiği **gravastar** modelleri, kara deliğe alternatif olabilecek bir iç yapı ve onu çevreleyen bölge düşüncesiyle tartışmaya açıldı [2]. Gravastar tek bir evrensel metrik değildir; iç ve dış çözümlerin nasıl birleştirildiği ve aradaki maddenin özellikleri modele bağlıdır. Bozon yıldızları ve başka ufuksuz çözümler de aynı ad altında toplanmamalıdır.

## Işık halkası ve yüzey ayrı şeylerdir

Schwarzschild dış geometrisinde $G=c=1$ ile olay ufku $r=2M$, küresel foton yörüngesi ise $r=3M$'dedir. Bu iki yarıçap aynı değildir. Yüzeyi $R>2M$ olan bir nesnenin dış bölgesi Schwarzschild ile modellenirse ve $R<3M$ ise dış bölgede foton yörüngesi bulunabilir. Böyle bir nesneye bu anlamda **ultrakompakt** denir.

Örnek olarak $R=2.5M$ alırsak $2M<R<3M$ olur. Bir foton halkasının bulunması, tek başına cismin yüzeyinin ya da olay ufkunun hangisi olduğunu kanıtlamaz. Ayrıca gözlenen parlak halka, ışık kaynakları ve görüntüleme fiziği nedeniyle tek bir geometrik foton yörüngesiyle bire bir özdeş değildir.

## Yankı fikri nereden çıkıyor?

Bir dalga, dışarıdaki etkin potansiyel engeliyle nesnenin varsayılan yansıtıcı yüzeyi arasında gidip gelebilir. Her karşılaşmada enerjinin bir bölümü dışarı kaçarsa ana sinyalden sonra gecikmiş tekrarlar oluşabilir. Bunlara **kütleçekimsel yankı** denir [1]. Fakat bütün ultrakompakt nesneler gözlenebilir yankı üretmek zorunda değildir: yüzeyin yansıtıcılığı, iç yapı, sönüm, dönme ve uyarılan kipler sonucu değiştirir.

![Varsayımsal yankı mekanizması](/diagrams/yanki-kavite.svg)

Dış geometri Schwarzschild kabul edilirse tortoise koordinatı

$$
r_*=r+2M\ln\left(\frac r{2M}-1\right)
$$

ile verilir. $R=2M(1+\epsilon)$ ve $0<\epsilon\ll1$ olsun. Engel yakınındaki konumu $r_{*,\rm b}$ ile gösterirsek yaklaşık gidiş-dönüş süresi

$$
\Delta t\simeq 2[r_{*,\rm b}-r_*(R)]\sim4M|\ln\epsilon|
$$

şeklindedir. Son yaklaşık ifade $G=c=1$ birimlerinde ve $\epsilon\to0$ için baskın logaritmik terimdir; sonlu terimler engelin konumuna ve modele bağlıdır. Bu bir dalga biçimi tahmini değil, basit bir zaman ölçeği hesabıdır.

## Veriyi okurken

Olası yankıların gözlenip gözlenmediği veri analizi ve gürültü modeline bağlı araştırma konusudur; burada doğrulanmış bir keşif varsaymıyoruz. Bir aday sinyalin anlamlılığı, seçilen dalga biçimi ailesi, deneme sayısı ve bağımsız analizlerle birlikte değerlendirilmelidir.

## Yüzeyi yaklaştırınca yankı ne kadar gecikir?

Schwarzschild tipi dış bölgede yüzey $r_0=2M(1+\epsilon)$ olsun. Schwarzschild tortoise koordinatı $r_*=r+2M\ln(r/2M-1)$ ile yüzeyde $r_*(r_0)=2M(1+\epsilon)+2M\ln\epsilon$ olur. Potansiyel engelinin konumu yaklaşık sabit ve yüzey yansıtıcıysa, gidiş dönüşün başat gecikmesi $4M|\ln\epsilon|$ mertebesindedir. Yüzeyi ufuk yarıçapına yaklaştırmak, ilk yankıyı yalnızca logaritmik biçimde geciktirir. Cardoso, Franzin ve Pani 2016'da dış potansiyelin erken zamandaki sinyali, iç sınır koşullarının ise daha geç yanıtı şekillendirebildiğini gösterdi [3]. Yankının genliği yüzeyin yansıtıcılığına ve uyarılan kiplere bağlıdır.

## Kaynakça

1. V. Cardoso ve P. Pani, [“Testing the nature of dark compact objects: a status report”](https://doi.org/10.1007/s41114-019-0020-4), *Living Reviews in Relativity* **22** (2019).
2. P. O. Mazur ve E. Mottola, [“Gravitational Condensate Stars: An Alternative to Black Holes”](https://arxiv.org/abs/gr-qc/0109035) (2001).
3. Cardoso, Franzin ve Pani, [Is the gravitational-wave ringdown a probe of the event horizon?](https://arxiv.org/abs/1602.07309) (2016).

<a href="/downloads/topic/z-09.md" download="topic-z-09.md">Markdown olarak indir (.md)</a>
