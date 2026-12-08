---
title: "Laboratuvar ve Güneş sistemi testleri: MICROSCOPE, Ay lazer menzil ölçümü, atom saatleri, Gravity Probe B"
description: "Laboratuvar ve Güneş sistemi testleri: MICROSCOPE, Ay lazer menzil ölçümü, atom saatleri, Gravity Probe B"
contentType: topic
status: ready
topicId: "Z.53"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Laboratuvar ve Güneş sistemi testleri: MICROSCOPE, Ay lazer menzil ölçümü, atom saatleri, Gravity Probe B konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.53" data-record-type="topic"></div>

## Aynı ivme, aynı zaman, aynı geometri mi?

Bir cismi bıraktığımızda nasıl düştüğünü, bir saatin başka bir saate göre ne hızla çalıştığını ya da serbest dönen bir jiroskobun yönünü sorabiliriz. Bunlar birbirine benzemez; yine de aynı büyük soruya bakarlar: Kütleçekim, farklı madde ve ölçüm araçları için nasıl davranır? Bir testin sonucunu diğerinin otomatik tekrarı saymamak gerekir. Serbest düşüşün evrenselliği, kütleçekimsel frekans kayması ve jiroskopların dönmesi farklı gözlenebilirlerdir.

## Eşdeğerlik ilkesi: ölçülecek fark nedir?

Zayıf eşdeğerlik ilkesi, aynı başlangıç koşullarında ve kütleçekim dışı etkiler ihmal edildiğinde, test cisimlerinin bileşimlerinden bağımsız aynı ivmeyle düşmesini söyler. İki cismin $a_1,a_2$ ivmelerini karşılaştırmak için Eötvös parametresini

$$
\eta_{12}=\frac{2(a_1-a_2)}{a_1+a_2}
$$

olarak tanımlarız. İşaret hangi cismin önce yazıldığına bağlıdır; sıfır, seçilen ölçüm duyarlılığında fark görülmediği anlamına gelir. Ölçümde $\eta$'nın küçük çıkması tüm olası yeni etkileşimleri dışlamaz: Kullanılan malzemeler ve etkileşimin erişim alanı önemlidir.

Galileo'ya atfedilen serbest düşüş tartışmalarından sonra Loránd Eötvös ve çalışma arkadaşları burulma terazileriyle farklı maddelerin kütleçekime tepkisini karşılaştırdı. Yüzyılı aşkın bir süre sonra aynı soru bu kez Dünya çevresindeki bir uyduda soruldu: Düşmeyi birkaç saniye yerine çok daha uzun süre izlemek mümkün müdür?

## MICROSCOPE: iki cisim aynı uyduda

2016'da fırlatılan MICROSCOPE uydusunda iç içe yerleştirilmiş test kütleleri vardı. Bir düzenekte titanyum ve platin alaşımlarının davranışı karşılaştırıldı. Uydu serbest düşüşe yakın koşullarda çalışırken elektrostatik kuvvetlerle kütlelerin konumları kontrol edildi; aradaki farkı korumak için gereken düzeltmelerden olası ivme farkı çıkarıldı. Yani ölçüm, iki serbest taşın yan yana düşmesini çıplak gözle izlemek değil, hassas bir geri besleme ve cihaz modeli üzerinden ivmeleri karşılaştırmaktı [1].

2022 nihai analizinde yazarlar titanyum–platin çifti için

$$
\eta({\rm Ti,Pt})=[-1.5\pm2.3\;({\rm istatistik})\pm1.5\;({\rm sistematik})]\times10^{-15}
$$

bildirdiler [1]. Bu değer sıfırla uyumludur. İki belirsizliği birbirine gelişigüzel ekleyip sonucu tek bir kesin sınır gibi sunmuyoruz; birincisi istatistiksel, ikincisi deneyin sistematik hata değerlendirmesidir. Elektrot etkileri, sıcaklık değişimleri ve aracın hareketi modelin parçalarıdır.

## Ay'a lazer gönderince ne öğreniyoruz?

Apollo astronotları ve Sovyet Lunokhod araçları Ay'a yansıtıcılar bıraktı. Dünya'daki istasyonlar kısa lazer atımları gönderip geri dönen az sayıdaki fotonun varış zamanını ölçer. Kabaca $R\simeq c\Delta t/2$ uzaklıktır; $\Delta t$ gidiş–dönüş süresidir. Gerçek analizde atmosfer, istasyonların Dünya üzerindeki hareketi, Ay'ın dönüşü, yansıtıcıların konumu ve göreli ışık yayılması hesaba katılır.

