---
title: "2025: Makroskopik kuantum tünellemesi ve elektrik devreleri"
description: "Elektrik devresinde makroskopik kuantum tünellemesi ve enerji kuantumlanması."
contentType: topic
status: ready
topicId: "Z.66"
groupCode: "Z"
prerequisites: []
prerequisiteReview: pending
relatedTopics: []
scope: |
  Elektrik devresinde makroskopik kuantum tünellemesi ve enerji kuantumlanması.
outline: ["Tarihsel bağlam", "Ödülün bilimsel gerekçesi", "Temel kavramlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.66" data-record-type="topic"></div>

## Kuantum dünyasının sınırını bir devrede aramak

Bir top bir çukurun içindeyse ve karşı yamacı aşacak enerjisi yoksa klasik mekanikte dışarı çıkamaz. Kuantum kuramında ise engelin öte tarafında bulunma olasılığı sıfır olmayabilir: Buna **tünelleme** deriz. Peki böyle bir davranış yalnızca tek bir elektron ya da atom için mi aranmalıdır? Çok sayıda parçacığın birlikte oluşturduğu, laboratuvarda uçlarına kablo bağlayabileceğimiz bir devrede de görülebilir mi?

2025 Nobel Fizik Ödülü John Clarke, Michel H. Devoret ve John M. Martinis'e bir elektrik devresinde makroskopik kuantum mekaniksel tünellemeyi ve enerji düzeylerinin kuantumlanmasını keşfetmeleri için verildi [1, 2]. “Makroskopik” burada devrenin kolektif değişkenini anlatır; devredeki her elektronun bağımsız olarak klasik bir duvardan geçtiğini söylemez.

## Josephson eklemi ve eğimli potansiyel

1962'de Brian Josephson iki süperiletkenin arasındaki ince engelden çiftlerin kuantum mekaniksel biçimde geçebileceğini öngördü. Bir **Josephson ekleminde** akım ile süperiletken faz farkı $\varphi$ arasındaki ideal ilişki $I=I_c\sin\varphi$ biçimindedir. Burada $I_c$ kritik akımdır. Sabit $I<I_c$ akımıyla sürülen basitleştirilmiş eklemin etkin potansiyeli

$$
U(\varphi)=-E_J\left(\cos\varphi+\frac{I}{I_c}\varphi\right),
\qquad E_J=\frac{\hbar I_c}{2e}
$$

olarak yazılır. $e$ temel yük, $\hbar$ indirgenmiş Planck sabitidir. Yatay eksen, parçacığın uzaydaki konumu değil, devrenin kolektif faz farkıdır. Eğilmiş bir yıkama tahtasına benzeyen bu potansiyelin çukurlarında faz geçici olarak tutulabilir.

## Isıl kaçış mı, kuantum tünellemesi mi?

Sıcaklık yeterliyse çevreden gelen ısıl dalgalanmalar fazın potansiyel engelini aşmasına yardım edebilir. Daha düşük sıcaklıklarda kuantum tünellemesi baskınlaşabilir. Deneyde kaçışın sonuçlarından biri devrenin gerilimli duruma geçmesidir; tekrarlanan ölçümlerde geçişlerin dağılımı incelenir. Klasik ısıl kaçışın sıcaklıkla beklenen değişimi ile düşük sıcaklıktaki davranışın karşılaştırılması ve alternatif gürültü kaynaklarının denetlenmesi bu yüzden önemlidir [2, 3].

Sadece “sıcaklık düşünce kaçış sürdü” demek tek başına yeterli değildir: Çevresel gürültü, sönüm ve cihazın gerçek sıcaklığı da değerlendirilir. Ölçüm, kuramsal modelin öngördüğü dağılım ve parametrelerle karşılaştırıldığında anlam kazanır.

## Ayrık enerji düzeyleri nasıl görülür?

Çukurun dibine yakın küçük salınımlar yaklaşık bir kuantum osilatörü gibi davranabilir. Bu yaklaştırmada enerji düzeylerinin aralığı yaklaşık $\hbar\omega_p$'dir; $\omega_p$ küçük salınımın açısal frekansıdır. Gerçek Josephson potansiyeli tam parabolik değildir, dolayısıyla düzey aralıkları tam eşit olmaz.

Uygun frekansta mikrodalga uygulandığında bir düzeyden diğerine geçiş gerçekleşebilir. Rezonansların görülmesi, devrenin kolektif hareketinde ayrık enerji düzeylerine ilişkin kanıt sağlar [2, 4]. Bir devreye dışarıdan uygulanan frekans ile onun iç enerji farkı arasındaki ilişki bu deneylerin temel fikridir: $hf\simeq E_{n+1}-E_n$.

## Kuantum bilgisayara giden yol ve sınırlar

Deneyler, tasarlanmış elektrik devrelerinde kuantum davranışının ölçülebileceğini gösterdi. Sonraki süperiletken kübitler bu daha geniş araştırma çizgisinden yararlandı. Fakat bu ödüldeki deneyleri doğrudan evrensel bir kuantum bilgisayarın gösterimi sayamayız. Çevreyle etkileşim kuantum uyumunu bozabilir; ölçüm, gürültü ve hata düzeltme de ayrı sorunlardır.

## Kaynakça

1. [Nobel Vakfı, 2025 Fizik Ödülü](https://www.nobelprize.org/prizes/physics/2025/summary/).
2. [Nobel Komitesi, 2025 bilimsel arka plan](https://www.nobelprize.org/uploads/2025/10/advanced-physicsprize2025.pdf).
3. Voss ve Webb (1981), “Macroscopic Quantum Tunneling in 1-μm Nb Josephson Junctions”, [DOI](https://doi.org/10.1103/PhysRevLett.47.265).
4. Martinis, Devoret ve Clarke (1985), “Energy-Level Quantization in the Zero-Voltage State of a Current-Biased Josephson Junction”, [DOI](https://doi.org/10.1103/PhysRevLett.55.1543).
5. Josephson (1962), “Possible new effects in superconductive tunnelling”, [DOI](https://doi.org/10.1016/0031-9163(62)91369-0).

<a href="/downloads/topic/z-66.md" download="topic-z-66.md">Markdown olarak indir (.md)</a>
