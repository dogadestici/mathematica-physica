---
title: "Döngü kuantum kütleçekimi"
description: "Döngü kuantum kütleçekimi"
contentType: topic
status: ready
topicId: "Z.44"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Döngü kuantum kütleçekimi konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.44" data-record-type="topic"></div>

## Bir geometriyi kuantumlaştırmak ne demek?

Bir elektronun konumunu ölçmeden önce ona tek ve kesin bir konum atamak zorunda değiliz. Peki ölçtüğümüz uzaklıkları ve alanları belirleyen geometrinin kendisi de kuantum özellikleri taşıyorsa ne yapacağız? Genel görelilikte geometri, üzerinde fizik yapılan sabit bir sahne değil, fiziksel bir alanın kendisidir. Döngü kuantum kütleçekimi bu alanı, önceden seçilmiş sabit bir uzay geometrisine küçük dalgalanmalar ekleyerek başlamak zorunda kalmadan kuantumlaştırmayı amaçlar.

Bu yaklaşımın hikâyesinde bir değişken seçimi önemli rol oynar. Abhay Ashtekar 1980'lerde genel göreliliğin kanonik denklemlerini bağlantı değişkenleriyle yeniden yazdı. Bunun ardından Carlo Rovelli ve Lee Smolin, 1990 tarihli çalışmalarında bağlantının kapalı yollar boyunca taşıdığı bilgiye dayanan bir temsil geliştirdiler [1, 2]. Daha sonra spin ağları ve geometrik işlemciler, yaklaşımın durumlarını ve alan spektrumunu ifade etmenin güçlü araçları oldu. Bu, tamamlanmış ve deneyle doğrulanmış bir kuantum kütleçekim kuramının keşfi değil; hâlâ geliştirilen bir araştırma programıdır.

## Bağlantı, holonomi ve spin ağı

Bir vektörü eğri bir yüzey üzerinde bir yol boyunca paralel taşıdığımızı düşünelim. Başladığı noktaya döndüğünde yönü değişebilir. **Holonomi**, bağlantının bir yol boyunca taşıma etkisini özetleyen matematiksel nesnedir. Kuantum kuramında tek tek noktalardaki bağlantı değerlerinden ziyade yollar boyunca holonomilerle çalışılır [1].

Bir **spin ağı**, kenarları birbirine düğümlerle bağlanan bir çizge ve bu çizgenin üzerine konan cebirsel etiketlerden oluşur. Basit anlatımda kenarlar $j=0,\tfrac12,1,\ldots$ ile gösterilen SU(2) spinleriyle; düğümler ise kenarlardaki gösterimleri uyumlu biçimde birleştiren *intertwiner* adı verilen yapılarla etiketlenir. Spin burada doğrudan dönen küçük bir top değildir: SU(2) gösteriminin etiketidir. Çizimin kâğıt üzerindeki uzunlukları da fiziksel mesafeler olarak okunmamalıdır.

## Yüzey alanı nasıl hesaplanır?

$\ell_{\rm P}=\sqrt{G\hbar/c^3}$ Planck uzunluğu ve $\gamma$ pozitif Barbero–Immirzi parametresi olsun. Kenarların yüzeyi genel konumda, enine kestiği basit durumda alan operatörünün özdeğerleri şu biçimi alır [1, 3]:

$$
A(S)=8\pi\gamma\ell_{\rm P}^{2}\sum_{p}\sqrt{j_p(j_p+1)}.
$$

Toplam, $S$ yüzeyini delen $p$ noktaları üzerinden alınır; $j_p$ ilgili kenarın spin etiketidir. Yüzeyi yalnızca $j=\tfrac12$ etiketli bir kenar delerse örnek katkı $4\pi\sqrt3\,\gamma\ell_{\rm P}^2$ olur. Farklı kesişim ve köşe durumlarında formülün uygulanması daha dikkatli yapılır. Bu bir **özdeğerdir**: Genel bir kuantum durumu birçok alan özdurumunun üst üste binmesi olabilir.

Buradaki ayrıklık, bir cetvelle uzayın her doğrultuda düzenli bir ızgaraya bölündüğünü ya da sürenin de aynı biçimde kuantumlandığını kendiliğinden göstermez. Ayrıca kinematik alanda bulunan bir operatörün spektrumuyla bütün kısıtları çözülmüş kuramdaki ölçülebilir bir niceliğin spektrumu arasındaki ilişki dikkatle kurulmalıdır.

## Dinamik ve açık sorular

Genel göreliliğin kanonik biçiminde yalnız başlangıç verilerini sıralamayız; Gauss, uzaysal difeomorfizm ve Hamiltonyen kısıtlarını da sağlamamız gerekir. İlki iç dönüşümlerle, ikincisi uzaysal koordinat değişimleriyle, sonuncusu ise zaman evriminin kurulumuyla ilişkilidir. Kısıtların kuantum düzeyinde tutarlı uygulanması ve büyük ölçeklerde Einstein geometrisinin nasıl ortaya çıktığı temel araştırma sorularıdır [1].

**Spin köpükleri**, spin ağları arasındaki geçiş genliklerini inceleyen yaklaşımlardan biridir. Kara delik ufku için durum sayımı ve erken evrene uygulamalar da araştırılır; ancak özel modellerdeki başarıyı tüm dinamik problemlerin çözümüyle eşitlememek gerekir. Planck ölçeğindeki ayrık spektrum henüz doğrudan gözlenmiş değildir.

## Kaynakça

1. A. Ashtekar ve J. Lewandowski, [“Background Independent Quantum Gravity: A Status Report”](https://arxiv.org/abs/gr-qc/0404018), *Classical and Quantum Gravity* **21** (2004).
2. C. Rovelli ve L. Smolin, [“Loop Space Representation of Quantum General Relativity”](https://www.cpt.univ-mrs.fr/~rovelli/rovelli1990-3.pdf), *Nuclear Physics B* **331** (1990).
3. C. Rovelli ve P. Upadhya, [“Loop quantum gravity and quanta of space: a primer”](https://arxiv.org/abs/gr-qc/9806079) (1998).
4. C. Rovelli ve L. Smolin, [“Discreteness of area and volume in quantum gravity”](https://arxiv.org/abs/gr-qc/9411005), *Nuclear Physics B* **442** (1995).

<a href="/downloads/topic/z-44.md" download="topic-z-44.md">Markdown olarak indir (.md)</a>
