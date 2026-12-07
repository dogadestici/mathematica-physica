---
title: "Ekstremal ve overspinning uzayzamanlar"
description: "Kavramlar, türetimler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "E.06"
groupCode: "E"
prerequisites: ["E.03", "E.04"]
prerequisiteReview: mapped
relatedTopics: ["E.03", "E.04"]
conceptIds: ["extremality"]
scope: |
  Ekstremallik, ufukların birleşmesi, yüzey kütleçekimi, ekstremal limit ve geometrik etkileri, overspinning Kerr, çıplak tekillik, geodezik davranış ve yörünge sınıfları, kozmik sansür, test parçacığı yaklaşımının sınırları, backreaction, self-force. Overspinning çözümü sıradan astrofiziksel kara delik olarak tanımlama.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.06" data-record-type="topic"></div>

## Okuma rehberi

Bir kara deliğin dönmesini veya yükünü artırdığımızı hayal edelim. Ufuk hep var kalır mı? Önce “ekstremal” sözcüğünün ne anlama geldiğini matematikten çıkaracağız. Sonra bir parçacık atarak sınırın aşılabileceğini iddia eden düşünce deneylerinin hangi adımlara bağlı olduğunu göreceğiz. Burada $G=c=1$, $M>0$ kullanıyoruz [1, 2].

Bir kara deliğin dönmesini veya yükünü artırarak olay ufkunu ortadan kaldırabilir miyiz? Dışarıdan bakınca, fazla açısal momentum taşıyan bir parçacık göndermek ufuk denklemindeki sınırı aşmak için yeterli gibi görünebilir. Fakat parçacık kara deliğe gerçekten düşemiyorsa, yalnızca başlangıç ve son durumların sayılarıyla yapılan hesap fiziksel süreci anlatmaz.

