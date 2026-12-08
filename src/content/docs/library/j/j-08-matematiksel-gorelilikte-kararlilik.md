---
title: "Matematiksel görelilikte kararlılık"
description: "Cauchy problemi ve küçük veri kararlılığı; Christodoulou–Klainerman sonucu; Kerr kararlılığında kanıtlanmış sonuçların parametre ve teknik varsayımları."
contentType: topic
status: ready
topicId: "J.08"
groupCode: "J"
prerequisites: ["D.05", "J.02", "J.06"]
prerequisiteReview: mapped
relatedTopics: ["D.05", "J.02", "J.06"]
scope: |
  Cauchy problemi ve küçük veri kararlılığı; Christodoulou–Klainerman sonucu; Kerr kararlılığında kanıtlanmış sonuçların parametre ve teknik varsayımları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="J.08" data-record-type="topic"></div>

## Bir çözüm bulmak yetiyor mu?

Minkowski uzayzamanı Einstein denklemlerinin boşluktaki en basit çözümüdür. Fakat evrenin başlangıç verisini tam olarak bu çözümle aynı seçmek mümkün değildir. O halde şu soruyu sormak gerekir: Başlangıçta Minkowski'ye çok yakın veriler seçersek, çözüm ileride de yakın kalır mı, yoksa küçük bir fark zamanla büyüyüp geometriyi bambaşka bir hâle mi getirir?

Bu soru **kararlılık** sorusudur. Bir topun çukurun dibindeki konumunu düşünün: Küçükçe ittiğinizde yakınlarda kalması kararlılığı düşündürür; tepenin üzerindeki topun yuvarlanması ise kararsızlığa örnektir. Uzayzaman için benzetme yararlıdır ama tek başına yeterli değildir. Hangi başlangıç verilerinin küçük sayıldığını, hangi koordinat veya geometrik ölçümle yakınlığın tanımlandığını ve çözümün ne kadar süre izlendiğini açıkça söylemek gerekir.

## Doğrusal ve doğrusal olmayan iki soru

Bir arka plan metriği $\bar g$ ve küçük $\varepsilon$ için

$$
g_{\mu\nu}=\bar g_{\mu\nu}+\varepsilon h_{\mu\nu}+O(\varepsilon^2)
$$

yazalım. Einstein denklemlerini $\varepsilon$'ın birinci mertebesinde tutmak **doğrusal pertürbasyon denklemini** verir. Bu denklemde büyüyen çözüm olup olmadığını ve çözümün zamanla nasıl dağıldığını inceleriz. Fakat tam denklemlerde $h^2,h^3,\ldots$ türünden etkileşimler de vardır. Doğrusal kararlılık önemli bir başlangıçtır; tek başına doğrusal olmayan küresel kararlılığın ispatı değildir.

Koordinat dönüşümleri de metrik bileşenlerinde değişiklik üretir. Bu nedenle her büyüyen bileşeni doğrudan fiziksel kararsızlık saymadan önce ayar özgürlüğünü ve kullanılan geometrik nicelikleri incelemeliyiz.

## Minkowski'nin doğrusal olmayan kararlılığı

Demetrios Christodoulou ve Sergiu Klainerman'ın 1993'te yayımladığı çalışma, uygun anlamda yeterince küçük ve asimptotik düz vakum başlangıç verilerinin oluşturduğu çözümün geleceğe ve geçmişe doğru uygun küresel davranışını ortaya koydu [1]. Sonuç, küçük pertürbasyonların yalnızca kısa süre denetlenmesiyle sınırlı değildir. Bu büyük teoremin tam ifadesinde başlangıç verisinin düzgünlüğü, düşüş hızları, kısıt denklemleri ve geodezik tamlık gibi teknik koşullar yer alır.

Sezgisel resim şudur: Küçük kütleçekimsel pertürbasyonlar doğrusal olmayan biçimde etkileşse de uygun koşullarda dağılır ve geometri düz uzayzamana yaklaşan bir davranış gösterir. Bu, “her başlangıç verisi Minkowski'ye döner” anlamına gelmez. Özellikle büyük veriler kütleçekimsel çöküşe yol açabilir.

## Kara delik için soru neden farklı?

Kerr uzayzamanında dönme, olay ufku, fotonların yakalanması ve süperradyans gibi özellikler vardır. Küçük bir pertürbasyonun sonunda aynı $M,J$ parametreli Kerr'e dönmesini beklemek de genel olarak doğru değildir: dalgalar enerji ve açısal momentum taşıyabilir. Beklenen son durum, başlangıca yakın **başka bir Kerr çözümü** olabilir.

Dafermos, Holzegel ve Rodnianski'nin çalışmaları doğrusal Kerr kararlılığına önemli katkılar sağladı [2]. Klainerman, Szeftel ve çalışma arkadaşlarının doğrusal olmayan kararlılık programı, özellikle yavaş dönen Kerr kara delikleri için kapsamlı sonuçlar ortaya koydu [3]. Her sonuç için dönme aralığı, başlangıç verisi sınıfı, düzgünlük ve ufuk yakınındaki koşullar ayrıca okunmalıdır. Bir makaledeki kapsamı bütün Kerr parametre aralığına otomatik olarak genişletmemeliyiz.

## Nasıl kontrol edilir?

Bir kararlılık iddiasını okurken dört soru sorun: Hangi arka plan? Hangi pertürbasyonlar? Hangi zaman aralığı ve sınır koşulları? Yakınlık hangi norm veya geometrik nicelikle ölçülüyor? “Birkaç sönümlü mod bulundu” cevabı, tüm pertürbasyonlar için doğrusal olmayan bir teoremle aynı şey değildir.

## Kaynakça

1. D. Christodoulou ve S. Klainerman, [*The Global Nonlinear Stability of the Minkowski Space*](https://press.princeton.edu/books/paperback/9780691002231/the-global-nonlinear-stability-of-the-minkowski-space), Princeton University Press (1993).
2. M. Dafermos, G. Holzegel ve I. Rodnianski, [“The linear stability of the Schwarzschild solution to gravitational perturbations”](https://arxiv.org/abs/1601.06467), *Acta Mathematica* (2019); Kerr programı için [ilgili çalışmalar](https://arxiv.org/abs/1711.07944).
3. S. Klainerman ve J. Szeftel, [“Brief introduction to the nonlinear stability of Kerr”](https://arxiv.org/abs/2210.14400) (2022).

<a href="/downloads/topic/j-08.md" download="topic-j-08.md">Markdown olarak indir (.md)</a>
