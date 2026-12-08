---
title: "NICER ve nötron yıldızı yarıçapları"
description: "NICER ve nötron yıldızı yarıçapları"
contentType: topic
status: ready
topicId: "Z.55"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  NICER ve nötron yıldızı yarıçapları konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.55" data-record-type="topic"></div>

## Bir yıldızın yarıçapı neden içindeki maddeyi anlatır?

Bir nötron yıldızının içini göremiyoruz; ama yüzeyinden gelen ışığı ve kütlesinin çevresindeki hareketlere etkisini ölçebiliriz. Bir yıldızın kütlesi ile yarıçapını birlikte bilmek, içerideki basıncın yoğunlukla nasıl değiştiğini tarif eden **durum denklemini** sınamaya yardım eder. Aynı kütlede farklı madde modelleri farklı yarıçaplar öngörebilir. Yine de bir yıldız için bulunan tek bir yarıçap, bütün yoğunluklardaki madde özelliklerini tek başına belirlemez.

1939'da Tolman, Oppenheimer ve Volkoff'un statik küresel yıldız modelleri, basınç ile kütleçekim arasındaki göreli dengeyi hesaplamanın temelini kurdu. Onların ideal nötron gazı, bugünkü nükleer etkileşimli madde modelleriyle aynı değildir. Neredeyse seksen yıl sonra, 2017'de Uluslararası Uzay İstasyonu'na yerleştirilen NASA'nın NICER X-ışını aygıtı bu eski denge sorusuna yeni bir gözlem yolu sundu [1, 2].

## NICER gerçekte ne kaydediyor?

NICER bir yıldızın diskini çözerek çapını cetvelle ölçmez. Gelen X-ışını fotonlarının varış zamanlarını ve enerjilerini kaydeder. Bir pulsarın yüzeyindeki sıcak bölgeler yıldız döndükçe görünürlük ve parlaklık değiştirir; çok sayıda foton birleştirildiğinde dönme evresine göre bir **atım profili** elde edilir.

Genel görelilikte yıldızın kütlesi ışık yollarını büker. Bu yüzden düz uzayda yıldızın arkasında kalacak yüzeyin bir bölümü bile görünür olabilir. Daha güçlü ışık bükülmesi, sıcak bölgenin görünürlüğünü ve atım profilini değiştirir. Dönme ayrıca Doppler kayması ve ışınımın yönlenmesini etkiler. Bu etkilerin büyüklüğü kütleye, yarıçapa, gözlem açısına ve sıcak bölgelerin biçimine birlikte bağlıdır [1, 2].

## Basit bir ölçek hesabı

Dönmeyen küresel bir yıldızın dışını Schwarzschild geometrisiyle yaklaşıklayalım. Kütleçekimsel yarıçap $r_g=GM/c^2$, çevresel yüzey yarıçapı $R$ ve boyutsuz kompaktlık $u=2GM/(Rc^2)$ olsun. Yüzeyde durağan kaynaktan uzaktaki durağan gözlemciye yayılan ışığın kırmızıya kayması

$$
1+z=\left(1-\frac{2GM}{Rc^2}\right)^{-1/2}
$$

şeklindedir. $u=0.3$ alınırsa $z\approx0.195$ bulunur: Ölçülen enerji, yerel yayım enerjisine göre yaklaşık $1/(1+z)$ ile çarpılır. Bu oyuncak hesap tek başına NICER'ın kullandığı atım modeli değildir; gerçek analizde ışık bükülmesi, hızlı dönüş, enerjiye bağlı emisyon ve alet yanıtı birlikte hesaplanır.

## J0030+0451: aynı veri, farklı modeller

2019'da iki bağımsız ekip PSR J0030+0451'in NICER verisini farklı atım profili modelleriyle analiz etti. Miller ve çalışma arkadaşlarının bir modelinde kütle yaklaşık $1.44$ Güneş kütlesi ve yarıçap yaklaşık $13.02$ km bulundu; yayımlanan %68 güvenilirlik aralıkları sırasıyla $1.44^{+0.15}_{-0.14}$ ve $13.02^{+1.24}_{-1.06}$ km idi [1]. Bu sayılar tek bir modelin sonuçlarıdır; doğrudan bir fotoğraftan ölçülmüş çap değildir.

Daha sonra aynı veri, genişletilmiş sıcak bölge modelleri ve XMM-Newton'dan gelen arka plan bilgisiyle yeniden incelendi. Vinciguerra ve arkadaşları 2024 tarihli çalışmalarında, seçilen modellerle farklı kütle–yarıçap çözümlerinin tercih edilebildiğini gösterdi [3]. Bunun anlamı verinin değersiz olması değil; sıcaklık dağılımı ve arka plan gibi varsayımların çıkarım üzerindeki etkisinin açıkça taşınması gerektiğidir.

## TOV ve kütleçekim dalgalarıyla bağlantı

Bir durum denklemi seçilince [TOV denklemleri](/library/g/g-09-notron-yildizlari-ve-tov-denklemi/) farklı merkez yoğunlukları için bir kütle–yarıçap ailesi üretir. NICER'dan çıkarılan ortak kütle–yarıçap olasılıklarıyla bu aileler karşılaştırılabilir. Birleşen nötron yıldızlarının kütleçekim dalgasındaki gelgit etkileri ise maddenin deformasyonuna başka bir pencere açar. Her iki yöntem tamamlayıcıdır; fakat ikisinin de model ve sistematik belirsizliklerini ortak analizde korumak gerekir.

## Kaynakça

1. M. C. Miller ve diğerleri, [“PSR J0030+0451 Mass and Radius from NICER Data and Implications for the Properties of Neutron Star Matter”](https://arxiv.org/abs/1912.05705), *Astrophysical Journal Letters* **887** (2019).
2. T. E. Riley ve diğerleri, [“A NICER View of PSR J0030+0451”](https://arxiv.org/abs/1912.05702), *Astrophysical Journal Letters* **887** (2019).
3. S. Vinciguerra ve diğerleri, [“An updated mass-radius analysis of the 2017–2018 NICER data set of PSR J0030+0451”](https://arxiv.org/abs/2308.09469), *Astrophysical Journal* **961** (2024).

<a href="/downloads/topic/z-55.md" download="topic-z-55.md">Markdown olarak indir (.md)</a>
