---
title: "Nedensel kümeler ve nedensel dinamik üçgenlemeler"
description: "Nedensel kümeler ve nedensel dinamik üçgenlemeler"
contentType: topic
status: ready
topicId: "Z.46"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Nedensel kümeler ve nedensel dinamik üçgenlemeler konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.46" data-record-type="topic"></div>

## Uzayzamanı küçük parçalardan kurabilir miyiz?

Bir haritada iki olay arasındaki ilişkiyi tarif ederken önce hangisinin diğerini etkileyebileceğini soralım. Işık hızından hızlı sinyal yoksa bir olay ancak gelecekteki belirli olayları etkileyebilir. Genel görelilikte bu nedensel sıralama ve hacim bilgisi, uygun koşullarda geometrinin önemli bölümünü belirler. Acaba en küçük ölçekte sürekli bir manifold yerine, bu tür ilişkilerden oluşan ayrık bir yapı temel alınabilir mi?

Bu soruya farklı cevaplar veren iki programı inceleyeceğiz: **nedensel kümeler** ve **nedensel dinamik üçgenlemeler** (CDT). İkisinin adında nedensellik geçer ve ikisi de ayrık yapılardan yararlanır; temel nesneleri ve topladıkları geometriler farklıdır. Birini diğerinin özel adı gibi kullanmamak gerekir.

## Nedensel küme: önce sıralama

Nedensel küme, elemanları olaylara karşılık gelecek biçimde düşünülen bir küme $C$ ve üzerinde bir kısmi sıralama ilişkisinden oluşur. $x\prec y$ ifadesi, $x$ olayının $y$ olayından nedensel olarak önce olduğunu belirtir. İlişki geçişlidir: $x\prec y$ ve $y\prec z$ ise $x\prec z$. Ayrıca iki sıralı olay arasında kalan elemanların sayısı sonludur; buna **yerel sonluluk** denir [1].

Somut bir örnekte $a\prec b$, $a\prec c$, $b\prec d$ ve $c\prec d$ olsun. Geçişlilik $a\prec d$ sonucunu verir. Buna karşılık $b$ ile $c$ arasında bir sıralama kurmadık: Bu yapı tek başına birinin ötekinden önce geldiğini söylemez. İlişki çizgisinin kâğıt üzerindeki uzunluğu fiziksel mesafe değildir.

![Dört olaylı örnek nedensel kümede sıralama ilişkileri](/diagrams/nedensel-kume.svg)

Şekilde çizgiler, arada başka bir eleman bulunmayan doğrudan ilişkileri gösterir; $a\prec d$ ilişkisi geçişlilikle çıkar.

Sürekli bir uzayzamandan örnekleme yaparken hacmi $V$ olan bölgedeki eleman sayısı $N$ için, uygun Poisson örneklemesinde $\mathbb E[N]=\rho V$ alınır; $\rho$ birim hacimdeki ortalama eleman sayısıdır. Böylece sıralama nedenselliği, sayma ise hacmi temsil etmeye aday olur. Bu işlem her rastgele kısmi sıralamanın düzgün bir uzayzamanı yaklaşık verdiği anlamına gelmez: Hangi kümelerin uygun süreklilik limitine sahip olduğu önemli bir sorudur [1, 2].

## CDT: nedensel geometrileri toplamak

CDT'de başlangıç nesnesi soyut bir sıralama kümesi değil, belirli kurallarla birleştirilmiş Lorentzian basit geometrik yapı taşlarıdır. Bir üçgen düzlemde nasıl bir yapı taşıysa, daha yüksek boyutlarda **simpleks** onun genellemesidir. Süreçte izin verilen yapıştırmalar belirli bir nedensel zaman dilimlemesini korur [3].

Kuantum genliği fikrini şematik olarak

$$
Z\sim\sum_{T}\frac{1}{C_T}\,e^{iS[T]/\hbar}
$$

şeklinde yazabiliriz. $T$ izin verilen üçgenlemeyi, $S[T]$ ona karşılık gelen ayrık eylemi, $C_T$ ise simetriler için uygun ağırlığı gösterir. Bu ifade simülasyonun bütün teknik ayrıntıları değildir; uygun dönüşüm ve düzenleme sonrasında hesaplamaların nasıl tanımlandığı modele bağlıdır.

Ambjørn, Jurkiewicz ve Loll 2004'te belirli CDT modellerinin sayısal incelemesinde büyük ölçekte dört boyutlu geometriyle uyumlu davranışa ilişkin kanıt bildirdi [3]. Simülasyonda kullanılan parametreler, sonlu boyut ve süreklilik limiti önemlidir. Bu sonuç gözlenen evrenin bütün ayrıntılarının ilk ilkelerden türetildiği anlamına gelmez.

## İki yaklaşımın ortak sınaması

Her iki program da büyük ölçekte düzgün uzayzamanı, genel göreliliğin yaklaşık denklemlerini ve bilinen madde fiziğini nasıl geri verdiğini göstermek zorundadır. Ayrık bir yapı yazmak yeterli değildir: Uygun dinamik, süreklilik limiti ve gözlemle karşılaştırılabilecek sonuçlar gerekir. Nedensel kümedeki olay sayısıyla CDT'deki simpleks sayısını da fiziksel olarak aynı nicelik varsaymadan önce kullanılan tanımları incelemeliyiz.

## Kaynakça

1. L. Bombelli, J. Lee, D. Meyer ve R. D. Sorkin, [“Space-Time as a Causal Set”](https://doi.org/10.1103/PhysRevLett.59.521), *Physical Review Letters* **59** (1987).
2. F. Dowker, [“Causal sets and the deep structure of spacetime”](https://arxiv.org/abs/gr-qc/0508109) (2005).
3. J. Ambjørn, J. Jurkiewicz ve R. Loll, [“Emergence of a 4D World from Causal Quantum Gravity”](https://arxiv.org/abs/hep-th/0404156), *Physical Review Letters* **93** (2004).
4. J. Ambjørn, J. Jurkiewicz ve R. Loll, [“Reconstructing the Universe”](https://arxiv.org/abs/hep-th/0505154), *Physical Review D* **72** (2005).

<a href="/downloads/topic/z-46.md" download="topic-z-46.md">Markdown olarak indir (.md)</a>
