---
title: "Eşdeğerlik ilkesi: zayıf, Einstein ve güçlü biçimler"
description: "Eşdeğerlik ilkesi: zayıf, Einstein ve güçlü biçimler"
contentType: topic
status: ready
topicId: "Z.02"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Eşdeğerlik ilkesi: zayıf, Einstein ve güçlü biçimler konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.02" data-record-type="topic"></div>

## Düşen bir asansörün içinden bakmak

Elinizden bir kalem bıraktığınızı düşünün. Yere göre hızlanarak düşer. Şimdi siz de kalemle birlikte aynı biçimde düşerseniz, hava direncini ve küçük farkları göz ardı ettiğimizde kalem size göre bir süre yanınızda durur. Einstein'ın 1907'de serbest düşen gözlemci üzerine düşüncesi, kütleçekimi ile ivmeli hareket arasındaki ilişkiyi yeni bir yönden ele almasını sağladı [1].

Bu düşüncenin kökleri daha eskidir. Farklı maddelerin düşüşünü inceleyen Galileo'dan Newton'un eylemsiz ve kütleçekimsel kütleyi karşılaştırmasına, Eötvös'ün burulma terazisi deneylerine uzanan bir deney çizgisi vardır. Ama bu farklı çalışmaların sonuçlarını tek bir deney ya da tarihsel anekdot gibi anlatmamalıyız.

![Serbest düşen küçük bir laboratuvarın şeması](/diagrams/esdegerlik-serbest-dusme.svg)

Şekil, gelgit etkilerinin ihmal edilebildiği küçük bir bölgedeki durumu gösterir.

## Önce iki kütleyi ayıralım

Newton mekaniğinde eylemsiz kütle $m_i$ kuvvetin ivmeyle ilişkisinde, kütleçekimsel kütle $m_g$ ise ağırlıkta görünür:

$$
m_i a=m_g g,\qquad a=\frac{m_g}{m_i}g.
$$

Burada $g$ dış kütleçekim alanının yerel büyüklüğüdür. Eğer $m_g/m_i$ bütün yeterince küçük ve aynı dış koşullardaki deneme cisimleri için aynıysa, cisimlerin serbest düşme ivmesi bileşimlerinden bağımsızdır. Ortak oran, uygun birim seçimiyle bire alınabilir. **Zayıf eşdeğerlik ilkesi** bu serbest düşmenin evrenselliğini ifade eder; deneme cismi demek, kendi kütleçekiminin ve çevreye etkisinin ihmal edilebildiği idealizasyondur [1].

İki cismin ivmesi $a_1,a_2$ için sık kullanılan Eötvös parametresi

$$
\eta=\frac{2(a_1-a_2)}{a_1+a_2}
$$

şeklindedir; bazı kaynaklar mutlak değerini verir. $\eta=0$ ölçümün karşılaştırdığı cisimler arasında fark bulunmadığını anlatır, bütün olası cisimler için matematiksel bir ispat değildir.

## Einstein eşdeğerlik ilkesi

Einstein eşdeğerlik ilkesi, zayıf ilkeye ek olarak yerel, kütleçekimsel olmayan deneylerin sonucunun serbest düşen laboratuvarın hızından ve nerede/ne zaman yapıldığından bağımsız olmasını içerir. Bunlar sırasıyla **yerel Lorentz değişmezliği** ve **yerel konum değişmezliği** olarak adlandırılır [1]. “Yerel” sözcüğü önemlidir: laboratuvarı yeterince küçük ve deneyi yeterince kısa alırız.

Asansörde bütün kütleçekimini her yerde yok edemeyiz. Dünya'ya doğru düşen iki cisim, merkeze yönelen doğrultular biraz farklı olduğu için birbirine yaklaşabilir. Bu **gelgit etkisi**, uzayzamanda eğrilikle ilişkilidir ve tek bir yerel serbest düşme çerçevesiyle geniş bir bölgede silinemez. Bu nedenle eşdeğerlik ilkesi “kütleçekim bütünüyle bir koordinat yanılsamasıdır” demez.

## Güçlü eşdeğerlik ilkesi

Güçlü eşdeğerlik ilkesi, karşılaştırmayı kütleçekimsel bağlanma enerjisi önemli olan cisimleri ve yerel kütleçekim deneylerini de kapsayacak biçimde genişletir. Genel görelilik bu ilkeyi standart anlamıyla sağlar; bazı alternatif kuramlarda bir cismin kendi kütleçekim enerjisi düşüşünü farklı biçimde etkileyebilir. Örneğin gezegen–uydu sistemleri böyle etkilerin test edilmesine yardımcı olur. Zayıf ilkenin doğrulanması, güçlü ilkenin bütün yönlerinin aynı duyarlıkla sınandığı anlamına gelmez [1].

## Deney bize ne söylüyor?

MICROSCOPE uydusu farklı bileşimlerdeki deneme kütlelerini karşılaştırdı. 2022'de yayımlanan son analizde titanyum–platin çifti için $\eta=[-1.5\pm2.3\,\text{(istatistik)}\pm1.5\,\text{(sistematik)}]\times10^{-15}$ bulundu; istatistiksel hata bir standart sapma düzeyinde verilmiştir. Sonuç bu ölçümde ihlal kanıtı göstermedi [2]. Bu, eşdeğerlik ilkesini sonsuz hassasiyetle kanıtlamak değil, belirli maddeler ve deney koşulları için çok sıkı bir sınır koymaktır.

## Ay neden bir eşdeğerlik deneyi?

Dünya ile Ay Güneş'e doğru birlikte düşer. Bağlanma enerjisinin toplam kütleye katkısının iki cisimdeki oranı farklıdır. Nordtvedt 1968'de, bu katkı eylemsizlik ve yerçekimi kütlesine farklı girseydi iki yörüngenin ölçülebilir biçimde ayrışacağını hesapladı [3]. Bir modelde $m_g/m_i=1+\eta_N E_g/(mc^2)$ yazalım. $E_g<0$ kütleçekimsel bağlanma enerjisidir. O zaman Güneş'in alanındaki göreli ivme, ilk mertebede $\eta_N$ ile Dünya ve Ay'ın $E_g/(mc^2)$ farkının çarpımına bağlıdır. Ay lazer ölçümlerinde aranan işaret, Güneş doğrultusuyla bağlantılı bu yörünge bozulmasıdır. MICROSCOPE ise farklı bileşimlerde test kütlelerini karşılaştırır. İki deneyin duyarlı olduğu fiziksel farkı ayırmak gerekir.

## Kaynakça

1. C. M. Will, [“The Confrontation between General Relativity and Experiment”](https://doi.org/10.12942/lrr-2014-4), *Living Reviews in Relativity* **17** (2014).
2. P. Touboul ve çalışma arkadaşları, [“MICROSCOPE Mission: Final Results of the Test of the Equivalence Principle”](https://doi.org/10.1103/PhysRevLett.129.121102), *Physical Review Letters* **129** (2022).
3. Nordtvedt, [Equivalence Principle for Massive Bodies. II. Theory](https://doi.org/10.1103/PhysRev.169.1017) (1968).

<a href="/downloads/topic/z-02.md" download="topic-z-02.md">Markdown olarak indir (.md)</a>
