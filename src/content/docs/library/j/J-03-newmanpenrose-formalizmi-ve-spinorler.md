---
title: "Newman–Penrose formalizmi ve spinörler"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "J.03"
groupCode: "J"
prerequisites: ["C.06", "C.07"]
prerequisiteReview: mapped
relatedTopics: ["C.06", "C.07"]
scope: |
  Null tetrad, NP bazları, spin katsayıları, Weyl ve Ricci skalerleri, NP denklemleri, Bianchi gösterimi, Petrov sınıflandırması ve principal null directions, iki bileşenli spinörler, spinor metrik, Weyl spinörleri, Geroch–Held–Penrose. Teukolsky için gereken altyapı.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="J.03" data-record-type="topic"></div>

## Okuma rehberi

Uzayzamanda bir yönü anlatmak için her zaman zaman ekseni ve üç uzay ekseni seçmek zorunda değiliz. Özellikle ışığın yayılmasını incelerken iki ışık doğrultusu ve iki enine yön seçmek hesabı sadeleştirebilir. Newman–Penrose formalizmi, eğrilik ve bağlantı bileşenlerini böyle bir **null tetrad**, yani ışıksı çerçeve üzerinden düzenler.

1960’ların başında asimptotik düz uzayzamanlarda kütleçekim dalgalarının nasıl tanımlanacağı önemli bir soruydu. Ezra Newman ve Roger Penrose, 1962’de spin katsayıları ve null çerçeve kullanan bir yöntem geliştirdi [1]. Bu matematiksel dil daha sonra Roy Kerr’in dönen çözümünün incelenmesi ve Saul Teukolsky’nin pertürbasyon denklemleri gibi başka problemlerde de güçlü bir araç oldu [2, 3]. Araç ile uygulamasını ayırmak önemli: Newman–Penrose formalizmi yalnızca Kerr’e özgü değildir.

## Null tetradı kuralım

$(-,+,+,+)$ imzasında iki gerçek null vektör $l^\mu,n^\mu$ ile birbirinin karmaşık eşleniği olan $m^\mu,\bar m^\mu$ seçelim. Standart bir normalizasyon

$$
l\cdot n=-1,\qquad m\cdot\bar m=1,
$$

ve diğer bütün iç çarpımların sıfır olmasıdır. Karmaşık $m$, iki gerçek enine yönü birlikte paketler; uzayzamanın fiziksel olarak karmaşık olduğu anlamına gelmez. Bu seçimle ters metrik

$$
g^{\mu\nu}=-l^\mu n^\nu-n^\mu l^\nu
+m^\mu\bar m^\nu+\bar m^\mu m^\nu
$$

olur. Bir kaynak $(+,-,-,-)$ imzasını seçerse bütün normalizasyon ve Weyl skaler işaretleri de birlikte değişebilir. Tetradın tek bir zorunlu seçimi yoktur; uygun dönüşümlerle bileşenler değişirken geometri aynı kalır.

![İki null yön ve iki enine yönden oluşturulan Newman–Penrose çerçevesi.](/illustrations/np-null-tetrad.svg)

## Bağlantı, spin katsayıları ve eğrilik

Bir tetrad vektörünü başka bir tetrad yönünde türevlediğimizde sonuç yine tetrad bileşenleri cinsinden yazılabilir. Bu bağlantı bileşenleri belirli karmaşık birleşimlerle **spin katsayılarını** oluşturur. Örneğin belirli konvansiyonlarda $\kappa,\sigma,\rho$ sembolleri $l$ doğrultusunun sırasıyla geodezikten sapması, kayması ve genişleme/dönme bilgisiyle ilişkilidir; işaret ve karmaşık bileşenlerin tanımı seçilen kaynağa bağlıdır [1, 4]. Bunlar evrensel olarak koordinat sisteminden ve tetrad seçiminden bağımsız tek tek sayılar değildir.

