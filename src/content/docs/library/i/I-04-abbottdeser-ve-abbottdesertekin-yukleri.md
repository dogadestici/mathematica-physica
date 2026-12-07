---
title: "Abbott–Deser ve Abbott–Deser–Tekin yükleri"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "I.04"
groupCode: "I"
prerequisites: ["D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03"]
scope: |
  Arka plan, metrik pertürbasyonu, lineerleştirilmiş Einstein tensörü, arka plan Killing vektörü, korunmuş akım, Abbott–Deser, (A)dS, yüksek eğrilikli teoriler, ADT, gauge değişmezliği, yüzey integralleri, kütle/açısal momentum, generic gravity theories, eğrilik akıları, Deser–Tekin çalışmaları ve örnek hesap.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="I.04" data-record-type="topic"></div>

## Okuma rehberi

ADM kütlesini tanımlarken uzayın uzaklarda düzleştiğini varsaydık. Peki kozmolojik sabit sıfır değilse ve uzayzaman uzaklarda Minkowski yerine anti-de Sitter ya da de Sitter geometrisine yaklaşıyorsa, “toplam enerji” sorusunu nasıl soracağız? Sonsuzdaki karşılaştırma geometrisini değiştirmek zorundayız.

Larry Abbott ve Stanley Deser 1982’de kozmolojik sabitli kütleçekimin kararlılığını incelerken, uygun arka plan simetrileriyle ilişkili yüzey yüklerini kurdu [1]. Şu fikir yol göstericiydi: Geometrinin kendisini sıfırla karşılaştırmak yerine, bilinen bir arka plandan sapmasını ölçmek. Daha sonra Deser ve Bayram Tekin yüksek eğrilikli kütleçekim kuramlarında benzer yüklerin nasıl tanımlanabileceğini araştırdı [2]. Bugün Abbott–Deser–Tekin, kısaca ADT, adı bu araştırma çizgisiyle ilişkilendirilir.

## Arka planı ve sapmayı seçmek

$(-,+,+,+)$, $G=1$ ve dört boyutta çalışalım. $\bar g_{\mu\nu}$ seçtiğimiz arka plan metriği, $h_{\mu\nu}$ ondan sapma olsun:

$$
g_{\mu\nu}=\bar g_{\mu\nu}+h_{\mu\nu}.
$$

Çubuklu $\bar\nabla$ ve $\bar\xi$ arka planın bağlantısını ve bir Killing vektörünü gösterir. Arka planın $\bar G_{\mu\nu}+\Lambda\bar g_{\mu\nu}=0$ denklemini sağladığını, uzak bölgede sapmanın uygun hızla küçüldüğünü varsayalım. Arka planın çözüm olması ve sınır düşme koşulları, formülleri uygulamak için süs değil, yöntemin temel koşullarıdır.

Einstein denkleminin sol yanını arka plan etrafında birinci mertebede açıp

$$
\mathcal G^{L}_{\mu\nu}
=\delta(G_{\mu\nu}+\Lambda g_{\mu\nu})
$$

tanımlayalım. Çizgisel Bianchi özdeşliği, arka plan denklemleri kullanıldığında $\bar\nabla_\mu\mathcal G_L^{\mu\nu}=0$ verir. Dolayısıyla

$$
J^\mu=\mathcal G_L^{\mu\nu}\bar\xi_\nu,
\qquad \bar\nabla_\mu J^\mu=0.
$$

Son adımda simetrik $\mathcal G_L^{\mu\nu}$ ile Killing denklemini kullandık. Tam çözümün doğrusal olmayan terimleri uygun tarafta etkin kaynak olarak düzenlenir; bu kaynak gerçek madde tensörüyle özdeş değildir.

## Hacimden sınıra

Bu akım, uygun koşullarda antisimetrik bir iki-tensörün diverjansı olarak yazılabilir:

$$
J^\mu=\bar\nabla_\nu U^{\mu\nu},\qquad U^{\mu\nu}=-U^{\nu\mu}.
$$

$U^{\mu\nu}$ **süperpotansiyel** adını alır; ayrıntılı ifadesi eylem, normalizasyon ve konvansiyona bağlıdır. Stokes teoremi hacim yükünü kapalı sınır yüzeyindeki integrale dönüştürür. Zamansı arka plan Killing alanı enerjiyle, dönme üreteci açısal momentumla ilişkili yük verir. Bu şematik formülün kendisi katsayıları belirlemez; somut hesapta tam AD veya ADT potansiyeli kullanılmalıdır [1, 2].

![Bir fiziksel geometrinin seçilmiş arka plana göre sapması ve sınır yükü.](/illustrations/adt-arkaplan.svg)

## Basit kontrol: düz arka plan limiti

$\Lambda=0$, $\bar g_{\mu\nu}=\eta_{\mu\nu}$ ve zamansı $\bar\xi=\partial_t$ seçildiğinde uygun asimptotik koşullarla Abbott–Deser enerjisi ADM enerjisiyle uyuşur. Bu, genel formülün normalizasyonu için önemli bir kontroldür. Örneğin Schwarzschild’in $g_{tt}=-1+2M/r+O(r^{-2})$ uzak alanı ve uzaysal metrik sapması tam yüzey formülüne konulduğunda yük $M$ olur. Yalnız $h_{tt}$ katsayısını okumak, keyfî kuram ve koordinatlarda ADT hesabının yerine geçmez.

## Yüksek eğrilik ve ölçü dönüşümleri

$R^2$ ya da başka eğrilik değişmezleri içeren bir kuramda alan denklemlerini aynı arka plan etrafında doğrusallaştırmak mümkündür; fakat $\mathcal G_L$ artık Einstein teorisindeki ifadeyle aynı olmayabilir. Deser–Tekin yükleri belirli arka planlar ve eylemler için buna uygun yüzey terimlerini hesaplar [2]. Gösterge dönüşümünde yükün değişmemesi de kullanılan sınır davranışı ve izin verilen dönüşümler altında doğrulanmalıdır.

2024’te Hajian ve Tekin, kara delik termodinamiğinde kuramın bağlaşım sabitlerini korunmuş yüklerle ilişkilendiren bir yöntem önerdi; örneklerden biri kuadratik kütleçekimdir [3]. Bu yaklaşımın yeni tanımladığı yükler ile yukarıda arka plan simetrisi için tanıttığımız ADT yükü aynı nesne değildir. Hangi eylemin ve hangi sınır koşulunun seçildiğini belirtmek iki hesapta da zorunludur.

## Kaynakça

1. Abbott, L. F. ve Deser, S. (1982), [Stability of Gravity with a Cosmological Constant](https://doi.org/10.1016/0550-3213(82)90049-9).
2. Deser, S. ve Tekin, B. (2003), [Energy in generic higher curvature gravity theories](https://arxiv.org/abs/hep-th/0212292).
3. Hajian, K. ve Tekin, B. (2024), [Coupling Constants as Conserved Charges in Black Hole Thermodynamics](https://doi.org/10.1103/PhysRevLett.132.191401).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/i-04.md" download="topic-i-04.md">Markdown olarak indir (.md)</a>
