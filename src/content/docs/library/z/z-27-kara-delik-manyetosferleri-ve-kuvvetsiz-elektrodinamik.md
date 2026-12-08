---
title: "Kara delik manyetosferleri ve kuvvetsiz elektrodinamik"
description: "Kara delik manyetosferleri ve kuvvetsiz elektrodinamik"
contentType: topic
status: ready
topicId: "Z.27"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kara delik manyetosferleri ve kuvvetsiz elektrodinamik konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.27" data-record-type="topic"></div>

## Kara deliğin çevresi gerçekten boş mu?

Kerr çözümünü anlatırken kara deliğin dış bölgesini vakum kabul ettik. Gerçek astrofiziksel çevrede ise yığılma akışı, manyetik alan ve yüklü parçacıklar bulunabilir. Özellikle kutup bölgelerinde elektromanyetik alanın enerji yoğunluğu plazmanın kütle enerjisinden çok büyükse, hareketi yaklaşık olarak alanların belirlediği bir rejim ortaya çıkar. Bu yaklaşım **kuvvetsiz elektrodinamik** olarak bilinir [1].

Pulsar manyetosferlerini anlamak için geliştirilen plazma düşünceleri, dönen kara deliklere de uyarlandı. Blandford ve Znajek 1977'de kara delik çevresindeki manyetik alanların enerji ve açısal momentum taşıyabileceğini gösteren bir model geliştirdiler. Daha sonraki analitik ve sayısal çalışmalar bu manyetosferlerin yapısını ve sınır koşullarını inceledi [1, 2].

## “Kuvvetsiz” ne demek?

Elektromanyetik alan tensörü $F_{\mu\nu}$, dört akım $J^\nu$ olsun. Kuvvetsiz yaklaşımın temel koşulu

$$
F_{\mu\nu}J^\nu=0
$$

şeklindedir. Bu, elektromanyetik kuvvetin yük ve akım üzerindeki **net yerel yoğunluğunun** ihmal edildiğini ifade eder. Ne alan sıfırdır ne de akımın sıfır olması zorunludur. Daha genel madde ve alan bütçesinde plazmanın eylemsizliği ve basıncı bu limitte küçük kabul edilir.

Bir yerel eylemsiz çerçevede yük yoğunluğu $\rho_e$, elektrik ve manyetik alanlar $\mathbf E,\mathbf B$ ise uzaysal kuvvet dengesi

$$
\rho_e\mathbf E+\mathbf J\times\mathbf B=0
$$

biçimindedir; burada elektromanyetik birimler $c=1$ olacak biçimde seçilmiştir. Zamansal bileşen $\mathbf J\cdot\mathbf E=0$ koşulunu verir. İşaret ve $c$ çarpanları birim ve alan tensörü konvansiyonuna göre değişir.

## Alan için iki önemli koşul

İdeal kuvvetsiz çözüm sınıfında sık kullanılan koşullar

$$
\mathbf E\cdot\mathbf B=0,\qquad B^2-E^2>0
$$

şeklindedir. Birincisi alanın uygun anlamda dejenere olmasını, ikincisi manyetik baskınlığı belirtir. Bu çerçevede yerel olarak elektrik alanın sıfır olduğu uygun bir gözlemci bulunabilir. Eşitlik veya manyetik baskınlığın bozulduğu bölgelerde, örneğin bazı akım tabakalarında, ideal kuvvetsiz model tek başına yeterli olmayabilir.

Maxwell denklemleri de sürer: $\nabla_\mu F^{\mu\nu}$ akımla ilişkilidir ve $\nabla_{[\alpha}F_{\beta\gamma]}=0$ alanın homojen denklemidir. Birim sistemine göre ilk denklemde $4\pi$ gibi katsayılar bulunabilir. Kuvvetsiz koşul, Maxwell denklemlerinin yerine değil, onlarla birlikte kullanılır [1].

## Işık yüzeyi ve jetler

Durağan eksen simetrili modellerde manyetik akı yüzeyleri ve alan çizgilerinin açısal hızı gibi değişkenler tanımlanabilir. **Işık yüzeyleri**, seçilen eş-dönme yapısının nedensel karakter değiştirdiği yerlerle ilişkilidir; genel olarak kara deliğin olay ufkuyla aynı yüzey değildir. Alanın bu yüzeylerden düzgün geçmesi çözümün belirlenmesinde önem taşır.

FFE, elektromanyetik baskın bölgeler için güçlü bir yaklaşık araçtır. Yoğun akresyon diski, plazma ısınması, parçacık ivmelenmesi veya dirençli yeniden bağlanma için GRMHD, kinetik modeller veya ek fizik gerekebilir. Bu farklı yaklaşımların karşılaştırılması gözlenen jetin kaynağını anlamak için önemlidir.

## Işık yüzeyini düz uzayda görelim

Düz uzayın silindirik koordinatlarında $c=1$ ve $\chi=\partial_t+\Omega_F\partial_\phi$ olsun. $\Omega_F$ bir manyetik akı yüzeyinin açısal hızıdır. $g(\chi,\chi)=-1+\Omega_F^2 R^2$ olduğundan $\chi$ doğrultusu $R=1/|\Omega_F|$ silindirinde null olur. Kerr'de bu denkleme $2\Omega_F g_{t\phi}$ katkısı da girer ve ışık yüzeyleri geometrinin dönmesine duyarlı olur. Bu yüzeylerin yerini bulmak ile olay ufkunun yerini bulmak farklı denklemler gerektirir. Komissarov 2004'te bu ayrımın plazmayla dolu kara delik manyetosferlerinin sayısal çözümlerinde neden önemli olduğunu inceledi [3].

## Kaynakça

1. S. E. Gralla ve T. Jacobson, [“Spacetime approach to force-free magnetospheres”](https://arxiv.org/abs/1401.6159), *Monthly Notices of the Royal Astronomical Society* **445** (2014).
2. R. D. Blandford ve R. L. Znajek, [“Electromagnetic extraction of energy from Kerr black holes”](https://doi.org/10.1093/mnras/179.3.433), *Monthly Notices of the Royal Astronomical Society* **179** (1977).
3. Komissarov, [Electrodynamics of black hole magnetospheres](https://arxiv.org/abs/astro-ph/0402403) (2004).

<a href="/downloads/topic/z-27.md" download="topic-z-27.md">Markdown olarak indir (.md)</a>
