---
title: "Ekstremal ve overspinning uzayzamanlar"
description: "Kerr–Newman ekstremallik sınırı, ufuklar ve aşırı döndürme düşünce deneyleri."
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

Bir kara deliğe açısal momentum veya elektrik yükü taşıran bir cisim gönderelim. Cismin getirdiği yük ya da dönme yeterince büyükse, ufuk denkleminin kökleri ortadan kalkabilir mi? Sorunun cazibesi buradan geliyor: Ufuksuz bir son durum elde edersek, genel göreliliğin kozmik sansür varsayımını sınamış oluruz.

Wald 1974’te tam ekstremal bir kara deliğe parçacık gönderme deneyini inceledi. Parçacığın son durumu ekstremalliğin ötesine taşıyacak kadar açısal momentum taşıması, aynı zamanda ufuktan içeri girme koşuluyla çatışıyordu [2]. Bu sonuç, yakın fakat tam ekstremal olmayan bir başlangıç için de geçerli miydi? İlk bakışta küçük gibi görünen bu fark daha sonraki tartışmanın merkezine yerleşti.

1999’da Hubeny, yakın ekstremal Reissner–Nordström çözümünde test parçacığı yaklaşımının aşırı yüklenmeye izin veren bir aralık verebildiğini gösterdi [4]. Jacobson ve Sotiriou 2009’da benzer bir soruyu yakın ekstremal Kerr için sordu; ihmal edilen öz-kuvvet ve ışınım etkilerinin sonucu değiştirebileceğini belirttiler [5]. Barausse, Cardoso ve Khanna 2010’da ışınımsal etkileri inceledi [6]; Sorce ve Wald ise 2017’de ikinci mertebe pertürbasyonları sistematik olarak ele aldı [3]. Böylece soru yalnız bir cebir eşitsizliğinden çıkıp parçacık ile geometrinin karşılıklı etkisine dönüştü. Önce bu tartışmanın kullandığı ekstremallik sınırını kuralım.

**Konvansiyonlar:** Dört boyutta $G=c=1$, metrik imzası $(-,+,+,+)$ ve $M>0$ kullanıyoruz; Riemann işareti [notasyon rehberindeki](/library/0/0-03-notasyon-birimler-ve-matematiksel-okuryazarlik-notation-and-conventions/) seçimdir. $Q_{\rm e}$ elektrik yüküdür.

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

## Alanın bugünkü yönleri

Test parçacığı hesaplarında temel mesele, yakalanma ve ekstremallik eşitsizliklerini aynı yaklaşık mertebede karşılaştırmaktır [4, 5]. Öz-kuvvet çalışmaları ise cismin kendi alanıyla etkileşimini ve ışınım kaybını hesaba katar; örneğin Colleoni ve Barack 2015’te Kerr üzerinde öz-kuvvetin etkisini araştırdı [7]. Üçüncü bir yol, Sorce–Wald’ın kanonik enerji ve ikinci mertebe pertürbasyon yöntemidir [3].

Genel göreliliğin dışındaki modellerde ufuk denklemi ve parçacığın bağlaşımı değişebilir. Biswas, Sadhu ve Sarkar’ın 2026’da yayımlanan çalışması [8], Kerr–Newman dışındaki belirli dönen kara delik modellerinde yükleme süreçlerini bu açıdan inceler. Bu çalışmaların sonuçları seçilen kuramın denklemleri ve madde koşullarıyla birlikte okunmalıdır.

## Varsayımlar ve geçerlilik sınırları

Yukarıdaki eşitsizlik hesabı geleceğe yönelmiş test parçacıkları ve ekstremal Kerr başlangıcı içindir. Geri tepki, öz-kuvvet, ufuk ötesi küresel geometri ve farklı madde modelleri ayrıca araştırılır; bu tek örnek genel kozmik sansür varsayımının ispatı değildir.

## Kaynakça

1. David Tong, [*General Relativity*, §6](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S6.html): ufuklar, ekstremallik ve Kerr–Newman.
2. Robert Wald, [“Gedanken experiments to destroy a black hole”](https://doi.org/10.1016/0003-4916(74)90125-0), *Annals of Physics* 82 (1974), 548–556.
3. Jonathan Sorce ve Robert M. Wald, [“Gedanken Experiments to Destroy a Black Hole II: Kerr–Newman”](https://arxiv.org/abs/1707.05862): ikinci mertebe pertürbasyon analizi.


4. Veronika E. Hubeny (1999), [Overcharging a Black Hole and Cosmic Censorship](https://arxiv.org/abs/gr-qc/9808043).
5. Ted Jacobson ve Thomas P. Sotiriou (2009), [Over-spinning a black hole with a test body](https://arxiv.org/abs/0907.4146).
6. Enrico Barausse, Vitor Cardoso ve Gaurav Khanna (2010), [Test bodies and naked singularities: is the self-force the cosmic censor?](https://arxiv.org/abs/1008.5159).
7. Marc Colleoni ve Leor Barack (2015), [Overspinning a Kerr black hole: the effect of self-force](https://arxiv.org/abs/1501.07330).
8. Shauvik Biswas, Amruta Sadhu ve Sudipta Sarkar (2026), [Overcharging Extremal Rotating Black Holes](https://arxiv.org/abs/2509.05087).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [E.03 — Kerr uzayzamanının geometrisi](/library/e/e-03-kerr-uzayzamaninin-geometrisi/)
- [E.04 — Kerr geodezikleri ve parçacık dinamiği](/library/e/e-04-kerr-geodezikleri-ve-parcacik-dinamigi/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kavramlar
- [Ekstremallik / Extremality](/catalogs/glossary/#extremality)

<a href="/downloads/topic/e-06.md" download="topic-e-06.md">Markdown olarak indir (.md)</a>
