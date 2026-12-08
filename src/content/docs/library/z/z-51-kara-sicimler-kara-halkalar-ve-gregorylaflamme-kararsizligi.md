---
title: "Kara sicimler, kara halkalar ve Gregory–Laflamme kararsızlığı"
description: "Kara sicimler, kara halkalar ve Gregory–Laflamme kararsızlığı"
contentType: topic
status: ready
topicId: "Z.51"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kara sicimler, kara halkalar ve Gregory–Laflamme kararsızlığı konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.51" data-record-type="topic"></div>

## Kara deliğin ufku halka olabilir mi?

Dört boyutlu, uygun koşulları sağlayan durağan kara deliklerin ufuk kesitine alışık olduğumuzda küresel topoloji doğal görünebilir. Fakat bir uzay boyutu daha eklediğimizde yeni ufuk biçimleri mümkün olur. Bu sayfada iki ayrı nesneyle karşılaşacağız: bir doğrultu boyunca uzanan **kara sicim** ve ufku halka topolojisine sahip **kara halka**. Buradaki “sicim” adı, onun otomatik olarak temel sicim kuramındaki kuantum sicimi olduğu anlamına gelmez.

1993'te Ruth Gregory ve Raymond Laflamme, bazı yüksek boyutlu kara sicim ve branların uzun dalga boylu küçük bozulmalar altında kararsız olduğunu gösterdi [1]. 2002'de Roberto Emparan ve Harvey Reall, beş boyutlu dönmekte olan bir kara halka çözümü ortaya koydu [2]. Bu sonuçlar, daha fazla boyutta hem kararlılık hem de kara deliğin tekliği hakkındaki sezgilerimizin yeniden sınanması gerektiğini gösterdi.

## Bir Schwarzschild çözümünü uzatalım

Dört boyutlu Schwarzschild metriğine düz bir $z$ yönü ekleyelim:

$$
ds_5^2=-\left(1-\frac{2M}{r}\right)dt^2+\left(1-\frac{2M}{r}\right)^{-1}dr^2+r^2d\Omega_2^2+dz^2.
$$

Burada $G=c=1$ kullanıyoruz ve dört boyutlu çözümdeki $M$ geometrik uzunluk birimindedir. Metrik $z$'ye bağlı değildir: Her sabit $z$ kesitinde aynı Schwarzschild geometrisi bulunur. $z$ sonsuza uzarsa düzgün kara sicimin uzaysal ufuk kesiti $S^2\times\mathbb R$; $z$ periyodik bir çember ise $S^2\times S^1$ topolojisindedir. Topoloji, ufuk kesitinin nasıl bağlandığını belirtir; tek başına bir resimdeki boyutları vermez.

## Kararsızlık ne demek?

Bir denge çözümünü biraz bozduğumuzda bozulma zamanla küçülüyor mu, salınıyor mu, yoksa büyüyor mu? Bunu sınamak için metrikte $h_{ab}$ gibi küçük bir pertürbasyon alırız. Şematik bir kip

$$
h_{ab}(t,z,\ldots)=e^{\Omega t+ikz}\,H_{ab}(\ldots)
$$

olsun. $\operatorname{Re}\Omega>0$ ise kip doğrusal yaklaşım geçerli kaldığı sürece zamanla büyür. Gregory–Laflamme analizinde belirli kara sicimler için uzun dalga boylarında böyle kipler bulunur [1]. $k$ burada dalga sayısıdır; izin verilen $k$ değerleri ek yönün sınır koşullarına bağlıdır.

Örneğin $z$ çevresi $L$ olan çemberse periyodiklik $k_n=2\pi n/L$ verir. $L$ küçüldükçe en küçük sıfırdan farklı dalga sayısı büyür. İlgili modelde hiçbir izinli sıfırdan farklı kip kararsızlık aralığına düşmüyorsa bu özel kararsız kip bulunmaz. Bu sonuç, başka pertürbasyonlara karşı tam kararlılığı tek başına kanıtlamaz. Doğrusal hesap da büyüme çok büyük olduktan sonraki son durumu belirlemez.

## Halka ve tek olmama

Emparan–Reall kara halkasının beş boyutlu uzayzamandaki uzaysal ufuk kesiti $S^1\times S^2$ topolojisine sahiptir. Dönme, çözümün dengelenmesinde belirleyicidir. Bazı parametre aralıklarında aynı toplam kütle ve açısal momentuma sahip halka ve farklı ufuk topolojili kara delik çözümleri bulunabilir [2, 3]. Bu, dört boyuttaki tekillik ve teklik teoremlerinin varsayımlarının yüksek boyuta olduğu gibi taşınamayacağını gösterir; dört boyutlu Kerr sonucuyla bir çelişki değildir.

## Kaynakça

1. R. Gregory ve R. Laflamme, [“Black Strings and p-Branes are Unstable”](https://arxiv.org/abs/hep-th/9301052), *Physical Review Letters* **70** (1993).
2. R. Emparan ve H. S. Reall, [“A Rotating Black Ring in Five Dimensions”](https://arxiv.org/abs/hep-th/0110260), *Physical Review Letters* **88** (2002).
3. R. Emparan ve H. S. Reall, [“Black Holes in Higher Dimensions”](https://arxiv.org/abs/0801.3471), *Living Reviews in Relativity* **11** (2008).

<a href="/downloads/topic/z-51.md" download="topic-z-51.md">Markdown olarak indir (.md)</a>
