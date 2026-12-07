---
title: "Kerr–Newman ve genelleştirilmiş dönen geometriler"
description: "Kavramlar, türetimler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "E.05"
groupCode: "E"
prerequisites: ["E.03", "E.04"]
prerequisiteReview: mapped
relatedTopics: ["E.03", "E.04"]
scope: |
  Dönen yüklü kara delik, elektromanyetik dört-potansiyel, Kerr–Newman metriği, ufuklar, kütleçekimsel/elektromanyetik etkileşim, yüklü parçacık Hamilton–Jacobi denklemi, ilk integraller, ayrılabilirlik, Kerr ve Reissner–Nordström limitleri, Kerr–Sen gibi farklı alan teorilerinden gelen dönen çözümlere giriş.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.05" data-record-type="topic"></div>

## Okuma rehberi

Önce dönen ama yüksüz Kerr geometrisini, daha önce de dönmeyen ama yüklü Reissner–Nordström geometrisini gördük. İkisini aynı anda isteyelim: Hem açısal momentumu hem elektrik yükü olan ideal bir çözüm var mıdır? **Kerr–Newman** çözümü bu soruya Einstein–Maxwell kuramında verilen yanıttır [1, 2].

$G=c=4\pi\epsilon_0=1$, imza $(-,+,+,+)$ olsun. $M$ kütle, $a=J/M$ dönme parametresi, $Q_{\rm e}$ kara deliğin elektrik yüküdür. Bir sonraki formüllerde $\mathcal Q$ ile göstereceğimiz Carter sabiti bu yükten farklıdır.

Kerr’in 1963 çözümü dönmenin vakum geometrisini nasıl değiştirdiğini göstermişti. Ayrı bir aile de elektrik yüklü küresel çözümü açıklıyordu. Doğal soru şuydu: Hem dönme hem elektrik yükü olan bir Einstein–Maxwell çözümü bulabilir miyiz?

