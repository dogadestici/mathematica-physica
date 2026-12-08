---
title: "İleri geometrik yapılar ve matematiksel fiziğin diğer yönleri"
description: "Tarihsel bağlam, açıklamalı örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "K.07"
groupCode: "K"
prerequisites: ["C.07"]
prerequisiteReview: mapped
relatedTopics: ["C.07"]
scope: |
  Kähler/kompleks/hyperkähler geometri, twistor teorisi, özel holonomi, geometrik kuantizasyon, supersymmetry, supergravity, BPS, Killing spinors, higher-spin, topolojik alan teorisi, kalibre geometriler, gauge/gravity, geometrik analiz. Bu dosya genişleme haritası olarak tasarlanır, gerekirse bağımsız bölümlere ayrılır.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="K.07" data-record-type="topic"></div>

## Okuma rehberi

Karmaşık sayılar, uzayların eğriliği ve kuantum durumları neden aynı fizik makalesinde karşımıza çıkar? Bazen bir fizik problemini çözmenin yolu, alıştığımız koordinatların arkasında daha güçlü bir geometrik yapı bulunduğunu fark etmektir. Bu bölüm bütün ileri matematiği tek seferde öğretmeye çalışmayacak; birkaç yapının ne tür sorulara yanıt verdiğini gösteren bir harita kuracak.

19. yüzyılda Bernhard Riemann, karmaşık fonksiyonlarla geometrik yüzeyler arasındaki ilişkileri inceledi. Daha sonra Erich Kähler’in çalışmaları, karmaşık yapı ile metrik ve simplektik yapının bir araya geldiği geometrilerin sistematik gelişiminde önemli yer tuttu. 20. yüzyılda Roger Penrose, uzayzamandaki ışık ışınlarını ve alan denklemlerini başka bir geometrik uzay üzerinden ele alan **twistor** yaklaşımını önerdi [1]. Bu tarih tek bir keşfin düz bir çizgide bütün alanları doğurması değildir: Farklı problemler, farklı geometri dillerini bir araya getirmiştir.

## Karmaşık ve Kähler yapıyı somutlaştıralım

$\mathbb R^2$ düzlemindeki $(x,y)$ koordinatlarını $z=x+iy$ olarak birleştirelim. Vektörlere etki eden $J$ işlemini

$$
J(\partial_x)=\partial_y,\qquad J(\partial_y)=-\partial_x
$$

ile tanımlarsak $J^2=-I$ olur. Bu, bir **karmaşık yapı** örneğidir: Aynı düzlemi karmaşık doğrultularla anlatmamızı sağlar. Öklid metriği $g=dx^2+dy^2$ ile $\omega=dx\wedge dy$ iki-formu birbirine $\omega(u,v)=g(Ju,v)$ bağıntısıyla bağlıdır. $d\omega=0$ olduğundan bu basit örnek Kähler geometrisinin yerel modelidir.

Genel bir Kähler manifoldunda karmaşık yapı, uyumlu Riemann metriği ve kapalı iki-form birlikte bulunur [2]. Üç ayrı yapının her birini keyfî seçmek yeterli değildir; aralarındaki uyumluluk koşulları önemlidir. **Hyperkähler** geometri ise uygun koşulları sağlayan üç karmaşık yapı içerir. Her Kähler manifoldunun hyperkähler olduğu sonucu çıkmaz.

![Karmaşık yapı, metrik ve iki-formun Kähler geometrisindeki ilişkisi.](/illustrations/kahler-yapisi.svg)

## Yönleri değil, ışınları incelemek

Penrose’un 1967’de önerdiği twistor programında temel fikirlerden biri, bazı uzayzaman ve alan problemlerini ışık ışınlarıyla yakından ilişkili karmaşık geometrik nesneler üzerinden yeniden yazmaktır [1]. Uygun düz uzay örneklerinde belirli alan denklemleri twistor uzayındaki geometrik verilerle ilişkilendirilebilir. Bu, her eğri uzayzamanda her denklemin otomatik olarak aynı biçimde çözüldüğü anlamına gelmez; gerçeklik koşulları ve uzayzamanın yapısı önemlidir.

Bir başka köprü **geometrik kuantizasyon**dur: Klasik faz uzayının simplektik yapısından kuantum durumları ve operatörleri kurmaya çalışır. Ancak bunu uygularken demet, polarizasyon ve uygun bütünlük koşulları gibi ek seçimler gerekir [3]. Bu yöntem “her klasik sistemi tek ve tartışmasız biçimde kuantumlaştıran düğme” değildir.

## Süpersimetri ve geometrik yapılar

**Süpersimetri**, uygun kuramlarda bozonik ve fermiyonik dereceleri ilişkilendiren dönüşümlere verilen addır. Yerel süpersimetriyi kütleçekimle birleştiren kuramlar **süpergravity** ailesini oluşturur. Bazı özel çözümlerde spinörlerin sağladığı denklemler enerji sınırlarıyla ve BPS koşullarıyla ilişkilidir. Bu yapılar güçlü matematiksel araçlar sunar; belirli bir süpersimetrik parçacığın doğada gözlendiği iddiası bundan ayrı bir deneysel sorudur.

**Holonomi**, bir vektörü kapalı yollar boyunca paralel taşıdığımızda elde edilen dönüşümlerle ilgilidir. Özel holonomi koşulları bazı geometrilerin varlığını ve üzerlerindeki spinörleri kısıtlayabilir. Topolojik alan kuramlarında ise seçilen gözlenebilirler metrikten bağımsız topolojik bilgilerle ilişkili olabilir; her fiziksel alan teorisi topolojik değildir.

## Haritadan araştırma sorusuna

Bir makalede “Kähler”, “BPS” veya “twistor” gördüğümüzde önce şu soruyu soralım: Yazar bu yapıyı hangi alan ve boyutta kullanıyor; tanımı, denklemi ve iddiası ne? Örneğin Hamilton, Karshon ve Yoshida 2024 ön baskılarında [4], önkuantize kompakt simplektik manifold ve belirli bir torus liflemesi altında geometrik kuantizasyonla ilişkili bir sayma sonucunu inceledi. Bu matematiksel sonuç belirtilen koşullara bağlıdır; bütün klasik sistemlerin tek bir kuantumlaştırması olduğunu söylemez.

## Kaynakça

1. Penrose, R. (1967), [Twistor algebra](https://doi.org/10.1063/1.1705200).
2. Huybrechts, D., [Complex Geometry: An Introduction](https://doi.org/10.1007/b137952).
3. Woodhouse, N. M. J., [Geometric Quantization](https://doi.org/10.1093/oso/9780198536430.001.0001).
4. Hamilton, M., Karshon, Y. ve Yoshida, T. (2024 ön baskısı), [Integral-integral affine geometry, geometric quantization, and Riemann-Roch](https://arxiv.org/abs/2411.10348).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [C.07 — Lie grupları ve Lie cebirleri](/library/c/c-07-lie-gruplari-ve-lie-cebirleri/)

<a href="/downloads/topic/k-07.md" download="topic-k-07.md">Markdown olarak indir (.md)</a>
