---
title: "Post-Minkowskian açılım ve saçılma genlikleri yaklaşımı"
description: "Post-Minkowskian açılım ve saçılma genlikleri yaklaşımı"
contentType: topic
status: ready
topicId: "Z.21"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Post-Minkowskian açılım ve saçılma genlikleri yaklaşımı konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.21" data-record-type="topic"></div>

## Yavaş olmayan iki cismin zayıf alanı

İki cisim birbirinin yakınından geçerken hızları ışık hızına yakın olabilir; buna rağmen yeterince uzaktan geçiyorlarsa kütleçekimsel sapma küçük kalabilir. Böyle bir saçılmada yavaş hız varsayımına dayanan PN açılımı doğal başlangıç noktası olmayabilir. **Post-Minkowskian (PM) açılım**, bunun yerine Minkowski arka planı çevresinde kütleçekim bağlaşımının, genellikle $G$'nin, kuvvetlerine göre düzenlenir ve relativistik hız bağımlılığını koruyabilir [1].

Erken genel görelilikte zayıf alan ve saçılma hesapları yapılmıştı. Son yıllarda kuantum alan teorisinde geliştirilmiş saçılma genliği tekniklerinin klasik iki cisim problemlerine uygulanması PM hesaplarını yeni bir yöne taşıdı [2]. Kuantum bir hesap tekniği kullanmak, incelenen klasik yörünge sapmasının kuantum etkisi olduğu anlamına gelmez: Klasik limit ve uygun normalizasyon dikkatle ayrılır.

## PN ve PM sayımı

Şematik olarak gözlenebilir bir saçılma açısı

$$
\chi=G\chi_1+G^2\chi_2+G^3\chi_3+\cdots
$$

biçiminde düzenlenebilir. $1$PM, $G$'nin ilk mertebesi; $2$PM ikinci mertebesidir. Katsayılar hız ve kütlelere bağlıdır. Açılım fiziksel boyutsuz bir kontrol parametresiyle, örneğin uygun bir rejimde $GM/(bc^2)$ ile birlikte anlaşılmalıdır; $b$ çarpma parametresidir. Yavaş hızda sapmanın küçük kalması için $GM/(bv^2)$ de uygun biçimde küçük olmalıdır.

PN hız/potansiyel bakımından, PM ise bağlaşım bakımından sıralanır. Bu yüzden bir PM mertebesi küçük hızlarda birden fazla PN terimi içerebilir. Zayıf alan koşulu PM sonucunun tüm çarpma parametrelerinde, özellikle yakın yakalama eşiğinde güvenilir olacağı anlamına gelmez.

## En basit sapma hesabı

Önce Newtoncu ve küçük açılı bir sınırla sezgi kazanalım. Kütlesi baskın $M$ olan cismin yanından $v$ hızıyla, $b$ en yakın doğrusal geçiş uzaklığında geçen bir deneme cismi düşünelim. Sapma küçükse pertürbe olmamış yol boyunca $r^2=b^2+v^2t^2$ alınabilir. Enine ivmenin büyüklüğü

$$
a_\perp(t)=\frac{GMb}{(b^2+v^2t^2)^{3/2}}.
$$

$-\infty$'dan $+\infty$'ya integre edince $\Delta v_\perp=2GM/(bv)$ bulunur. Küçük açıda $\chi\simeq\Delta v_\perp/v$ olduğundan

$$
\chi_{\rm Newton}\simeq\frac{2GM}{bv^2}.
$$

Bu sonuç relativistik $1$PM formülünün tamamı değildir. Örneğin ışığın genel görelilikteki zayıf alan sapması $4GM/(bc^2)$'dir; Newtoncu sonucu $v=c$ yazarak doğrudan türetmek doğru değildir.

## Genlikten klasik gözlenebilire

İki cismin saçılma genliği, momentum aktarımı gibi değişkenlerde hesaplanır. Uygun klasik limit, uzun menzilli katkılar ve normalizasyon ayrıldıktan sonra saçılma açısı veya momentum dürtüsü gibi klasik niceliklerle ilişki kurulabilir [2]. Döngü sayısı, $G$ mertebesi ve klasik–kuantum katkıların eşleştirilmesi kullanılan yöntem ve bağlama bağlıdır; tek bir diyagramı hiçbir açıklama yapmadan tüm fiziksel sonuçla eşitlemeyiz.

## Saçılma açısı neden çapraz kontrol sağlar?

Küçük açılı saçılmada başlangıçtaki bağıl momentumun büyüklüğü $p_\infty$ ve enine dürtü $\Delta p_\perp$ olsun. Geometri, ilk mertebede $\chi\simeq|\Delta p_\perp|/p_\infty$ verir. Açıyı asimptotik giriş ve çıkış yönlerinden okuduğumuz için yörüngenin ara kısmında kullanılan koordinatlar doğrudan bu tanıma girmez. Bu, farklı Hamiltonyen gösterimleri karşılaştırmak için yararlıdır. Damour 2016'da birinci PM mertebesindeki saçılmayı etkin tek cisim eşleştirmesiyle ilişkilendirdi [3]. İleri PM mertebelerinde ışıma kaybı ile korunumlu dinamik arasındaki ayrım ayrıca yapılır.

## Kaynakça

1. T. Damour, [“High-energy gravitational scattering and the general relativistic two-body problem”](https://doi.org/10.1103/PhysRevD.97.044038), *Physical Review D* **97** (2018).
2. Z. Bern ve çalışma arkadaşları, [“Scattering Amplitudes and the Conservative Hamiltonian for Binary Systems at Third Post-Minkowskian Order”](https://doi.org/10.1103/PhysRevLett.122.201603), *Physical Review Letters* **122** (2019).
3. Damour, [Gravitational scattering, post-Minkowskian approximation and Effective One-Body theory](https://arxiv.org/abs/1609.00354) (2016).

<a href="/downloads/topic/z-21.md" download="topic-z-21.md">Markdown olarak indir (.md)</a>