Ezra Newman ve çalışma arkadaşları [1965’te](https://doi.org/10.1063/1.1704351) bu soruyla ilişkili çözümü yayımladı. Bu yüzden bugün Kerr–Newman metriğinde yükü sıfıra indirmek yalnızca cebir yapmak değildir: Dönmeyle kurulan daha önceki probleme geri dönüp tutarlılığı sınarız. Dönme de sıfıra alındığında yüklü küresel aileye ulaşırız. Başka madde alanları içeren dönen çözümleri ise sırf benzer ad taşıdıkları için aynı kuramın parametre değişimi saymamalıyız.

## Geometri ve elektromanyetik alan

Kerr'deki $\Sigma=r^2+a^2\cos^2\theta$ aynı kalır; fakat artık

$$
\Delta_{\rm KN}=r^2-2Mr+a^2+Q_{\rm e}^2
$$

kullanılır. Kerr–Newman metriğini sık kullanılan biçimde şöyle yazabiliriz:

$$
\begin{aligned}
ds^2={}&-\frac{\Delta_{\rm KN}}{\Sigma}(dt-a\sin^2\theta\,d\varphi)^2
+\frac{\sin^2\theta}{\Sigma}\big[(r^2+a^2)d\varphi-a\,dt\big]^2\\
&+\frac{\Sigma}{\Delta_{\rm KN}}dr^2+\Sigma d\theta^2.
\end{aligned}
$$

Buna eşlik eden elektromanyetik potansiyelin bir seçimi

$$
A=-\frac{Q_{\rm e}r}{\Sigma}(dt-a\sin^2\theta\,d\varphi),\qquad F=dA
$$

olur. $F$ elektrik ve manyetik alanları bir araya getiren iki-formdur. $A$ potansiyeli gauge dönüşümünde değişebilir; fiziksel alan $F$ değişmez. Dönme ile birlikte açısal potansiyel bileşeni de vardır; “yalnızca statik elektrik alanı ekledik” demek bu yapıyı gizler.

## Eski çözümler geri geliyor mu?

İyi bir formülün ilk sınaması, bildiğimiz örneklere dönüp dönmediğidir. $Q_{\rm e}=0$ alırsak Kerr'e, $a=0$ alırsak Reissner–Nordström'e ulaşırız. İkisi birden sıfır olduğunda Schwarzschild elde edilir. Örneğin $a=0$ için $\Sigma=r^2$ ve $A=-Q_{\rm e}dt/r$ olur; metrik fonksiyonu da $1-2M/r+Q_{\rm e}^2/r^2$ biçimini alır.

Ufukların aday yarıçapları $\Delta_{\rm KN}=0$ kökleridir:

$$
r_\pm=M\pm\sqrt{M^2-a^2-Q_{\rm e}^2}.
$$

$M^2>a^2+Q_{\rm e}^2$ iki ayrı kök, eşitlik ekstremal sınır verir. $M^2<a^2+Q_{\rm e}^2$ olduğunda bu ideal çözümde gerçek ufuk kökü yoktur. Bunun dinamik bir süreçte gerçekleşip gerçekleşemeyeceği ayrı bir sorudur; [ekstremallik bölümünde](/library/e/e-06-ekstremal-ve-overspinning-uzayzamanlar/) ele alacağız.

## Yüklü parçacık neyi izler?

Bir parçacığın elektrik yükü varsa, yalnızca serbest geodezik denklemine bakmak yetmez. Kütlesi $m$, yükü $q_{\rm fiziksel}$, dört-hızı $u$ iken Lorentz kuvveti

$$
m u^\nu\nabla_\nu u^\mu=q_{\rm fiziksel}F^\mu{}_{\nu}u^\nu
$$

olur. Mekanik momentum $mu_\mu$ ile kanonik momentum $p_\mu=mu_\mu+q_{\rm fiziksel}A_\mu$ farklıdır. Bu fark, $A$'nın gauge seçimine bağlı olması nedeniyle özellikle önemlidir.

Hamilton–Jacobi denklemi

$$
g^{\mu\nu}(\partial_\mu S-q_{\rm fiziksel}A_\mu)(\partial_\nu S-q_{\rm fiziksel}A_\nu)=-m^2
$$

şeklindedir. Parçacığın yükü sıfırsa önceki bölümdeki serbest denklem geri gelir. Bu denklemdeki $p-qA$ mekanik momentumdur; korunmuş kanonik enerjiyi doğrudan yerel ölçülen enerjiyle karıştırmamalıyız [2].

## Ayrılmanın somut izi

$E$ ve $L_z$'yi birim kütle başına kanonik sabitler, $q=q_{\rm fiziksel}/m$'yi özgül yük olarak seçelim; $m>0$. $S=-Et+L_z\varphi+S_r+S_\theta+\tau/2$ kullanıldığında radyal fonksiyon

$$
R_{\rm yüklü}=\big[E(r^2+a^2)-aL_z-qQ_{\rm e}r\big]^2
-\Delta_{\rm KN}\big[r^2+(L_z-aE)^2+\mathcal Q\big]
$$

olur. Bu denklemde $\mathcal Q$ Carter ayrılma sabitidir; $Q_{\rm e}$ kara deliğin yüküdür. $q=0$ ile yüksüz parçacığa, ayrıca $Q_{\rm e}=0$ ile Kerr'deki radyal fonksiyona döneriz. Bu kontroller işaret ve tanımlarımızın birbiriyle uyumunu sınar. Bir yörüngenin varlığı için yalnızca $R\ge0$ değil, açısal denklem ve gelecek yönü koşulları da gerekir [2].

## Başka dönen çözümler neden var?

Kerr–Sen gibi çözümlerde eyleme Einstein–Maxwell alanlarından başka skaler ve antisimetriye sahip alanlar da katılabilir. Bu alanların kaynakları ve bağlaşım kuralları değiştiği için bunları Kerr–Newman'a yalnızca farklı bir isim vermek gibi okumamalıyız. İki metriğin parametreleri benzer görünse bile eşitlik iddiası, kullanılan kuram ve parametre eşleştirmesi gösterilerek yapılmalıdır [3].

Farklı yüklü ve dönen çözüm aileleri üzerine çalışmalar sürüyor. Joon-Hwi Kim’in [2024’te arşive sunduğu çalışma](https://arxiv.org/abs/2412.19611), Newman–Janis yaklaşımıyla Taub–NUT yapıları arasında belirli bir ilişki öneriyor. Çalışmanın modeli Einstein–Maxwell’deki her çözüm için otomatik bir üretim reçetesi değildir.

## Kaynakça

1. E. T. Newman ve diğerleri, [“Metric of a Rotating, Charged Mass”](https://doi.org/10.1063/1.1704351), *Journal of Mathematical Physics* 6 (1965), 918–919.
2. Tim Adamo ve Ezra T. Newman, [“The Kerr–Newman metric: A Review”](https://arxiv.org/abs/1410.6626): geometri, elektromanyetik alan ve parçacık hareketi.
3. Ashoke Sen, [“Rotating charged black hole solution in heterotic string theory”](https://arxiv.org/abs/hep-th/9204046): farklı alan içeriğinden doğan dönen çözüm.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [E.03 — Kerr uzayzamanının geometrisi](/library/e/e-03-kerr-uzayzamaninin-geometrisi/)
- [E.04 — Kerr geodezikleri ve parçacık dinamiği](/library/e/e-04-kerr-geodezikleri-ve-parcacik-dinamigi/)

<a href="/downloads/topic/e-05.md" download="topic-e-05.md">Markdown olarak indir (.md)</a>
