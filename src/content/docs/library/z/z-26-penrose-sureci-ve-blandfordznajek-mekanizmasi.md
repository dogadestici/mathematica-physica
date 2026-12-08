---
title: "Penrose süreci ve Blandford–Znajek mekanizması"
description: "Penrose süreci ve Blandford–Znajek mekanizması"
contentType: topic
status: ready
topicId: "Z.26"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Penrose süreci ve Blandford–Znajek mekanizması konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.26" data-record-type="topic"></div>

## Dönmeden enerji alınabilir mi?

Dönen bir bisiklet tekerleğini frenleyerek enerji alabiliriz. Dönen bir kara delik için de dışarı aktarılabilecek bir dönme enerjisinden söz edilir; fakat mekanizma çok farklıdır. Kerr geometrisinde olay ufkunun dışında, **ergobölge** denen bölgede, sonsuza göre durağan kalmak mümkün değildir. Bu durum dışarıdan ölçülen enerjiye ilişkin ilginç bir olasılık doğurur.

Roger Penrose 1969'da ergobölgedeki bir parçalanmanın kara deliğin dönme enerjisini azaltabileceğini gösteren düşünce deneyini ortaya koydu. 1977'de Blandford ve Znajek, dönen kara deliğin manyetik alan ve plazmayla çevrili olduğu bir modelde elektromanyetik enerji akısını incelediler [1, 2]. Bunlar ilişkili ama aynı fiziksel düzenekler değildir.

![Dönen kara delikte ufuk ve ergobölgenin şematik gösterimi](/diagrams/ergosphere.svg)

Şema ölçekli bir Kerr kesiti değildir; ufuk ile onu çevreleyen bölge arasındaki kavramsal ayrımı gösterir.

## Negatif enerji nasıl mümkün olur?

Durağan bir uzayzamanda sonsuzdaki zaman ötelemelerine karşılık gelen Killing vektörü $\xi^a$ ile parçacığın korunmuş enerjisi

$$
E=-p_a\xi^a
$$

olarak tanımlanır. Ergobölge dışında uygun uzak bölgede $\xi^a$ zamansıdır. Ergobölgede ise uzaysı olabilir; bu yüzden geleceğe yönelen fiziksel parçacıkların bile sonsuza göre tanımlanan $E$ değeri negatif olabilir. Bu, parçacığın yerel gözlemcinin ölçtüğü enerjisinin mutlaka negatif olduğu anlamına gelmez.

Gelen cisim ergobölgede iki parçaya ayrılsın. Yerel dört-momentum korunuyorsa Killing enerjileri de olayda $E_{\rm in}=E_1+E_2$ sağlar. Eğer $E_1<0$ olan parça ufku geçer ve ikinci parça sonsuza kaçarsa

$$
E_2=E_{\rm in}-E_1>E_{\rm in}.
$$

Kaçan parçanın fazladan enerjisi kara deliğin kütle ve dönme enerjisindeki değişimle dengelenir. Bu basit düşünce deneyinde parçalanmanın kinematik olarak mümkün olması ve parçaların uygun dünya çizgilerini izlemesi ayrıca gereklidir.

## Blandford–Znajek: alanlarla enerji akısı

Bir kara delik çevresinde büyük ölçekli manyetik alan ve yeterli plazma varsa, dönen geometri ile alanların etkileşimi uzaklara elektromanyetik enerji ve açısal momentum taşıyan bir akı oluşturabilir [2]. Basit yavaş dönüşlü modellerde güç, uygun koşullarda yaklaşık

$$
P_{\rm BZ}\propto\Phi_{\rm BH}^2\Omega_H^2
$$

ile ölçeklenir. $\Phi_{\rm BH}$ ufuktan geçen manyetik akının uygun tanımı, $\Omega_H$ ufkun açısal hızıdır. Orantı katsayısı, akı normalizasyonu, alan geometrisi ve birim seçimine bağlıdır. Bu ifade her astrofiziksel jette tek başına kesin güç formülü değildir.

Penrose süreci parçacıkların enerji bütçesiyle anlatılırken Blandford–Znajek elektromanyetik alanlar ve plazma üzerinden çalışır. Her ikisinde de dönen uzayzamanın enerjisiyle ilişki vardır; bu, her gözlenen jetin hangi mekanizmayla beslendiğinin kesin olarak bilindiği anlamına gelmez.

## Dönme enerjisinin üst sınırını bulalım

$G=c=1$ ile $M_{\rm irr}=\sqrt{A/(16\pi)}$ azaltılamaz kütle olarak tanımlansın. Yüksüz Kerr için $M^2=M_{\rm irr}^2+J^2/(4M_{\rm irr}^2)$ bağıntısı vardır [3]. Ekstremal başlangıçta $J=M^2$ ve $A=8\pi M^2$ olduğundan $M_{\rm irr}=M/\sqrt2$ çıkar. Alanı sabit tutan ideal tersinir sınırda dönme tamamen çekilebilirse $J=0$ sonunda kütle $M_{\rm irr}$ kalır. Elde edilebilecek fark başlangıç kütlesinin yaklaşık yüzde 29'udur. Bu, ideal bir süreçler toplamı için üst sınırdır. Belirli bir parçacık bölünmesinin verimi ya da bir astrofiziksel jetin ölçülen verimi ayrı hesaplanır.

## Kaynakça

1. R. Penrose, [“Gravitational Collapse: the Role of General Relativity”](https://doi.org/10.1023/A:1016578408204), *Rivista del Nuovo Cimento* **1** (1969); bağlantı 2002 yeniden basımınadır.
2. R. D. Blandford ve R. L. Znajek, [“Electromagnetic extraction of energy from Kerr black holes”](https://doi.org/10.1093/mnras/179.3.433), *Monthly Notices of the Royal Astronomical Society* **179** (1977).
3. Christodoulou, [Reversible and Irreversible Transformations in Black-Hole Physics](https://doi.org/10.1103/PhysRevLett.25.1596) (1970).

<a href="/downloads/topic/z-26.md" download="topic-z-26.md">Markdown olarak indir (.md)</a>
