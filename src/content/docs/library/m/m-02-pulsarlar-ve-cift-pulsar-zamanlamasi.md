---
title: "Pulsarlar ve çift pulsar zamanlaması"
description: "Pulsar saatleri, çift sistemlerde yörünge bozunumu, Hulse–Taylor ve çift pulsar deneyleri."
contentType: topic
status: ready
topicId: "M.02"
groupCode: "M"
prerequisites: ["D.09", "J.07"]
prerequisiteReview: mapped
relatedTopics: ["D.09", "J.07"]
scope: |
  Pulsar saatleri, çift sistemlerde yörünge bozunumu, Hulse–Taylor ve çift pulsar deneyleri.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="M.02" data-record-type="topic"></div>

## Bir yıldız saat gibi çalışırsa

1967'de Jocelyn Bell Burnell, Antony Hewish'in Cambridge'deki radyo gözlemevinde gökyüzünün şerit hâlindeki kayıtlarını inceliyordu. Tekrarlanan küçük bir işareti parazit diye bir kenara bırakmadı: Sinyal düzenli aralıklarla dönüyordu. Bulgu 1968'de yayımlandı [1]. Kaynağın bir nötron yıldızıyla ilişkilendirilmesi, hızla dönen çok yoğun cisimleri gözlemlemenin yeni bir yolunu açtı.

**Pulsar**, gözlemciye düzenli atımlar olarak ulaşan ışınım üreten, genellikle dönen ve güçlü manyetik alanlı bir nötron yıldızıdır. Deniz feneri benzetmesindeki gibi, ışınım demeti görüş çizgimizi her dönüşte keserse atım görürüz. Gerçek emisyon geometrisi basit bir fenerden daha karmaşıktır. Bir pulsarın dönmesi tek başına onun kusursuz ve hiç değişmeyen saat olduğu anlamına gelmez; dönme yavaşlayabilir, ani değişimler ve emisyon gürültüsü oluşabilir.

## Radyo teleskobu ne ölçer?

Teleskop gelen radyo sinyalini zamanla ve frekansla kaydeder. Çok sayıda atım uygun biçimde birleştirilerek kararlı bir ortalama profil oluşturulur; profil bir şablonla karşılaştırılıp **varış zamanı** elde edilir. Bu zamanın Dünya'daki teleskoptan Güneş Sistemi kütle merkezine aktarılmasında istasyonun hareketi, saatler ve seçilen gezegen efemerisi kullanılır. Yıldızlararası serbest elektronlar düşük radyo frekanslarını daha fazla geciktirdiği için **dispersiyon** da frekansa bağlı modellenir.

![Pulsar atımından varış zamanı analizine gözlem zinciri](/diagrams/pulsar-zamanlama.svg)

Bir zamanlama modelinin öngördüğü varış zamanı gözlenenden çıkarıldığında **zamanlama artığı** elde edilir. Artıkta düzenli bir yapı kalması, eksik bir yörünge etkisine, yıldızlararası ortamdaki değişime veya alet kaynaklı başka bir soruna işaret edebilir. Dolayısıyla önce sinyalin varış zamanını, sonra bu zamanlara uyum veren fiziksel modeli birbirinden ayırmalıyız.

## Hulse–Taylor: yörüngenin daraldığını görmek

Russell Hulse ve Joseph Taylor 1974'te PSR B1913+16'yı keşfetti. Atım aralıklarının düzenli biçimde değişmesi, pulsarın bir eş yıldız çevresinde dolanırken bize yaklaşması ve bizden uzaklaşmasıyla açıklanıyordu: Yörüngeye bağlı Doppler etkisi saat işaretlerine eklenmişti. Uzun süreli gözlemler sistemin yörünge periyodunun azaldığını gösterdi [2].

Genel görelilikte ivmelenen ikili sistem kütleçekim dalgalarıyla enerji ve açısal momentum taşıyabilir. İlk yaklaşım için dairesel Newton yörüngesinde toplam enerji

$$
E=-\frac{Gm_1m_2}{2a},\qquad P_b^2=\frac{4\pi^2a^3}{G(m_1+m_2)}
$$

