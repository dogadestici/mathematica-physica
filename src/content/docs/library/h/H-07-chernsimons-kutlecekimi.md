---
title: "Chern–Simons kütleçekimi"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.07"
groupCode: "H"
prerequisites: ["C.06", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["C.06", "D.03"]
scope: |
  Chern ve Simons, karakteristik sınıflar, gauge bağlantı ve eğrilik formları, Pontryagin yoğunluğu, Chern–Simons formlarının exterior calculus ile türetilmesi, 2+1 Einstein kütleçekimi ve yerel serbestlik derecesi, BTZ, 3D Einstein teorisinin Chern–Simons gauge formülasyonu, gravitational CS terimi, Cotton tensörü, Topologically Massive Gravity (TMG), parite ihlali, chiral gravity, 4D modifiye CS (dinamik/dinamik olmayan), dönen çözümler, korunmuş yükler, pertürbasyonlar, fiziksel geçerlilik. Bunları aynı teori olarak sunma. Gerekiyorsa H.07a–c şeklinde böl.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.07" data-record-type="topic"></div>

## Okuma rehberi

Aynaya baktığımızda sağ ile sol yer değiştirir. Fizik denklemleri böyle bir **parite dönüşümünde** aynı kalmak zorunda mıdır? Chern–Simons terimleri bazı kuramlarda iki yönelimi farklı ele almamıza izin verir. Ancak bu ad altında üç farklı yapı sık sık karışır: üç boyutlu Einstein kütleçekiminin bir ayar kuramı olarak yazılması, üç boyutlu kütleçekim Chern–Simons terimi ve dört boyutlu bir skalerin Pontryagin yoğunluğuna bağlanması. Önce bu ayrımı kuralım.

Üç boyutta genel göreliliğin yerel yayılan graviton modu olmaması ilk bakışta şaşırtıcıdır. Peki kurama farklı bir geometrik terim eklersek yerel bir kütleli mod elde edebilir miyiz? Deser, Jackiw ve Templeton 1982’de topolojik kütleli kuramları araştırırken bu soruyla karşılaştı [2].

Bu öyküden önce Chern ve Simons 1974’te karakteristik sınıflarla ilgili diferansiyel formları sistematik biçimde ele almıştı [1]. Sonraki araştırmalarda “Chern–Simons” adı, üç boyutlu Einstein kütleçekiminin ayar kuramı olarak yazılışında, üç boyutlu topolojik kütleli kütleçekimde ve dört boyutlu skaler–Pontryagin bağlaşımında farklı anlamlarda kullanıldı. Aynı adı gördüğümüzde aynı eylemi varsaymamak için önce bunların yapılarını ayıracağız.

## Bir diferansiyel formdan başlayalım

$A$ bir matris-değerli bağlantı bir-formu, $F=dA+A\wedge A$ onun eğrilik iki-formu olsun; $d$ dış türev, $\wedge$ kama çarpımı, $\operatorname{Tr}$ matris izidir. Üç-form

$$
Q_3(A)=\operatorname{Tr}\left(A\wedge dA+\frac23 A\wedge A\wedge A\right)
$$

şeklinde tanımlanır. Dış türev, dereceli çarpım kuralı ve izin çevrimsel özelliği kullanıldığında

$$
dQ_3(A)=\operatorname{Tr}(F\wedge F)
$$

elde edilir. Sağdaki dört-form yerel bir Pontryagin yoğunluğudur; küresel normalizasyonlar, demet ve sınır koşulları ayrıca belirtilmelidir. Bu özdeşlik yerel bir ifadedir: $Q_3$'ün kendisi genel olarak ayar dönüşümünde aynen değişmeden kalmaz.

## Üç boyutta Einstein ve BTZ

İki uzay, bir zaman boyutunda vakum Einstein kütleçekimi yerel yayılan graviton kipi taşımaz. Bu «hiç fizik yoktur» demek değildir: sınır serbestlikleri, küresel özdeşleştirmeler ve kara delikler bulunabilir. Nitekim Bañados, Teitelboim ve Zanelli 1992’de negatif kozmolojik sabitli üç boyutlu kara delik çözümünü buldu [4]. **BTZ** bu araştırmacıların soyadlarının baş harfleridir. Ayar kuramı formülasyonu ile BTZ’nin küresel özellikleri arasındaki ilişki, yerel ve küresel ayrımını gösterir.

## Topolojik kütleli kütleçekim

Üç boyutta Einstein–Hilbert eylemine kütleçekim Chern–Simons terimi eklenirse elde edilen topolojik kütleli kütleçekimde (TMG), yaygın bir işaret seçimiyle,

$$
G_{\mu\nu}+\Lambda g_{\mu\nu}+\frac1\mu C_{\mu\nu}=0
$$

olur. $\mu$ kütle boyutlu bağlaşım, $C_{\mu\nu}$ Cotton tensörüdür. Bir yönelim seçerek $\epsilon_\mu{}^{\alpha\beta}$ hacim tensörüyle

$$
C_{\mu\nu}=\epsilon_\mu{}^{\alpha\beta}\nabla_\alpha
\left(R_{\beta\nu}-\frac14 g_{\beta\nu}R\right)
$$

şeklinde yazılabilir; yönelim ve işaret konvansiyonları kaynaklarda değişir. Cotton tensörü metrikte üçüncü türevler içerir. Bu modelin uygun genel koşullarda bir yerel kütleli spin-2 kipi vardır ve terim pariteyi bozar. BTZ yerel olarak sabit eğrilikli olduğundan Cotton tensörü sıfırdır; uygun $\Lambda$ ile TMG denklemini de sağlar. Bu, bütün pertürbasyonlarının kararlı olduğunu söylemez.

## Dört boyutta başka bir kuram

Dört boyutlu dinamik Chern–Simons kütleçekiminde bir pseudoskaler $\vartheta$ alanı, Riemann eğriliğinden kurulan $\,{}^\ast RR={}^\ast R^{\mu}{}_{\nu}{}^{\rho\sigma}R^{\nu}{}_{\mu\rho\sigma}$ Pontryagin skalerine bağlanır [5]. Yıldız, bir indis çifti üzerinde hacim tensörüyle alınan Hodge dualini belirtir. $\vartheta$ için kinetik terim eklenip alan varyasyona katılırsa dinamik model; dışarıdan verilirse dinamik olmayan model elde edilir. Bunlar yukarıdaki 3B TMG ile özdeş değildir.

Küresel simetrik Schwarzschild arka planında Pontryagin yoğunluğu sıfırdır; dönen geometrilerde genellikle sıfır olmaz. Yine de belirli bir dönen çözümü bulmak için tam alan denklemleri ve seçilen yaklaşım çözülmelidir. 2026’da Chung ve Yunes [6], eğriliğe bağlı pseudoskaler alanları kara delik birleşme verilerinin sönüm evresinde sınadı; sonuç incelenen modeller için üst sınırlardır, parite ihlalinin gözlendiği iddiası değildir.

## Kaynakça

1. Chern, S.-S. ve Simons, J. (1974), [Characteristic Forms and Geometric Invariants](https://doi.org/10.2307/1971013).
2. Deser, S., Jackiw, R. ve Templeton, S. (1982), [Topologically Massive Gauge Theories](https://doi.org/10.1016/0003-4916(82)90164-6).
3. Witten, E. (1988), [2+1 Dimensional Gravity as an Exactly Soluble System](https://doi.org/10.1016/0550-3213(88)90143-5).
4. Bañados, M., Teitelboim, C. ve Zanelli, J. (1992), [The Black Hole in Three-Dimensional Space Time](https://arxiv.org/abs/hep-th/9204099).
5. Alexander, S. ve Yunes, N. (2009), [Chern–Simons Modified General Relativity](https://arxiv.org/abs/0907.2562).
6. Chung, A. K.-W. ve Yunes, N. (2026), [Black hole ringdown spectroscopy of curvature-coupled scalar and pseudoscalar fields](https://arxiv.org/abs/2506.14695).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [C.06 — Diferansiyel formlar ve Cartan formalizmi](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/)
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/h-07.md" download="topic-h-07.md">Markdown olarak indir (.md)</a>
