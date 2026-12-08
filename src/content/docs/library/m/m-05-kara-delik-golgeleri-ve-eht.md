---
title: "Kara delik gölgeleri ve EHT"
description: "Foton bölgeleri, ışın izleme, görüntüleme ve M87* ile Sgr A* gözlemleri arasındaki model bağı."
contentType: topic
status: ready
topicId: "M.05"
groupCode: "M"
prerequisites: ["E.04", "F.04"]
prerequisiteReview: mapped
relatedTopics: ["E.04", "F.04"]
scope: |
  Foton bölgeleri, ışın izleme, görüntüleme ve M87* ile Sgr A* gözlemleri arasındaki model bağı.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="M.05" data-record-type="topic"></div>

## Kara deliğin fotoğrafı nasıl çekilir?

Bir kara delik ışık saçmıyorsa fotoğrafını neyin fotoğrafı olarak düşünmeliyiz? Cevap çevresindeki gazda ve ışığın izlediği yollarda saklıdır. Sıcak plazmadan yayılan radyo dalgaları kara deliğin yakınından geçerken güçlü biçimde yön değiştirir. Uygun koşullarda gözlemciye ulaşan ışık, parlak bir bölgenin içinde daha karanlık bir merkez oluşturabilir.

10 Nisan 2019'da Event Horizon Telescope (EHT) işbirliği, M87 galaksisinin merkezindeki M87* kaynağı için ilk görüntüyü yayımladı [1]. 2017'de toplanmış veriler, Dünya'nın farklı yerlerindeki radyo teleskopları birlikte değerlendirilerek işlenmişti. 2022'de ekip Samanyolu merkezindeki Sagittarius A* (Sgr A*) için benzer ölçekte bir görüntü sundu [2]. Bunlar tek bir fotoğraf makinesinin bir anda kaydettiği görünür ışık fotoğrafları değildir.

## Teleskoplardan görüntüye

EHT, **çok uzun baz girişimölçümü** (VLBI) denen yöntemi kullanır. Bir teleskop çiftinin aldığı radyo sinyalleri hassas saatlerle zamanlanır ve sonradan karşılaştırılır. Her teleskop çifti, gökyüzündeki parlaklık dağılımının belirli bir uzaysal frekanstaki bilgisine duyarlıdır; bu ölçülere **görünürlük** denir. Dünya döndükçe teleskop çiftlerinin kaynak doğrultusundaki etkin uzaklıkları değişir ve farklı örnekler elde edilir.

Ağ, bütün frekansları eksiksiz ölçmez. Bu nedenle görünürlüklerden görüntü üretmek kalibrasyon, düzenlileştirme ve seçilen görüntüleme yöntemleri gerektirir. EHT 2019 analizinde bağımsız ekipler ve yapay veriler kullanılarak hangi özelliklerin yöntem değiştiğinde korunduğu sınandı [3]. Sağlam bulunan bir halka, her pikselin aynı kesinlikle bilindiği anlamına gelmez.

## Foton yörüngesi, gölge ve parlak halka

Schwarzschild kara deliği için $r_g=GM/c^2$ olsun. İdeal modelde kararsız dairesel foton yörüngesi $r=3r_g$ yarıçapındadır; uzaktaki gözlemci için kritik çarpma parametresi

$$
b_{\rm kritik}=3\sqrt3\,r_g
$$

olur. Bu yüzden ideal gölgenin açısal çapı, uzaklık $D\gg r_g$ iken yaklaşık $\theta_{\rm gölge}=6\sqrt3\,GM/(c^2D)$'dir. Olay ufkunun koordinat yarıçapı ise $2r_g$'dir. Bu üç sayı aynı şeyi anlatmaz: biri foton yörüngesi, biri gözlemcinin gökyüzündeki kritik sınır, diğeri ufuktur.

Gerçek görüntüdeki **parlaklık halkası**, ışığın nerede üretildiğine ve plazmanın özelliklerine de bağlıdır. Dolayısıyla halka çapını basit gölge formülüne doğrudan eşitlemeden önce ışın izleme ve emisyon modeliyle kalibre etmek gerekir. Kerr geometrisinde dönme ve bakış açısı da görünümü etkiler. Bir halka görmek tek başına spin değerini ölçmez.

## M87* ve Sgr A*: aynı yöntem, farklı zorluklar

2019 M87* analizinde parlak halka çapı yaklaşık $42\pm3$ mikro yay saniyesi olarak ölçüldü. Uzaklık ve ışınım modeliyle birleştirildiğinde kütle yaklaşık $6.5\times10^9$ Güneş kütlesi mertebesinde çıkarıldı [1, 4]. Açısal çap gözlemden çıkarılan bir büyüklük; fiziksel kütle ise uzaklık ve modelin de katıldığı bir kestirimdir.

Sgr A* çok daha yakındır ve kütlesi yaklaşık dört milyon Güneş kütlesidir. 2017 gözlemlerinin 2022'de yayımlanan analizinde yaklaşık 50 mikro yay saniyelik parlak halka bulundu [2]. Gazın değişim süresi Sgr A* için çok daha kısadır; gözlem boyunca kaynağın değişmesi ve yıldızlararası saçılma görüntülemeyi güçleştirir. Yayımlanan görüntü, bu değişken verilerin uygun yöntemlerle bir araya getirilmesinin sonucudur.

![Kara delik gözlemlerinde dört farklı veri türü](/diagrams/kara-delik-gozlem.svg)

## Ne sınanıyor?

EHT, radyo dalgalarının açısal dağılımını ve zamansal davranışını ölçer; uzayzamanın kendisini doğrudan fotoğraflamaz. Modeller gölge boyutu, ışın bükülmesi ve plazma emisyonunu birlikte hesaplar. Farklı teoriler ve gaz modelleri benzer halkalar üretebilir; dolayısıyla tek bir görüntü bütün alternatifleri dışlamaz. Sgr A* için yıldız yörüngelerinden gelen kütle–uzaklık bilgisi ile EHT'nin ufuk ölçeğindeki açısal ölçümü, aynı kaynağı çok farklı uzaklık ölçeklerinde sınar.

## Kaynakça

1. Event Horizon Telescope Collaboration, [“First M87 Event Horizon Telescope Results. I. The Shadow of the Supermassive Black Hole”](https://arxiv.org/abs/1906.11238), *Astrophysical Journal Letters* **875** (2019).
2. Event Horizon Telescope Collaboration, [“First Sagittarius A* Event Horizon Telescope Results. III. Imaging”](https://eventhorizontelescope.org/publications/first-sagittarius-event-horizon-telescope-results-iii-imaging-galactic-center), *Astrophysical Journal Letters* **930** (2022).
3. Event Horizon Telescope Collaboration, [“First M87 Event Horizon Telescope Results. IV. Imaging”](https://arxiv.org/abs/1906.11241), *Astrophysical Journal Letters* **875** (2019).
4. Event Horizon Telescope Collaboration, [“First M87 Event Horizon Telescope Results. VI. The Shadow and Mass”](https://arxiv.org/abs/1906.11243), *Astrophysical Journal Letters* **875** (2019).

<a href="/downloads/topic/m-05.md" download="topic-m-05.md">Markdown olarak indir (.md)</a>
