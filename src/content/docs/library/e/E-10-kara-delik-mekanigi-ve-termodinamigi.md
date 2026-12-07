---
title: "Kara delik mekaniği ve termodinamiği"
description: "Kavramlar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "E.10"
groupCode: "E"
prerequisites: ["D.03", "E.01"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "E.01"]
scope: |
  Killing ufku, yüzey kütleçekimi, alan, dört yasa, Bekenstein entropisi, Hawking sıcaklığı, Smarr bağıntısı, Penrose süreci, süperradyans, Öklidyen yaklaşım, Wald entropisi, AdS ve genişletilmiş termodinamik, faz geçişleri. Klasik mekanik yasaları ile kuantum sıcaklık/entropi yorumunu ayır.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.10" data-record-type="topic"></div>

## Okuma rehberi

Bir kara deliğe enerji verirsek kütlesi değişir. Dönen bir kara delikten enerji çekmek de mümkündür. Bu değişimleri düzenleyen klasik yasaların, termodinamiğin yasalarına şaşırtıcı biçimde benzediği görülür. Ama benzerlik ile fiziksel sıcaklık aynı iddia değildir: gerçek Hawking sıcaklığı için eğri uzayzamandaki kuantum alanlarına başvurulur [1, 2].

Önce $G=c=1$ kullanalım. $M$ kütle, $J$ açısal momentum, $Q$ elektrik yükü; $A$ olay ufkunun kesit alanı, $\kappa$ yüzey kütleçekimi, $\Omega_H$ ufkun açısal hızı ve $\Phi_H$ ufuktaki uygun normalize elektrik potansiyelidir.

Bir fincan sıcak çayı düşünelim: Çayın sıcaklığı vardır ve çevresiyle ısı alışverişi yapar. Bir kara delik için benzer sözcükleri kullanmak 1970’lerin başında hiç de açık değildi. Jacob Bekenstein, içine madde düşen bir kara deliğin ufuk alanıyla ilişkili bir entropiye sahip olabileceğini savundu [5]. Sorunun arkasında basit ama güçlü bir kaygı vardı: Entropi taşıyan madde kara deliğe düşerse termodinamiğin ikinci yasasını nasıl yorumlayacağız?

1973’te Bardeen, Carter ve Hawking kara delik mekaniğinin klasik yasalarını formüle etti [1]. Klasik alan ile sıcaklık arasındaki benzerlik henüz tek başına kara deliğin gerçekten ışıma yaptığını göstermiyordu. Hawking’in 1975’te eğri uzayzamanda kuantum alanlarıyla yaptığı hesap, belirli koşullarda ışıma ve sıcaklık sonucunu verdi [2]. Bu nedenle klasik alan yasası, Bekenstein’ın entropi fikri ve Hawking’in kuantum hesabı üç ayrı adım olarak okunmalı. Aşağıda önce klasik yasaları, sonra sıcaklığın hangi noktada ortaya çıktığını göreceğiz.

## Ufuk için dört klasik yasa

**Sıfırıncı yasa:** Uygun durağanlık ve madde koşulları altında bir Killing ufkunun $\kappa$ değeri ufuk boyunca sabittir. Bir **Killing ufku**, belirli bir Killing vektörünün ufuk üzerinde null olduğu yüzeydir. Sabitlik her hareketli uzayzaman veya her ufuk için koşulsuz söylenmez.

**Birinci yasa:** Yakın duran iki denge çözümü arasındaki küçük değişimler için

$$
\delta M=\frac{\kappa}{8\pi}\delta A+\Omega_H\,\delta J+\Phi_H\,\delta Q.
$$

Buradaki $\delta$, bir dünya çizgisi boyunca zaman türevi olmak zorunda değildir; uygun çözüm ailesindeki sonsuz küçük değişimdir. Denklemde açısal momentum ve yük değişiyorsa yalnızca alan terimini kullanamayız.

**İkinci yasa:** Klasik genel görelilikte, uygun enerji ve küresel düzenlilik/nedensellik varsayımları altında gelecekteki olay ufkunun alanı azalmaz. Bu, rastgele bir koordinat küresinin alanının artması demek değildir. **Üçüncü yasa** ise uygun fiziksel süreç koşullarında $\kappa=0$ ekstremal durumuna sonlu adımda ulaşılamamasına ilişkin formülasyonlara sahiptir; kapsam kullanılan varsayımlara bağlıdır [1, 3].

## Schwarzschild ile birinci yasayı sınayalım

Dönmeyen, yüksüz Schwarzschild için $r_H=2M$, $A=4\pi r_H^2=16\pi M^2$ ve $\kappa=1/(4M)$. $A$'nın türevi $\delta A=32\pi M\,\delta M$ olur. Yerine koyarsak

$$
\frac{\kappa}{8\pi}\delta A
=\frac{1}{4M}\frac{32\pi M}{8\pi}\delta M
=\delta M.
$$

$J=Q=0$ ailesinde diğer iki terim yoktur; dolayısıyla birinci yasa bu örnekte sağlanır. Bu basit kontrol, yasayı bütün çözümler için ispatlamaz, fakat katsayının ve birimlerin nasıl çalıştığını gösterir.

