---
title: "Post-Newton ve PPN formalizmi"
description: "Zayıf alan ve yavaş hız açılımı; post-Newton mertebeleri, PPN parametreleri ve Güneş sistemi testleri."
contentType: topic
status: ready
topicId: "D.09"
groupCode: "D"
prerequisites: ["D.03", "D.04"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "D.04"]
scope: |
  Zayıf alan ve yavaş hız açılımı; post-Newton mertebeleri, PPN parametreleri ve Güneş sistemi testleri.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="D.09" data-record-type="topic"></div>

## Newton kuramına ne kadar yaklaşabiliriz?

Newton'un kütleçekimi, yavaş hareket eden gezegenlerin büyük bölümünü olağanüstü iyi açıklar. Yine de Merkür'ün günberi yönündeki küçük fazladan dönme, Newton hesabıyla açıklanan gezegensel etkiler çıkarıldığında bir sorun olarak kaldı. Einstein 1915'te genel görelilik denklemlerinin yaklaşık çözümünden bu kaymayı hesapladı. Burada önemli olan, Newton kuramının bir anda işe yaramaz hâle gelmesi değildi: Daha genel kuramın, uygun sınırda Newton'a dönmesi ve küçük düzeltmeleri belirlemesiydi.

**Post-Newton (PN) açılımı** bu fikri sistematikleştirir. **Parametrik post-Newton (PPN) formalizmi** ise belli varsayımları sağlayan farklı metrik kütleçekim kuramlarının zayıf alan öngörülerini ortak parametrelerle karşılaştırır [1]. PN bir yaklaşım düzenidir; PPN ise kuramları sınamak için kullanılan daha özel bir karşılaştırma çerçevesidir.

## Küçük parametreler

Karakteristik hız $v$, kütleçekim potansiyeli $U\sim GM/r$ ve ışık hızı $c$ için bağlı, yavaş sistemlerde

$$
\frac{v^2}{c^2}\sim\frac{U}{c^2}\ll1.
$$

Newton terimi **0PN**, ona göre $v^2/c^2$ mertebesindeki bağıl düzeltme **1PN** diye adlandırılır. Işınım tepkisinin ilk dağıtıcı katkısı uygun standart iki cisim sayımında 2.5PN mertebesindedir. Bu sayım bağlı sistemlerde kullanılan hız ve potansiyel ilişkisine dayanır; her relativistik saçılmada aynı biçimde uygulanmaz.

![PN ve PM yaklaşımlarının şematik karşılaştırması](/diagrams/pn-pm-karsilastirma.svg)

## PPN'de iki parametre

İmza $(-,+,+,+)$, pozitif Newton potansiyeli $U$ ve uygun standart koordinatlar seçelim. Statik, dönmeyen, yalıtılmış bir kaynak için ilgili terimler şematik olarak

$$
g_{00}=-1+\frac{2U}{c^2}-2\beta\frac{U^2}{c^4}+\cdots,\qquad
g_{ij}=\left(1+2\gamma\frac{U}{c^2}+\cdots\right)\delta_{ij}.
$$

$\gamma$ birim kütlenin oluşturduğu uzaysal eğriliği, $\beta$ kütleçekimin doğrusal olmayan katkısını parametrize eder. Genel görelilikte $\gamma=\beta=1$'dir. Tam PPN formalizminde başka potansiyeller ve parametreler de vardır; yukarıdaki iki denklem tüm PPN metriği değildir [1].

## Bir gözlenebilir: günberi kayması

Bir test cisminin yarı büyük ekseni $a$ ve dışmerkezliği $e$ olan yaklaşık Kepler yörüngesinde, belirli PPN varsayımları altında kütleçekim kaynaklı önde gelen günberi kayması

$$
\Delta\varpi=\frac{6\pi GM}{ac^2(1-e^2)}\,\frac{2+2\gamma-\beta}{3}
$$

olur. Bu değer yörünge turu başına radyandır; $M$ merkez cismin kütlesidir. $\gamma=\beta=1$ koyarsak çarpan bire eşit olur ve genel görelilik sonucu çıkar. Güneş'in basıklığı, diğer gezegenlerin etkisi ve ölçüm modelindeki diğer katkılar gerçek bir veri analizinde ayrı değerlendirilir [1].

## PN ile PPN'yi nasıl kullanacağız?

İkili kara delik dalga biçimlerinde PN hesabı bağlanma enerjisi, ışınım akısı ve faz evrimini yaklaşık verir. Güneş sistemi testlerinde PPN parametreleri bir kuram sınıfını gözlemle karşılaştırır. Güçlü alana veya yüksek hıza yaklaşıldığında kesilmiş PN serisinin hatası büyüyebilir; EOB, sayısal görelilik ve başka yöntemlerle ilişkilendirme gerekir.

## İki ölçüm aynı parametreyi mi sınar?

PPN parametresi $\gamma$, Newton potansiyelinin uzaysal metrikteki etkisini ölçer. Örneğin Güneş yakınından geçen bir radyo sinyali için birinci mertebede tek yönlü Shapiro gecikmesi

$$
\Delta t=(1+\gamma)\frac{GM_\odot}{c^3}
\ln\frac{r_1+r_2+R}{r_1+r_2-R}
$$

biçimindedir. $r_1,r_2$ uydunun ve yer istasyonunun Güneş'e uzaklığı, $R$ ise uç noktalar arasındaki yaklaşık Öklid uzaklığıdır. Logaritmanın içi boyutsuz ve $GM_\odot/c^3$ zaman boyutundadır. Sinyalin yolu Güneş'e yaklaştığında $R$ toplam uzaklığa yaklaşır ve gecikme büyür. Cassini deneyinde ölçülen nicelik, bu gecikmenin zamanla değişmesinden kaynaklanan frekans kaymasıydı [3, 4]. Günberi kayması ise bu bölümdeki standart PPN varsayımları altında $\beta$ ile $\gamma$'nın bir birleşimine duyarlıdır. Farklı gözlenebilirleri birlikte kullanmamızın nedeni budur.

## Kaynakça

1. C. M. Will, [“The Confrontation between General Relativity and Experiment”](https://doi.org/10.12942/lrr-2014-4), *Living Reviews in Relativity* **17** (2014).
2. L. Blanchet, [“Gravitational Radiation from Post-Newtonian Sources and Inspiralling Compact Binaries”](https://doi.org/10.12942/lrr-2014-2), *Living Reviews in Relativity* **17** (2014).
3. Shapiro, [Fourth Test of General Relativity](https://doi.org/10.1103/PhysRevLett.13.789) (1964).
4. Bertotti, Iess ve Tortora, [A test of general relativity using radio links with the Cassini spacecraft](https://doi.org/10.1038/nature01997) (2003).

<a href="/downloads/topic/d-09.md" download="topic-d-09.md">Markdown olarak indir (.md)</a>
