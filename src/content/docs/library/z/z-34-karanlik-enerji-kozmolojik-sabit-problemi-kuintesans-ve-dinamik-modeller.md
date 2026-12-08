---
title: "Karanlık enerji: kozmolojik sabit problemi, kuintesans ve dinamik modeller"
description: "Karanlık enerji: kozmolojik sabit problemi, kuintesans ve dinamik modeller"
contentType: topic
status: ready
topicId: "Z.34"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Karanlık enerji: kozmolojik sabit problemi, kuintesans ve dinamik modeller konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.34" data-record-type="topic"></div>

## Genişleme neden hızlanıyor?

Uzak bir süpernovanın parlaklığından uzaklığı, tayfındaki kırmızıya kaymadan ise kozmolojik genişlemeyle ilişkili bilgi çıkarabiliriz. 1998'de iki bağımsız ekip, Tip Ia süpernova gözlemlerinin o dönemde karşılaştırılan modeller içinde genişlemenin yavaşlaması yerine hızlanmasıyla uyumlu olduğunu bildirdi [1, 2]. Sonraki gözlemler bu resmi farklı yollarla sınadı; fakat hızlanmanın fiziksel nedeni hâlâ açık bir sorudur.

**Karanlık enerji**, bu hızlanmayı standart genel görelilikte etkili bir bileşenle tarif ederken kullanılan genel addır. Bu ad, bileşenin mutlaka yeni bir parçacık veya belirli bir alan olduğunu söylemez. En basit aday kozmolojik sabittir; dinamik alan modelleri de incelenir.

## Basınç neden önemli?

$c=1$ birimlerinde FLRW ivme denklemi

$$
\frac{\ddot a}{a}=-\frac{4\pi G}{3}\sum_i(\rho_i+3p_i)
$$

şeklindedir; $\rho_i$ enerji yoğunluğu, $p_i$ basınçtır. Kozmolojik sabit ayrı bir terim yerine $\rho_\Lambda=\Lambda/(8\pi G)$ ve $p_\Lambda=-\rho_\Lambda$ akışkanı olarak bu toplama dahil edilebilir. $w_i=p_i/\rho_i$ sabit veya zamana bağlı durum denklemi parametresidir. Toplam $\rho+3p<0$ olduğunda $\ddot a>0$ olur. Tek bir bileşen için $w<-1/3$ yeterli olabilir; fakat başka bileşenler de varsa toplamın işareti belirleyicidir.

Süreklilik denklemi $\dot\rho+3H(\rho+p)=0$'dır. Etkileşmeyen ve sabit $w$'li bir bileşen için

$$
\rho(a)\propto a^{-3(1+w)}.
$$

Kontrol edelim: Basınçsız maddede $w=0$ ve $\rho_m\propto a^{-3}$; kozmolojik sabitte $w=-1$ ve $\rho_\Lambda$ sabittir. Kırmızıya kayma $1+z=a_0/a$ ile ilişkilidir; çoğu hesapta bugün $a_0=1$ seçilir.

## Kozmolojik sabit problemi

Kozmolojik sabit alan denklemlerinde geometrik bir terim veya etkin vakum enerji yoğunluğu olarak yazılabilir. **Kozmolojik sabit problemi**, vakum katkıları ile gözlenen etkin değerin nasıl bağdaştırılacağı ve neden bu kadar küçük olduğu sorularını içerir. Vakum enerjisi hesaplarının düzenleme, renormalizasyon ve kütleçekimle ilişkisindeki varsayımlar önemlidir; tek bir kesme ölçeği hesabını sorunun tam çözümü veya tam tanımı olarak sunmak yanıltıcıdır [3].

## Kuintesans ve dinamik modeller

**Kuintesans**, örneğin kanonik bir skaler alanın zamanla evrilen karanlık enerji bileşeni olarak kullanılmasıdır. Homojen alan için

$$
\rho_\phi=\frac12\dot\phi^2+V(\phi),\qquad p_\phi=\frac12\dot\phi^2-V(\phi).
$$

Potansiyel terimi baskınsa $w_\phi$ değeri $-1$'e yaklaşabilir. Kanonik pozitif kinetik terimli basit modelde, pozitif toplam yoğunluk varsayımıyla $w_\phi\geq-1$ olur. Daha genel alan kuramları ve etkileşimler bu basit sınıfın dışındadır.

Süpernovalar, baryon akustik salınımları ve kozmik mikrodalga arka plan gibi veriler genişleme tarihini sınar; yapı büyümesi de ayrı bilgi sağlar. Bazı veri birleşimleri zamanla değişen $w$ modellerine ilgi uyandırsa da sonuçlar kullanılan veri ve model varsayımlarına bağlıdır. Dinamik karanlık enerjinin keşfedildiğini bu ilişkilerden tek başına çıkaramayız.

## Kaynakça

1. Supernova Cosmology Project, S. Perlmutter ve çalışma arkadaşları, [“Measurements of Ω and Λ from 42 High-Redshift Supernovae”](https://doi.org/10.1086/307221), *Astrophysical Journal* **517** (1999).
2. High-z Supernova Search Team, A. G. Riess ve çalışma arkadaşları, [“Observational Evidence from Supernovae for an Accelerating Universe and a Cosmological Constant”](https://doi.org/10.1086/300499), *Astronomical Journal* **116** (1998).
3. S. Weinberg, [“The cosmological constant problem”](https://doi.org/10.1103/RevModPhys.61.1), *Reviews of Modern Physics* **61** (1989).
4. E. J. Copeland, M. Sami ve S. Tsujikawa, [“Dynamics of dark energy”](https://arxiv.org/abs/hep-th/0603057), *International Journal of Modern Physics D* **15** (2006).

<a href="/downloads/topic/z-34.md" download="topic-z-34.md">Markdown olarak indir (.md)</a>