Dünya ile Ay Güneş'e doğru tam aynı biçimde düşmeseydi Dünya–Ay uzaklığında belirli periyodik bir imza oluşabilirdi. Lazer menzil ölçümü bu imzayı yörünge modeliyle karşılaştırır [2]. Dünya ve Ay'ın bileşimi kadar kendi kütleçekimsel bağlanma enerjileri de farklı olduğundan, bu sistem zayıf ve güçlü eşdeğerlik ilkeleriyle ilgili sınamalarda yararlıdır. Ancak “Ay'a uzaklık ölçüldü” ile “eşdeğerlik ilkesi parametresi elde edildi” arasında dinamik model ve diğer parametrelerle ortak uyum adımı vardır.

## Atom saatleri: yükseklik farkı frekansa nasıl dönüşür?

İki aynı tür ideal saat farklı kütleçekim potansiyellerinde durağansa, zayıf alan ve küçük yükseklik farkında $\Delta\nu/\nu\simeq g\Delta h/c^2$ beklenir. Bir metrelik yükseklik farkı için bu yaklaşık $1.1\times10^{-16}$'dır. Farklı yükseklikteki saatleri karşılaştırırken ışıkla frekans aktarımı, sıcaklık ve saatlerin hareketi de değerlendirilir.

2022'de optik atom saatiyle milimetre ölçeğindeki bir atom örneği boyunca kütleçekimsel frekans kaymasının çözümlendiği bildirildi [3]. Bu, kütleçekimin o deneyde bir anda değiştiğini değil, çok küçük potansiyel farkının gelişmiş frekans karşılaştırmasıyla ayırt edilebildiğini anlatır. Ölçülen frekans kayması, atomik geçiş ve saat sistematiğiyle birlikte yorumlanır.

## Gravity Probe B: jiroskop neyi izler?

1959'da Leonard Schiff ve bağımsız olarak George Pugh, Dünya çevresindeki yörüngede serbest dönen bir jiroskobun ekseninin genel görelilik etkileriyle yön değiştirmesini sınamayı önerdi [4]. Gravity Probe B 2004'te fırlatıldı; dört jiroskobun yönü uzak bir kılavuz yıldıza göre izlendi. **Jeodezik etki**, Dünya çevresindeki hareket ve eğrilikle; **çerçeve sürüklenmesi** ise Dünya'nın dönmesiyle ilişkilidir.

2011 nihai sonuçlarında jeodezik sürüklenme $-6601.8\pm18.3$, çerçeve sürüklenmesi $-37.2\pm7.2$ milisaniye-yay/yıl olarak raporlandı. Aynı konvansiyondaki öngörüler sırasıyla $-6606.1$ ve $-39.2$ idi [4]. Sayılar uyumludur; fakat özellikle daha küçük sürüklenme etkisi daha büyük göreli belirsizlik taşır. Ölçüm, yıldız referansı ve jiroskopların beklenmeyen elektriksel etkilerinin modellenmesine dayanır.

## Birbirlerini neden tamamlıyorlar?

MICROSCOPE farklı maddelerin Dünya alanındaki serbest düşüşünü; Ay lazeri büyük cisimlerin Güneş'e göre hareketini; saatler potansiyel farkına bağlı frekansları; GP-B ise dönme eksenlerinin taşınmasını sınar. Ortak fizik kütleçekimdir, fakat ölçüm sistemleri ve hata kaynakları farklıdır. Birindeki uyum diğer üçünü ölçmüş sayılmaz; birlikte ele alındıklarında modellerin daha çok yönünü sınarlar.

## Kaynakça

1. MICROSCOPE Collaboration, [“MICROSCOPE Mission: Final Results of the Test of the Equivalence Principle”](https://arxiv.org/abs/2209.15487), *Physical Review Letters* **129** (2022).
2. J. G. Williams, S. G. Turyshev ve D. H. Boggs, [“Lunar Laser Ranging Tests of the Equivalence Principle”](https://arxiv.org/abs/gr-qc/0507083) (2005).
3. T. Bothwell ve diğerleri, [“Resolving the gravitational redshift across a millimetre-scale atomic sample”](https://doi.org/10.1038/s41586-021-04349-7), *Nature* **602** (2022).
4. C. W. F. Everitt ve diğerleri, [“Gravity Probe B: Final Results of a Space Experiment to Test General Relativity”](https://doi.org/10.1103/PhysRevLett.106.221101), *Physical Review Letters* **106** (2011).

<a href="/downloads/topic/z-53.md" download="topic-z-53.md">Markdown olarak indir (.md)</a>