olsun. Burada $a$ yörünge ayrılığı, $P_b$ yörünge periyodu ve $m_1,m_2$ kütlelerdir. Enerji kaybı $E$'yi daha negatif yaparsa $a$ küçülür; Kepler bağıntısı da $P_b$'nin azalacağını söyler. Bu yalnızca yönü açıklayan basit örnektir. Hulse–Taylor yörüngesi dışmerkezlidir; hassas nicel hesap dışmerkezlik ve göreli düzeltmeleri içerir [2, 3].

Gözlenen periyot değişimi doğrudan yalnızca dalga kaybına eşit değildir. Sistemin Galaksi içindeki ivmesi ve hareketinden kaynaklanan görünür katkılar çıkarılarak **içsel** periyot değişimi tahmin edilir. Radyo zamanlaması enerji kaybıyla uyumlu dolaylı kanıttır; Dünya'daki bir interferometrede dalganın doğrudan ölçümü değildir.

## Çift pulsar: iki saatin aynı yörüngede verdiği sınama

PSR J0737−3039A/B sistemi 2003'te keşfedildi; iki bileşenin de pulsar olarak görülmesi sistemi olağanüstü değerli kıldı. Yaklaşık 2.45 saatlik bir yörüngede iki nötron yıldızı birbirini dolaşır. Atımların gelişi hem hareketle hem de eş yıldızın kütleçekim alanından geçişle değişir.

Zamanlamadaki **post-Kepleryen parametreler**, basit Kepler elipsinin ötesindeki ölçülebilir düzeltmeleri ifade eder. Günberi ilerlemesi, kütleçekimsel ve özel göreli zamanlama etkileri, Shapiro gecikmesi ve yörünge periyodundaki değişim bunlara örnektir. Genel görelilik seçildiğinde her parametre aynı iki kütleye ve ölçülmüş yörünge özelliklerine bağlanır. İki bağımsız ilişkiyle kütleler tahmin edildikten sonra ek parametrelerin aynı kütlelerle uyuşup uyuşmadığını sınayabiliriz. Bağımsızlık ve ortak hata kaynakları istatistiksel analizde dikkatle ele alınır.

Kramer ve çalışma arkadaşlarının 16 yıllık analizi, gözlenen düzeltmeler ve kinematik katkılar hesaba katıldıktan sonra, genel göreliliğin kuadrupol ışıma tahminiyle yüksek duyarlılıkta uyum bildirdi [4]. Makalede verilen $1.3\times10^{-4}$ düzeyindeki karşılaştırma belirli analiz ve %95 güven düzeyi içindir; kütleçekimin her olası kuvvetli alan özelliğinin bu doğrulukla ölçüldüğü anlamına gelmez.

## Pulsar ile interferometre birbirini nasıl tamamlar?

Pulsar zamanlaması yıllara yayılan yörünge değişimini ve sinyalin sistemden geçişini izler. Yer tabanlı interferometreler ise uygun frekans aralığında Dünya'dan geçen dalganın doğrudan zamanla değişen etkisini ölçer. İlki uzun ömürlü bir ikili sistemde enerji kaybını, ikincisi birleşmeye yaklaşan sistemlerde dalga biçimini sınar. İkisi de model ve kalibrasyon gerektirir; fakat ölçtükleri ham veriler, zaman ölçekleri ve sistematik hataları farklıdır.

## Kaynakça

1. A. Hewish ve diğerleri, [“Observation of a Rapidly Pulsating Radio Source”](https://doi.org/10.1038/217709a0), *Nature* **217** (1968).
2. J. H. Taylor ve J. M. Weisberg, [“A new test of general relativity: Gravitational radiation and the binary pulsar PSR 1913+16”](https://doi.org/10.1086/159690), *Astrophysical Journal* **253** (1982).
3. P. C. Peters, [“Gravitational Radiation and the Motion of Two Point Masses”](https://doi.org/10.1103/PhysRev.136.B1224), *Physical Review* **136** (1964).
4. M. Kramer ve diğerleri, [“Strong-Field Gravity Tests with the Double Pulsar”](https://arxiv.org/abs/2112.06795), *Physical Review X* **11** (2021).

<a href="/downloads/topic/m-02.md" download="topic-m-02.md">Markdown olarak indir (.md)</a>