Weyl tensörü $C_{\alpha\beta\gamma\delta}$ eğriliğin yerel gelgit ve radyasyon bilgisi taşıyan izsiz kısmıdır. Ondan beş karmaşık Weyl skaleri elde edilir. Örneğin seçilmiş yaygın işaret konvansiyonunda

$$
\Psi_0=-C_{\alpha\beta\gamma\delta}
 l^\alpha m^\beta l^\gamma m^\delta,\qquad
\Psi_4=-C_{\alpha\beta\gamma\delta}
 n^\alpha\bar m^\beta n^\gamma\bar m^\delta.
$$

Aradaki $\Psi_1,\Psi_2,\Psi_3$ diğer bağımsız tetrad büzülmeleridir. “Skaler” sözcüğü bu büzülmelerin koordinat altında sayı olmasıyla ilgilidir; tetradı döndürdüğümüzde tek tek $\Psi_i$ değerleri genel olarak değişir. Uygun asimptotik bölgede ve seçilen giden dalga tetradında $\Psi_4$ radyasyonla ilişkilendirilir; her tetradda aynı doğrudan yorumu yapmak doğru değildir.

## Petrov tipi ve asal null yön

Weyl tensörünün cebirsel özellikleri **Petrov sınıflandırması** ile düzenlenir. Bir **asal null yön**, Weyl tensörünün belirli cebirsel koşulunu sağlayan null doğrultudur. Tekrarlanan asal yönlerin sayısı tipe katkıda bulunur. Schwarzschild ve Kerr, uygun bölgelerde tip D’dir; asal yönlere uyarlanmış tetradda yalnızca $\Psi_2$ sıfırdan farklı seçilebilir. Schwarzschild için yaygın bir konvansiyonda $\Psi_2=-M/r^3$'tür. Bu örnek için $M$ geometrik kütle, $r$ alan yarıçapıdır; ters Riemann işareti farklı sonuç yazılmasına yol açabilir.

## Spinörler neden devreye giriyor?

Spinör, dönme ve Lorentz dönüşümlerinin uygun örtü gruplarına göre dönüşen geometrik nesnedir. İki bileşenli spinörler, null vektörleri spinörlerle ilişkilendirip Weyl tensörünü simetrik bir Weyl spinörüyle düzenlemeye yarar [4]. Bu, spinörü sıradan koordinat vektörüyle aynı nesne yapmak değildir. Newman–Penrose ve daha sonra Geroch–Held–Penrose biçimlendirmeleri, uygun tetrad dönüşümlerindeki ağırlıkları takip etmeye yardımcı olur.

2026’da Chung ve Yunes’in kara delik sönümüne ilişkin gözlemsel analizi [5], pertürbasyonların güncel araştırmalardaki rolüne örnektir. Bu makalenin Newman–Penrose’un bütün teknik ayrıntılarını sınadığını iddia etmiyoruz; kuramsal pertürbasyon ve gözlemsel kısıtlar farklı aşamalardır.

## Kaynakça

1. Newman, E. ve Penrose, R. (1962), [An Approach to Gravitational Radiation by a Method of Spin Coefficients](https://doi.org/10.1063/1.1724257).
2. Kerr, R. P. (1963), [Gravitational Field of a Spinning Mass](https://doi.org/10.1103/PhysRevLett.11.237).
3. Teukolsky, S. A. (1973), [Perturbations of a rotating black hole](https://doi.org/10.1086/152444).
4. Newman, E. ve Penrose, R., [Spin-coefficient formalism](https://www.scholarpedia.org/article/Newman-Penrose_formalism).
5. Chung, A. K.-W. ve Yunes, N. (2026), [Black hole ringdown spectroscopy of curvature-coupled scalar and pseudoscalar fields](https://arxiv.org/abs/2506.14695).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [C.06 — Diferansiyel formlar ve Cartan formalizmi](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/)
- [C.07 — Lie grupları ve Lie cebirleri](/library/c/c-07-lie-gruplari-ve-lie-cebirleri/)

<a href="/downloads/topic/j-03.md" download="topic-j-03.md">Markdown olarak indir (.md)</a>
