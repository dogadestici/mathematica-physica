---
title: "Genel görelilikte lineer pertürbasyonlar"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "J.02"
groupCode: "J"
prerequisites: ["D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03"]
scope: |
  Arka plan ve metrik pertürbasyonu, ters metrik/Christoffel/Riemann/Ricci/Einstein varyasyonları, gauge dönüşümü ve sabitleme, gauge-invariant değişkenler, lineerleştirilmiş Einstein, Minkowski'de dalgalar, transverse-traceless gauge, polarizasyon, lineer eğrilik ve enerji-momentum.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="J.02" data-record-type="topic"></div>

## Okuma rehberi

Bir göletin sakin yüzeyine küçük bir taş atınca dalgaları, göletin tamamını sıfırdan çözmeden incelemeye çalışabiliriz. Genel görelilikte de bilinen bir uzayzamanı **arka plan** seçip üzerine küçük bir metrik değişimi ekleriz. Fakat burada yeni bir incelik vardır: Koordinatları biraz değiştirmek, gerçek fiziksel değişiklik yapmadan metrik bileşenlerinde pertürbasyon oluşturabilir.

Einstein 1916’da alan denklemlerinin zayıf alan yaklaşımında dalga çözümleri üzerinde çalıştı. Kütleçekim dalgalarının hangi özelliklerinin koordinat seçiminden bağımsız olduğu, sonraki yıllarda önemli bir tartışma olmaya devam etti [1]. 1957’de Regge ve Wheeler Schwarzschild geometrisinin küçük bozulmalarını inceledi [2]. 14 Eylül 2015’te kaydedilen ve 2016’da duyurulan GW150914 sinyali ise kara delik birleşmesinden gelen kütleçekim dalgalarının doğrudan gözlemidir [3]. Tarihsel doğrulama ile aşağıdaki yaklaşık denklemin geçerlilik sınırını ayrı tutalım.

## Metriği açalım

$(-,+,+,+)$ imzasıyla, $\bar g_{\mu\nu}$ arka plan ve $h_{\mu\nu}$ küçük pertürbasyon olsun:

$$
g_{\mu\nu}=\bar g_{\mu\nu}+\epsilon h_{\mu\nu}+O(\epsilon^2).
$$

İndisleri bu bölümde arka plan metriğiyle kaldırıyoruz. $g^{\mu\alpha}g_{\alpha\nu}=\delta^\mu{}_\nu$ bağıntısını birinci mertebede kullanırsak

$$
g^{\mu\nu}=\bar g^{\mu\nu}-\epsilon h^{\mu\nu}+O(\epsilon^2)
$$

buluruz. Artı yerine eksi çıkmasının sebebi, çarpımdaki $\epsilon$ terimlerinin birbirini götürmesidir. Bağlantının birinci varyasyonu tensördür:

$$
\delta\Gamma^\rho{}_{\mu\nu}=\frac12\bar g^{\rho\sigma}
(\bar\nabla_\mu h_{\nu\sigma}+\bar\nabla_\nu h_{\mu\sigma}-\bar\nabla_\sigma h_{\mu\nu}).
$$

Burada $\bar\nabla$ arka planın bağlantısıdır. Tek tek bağlantı katsayıları tensör olmasa da aynı koordinatlardaki iki bağlantının farkı tensördür. Bu nedenle

$$
\delta R_{\mu\nu}=\bar\nabla_\rho\delta\Gamma^\rho{}_{\mu\nu}
-\bar\nabla_\nu\delta\Gamma^\rho{}_{\mu\rho}
$$

ile eğrilik varyasyonuna ulaşırız; Ricci skalerinin varyasyonunda ters metriğin değişimi de unutulmamalıdır.

## Gauge: koordinat değişimi mi fiziksel dalga mı?

Aynı fiziksel metriğin arka planla eşleştirilmesini $\zeta^\mu$ vektör alanıyla küçükçe değiştirirsek, seçtiğimiz aktif dönüşüm konvansiyonunda

$$
h_{\mu\nu}\longmapsto h_{\mu\nu}+\mathcal L_\zeta\bar g_{\mu\nu}
=h_{\mu\nu}+2\bar\nabla_{(\mu}\zeta_{\nu)}.
$$

Pasif koordinat dönüşümünde ters işaret yazan kaynaklar vardır. Böyle bir $h$ tek başına yeni bir fiziksel eğrilik ürettiğini göstermez. Bununla birlikte genel eğri arka planda $\delta R$ gibi niceliklerin varyasyonu da arka plan eğriliğinin Lie türevi kadar değişebilir; “bütün çizgisel eğrilik her arka planda gauge değişmezdir” demek doğru olmaz.

## Düz uzayda dalga denklemi

$\bar g=\eta$ Minkowski metriği, $h=\eta^{\mu\nu}h_{\mu\nu}$ ve iz-tersli pertürbasyon $\bar h_{\mu\nu}=h_{\mu\nu}-\tfrac12\eta_{\mu\nu}h$ olsun. Buradaki $\bar h$, arka planı gösteren çubuktan farklı olarak tarihsel adlandırılmış yeni bir alandır. Lorenz gauge koşulu $\partial^\mu\bar h_{\mu\nu}=0$ seçilirse

$$
\Box_\eta\bar h_{\mu\nu}=-16\pi G T_{\mu\nu},\qquad
\Box_\eta=-\partial_t^2+\nabla^2
$$

olur; $c=1$ kullandık. Vakumda sağ taraf sıfırdır. Uzak dalga bölgesinde uygun artık gauge seçimiyle düzlem dalga iki bağımsız fiziksel kutuplanmayla gösterilebilir: artı ve çarpı. **Transvers-traceless (TT)**, dalga yayılma yönüne dik ve izsiz koşulları ifade eder; her metrik pertürbasyonu keyfî bölgede doğrudan TT gauge’a sokulabilir demek değildir.

![Bir dalganın iki bağımsız kutuplanmasının serbest parçacık halkası üzerindeki şematik etkisi.](/illustrations/tt-polarizasyon.svg)

Dalga enerjisi için pertürbasyonun karesinden gelen uygun ortalamalı ifadeler kullanılır; genelde ilk mertebedeki $T_{\mu\nu}$ tek başına kütleçekim dalgasının enerji tensörü değildir. 2026’da Chung ve Yunes [4] belirli ek alan modellerinin kara delik birleşmesi sonrası sönüm sinyaline etkisini araştırdı. Bu analiz, pertürbasyon modellerinin gözlemle sınanmasına bir örnektir; her alternatif kuramın dışlandığını söylemez.

## Kaynakça

1. Einstein, A. (1916), [Näherungsweise Integration der Feldgleichungen der Gravitation](https://edition-open-sources.org/media/sources/10/4/sources10chap2.pdf).
2. Regge, T. ve Wheeler, J. A. (1957), [Stability of a Schwarzschild Singularity](https://doi.org/10.1103/PhysRev.108.1063).
3. LIGO Scientific Collaboration ve Virgo Collaboration (2016), [Observation of Gravitational Waves from a Binary Black Hole Merger](https://doi.org/10.1103/PhysRevLett.116.061102).
4. Chung, A. K.-W. ve Yunes, N. (2026), [Black hole ringdown spectroscopy of curvature-coupled scalar and pseudoscalar fields](https://arxiv.org/abs/2506.14695).
5. Carroll, S., [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019), çizgisel kütleçekim bölümü.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/j-02.md" download="topic-j-02.md">Markdown olarak indir (.md)</a>
