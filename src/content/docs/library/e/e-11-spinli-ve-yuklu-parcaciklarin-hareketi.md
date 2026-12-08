---
title: "Spinli ve yüklü parçacıkların hareketi"
description: "Lorentz kuvveti ile Mathisson–Papapetrou–Dixon denklemlerini ayır; kutup-dipol yaklaşımı, spin tamamlayıcı koşulları ve test-cisim sınırını açıkla."
contentType: topic
status: ready
topicId: "E.11"
groupCode: "E"
prerequisites: ["E.04", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["E.04", "C.04"]
scope: |
  Lorentz kuvveti ile Mathisson–Papapetrou–Dixon denklemlerini ayır; kutup-dipol yaklaşımı, spin tamamlayıcı koşulları ve test-cisim sınırını açıkla.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="E.11" data-record-type="topic"></div>

## Bir parçacık ne zaman yalnızca bir nokta değildir?

Kerr geodeziklerini incelerken parçacığın kütlesi dışında yapısını ihmal ettik. Küçük bir cismin iç açısal momentumu, yani **spini** varsa eğrilikle etkileşebilir; elektrik yükü varsa elektromanyetik alan da hareketini değiştirir. Bunlar iki ayrı etkidir. Spinli bir cismi tek bir dünya çizgisine indirgemek, o çizginin cismin hangi merkezini temsil ettiğini seçmemizi de gerektirir.

Mathisson 1930'larda geniş cisimlerin göreli hareketini inceledi; Papapetrou 1951'de enerji-momentum dağılımının çokkutup açılımından hareket denklemlerini geliştirdi. Dixon sonraki çalışmalarda sistematik çokkutup çerçevesini genişletti [1, 2]. Bunlar noktasal geodezik yaklaşımın hangi koşullarda düzeltileceğini anlamak için doğdu.

## İşaret ve yaklaşım

$G=c=1$, metrik imzası $(-,+,+,+)$ ve eğrilik işareti [2]'deki konvansiyonla çalışalım. $u^\mu=dz^\mu/d\tau$ seçilen temsil dünya çizgisinin dört hızı, $p^\mu$ dört momentum ve $S^{\mu\nu}=-S^{\nu\mu}$ spin tensörüdür. **Kutup-dipol yaklaşımı** kütle tek kutbu ve spin dipolünü tutar; daha yüksek çokkutupları ihmal eder. Cismin boyutu dış alanın değişim ölçeğinden küçük olmalı, kendi alanının geri etkisi ihmal edilebilmelidir.

Yüksüz durumdaki Mathisson–Papapetrou–Dixon denklemleri

$$
\frac{Dp^\mu}{d\tau}=-\frac12R^\mu{}_{\nu\alpha\beta}u^\nu S^{\alpha\beta},\qquad
\frac{DS^{\mu\nu}}{d\tau}=p^\mu u^\nu-p^\nu u^\mu.
$$

Sağdaki ilk terim **spin–eğrilik kuvveti**dir. $D/d\tau=u^\mu\nabla_\mu$ dünya çizgisi boyunca kovaryant türevdir. Genel durumda $p^\mu$ ile $u^\mu$ paralel olmak zorunda değildir; spin hareketini bir vektörün basitçe geodezik boyunca taşınmasına indirgemek bu yüzden her zaman doğru değildir.

## Merkez seçimi ve sınır kontrolü

Denklemleri tamamlamak için ek bir **spin tamamlayıcı koşulu** seçilir. Tulczyjew–Dixon seçimi $p_\mu S^{\mu\nu}=0$, Mathisson–Pirani seçimi ise $u_\mu S^{\mu\nu}=0$'dır. Bunlar farklı temsil çizgileri ve teknik özelliklerle ilişkilidir; birbirine hiçbir açıklama olmadan dönüşen aynı başlangıç verisi gibi kullanılmaz [2].

$S^{\mu\nu}=0$ limitinde spin denklemi $p^\mu u^\nu-p^\nu u^\mu=0$ verir: momentum hızla paraleldir. Serbest büyük kütleli cisim için $p^\mu=mu^\mu$ ve sabit $m$ alındığında ilk denklem $u^\nu\nabla_\nu u^\mu=0$ olur. Böylece geodezik denklemini geri bulduk.

## Elektrik yükü eklendiğinde

Yapısız, spinsiz bir deneme yükü $q$ için elektromanyetik alan tensörü $F^{\mu\nu}$ ile

$$
m\frac{Du^\mu}{d\tau}=qF^\mu{}_{\nu}u^\nu.
$$

Antisimetriden $u_\mu F^{\mu}{}_{\nu}u^\nu=0$ çıkar; Lorentz kuvveti dört hıza diktir ve normalize edilmiş hızın normunu korur. Spinli ve yüklü geniş bir cisimde bu terime ek olarak elektromanyetik dipol kuvvetleri ve torkları oluşabilir; sadece $qFu$ eklemek bütün olası modeli tarif etmez. Hangi manyetik momentin ve tamamlayıcı koşulun kullanıldığı belirtilmelidir.

## Kaynakça

1. A. Papapetrou, [“Spinning Test-Particles in General Relativity”](https://doi.org/10.1098/rspa.1951.0200), *Proceedings of the Royal Society A* **209** (1951).
2. O. Semerák, [“Spinning test particles in a Kerr field”](https://doi.org/10.1046/j.1365-8711.1999.02754.x), *Monthly Notices of the Royal Astronomical Society* (1999); MPD denklemleri ve merkez seçimi için [ayrıntılı türetim](https://arxiv.org/abs/0706.0928).

<a href="/downloads/topic/e-11.md" download="topic-e-11.md">Markdown olarak indir (.md)</a>