Robert Wald 1974’te ekstremal kara delikler için bu tür bir düşünce deneyini inceledi ([makale](https://doi.org/10.1016/0003-4916(74)90125-0)). Daha sonra Sorce ve Wald 2017’de belirli düzeneklerde ikinci mertebe etkilerin önemini araştırdı ([çalışma](https://arxiv.org/abs/1707.05862)). Her hesap kendi yaklaşımına bağlıdır; bu çalışmalar kozmik sansürün bütün biçimlerinin genel olarak kanıtlandığı anlamına gelmez. Önce parçacığın ufku geçebilmesi için gereken koşulu yazalım.

## Bir karekökün anlattığı

Kerr–Newman ailesinde ufuk yarıçapları

$$
r_\pm=M\pm\sqrt{M^2-a^2-Q_{\rm e}^2},\qquad a=\frac JM
$$

ile verilir. $Q_{\rm e}$ elektrik yükü, $J$ açısal momentumdur. Diskriminant $D=M^2-a^2-Q_{\rm e}^2$ dersek:

- $D>0$: iki ayrı ufuk yarıçapı vardır.
- $D=0$: ufuklar birleşir; çözüme **ekstremal** denir.
- $D<0$: bu ideal ailede gerçek ufuk kökü yoktur.

Yüksüz Kerr için $|a|=M$ veya eşdeğer olarak $|J|=M^2$ ekstremal sınırdır. $|J|>M^2$ parametreli Kerr geometrisine **aşırı dönen** (overspinning) denir. Bu, ufuklu bir kara deliğin normal bir türü değil, aynı analitik çözüm ailesinin ufuksuz rejimidir. Gerçek kökün bulunmaması, bu parametrelerin fiziksel çöküşle oluşabildiğini kanıtlamaz.

## Yüzey kütleçekimi ve limit

Dış ufuk için uygun sonsuzdaki zaman normalizasyonuyla yüzey kütleçekimi

$$
\kappa=\frac{r_+-r_-}{2(r_+^2+a^2)}
$$

olur. $\kappa$, ufku üreten Killing alanının ufuktaki değişimini ölçen geometrik niceliktir; sıradan bir yüzeyde duran kişinin ölçtüğü ivmeyle her durumda doğrudan aynı değildir. Birleşme limitinde $r_+\to r_-$ olduğundan $\kappa\to0$. Dönmeyen yüksüz durumda $r_+=2M$, $r_-=0$, $a=0$ ve $\kappa=1/(4M)$ çıkar [1].

Ekstremal metriği yazmak ile ekstremal olmayan bir geometride belirli uzaklıkları hesaplayıp sonra limite gitmek her zaman aynı işlemler değildir. Özellikle seçilen dilim ve koordinatlar önemlidir; bu nedenle bir grafikte ufuk yarıçaplarının birleşmesi, tüm yakın-ufuk geometrisinin geometrik olarak önemsizleştiği anlamına gelmez.

![Kerr ailesinde dönme arttıkça iki ufkun birleşmesi.](/illustrations/kerr-ekstremallik.svg)

Grafikte $M=1$ ve $Q_{\rm e}=0$ alınmıştır. Yatay eksen $|a|/M$, düşey eksen $r/M$'dir; eğriler yalnız $0\le |a|/M\le1$ aralığında gerçek ufukları gösterir.

## Bir sayısal örnek

$M=1$, $a=0{,}8$ ve $Q_{\rm e}=0$ olsun. $\sqrt{1-0{,}8^2}=0{,}6$ olduğundan $r_+=1{,}6$, $r_-=0{,}4$ bulunur. Buna karşılık $a=1$ için iki kök $1$'de buluşur. $a=1{,}1$ yazarsak karekökün içi $-0{,}21$ olur ve reel ufuk yarıçapı çıkmaz. Bu son işlem bir geometri ailesinin parametrelerini sınıflandırır; nesnenin bir parçacık yutarak bu noktaya gerçekten ulaştığını anlatmaz.

## Parçacık atma düşünce deneyi

Başlangıçta ekstremal Kerr için $J=M^2$ ve aynı yönde gelen parçacık için, uygun sonsuzluk normalizasyonuyla enerji $E$ ve açısal momentum $L$ alalım. Basit muhasebede son değerler $M_f=M+E$ ve $J_f=M^2+L$ olur. Aşırı dönme için

$$
J_f>M_f^2\quad\Longleftrightarrow\quad L>2ME+E^2.
$$

Fakat parçacığın ufka gerçekten girebilmesi de gerekir. Geleceğe yönelmiş uygun test parçacığı için ufukta $E-\Omega_H L\ge0$ koşulu vardır; ekstremal Kerr'de $\Omega_H=1/(2M)$. $E>0$ ve aynı yönlü $L>0$ altında bu, $L\le2ME$ demektir. İki eşitsizlik birlikte sağlanamaz. Demek ki bu özel ilk modelde sınırı aşmaya yetecek $L/E$ oranına sahip parçacık ufuktan geçemez [2].

Bu hesap parçacığın ufka ulaşmasını $E,L$ ile ifade eden koşula ve test yaklaşımına dayanır; her olası madde modeli veya başlangıç verisi için genel bir kanıt değildir. Ekstremale yakın durumda birinci mertebeden hesapta yanıltıcı aralıklar ortaya çıkabilir. **Geri tepki**, parçacığın alan ve geometri üzerindeki etkisini; **öz-kuvvet**, parçacığın kendi pertürbasyonuyla etkileşimini anlatır. Sorce–Wald analizi belirli varsayımlarda ikinci mertebe katkıları sistematik biçimde hesaba katar [3]. Kozmik sansürün kapsamı için hangi madde koşullarının ve dinamik varsayımların kullanıldığı açıkça söylenmelidir.

Sorce ve Wald [2017’de](https://arxiv.org/abs/1707.05862) belirli enerji ve pertürbasyon varsayımları altında ikinci mertebe katkıları ele aldı. [2025 tarihli başka bir ön baskı](https://arxiv.org/abs/2509.05087) farklı kütleçekim modellerindeki benzer düşünce deneylerini araştırıyor; bunlar genel görelilikte kozmik sansürün bütün biçimlerine ilişkin nihai kanıt değildir.

## Kaynakça

1. David Tong, [*General Relativity*, §6](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S6.html): ufuklar, ekstremallik ve Kerr–Newman.
2. Robert Wald, [“Gedanken experiments to destroy a black hole”](https://doi.org/10.1016/0003-4916(74)90125-0), *Annals of Physics* 82 (1974), 548–556.
3. Jonathan Sorce ve Robert M. Wald, [“Gedanken Experiments to Destroy a Black Hole II: Kerr–Newman”](https://arxiv.org/abs/1707.05862): ikinci mertebe pertürbasyon analizi.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [E.03 — Kerr uzayzamanının geometrisi](/library/e/e-03-kerr-uzayzamaninin-geometrisi/)
- [E.04 — Kerr geodezikleri ve parçacık dinamiği](/library/e/e-04-kerr-geodezikleri-ve-parcacik-dinamigi/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kavramlar
- [Ekstremallik / Extremality](/catalogs/glossary/#extremality)

<a href="/downloads/topic/e-06.md" download="topic-e-06.md">Markdown olarak indir (.md)</a>
