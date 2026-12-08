---
title: "2021: Karmaşık sistemler ve iklim fiziği"
description: "İklim modelleri ve düzensiz sistemlerde dalgalanmaların fiziği."
contentType: topic
status: ready
topicId: "Z.62"
groupCode: "Z"
prerequisites: []
prerequisiteReview: pending
relatedTopics: []
scope: |
  İklim modelleri ve düzensiz sistemlerde dalgalanmaların fiziği.
outline: ["Tarihsel bağlam", "Ödülün bilimsel gerekçesi", "Temel kavramlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.62" data-record-type="topic"></div>

## Hava tahmin edilemiyorsa iklim nasıl öngörülebilir?

Bir hava tahminine baktığımızda üç gün sonraki yağmuru sorarız. İklim hakkında konuşurken ise bambaşka bir soruya geçeriz: Yıllar boyunca sıcaklık ve yağışın dağılımı nasıl değişir? İki soru aynı atmosferle ilgilidir; fakat ikincisini yanıtlamak için gelecek salı gününün tam hava durumunu bilmek zorunda değiliz.

2021 Nobel Fizik Ödülü, karmaşık sistemlerde düzensizliğin nasıl anlaşılabileceğine verilen iki ayrı yanıtı bir araya getirdi. Ödülün yarısı Syukuro Manabe ve Klaus Hasselmann'a, diğer yarısı Giorgio Parisi'ye verildi. Manabe ile Hasselmann iklim fiziği üzerinde, Parisi ise düzensiz ve rastgele sistemlerdeki dalgalanmalar üzerinde çalıştı. Ortak tema karmaşıklıktır; bu, üçünün aynı iklim modelini kurduğu anlamına gelmez [1, 2].

## Manabe: Atmosferi hesaplanabilir bir modele dönüştürmek

Sera etkisi fikri 19. yüzyılda Fourier, Eunice Foote, Tyndall ve Arrhenius'un farklı katkılarıyla gelişti. Fakat atmosferin yalnızca karbondioksit içeren bir kutu olmadığını düşünelim: Su buharı, bulutlar ve dikey hava hareketleri de enerji dengesini değiştirir. Manabe ve Richard Wetherald 1967'de ışınım aktarımını ve konveksiyonun yaklaşık etkisini birleştirerek karbondioksit artışının sıcaklık profiline etkisini hesapladılar [3].

Başlangıç için çok basitleştirilmiş bir enerji bilançosu yazalım:

$$
C\frac{dT}{dt}=\frac{S(1-\alpha)}{4}-\varepsilon\sigma T^4.
$$

Burada $T$ temsilî sıcaklık, $C$ etkin ısı sığası, $S$ Güneş sabiti, $\alpha$ yansıtılan ışınımın oranı, $\varepsilon$ etkin yayma katsayısı ve $\sigma$ Stefan–Boltzmann sabitidir. Dörde bölme, gezegenin ışığı kesen dairesel alanı ile ışınım yayan küresel alanı arasındaki orandan gelir. Denge, sağ tarafın sıfır olduğu durumdur. Bu tek katmanlı örnek Manabe–Wetherald modelinin kendisi değildir; yalnızca gelen ve çıkan enerji arasındaki farkın sıcaklığı nasıl değiştirdiğini gösterir.

## Hasselmann: Gürültüden sinyale

Okyanus yavaş, hava ise hızlı değişir. Hasselmann 1976'da atmosferdeki hızlı değişkenliğin okyanus gibi yavaş bileşenleri rastgele bir zorlamaya benzer biçimde etkileyebileceğini gösterdi [4]. Basit bir benzetme şudur:

$$
C\frac{dX}{dt}=-\lambda X+\eta(t).
$$

$X$ ortalamadan sıcaklık sapması, $\lambda>0$ geri çağırıcı tepki, $\eta$ ise hızlı dalgalanmaların temsilidir. Denklemin çözümleri gürültülü olsa da varyans ve zaman korelasyonu gibi istatistikleri incelenebilir. Hasselmann'ın sonraki iklim parmak izi yaklaşımında farklı zorlamaların uzay ve zamandaki beklenen örüntüleri gözlemlerle karşılaştırılır. Bu, tek bir sıcak günü insan etkisinin kanıtı saymak değildir [2].

## Parisi: Düzensizliğin içinde düzen

Bir spin camında çok sayıda manyetik moment arasındaki etkileşimler birbiriyle yarışabilir. Üç spini düşünün: Her komşu çift ters yönelmek istesin. İlk ikisini ters yerleştirdiğimizde üçüncüsü ikisine birden ters olamaz. Buna **engellenme** denir. Büyük sistemlerde çok sayıda rakip düşük enerjili durum ortaya çıkar. Parisi'nin çözümü, belirli bir ortalama alan spin camı modelinde bu durumların yapısını açıklamak için geliştirildi [2, 5].

Bir iklim modeli ile spin camı aynı şey değildir. Buna rağmen ikisinde de çok sayıda bileşen, dalgalanma ve çeşitli ölçeklerde ortaya çıkan davranış vardır. Fizikçi yalnızca tek bir parçanın hareketini değil, topluluğun istatistiklerini de anlamak zorundadır.

## Ne biliyoruz, neyi modellemeye devam ediyoruz?

Sera gazlarının ışınımla etkileşimi laboratuvarda ölçülür; yeryüzü ve okyanus sıcaklıkları da gözlenir. Geleceğe ilişkin iklim projeksiyonlarıysa fizik yasaları, gözlemler ve gelecekteki emisyonlar gibi varsayımları birleştiren hesaplamalardır. Özellikle bölgesel değişimlerin ayrıntısı ve belirli gelecek senaryoları belirsizlik taşır. Bu ayrım modeli değersizleştirmez; bize hangi sorunun ölçüm, hangisinin koşullu öngörü olduğunu söyler.

## Kaynakça

1. [Nobel Vakfı, 2021 Fizik Ödülü](https://www.nobelprize.org/prizes/physics/2021/summary/).
2. [Nobel Komitesi, 2021 bilimsel arka plan](https://www.nobelprize.org/uploads/2021/10/sciback_fy_en_21.pdf).
3. Manabe ve Wetherald, “Thermal Equilibrium of the Atmosphere with a Given Distribution of Relative Humidity” (1967), [DOI](https://doi.org/10.1175/1520-0469(1967)024%3C0241:TEOTAW%3E2.0.CO;2).
4. Hasselmann, “Stochastic climate models, Part I” (1976), [DOI](https://doi.org/10.1111/j.2153-3490.1976.tb00696.x).
5. Parisi, “Infinite Number of Order Parameters for Spin-Glasses” (1979), [DOI](https://doi.org/10.1103/PhysRevLett.43.1754).

<a href="/downloads/topic/z-62.md" download="topic-z-62.md">Markdown olarak indir (.md)</a>