![Schwarzschild kara deliğinde alanın kütleyle değişimi.](/illustrations/kara-delik-alan.svg)

Grafikte $G=c=1$ ve kütle birimi seçilmiş, $A/M_0^2=16\pi(M/M_0)^2$ çizilmiştir. Bu bir denge çözümleri ailesidir; tek bir kara deliğin zamanla mutlaka bu eğri boyunca büyüdüğünü söylemez.

## Sıcaklık ve entropi ne zaman ortaya çıkar?

Bekenstein ufuk alanıyla ilişkili bir entropi önerdi; Hawking'in eğri uzayzamanda kuantum alanları hesabı uygun koşullarda sıcaklıkla ilişkili ışıma verdi. Einstein kütleçekiminde bu nicelikler SI sabitleri geri konduğunda

$$
S_{\rm BH}=\frac{k_Bc^3A}{4G\hbar},\qquad
T_H=\frac{\hbar c^3}{8\pi G M_{\rm fiziksel}k_B}
\quad\text{(Schwarzschild)}
$$

olur. Burada $k_B$ Boltzmann sabiti, $\hbar$ indirgenmiş Planck sabitidir. İkinci formül yalnızca yüksüz, dönmeyen Schwarzschild çözümüne aittir. $A$ fiziksel alan, $M_{\rm fiziksel}$ fiziksel kütledir. Kütle iki katına çıkınca alan dört katına, Hawking sıcaklığı ise yarıya iner. Klasik alan artış teoremi, kuantum etkilerini hesaba katmadan kara deliğin tek başına bütün termodinamiğini vermez [2].

## Smarr bağıntısı, enerji çekme ve dalgalar

Dört boyutlu asimptotik düz Kerr–Newman ailesinde

$$
M=\frac{\kappa A}{4\pi}+2\Omega_HJ+\Phi_HQ
$$

**Smarr bağıntısıdır**. Bu, birinci yasanın sonsuz küçük biçiminden farklı olarak denge çözümünün niceliklerini birbirine bağlayan eşitliktir. Dönen kara deliğin ergobölgesinde bazı parçalanma süreçlerinde uzak gözlemciye çıkan parçanın enerjisi geleninkinden büyük olabilir; fark kara deliğin dönme enerjisinden gelir. Buna **Penrose süreci** denir.

Dalga saçılmasında da uygun bosonik dalgalar için, mod frekansı $\omega$ ve açısal mod sayısı $m$ ile uygun koşullarda $0<\omega<m\Omega_H$ aralığında yansıyan akı büyüyebilir: buna süperradyans denir. Bu ifade yüksüz alan ve uygun sınır koşulları içindir; her dalga türü ve her kara delik için koşulsuz değildir [3].

## Daha ileriye bakış

Öklidyen yaklaşımda zamanı uygun biçimde karmaşıklaştırıp ufuk yakınında düzgünlük istemek, termal periyodiklikle bağlantı kurar; küresel durum ve kuantum hâli önemlidir. Einstein dışındaki genel difeomorfizma değişmez kuramlarda entropi alanın dörtte biri olmak zorunda değildir: **Wald entropisi**, uygun koşullar altında eylemin eğrilik bağımlılığına bağlı Noether yüküyle hesaplanır. Negatif kozmolojik sabitin basınç gibi ele alındığı genişletilmiş termodinamikte ilave değişkenler ve faz geçişleri araştırılır [3, 4].

Rakić, Rangamani ve Turiaci’nin [2024 çalışması](https://arxiv.org/abs/2310.04532), ekstremale yakın Kerr termodinamiğinde kuantum düzeltmelerini araştırıyor. Bu, klasik birinci yasanın tek başına cevaplamadığı düşük sıcaklık sorularına örnektir.

## Kaynakça

1. James M. Bardeen, Brandon Carter ve Stephen W. Hawking, [“The Four Laws of Black Hole Mechanics”](https://doi.org/10.1007/BF01645742), *Communications in Mathematical Physics* 31 (1973), 161–170.
2. Stephen W. Hawking, [“Particle Creation by Black Holes”](https://doi.org/10.1007/BF02345020), *Communications in Mathematical Physics* 43 (1975), 199–220.
3. Robert M. Wald, [“The Thermodynamics of Black Holes”](https://arxiv.org/abs/gr-qc/9912119): yasaların koşulları ve termodinamik yorum.
4. Robert M. Wald, [“Black hole entropy is the Noether charge”](https://arxiv.org/abs/gr-qc/9307038).

5. Jacob D. Bekenstein, [“Black Holes and Entropy”](https://doi.org/10.1103/PhysRevD.7.2333), *Physical Review D* 7 (1973), 2333–2346.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [E.01 — Schwarzschild uzayzamanı](/library/e/e-01-schwarzschild-uzayzamani/)

<a href="/downloads/topic/e-10.md" download="topic-e-10.md">Markdown olarak indir (.md)</a>
