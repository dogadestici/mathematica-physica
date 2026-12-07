---
title: "Kararlılık, süperradyans ve madde pertürbasyonları"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "J.06"
groupCode: "J"
prerequisites: ["D.05"]
prerequisiteReview: mapped
relatedTopics: ["D.05"]
scope: |
  Lineer, mode, spektral, dinamik ve nonlineer kararlılık ayrımları, enerji yöntemleri, süperradyans, dönen kara delikte enerji çıkarımı, black hole bomb, ergoregion instability, Aretakis instability, Cauchy ufku, skaler/elektromanyetik alan, metrik–madde pertürbasyonları, solucan deliği radyal kararlılığı, modifiye teorilerde ek modlar.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="J.06" data-record-type="topic"></div>

## Okuma rehberi

Bir kalemi masanın üzerinde dik tutmak mümkündür; fakat çok küçük bir dokunuşta düşebilir. Denklemde bir çözüm bulunmasıyla o çözümün **kararlı** olması farklı şeylerdir. Kara delik veya başka bir uzayzaman için de “metriği yazdım” dedikten sonra küçük değişikliklerin büyüyüp büyümediğini sormalıyız.

1971’de Roger Penrose ve Roger Floyd, dönen bir kara deliğin ergobölgesinde uygun parçacık süreçleriyle dönme enerjisinin çıkarılabileceğini gösterdi [1]. Yakov Zel’dovich dönen bir soğurucudan dalgaların güçlenebileceğini tartıştı; William Press ve Saul Teukolsky 1972’de dönen kara delikten saçılan dalganın bir aynayla tekrar geri gönderilmesi fikrini **kara delik bombası** adıyla araştırdı [2]. Büyüyen dalga fikri ilginçti ama tek bir saçılmada güçlenmeyle kendiliğinden gelişen kararsızlık aynı şey değildi: Tekrar tekrar geri besleme gerekir.

## Hangi kararlılığı soruyoruz?

**Çizgisel kararlılık**, seçilen arka plan yakınındaki birinci mertebe pertürbasyonların belirli normlarda nasıl davrandığını sorar. **Mod kararlılığı**, seçilen sınır koşullarıyla zamanca üstel büyüyen ayrılabilir mod bulunup bulunmadığına odaklanır. Mod kararlılığı, bütün başlangıç verilerinin zamansal davranışını tek başına tamamıyla belirlemeyebilir. **Doğrusal olmayan kararlılık** ise tam denklemlerde küçük ama sonlu başlangıç sapmalarının uzun zamanda ne yaptığını inceler; çizgisel sonuçtan otomatik çıkmaz.

Bir enerji yöntemiyle uygun pozitif ve kontrollü bir büyüklük bulmak faydalı olabilir. Fakat dönen bir kara deliğin ergobölgesinde sonsuzdaki zaman ötelemesine göre tanımlanan enerji yerel olarak negatif olabildiği için aynı pozitiflik argümanı her bölgede doğrudan uygulanmaz.

## Süperradyans hesabı

Kerr kara deliği için ufuk üreteci $\chi=\partial_t+\Omega_H\partial_\phi$ olsun. $\Omega_H$ ufkun açısal hızı, $m$ tam sayılı eksenel mod indisi ve $\omega>0$ gelen dalganın frekansıdır. Kütlesiz bir skaler dalganın uygun normalizasyonlu saçılmasında akı korunumu

$$
|\mathcal R|^2=1-\frac{\omega-m\Omega_H}{\omega}|\mathcal T|^2
$$

verir. $\mathcal R$ yansıyan, $\mathcal T$ ufka geçen genliktir; gelen genliği bir aldık. $m>0$ ve

$$
0<\omega<m\Omega_H
$$

ise $|\mathcal R|^2>1$ olur: Yansıyan dalga gelen dalgadan daha fazla enerji taşır. Fark kara deliğin dönme enerjisinden gelir [2, 3]. Bu ifade seçilen bozonik skaler saçılma problemi ve akı normalizasyonu içindir; her alana ve sınır koşuluna sorgusuz uygulanmaz.

![Dönen kara delikten güçlenerek saçılan dalganın enerji akışı.](/illustrations/superradyans.svg)

## Güçlenme ne zaman kararsızlığa dönüşür?

Tek bir dalga güçlenip uzaklara kaçarsa bu tek başına üstel büyüme demek değildir. Dalgayı bir ayna, uygun etkin potansiyel veya başka bir mekanizma tekrar kara deliğe döndürürse aynı süreç yinelenebilir. Press–Teukolsky düşünce deneyinin özü buydu. Kütleli bir skaler alan bazı parametrelerde hapsolmuş durumlar sağlayabilir; gerçek bir kararsızlık için mod denklemleri ve sınır koşulları çözülmelidir [3].

Ekstremal kara deliklerin ufuklarında Aretakis’in ortaya koyduğu farklı bir olgu da vardır: Belirli alan türevleri ufuk üzerinde uzun zamanda büyüyebilir [4]. Bu sonucu sıradan Kerr saçılmasındaki süperradyansla aynı mekanizma saymamalıyız. Solucan deliği veya değiştirilmiş kütleçekim modellerinde ise madde, sınır ve ek serbestlik dereceleri yeniden belirtilmelidir.

## Güncel araştırma

2025’te Antoniou, Gualtieri ve Pani, belirli kuadratik kütleçekim kara deliklerinin eksenel pertürbasyonlarını sayısal olarak inceleyip ele aldıkları sektör için kararlılığa ilişkin bulgular sundu [5]. Bu, kuramın her çözümünün bütün pertürbasyonlara ve doğrusal olmayan etkilere karşı kararlı olduğunun kanıtı değildir.

## Kaynakça

1. Penrose, R. ve Floyd, R. M. (1971), [Extraction of rotational energy from a black hole](https://doi.org/10.1038/physci229177a0).
2. Press, W. H. ve Teukolsky, S. A. (1972), [Floating Orbits, Superradiant Scattering and the Black-hole Bomb](https://doi.org/10.1038/238211a0).
3. Brito, R., Cardoso, V. ve Pani, P. (2015), [Superradiance](https://arxiv.org/abs/1501.06570).
4. Aretakis, S. (2011), [Stability and Instability of Extreme Reissner–Nordström Black Hole Spacetimes](https://arxiv.org/abs/1110.2007).
5. Antoniou, G., Gualtieri, L. ve Pani, P. (2025), [Gravitational quasinormal modes of black holes in quadratic gravity](https://arxiv.org/abs/2412.15037).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.05 — Einstein denklemlerinin matematiksel yapısı](/library/d/d-05-einstein-denklemlerinin-matematiksel-yapisi/)

<a href="/downloads/topic/j-06.md" download="topic-j-06.md">Markdown olarak indir (.md)</a>
