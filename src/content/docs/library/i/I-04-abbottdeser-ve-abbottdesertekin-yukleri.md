---
title: "Abbott–Deser ve Abbott–Deser–Tekin yükleri"
description: "Abbott–Deser yüzey yükleri, arka plan geometrisi ve Deser–Tekin yüksek eğrilik genellemesi."
contentType: topic
status: ready
topicId: "I.04"
groupCode: "I"
prerequisites: ["D.03", "I.03", "J.02", "F.01"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "I.03", "J.02", "F.01"]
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

### Einstein kuramında açık yüzey ifadesi

Hesabı izlemek için dört indisli bir süperpotansiyel konvansiyonu seçelim [4, denklem 61–63]. Bütün indisler arka plan metriğiyle indirilip yükseltilsin. $h=\bar g^{\mu\nu}h_{\mu\nu}$ ve izinden arındırılmış pertürbasyon

$$
H^{\mu\nu}=h^{\mu\nu}-\tfrac12\bar g^{\mu\nu}h
$$

olsun. Şimdi

$$
K^{\mu\alpha\nu\beta}=\tfrac12\left(
\bar g^{\mu\beta}H^{\nu\alpha}+\bar g^{\nu\alpha}H^{\mu\beta}
-\bar g^{\mu\nu}H^{\alpha\beta}-\bar g^{\alpha\beta}H^{\mu\nu}\right)
$$

tanımlayalım. Kaynaktaki koordinat ve yönelim seçimiyle yüzey yükü, $t,r$ sabit küresinde

$$
E(\bar\xi)=\frac1{8\pi}\int_{S_\infty}\sqrt{-\bar g}\,d^2x\,
\big(\bar\xi_\nu\bar\nabla_\beta K^{\mu\alpha\nu\beta}
-K^{\mu\beta\nu\alpha}\bar\nabla_\beta\bar\xi_\nu\big)
(\partial_\mu t)(\partial_\alpha r)
$$

şeklindedir. Bu gösterimde $d^2x=d\theta d\varphi$ ve ilgili makalede pozitif kütleye karşılık seçilen zaman vektörü $\bar\xi^\mu=(-1,0,0,0)$’dır. Başka bir yönelim veya gelecek yönlü Killing vektörü kullanan kaynaklarda genel işaret değişebilir; yüzey elemanı ile vektörün normalizasyonu birlikte okunmalıdır. Buradaki $K$, önceki şematik $U$’nun kendisi değil, ondan türetilen dört indisli yardımcı tensördür.

![Bir fiziksel geometrinin seçilmiş arka plana göre sapması ve sınır yükü.](/illustrations/adt-arkaplan.svg)

## Basit kontrol: düz arka plan limiti

$\Lambda=0$, $\bar g_{\mu\nu}=\eta_{\mu\nu}$ ve zamansı $\bar\xi=\partial_t$ seçildiğinde uygun asimptotik koşullarla Abbott–Deser enerjisi ADM enerjisiyle uyuşur. Bu, genel formülün normalizasyonu için önemli bir kontroldür. Örneğin Schwarzschild geometrisinin sabit zaman kesitinde asimptotik Kartezyen koordinatlar seçelim. $r=(x_ix_i)^{1/2}$ ve $n_i=x_i/r$ ile metrik sapmasının önde gelen terimi $h_{ij}=2Mx_ix_j/r^3$ olur. Bu limitte AD yükü ADM yüzey integraline indirgenir:

$$
E=\frac{1}{16\pi}\lim_{r\to\infty}\int_{S_r}(\partial_jh_{ij}-\partial_i h_{jj})n^i\,dS.
$$

$h_{jj}=2M/r$ olduğundan $\partial_i h_{jj}=-2Mx_i/r^3$; öte yandan çarpım kuralıyla $\partial_jh_{ij}=2Mx_i/r^3$. Fark $4Mx_i/r^3=4Mn_i/r^2$ verir. $dS=r^2d\Omega$ ve $\int d\Omega=4\pi$ kullandığımızda $E=(16\pi)^{-1}(4M)(4\pi)=M$ bulunur. Yalnız $h_{tt}$ katsayısını okumak, keyfî kuram ve koordinatlarda ADT hesabının yerine geçmez.

## Yüksek eğrilik ve ölçü dönüşümleri

