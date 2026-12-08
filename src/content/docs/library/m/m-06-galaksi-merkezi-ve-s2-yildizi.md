---
title: "Galaksi merkezi ve S2 yıldızı"
description: "S yıldızları, yörünge ölçümleri, Schwarzschild presesyonu ve kütleçekimsel kırmızıya kayma."
contentType: topic
status: ready
topicId: "M.06"
groupCode: "M"
prerequisites: ["E.01", "D.09"]
prerequisiteReview: mapped
relatedTopics: ["E.01", "D.09"]
scope: |
  S yıldızları, yörünge ölçümleri, Schwarzschild presesyonu ve kütleçekimsel kırmızıya kayma.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="M.06" data-record-type="topic"></div>

## Görünmeyen merkezi bir yıldızla tartmak

Samanyolu'nun merkezine görünür ışıkla baktığımızda aradaki tozun büyük bölümü görüşümüzü engeller. Kızılötesi gözlemler bu perdeyi aşmaya yardımcı olur. Reinhard Genzel ve Andrea Ghez'in öncülük ettiği bağımsız ekipler, 1990'lardan başlayarak merkez yakınındaki yıldızların gökyüzündeki yerlerini yıllar boyunca izlediler. Bir noktanın tek bir gecedeki konumu fazla şey söylemez; fakat bir yıldızın yıllar boyunca çizdiği eğri, görünmeyen çekim merkezinin kütlesini ve konumunu sınayabilir [1, 2].

S2 adı verilen yıldız yaklaşık 16 yılda bir Sgr A* çevresindeki yörüngesini tamamlar. 2002'deki yakın geçiş, yörüngenin önemli bir bölümünü izleme imkânı verdi. 2018'deki sonraki yakın geçişe gelindiğinde GRAVITY girişimölçeri ve spektroskopi çok daha hassas bir karşılaştırma sunuyordu. Sabır burada gözlem aracının parçasıdır: Birkaç saatlik ölçümle onlarca yıla yayılan yörünge aynı bilgiyi taşımaz.

## Hangi veriler toplanıyor?

**Astrometri**, yıldızın gökyüzündeki açısal konumunu zamana göre ölçer. **Spektroskopi** ise tayf çizgilerinin kaymasından görüş doğrultusundaki hareket ve başka frekans değişimlerini çıkarır. Açısal yörüngeyi fiziksel büyüklüğe çevirmek için merkeze uzaklık $R_0$ gerekir. Astrometri ve spektroskopinin birlikte uyumu hem uzaklığı hem merkezi kütleyi daha iyi sınırlar; bu nedenle “yıldızın fotoğrafından kütle doğrudan okunuyor” demek doğru değildir.

Basit iki cisim yaklaşımında Kepler yasası

$$
M\simeq\frac{4\pi^2a^3}{GP^2}
$$

verir. $a$ fiziksel yarı büyük eksen, $P$ periyot ve $M$ yıldızın kütlesi merkezinkinden çok küçük kabul edildiğinde merkezi kütledir. Eğer gözlenen açısal yarı eksen $\theta$ ve uzaklık $R_0$ ise küçük açı yaklaşımında $a\simeq R_0\theta$ kullanılır. Dolayısıyla aynı açısal veri, farklı uzaklık varsayımlarında farklı fiziksel kütle verir. Gerçek analiz buna göreli etkiler ve ölçüm belirsizliklerini ekler.

## 2018 yakın geçişi: kırmızıya kaymayı ayırmak

Yıldız merkeze yaklaştığında hem hızı hem bulunduğu kütleçekim potansiyelinin büyüklüğü artar. Işık tayfındaki toplam frekans kayması yalnızca klasik görüş doğrultusu Doppler etkisinden oluşmaz. Yaklaşık hesapta hızın karesiyle ilişkili özel göreli zaman genişlemesi ve kütleçekimsel kırmızıya kayma da katkı yapar. GRAVITY işbirliği 2018 geçişinde bu birleşik göreli katkıyı verilerle karşılaştırdı [3].

Bu ayrım önemlidir: Teleskop “kütleçekimsel kayma” adında ayrı bir çizgi görmez; tayf çizgilerinin konumunu ölçer. Klasik hareket, özel görelilik, kütleçekim ve cihaz düzeltmeleri içeren modeller karşılaştırılarak göreli katkı çıkarılır. Yıldız atmosferi, referans sistemi ve ölçüm kalibrasyonu da hata bütçesine girer.

## Yörünge neden kapanmaz?

Newton'un ideal noktasal kütle probleminde elips kapanır. Schwarzschild yaklaşımında günberi her turda biraz ilerler. Merkezi kütle $M$, yarı büyük eksen $a$ ve dışmerkezlik $e$ için ilk mertebede

$$
\Delta\varpi\simeq\frac{6\pi GM}{ac^2(1-e^2)}.
$$

Bu Merkür için kullanılan aynı ifadedir; fiziksel sistem ve gözlem yöntemleri farklıdır. 2020'de GRAVITY işbirliği, S2'nin uzun dönemli astrometri ve hız verilerinde Schwarzschild presesyonuyla uyumlu etki bildirdi [4]. Yıldızların ve gazın oluşturduğu yayılmış kütle de yörüngeyi bozabilir; bunları göreli presesyondan ayırmak modelin bir parçasıdır. Bu sonuç Sgr A*'nın spinine bağlı çerçeve sürüklenmesinin ölçüldüğü anlamına gelmez.

## EHT ile S2 birbirine ne ekler?

S2, merkezi kaynağın çevresindeki yıldız hareketini ufuktan çok daha uzakta izler; EHT ise yaklaşık ufuk ölçeğindeki radyo yayılımını inceler. Birinde yıldız konumları ve tayf çizgileri, diğerinde teleskop çiftlerinin radyo görünürlükleri veridir. İki yöntem aynı merkezi kütle ve uzaklık için tutarlılık arar, ancak birbirinden çok farklı araçlara ve astrofiziksel varsayımlara dayanır. Yörünge verisi çok yoğun merkezi kütleye güçlü kanıttır; tek başına olay ufkunun geometrisini görüntülemez.

## Kaynakça

1. A. M. Ghez ve diğerleri, [“Stellar Orbits Around the Galactic Center Black Hole”](https://arxiv.org/abs/astro-ph/0306130), *Astrophysical Journal* **620** (2005).
2. R. Schödel ve diğerleri, [“A star in a 15.2-year orbit around the supermassive black hole at the centre of the Milky Way”](https://doi.org/10.1038/nature01121), *Nature* **419** (2002).
3. GRAVITY Collaboration, [“Detection of the gravitational redshift in the orbit of the star S2 near the Galactic centre massive black hole”](https://arxiv.org/abs/1807.09409), *Astronomy & Astrophysics* **615** (2018).
4. GRAVITY Collaboration, [“Detection of the Schwarzschild precession in the orbit of the star S2”](https://arxiv.org/abs/2004.07187), *Astronomy & Astrophysics* **636** (2020).

<a href="/downloads/topic/m-06.md" download="topic-m-06.md">Markdown olarak indir (.md)</a>
