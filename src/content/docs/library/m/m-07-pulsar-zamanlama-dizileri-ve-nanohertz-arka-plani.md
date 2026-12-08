---
title: "Pulsar zamanlama dizileri ve nanohertz arka planı"
description: "PTA yöntemi, zamanlama kalıntıları, Hellings–Downs korelasyonu ve ortak arka planın yorumları."
contentType: topic
status: ready
topicId: "M.07"
groupCode: "M"
prerequisites: ["M.02", "J.07"]
prerequisiteReview: mapped
relatedTopics: ["M.02", "J.07"]
scope: |
  PTA yöntemi, zamanlama kalıntıları, Hellings–Downs korelasyonu ve ortak arka planın yorumları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="M.07" data-record-type="topic"></div>

## Galaksi büyüklüğünde bir saat ağı

Bir pulsarın atımları beklediğimizden biraz erken ya da geç gelirse önce onun kendi dönüşünü, yıldızlararası ortamı ve kullandığımız saati sorgularız. Peki gökyüzünün farklı yerlerindeki onlarca pulsarda benzer zamanlama sapmaları varsa? **Pulsar zamanlama dizisi** (PTA), bu ortak yapıyı araştırmak için çok kararlı milisaniye pulsarlarını yıllarca izler.

1970'lerin sonunda Sazhin ve Detweiler, uzun dalga boylu kütleçekim dalgalarının pulsar atımlarının varış zamanlarında iz bırakabileceğini gösterdi. Hellings ve Downs 1983'te, belirli bir rastgele dalga arka planının farklı yönlerdeki pulsar çiftleri arasında hangi açısal korelasyonu üretmesi gerektiğini hesapladı [1]. Bu fikir tek bir saatten değil, saatlerin gökyüzündeki karşılaştırılmasından yararlanır.

## Nanoherz ne kadar yavaştır?

Frekans $f=1/T$ ile periyoda bağlanır. $f=10^{-9}\,\mathrm{Hz}$ için $T=10^9$ saniye, yani yaklaşık 31.7 yıldır. Yıllar ile onlarca yıl boyunca izlenen pulsarlar bu çok yavaş değişimlere duyarlıdır. Tipik gözlem aralığı ve veri süresi erişilebilir frekansları sınırlar; en düşük frekanslarda pulsarın dönüş ve yavaşlama modeline yapılan uyum, sinyalin bir kısmını da soğurabilir.

Her pulsar için gözlenen atım varış zamanından en uygun zamanlama modelinin öngörüsü çıkarıldığında **zamanlama artığı** elde edilir. Bu artık yalnızca kütleçekim dalgası değildir: Pulsarın kendi düzensizliği, yıldızlararası elektronların gecikmesi, radyo alıcısı, Dünya saati ve Güneş Sistemi efemerisi de katkıda bulunabilir [2].

## Ortak gürültü ile dalga imzası aynı mı?

Bir saat hatası birçok pulsarı benzer şekilde etkileyebilir. Dünya'nın Güneş Sistemi'ndeki konum modelindeki hata ise gökyüzünde farklı yönlere göre farklı ortak bir örüntü oluşturabilir. İzotropik ve genel göreliliğin tensör polarizasyonlarından oluşan rastgele kütleçekim dalgası arka planı içinse beklenen ortalama çiftler arası korelasyon, pulsarlar arasındaki gökyüzü açısına bağlı **Hellings–Downs eğrisi**dir [1].

İki ayrı pulsar ve $x=(1-\cos\theta)/2$ için yaygın normalizasyonda

$$
\Gamma(\theta)=\frac12+\frac32x\ln x-\frac{x}{4}
$$

şeklinde yazılır; $\theta$ iki pulsarın açısal ayrımıdır ve $x\ln x\to0$ limiti kullanılır. Öz-korelasyon için ek terim ve farklı normalizasyonlar kullanılabilir. Eğri, her çiftin tam olarak bu çizgi üzerinde olması gerektiğini söylemez: Gürültü, sonlu örneklem ve kozmik varyans vardır. Ayrıca bu özel biçim izotropik arka plan ve belirtilen polarizasyon varsayımlarına dayanır.

![Hellings–Downs eğrisinin ideal açısal korelasyon grafiği](/diagrams/hellings-downs.svg)

Grafik farklı pulsar çiftleri için ideal ortalama eğriyi gösterir; tek tek gözlemler gürültü nedeniyle eğriden sapabilir.

## 2023: kanıt ne için, kaynak ne kadar belli?

NANOGrav 2023'te yayımladığı 15 yıllık veri kümesinde 67 pulsar arasında, Hellings–Downs biçimiyle uyumlu ortak düşük frekanslı sinyal için kanıt bildirdi [3]. Diğer uluslararası diziler de benzer dönemde kendi analizlerini yayımladı. Bu, tek tek süperkütleli kara delik çiftlerinin görüntülendiği anlamına gelmez. Çok sayıda çözümlenemeyen çiftin toplamı önemli bir olası kaynak olsa da kozmolojik veya başka astrofiziksel katkılar ayrıca sınanır.

Bir analizin “arka planla uyumlu korelasyon” bulması ile arka planın tek bir kökeninin kesin belirlenmesi farklı iddialardır. Ortak saat hataları, yıldızlararası ortam ve pulsarlara özgü kırmızı gürültü; bağımsız veri kümeleri ve alternatif modellerle karşılaştırılmalıdır. Bu disiplin [tek pulsar ve çift pulsar zamanlaması](/library/m/m-02-pulsarlar-ve-cift-pulsar-zamanlamasi/) ile aynı atım verilerinden yararlansa da burada amaç birçok gökyüzü yönü arasındaki ilişkiyi ölçmektir.

## Kaynakça

1. R. W. Hellings ve G. S. Downs, [“Upper limits on the isotropic gravitational radiation background from pulsar timing analysis”](https://doi.org/10.1086/183954), *Astrophysical Journal Letters* **265** (1983).
2. C. Tiburzi, [“Pulsars probe the low-frequency gravitational sky: Pulsar Timing Arrays basics and recent results”](https://arxiv.org/abs/1802.05076) (2018).
3. NANOGrav Collaboration, [“The NANOGrav 15-year Data Set: Evidence for a Gravitational-Wave Background”](https://arxiv.org/abs/2306.16213), *Astrophysical Journal Letters* **951** (2023).

<a href="/downloads/topic/m-07.md" download="topic-m-07.md">Markdown olarak indir (.md)</a>
