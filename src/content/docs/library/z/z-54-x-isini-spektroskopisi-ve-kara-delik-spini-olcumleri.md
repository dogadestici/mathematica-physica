---
title: "X-ışını spektroskopisi ve kara delik spini ölçümleri"
description: "X-ışını spektroskopisi ve kara delik spini ölçümleri"
contentType: topic
status: ready
topicId: "Z.54"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  X-ışını spektroskopisi ve kara delik spini ölçümleri konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.54" data-record-type="topic"></div>

## Görünmeyen dönüşü ışıkla anlamak

Bir kara deliğin dönüşünü ölçmek için üzerine bir işaret koyup kaç saniyede döndüğünü izleyemeyiz. Bunun yerine çevresindeki sıcak maddenin yaydığı ışığı ölçer ve ışığın madde hareketiyle güçlü kütleçekim alanında nasıl değiştiğini modelleriz. **X-ışını spektroskopisi**, gelen fotonların enerjilere göre dağılımını inceleyerek bu soruya yaklaşır.

1995'te Yasuo Tanaka ve çalışma arkadaşları ASCA uydusuyla MCG–6–30–15 galaksisinin X-ışını tayfında geniş ve asimetrik bir demir çizgisi bildirdiler [1]. Çizginin biçimi, merkezi yoğun cisme yakın dönen bir diskten gelen ışığın göreli etkilerle değişmesiyle ilişkilendirildi. Bu çalışma, bir tayf çizgisinin yalnızca hangi elementin bulunduğunu değil, ışığı yayan maddenin hareketini ve bulunduğu ortamı da anlatabileceğini gösterdi.

## Spin ve en iç kararlı yörünge

Kara deliğin kütlesi $M$, açısal momentumu $J$ ve boyutsuz Kerr spini

$$
a_*=\frac{cJ}{GM^2}
$$

olsun. İşaret, seçilen yönelimle dönüşün ilişkisini belirtir; Kerr kara deliğinde $|a_*|\leq1$'dir. Test parçacıklarının eşdüzlemsel dairesel yörüngelerinde **en iç kararlı dairesel yörünge**ye ISCO denir. Dönmeyen Schwarzschild durumunda $r_{\rm ISCO}=6GM/c^2$'dir. Aynı yönde dönen disk için Kerr spini büyüdükçe ISCO genel olarak içeri yaklaşır; ters yöndeki yörüngede farklı davranır.

Bu ilişki caziptir: Diskin iç sınırını ölçebilirsek spin hakkında bilgi çıkarabiliriz. Ama mantıktaki kritik varsayım şudur: Gözlenen yayımın iç kenarı uygun koşullarda gerçekten ISCO'ya yakın olmalıdır. Gaz basıncı, manyetik alanlar ve disk geometrisi göz ardı edilebilecek koşullarda mı? Cevap yönteme ve kaynağa bağlıdır.

## Demir çizgisini ne genişletir?

Sıcak bir korona diski aydınlattığında diskten yansıyan tayfta demir K bölgesinde çizgi ve başka özellikler görülebilir. Diskin bize yaklaşan kısmından gelen ışık Doppler etkisiyle daha yüksek, uzaklaşan kısımdan gelen ışık daha düşük enerjiye kayabilir. Güçlü kütleçekimsel kırmızıya kayma ve ışın bükülmesi de profili değiştirir. Soğuk veya az iyonlaşmış demirin karakteristik $6.4\,\mathrm{keV}$ çizgisi bir örnektir; farklı iyonlaşma durumlarında çizgi enerjileri değişir.

Dedektör doğrudan “ISCO yarıçapı” kaydetmez: Enerji kanallarındaki foton sayımlarını kaydeder. Bu sayımlar alet yanıtı, arka plan, süreklilik tayfı, soğurma ve yansıma modelleriyle karşılaştırılır. Daha sonra iç yarıçap, eğim açısı, iyonlaşma ve spin birlikte kestirilir. Alternatif soğurma veya korona geometrileri bazı parametrelerle kısmen benzer tayflar üretebilir; buna **parametre dejenerasyonu** denir [2].

## İkinci yol: diskin süreklilik tayfı

Özellikle uygun yıldız kütleli kara delik ikililerinde, ince ve optikçe kalın disk modelinin ısıl süreklilik tayfı verilere uydurulabilir. Modelin sıcaklık ve parlaklık dağılımından etkin iç yarıçap, oradan da Kerr ve ISCO varsayımları altında spin kestirilir. Bunun için kara deliğin kütlesi, uzaklık ve diskin eğimi gibi ek bilgiler gerekir. Yöntem her parlaklık durumunda aynı güvenilirlikte değildir; ince disk varsayımı sınanmalıdır.

İki yöntem bağımsız bilgi taşısa da aynı astrofiziksel ortama ilişkin varsayımları paylaşabilir. Disk atmosferinin tayfı siyah cisimden saptırmasını temsil eden renk düzeltmesi, süreklilik yönteminin hata bütçesini belirgin etkileyebilir; farklı varsayımlar iki yöntemin sonuçlarını birbirine yaklaştırabilir veya uzaklaştırabilir [3]. Dolayısıyla yalnızca istatistiksel hata çubuğu, bütün sistematik belirsizlikleri içeriyor demek değildir.

## Diğer gözlemlerle nasıl birleşir?

X-ışını tayfı disk ve koronadan gelen fotonları; EHT radyo yayılımının açısal dağılımını; ringdown ise birleşme sonrasındaki kütleçekim dalgasını kullanır. Üçü de spin hakkında model üzerinden bilgi verebilir, fakat çoğu zaman aynı kaynağı ve aynı zaman aralığını incelemez. Birinden çıkan spin, diğerinden otomatik doğrulama sayılmaz. En güçlü karşılaştırma, her yöntemin kaynak ve sistematik varsayımlarını açıkça taşıyan ortak analizle yapılır.

## Kaynakça

1. Y. Tanaka ve diğerleri, [“Gravitationally redshifted emission implying an accretion disk and massive black hole in the active galaxy MCG–6–30–15”](https://www.nature.com/articles/375659a0), *Nature* **375** (1995).
2. C. S. Reynolds, [“Measuring Black Hole Spin using X-ray Reflection Spectroscopy”](https://arxiv.org/abs/1302.3260), *Space Science Reviews* **183** (2014).
3. G. Salvesen ve J. M. Miller, [“Black Hole Spin in X-ray Binaries: Giving Uncertainties an f”](https://arxiv.org/abs/2010.11948), *Monthly Notices of the Royal Astronomical Society* **500** (2021).
4. J. E. McClintock, R. Narayan ve J. F. Steiner, [“Black Hole Spin via the Continuum-Fitting Method and the Role of Spin in Powering Transient Jets”](https://arxiv.org/abs/1303.1583), *Space Science Reviews* **183** (2014).

<a href="/downloads/topic/z-54.md" download="topic-z-54.md">Markdown olarak indir (.md)</a>