$R^2$ ya da başka eğrilik değişmezleri içeren bir kuramda alan denklemlerini aynı arka plan etrafında doğrusallaştırmak mümkündür; fakat $\mathcal G_L$ artık Einstein teorisindeki ifadeyle aynı olmayabilir. Deser–Tekin yükleri belirli arka planlar ve eylemler için buna uygun yüzey terimlerini hesaplar [2]. Gösterge dönüşümünde yükün değişmemesi de kullanılan sınır davranışı ve izin verilen dönüşümler altında doğrulanmalıdır.

2024’te Hajian ve Tekin, kara delik termodinamiğinde kuramın bağlaşım sabitlerini korunmuş yüklerle ilişkilendiren bir yöntem önerdi; örneklerden biri kuadratik kütleçekimdir [3]. Bu yaklaşımın yeni tanımladığı yükler ile yukarıda arka plan simetrisi için tanıttığımız ADT yükü aynı nesne değildir. Hangi eylemin ve hangi sınır koşulunun seçildiğini belirtmek iki hesapta da zorunludur.

## Güncel araştırma yönleri ve açık sorular

Birinci araştırma çizgisi, asimptotik olarak (anti-)de Sitter uzayzamanlarda kütle ve açısal momentumu karşılaştırmaktır. Aynı çözümün Abbott–Deser yükü, kovaryant faz uzayı veya sınırdaki stres tensörü ile hesaplanması, arka planın ve zaman üretecinin normalizasyonunu sınar. Özellikle Kerr–AdS’de dönmeyen ve sonsuzda dönen koordinat çerçeveleri aynı enerji tanımını otomatik vermez [6].

İkinci çizgide eyleme karesel eğrilik terimleri eklenir. Deser ve Tekin’in 2002 ve 2003 makaleleri [2, 5], belirli vakumlar etrafında enerji hesabının Einstein teriminden nasıl değiştiğini gösterir. Katsayılar boyuta, eyleme ve vakum eğriliğine bağlı olduğundan bir “etkin Newton sabiti” kısaltmasının hangi katsayılarla tanımlandığı hesap başlamadan yazılmalıdır. Kritik noktalarda bazı modların enerjilerinin sıfırlanması ve sınır koşulları arasındaki ilişki ayrıca araştırılır [6].

Üçüncü çizgi, kuramın bağlaşımlarını kara delik termodinamiğine dahil eden yöntemlerdir. Hajian ve Tekin’in yaklaşımı [3] bağlaşım sabitleriyle ilişkili yükleri ele alır; bu, yukarıda arka plan Killing alanından kurduğumuz yükle karıştırılmamalıdır. Bu farklı yöntemlerin ortak sınır koşulları altında nasıl karşılaştırıldığı araştırma sorularından biridir.

## Varsayımlar ve geçerlilik sınırları

Buradaki açık süperpotansiyel Einstein kuramı ve seçilen arka plan için verilmiştir. Yüksek eğrilikli eylemlerde yeni katkılar ve uygun sınır koşulları hesaba katılır; ölçü değişmezliği yalnız izin verilen düşme koşulları altında değerlendirilir.

## Kaynakça

1. Abbott, L. F. ve Deser, S. (1982), [Stability of Gravity with a Cosmological Constant](https://doi.org/10.1016/0550-3213(82)90049-9).
2. Deser, S. ve Tekin, B. (2003), [Energy in generic higher curvature gravity theories](https://arxiv.org/abs/hep-th/0212292).
3. Hajian, K. ve Tekin, B. (2024), [Coupling Constants as Conserved Charges in Black Hole Thermodynamics](https://doi.org/10.1103/PhysRevLett.132.191401).

4. Yoshino, H., Ohba, T. ve Tomimatsu, A. (2004), [Static black holes with a negative cosmological constant](https://arxiv.org/abs/gr-qc/0402082), §IV.A.
5. Deser, S. ve Tekin, B. (2002), [Gravitational Energy in Quadratic Curvature Gravities](https://arxiv.org/abs/hep-th/0205318).
6. Tekin, B. (2023), [A Tribute to S. Deser: Conserved Quantities in Generic Gravity Theories](https://arxiv.org/abs/2307.12758).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [I.03 — ADM, Bondi ve quasi-local kütle](/library/i/i-03-adm-bondi-ve-quasi-local-kutle/)
- [J.02 — Genel görelilikte lineer pertürbasyonlar](/library/j/j-02-genel-gorelilikte-lineer-perturbasyonlar/)
- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)

<a href="/downloads/topic/i-04.md" download="topic-i-04.md">Markdown olarak indir (.md)</a>
