---
title: "Lovelock ve Gauss–Bonnet kütleçekimi"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.03"
groupCode: "H"
prerequisites: ["H.02"]
prerequisiteReview: mapped
relatedTopics: ["H.02"]
scope: |
  Lovelock teoremi, genelleştirilmiş Kronecker delta, Lovelock/Euler yoğunlukları, Gauss–Bonnet, 4D topolojik karakter, yüksek boyutlarda dinamik katkı, Einstein–Gauss–Bonnet denklemleri, Boulware–Deser çözümü, vakum dalları, boyuta bağlı farklar, 4D Gauss–Bonnet önerilerinin tartışmaları, kararlılık ve serbestlik derecesi.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.03" data-record-type="topic"></div>

## Okuma rehberi

Önceki bölümde eğrilik karelerinin genellikle dördüncü mertebeden denklemler ürettiğini gördük. Acaba terimleri öyle bir birleştirebilir miyiz ki yüksek türevler birbirini götürsün? Gauss–Bonnet birleşimi bu sorunun dikkat çekici bir cevabıdır. Fakat cevabın fiziksel anlamı uzayzamanın boyutuna bağlıdır.

Eğrilik kareleri genellikle metrik için dördüncü türevli denklemler üretir. Ama birkaç farklı kareyi özel katsayılarla topladığımızda yüksek türevler birbirini götürebilir mi? Bu soru, geometri ile fiziğin birbirine beklenmedik bir biçimde bağlandığı yerlerden biridir.

Gauss ve Bonnet’nin yüzey eğriliğiyle topoloji arasındaki ilişkileri daha geniş Euler yoğunlukları düşüncesine uzanır. David Lovelock 1971’de, belirli geometrik varsayımlar altında Einstein tensörünün ikinci mertebeli genelleştirmelerini araştırdı [1]. Boulware ve Deser 1985’te yüksek boyutlu modellerin çözümlerini inceledi [2]. Şimdi Gauss–Bonnet birleşiminin dört boyutta neden farklı, daha yüksek boyutlarda neden genellikle dinamik olduğunu açıkça ayıralım.

## Özel birleşim

$D$ boyutta Ricci skalerini $R$, Ricci tensörünü $R_{\mu\nu}$ ve Riemann tensörünü $R_{\mu\nu\rho\sigma}$ gösterelim. Gauss–Bonnet yoğunluğu

$$
\mathcal G=R^2-4R_{\mu\nu}R^{\mu\nu}+R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma}
$$

ve örnek eylem

$$
S=\frac1{16\pi G_D}\int d^Dx\sqrt{-g}\,(R-2\Lambda+\alpha\mathcal G)+S_m
$$

olsun. $G_D$ ilgili boyuttaki kütleçekim sabiti ve $\alpha$ sabit bağlaşım katsayısıdır. Metrik varyasyonu uygun sınır koşullarıyla

$$
G_{\mu\nu}+\Lambda g_{\mu\nu}+\alpha H_{\mu\nu}=8\pi G_D T_{\mu\nu}
$$

verir. $H_{\mu\nu}$, $\mathcal G$'nin metrik varyasyonundan gelen Lovelock tensörüdür. Tek tek eğrilik karelerinde ortaya çıkan yüksek metrik türevleri bu özel birleşimde birbirini götürür; alan denklemleri metrikte en çok ikinci türevlidir [1, 3].

## Dört boyutta ne değişiyor?

$D=4$'te sabit katsayılı Gauss–Bonnet yoğunluğunun integrali, uygun sınır katkısıyla birlikte Euler karakteristiğine bağlanır. Sınır değişimleri uygun biçimde sabitlendiğinde yerel metrik varyasyonu sıfırdır: $H_{\mu\nu}=0$. Yani eylemde terimin görülmesi, dört boyutlu yerel boşluk denklemlerinin değiştiğini tek başına göstermez. $D<4$'te yoğunluk özdeş olarak sıfırdır; $D>4$'te genellikle dinamik katkı verir.

Eğer $\alpha$ sabit değil de $\phi$ skalerinin fonksiyonuysa $f(\phi)\mathcal G$ farklı bir kuramdır: alanla bağlaşım dört boyutta da dinamik katkı yaratabilir. Burada sabit katsayılı ifadeyle onu karıştırmıyoruz.

![Boyuta göre Gauss–Bonnet teriminin rolü.](/illustrations/gauss-bonnet-boyut.svg)

## Bir örnek: iki çözüm dalı

$D=5$, $\Lambda=0$ ve küresel simetri için Boulware–Deser çözümünün yaygın normalizasyonunda

$$
ds^2=-F(r)dt^2+\frac{dr^2}{F(r)}+r^2d\Omega_3^2,\quad
F(r)=1+\frac{r^2}{2\tilde\alpha}\left(1\mp\sqrt{1+\frac{4\tilde\alpha\mu}{r^4}}\right).
$$

Burada $\tilde\alpha=(D-3)(D-4)\alpha=2\alpha$, $\mu$ kütle parametresi, $d\Omega_3^2$ birim üç-kürenin metriğidir [2, 3]. İki işaret farklı dalları gösterir. Eksi işaretli dalda $\sqrt{1+x}=1+x/2+O(x^2)$ ile $\tilde\alpha\to0$ limitini alırsak $F(r)=1-\mu/r^2+O(\tilde\alpha)$ bulunur. Böylece beş boyutlu Einstein boşluk çözümüne dönülür. Artı dalın aynı limitte düzgün olması gerekmez. Dalların varlığı tek başına hangisinin kararlı veya fiziksel olduğunu belirlemez.

## Dört boyutlu limit tartışması

2020’de $D\to4$ limitini özel katsayı ölçeklemesiyle ele alan bir öneri ortaya atıldı [4]. Ardından farklı çalışmalar bu işlemin denklemler, serbestlik dereceleri ve düzenlileştirme bakımından tek başına eşsiz bir dört boyutlu saf metrik kuramı tanımlamadığını tartıştı [5]. Dolayısıyla «dört boyutlu Gauss–Bonnet» ifadesini gördüğümüzde hangi limitin ve varsa hangi ek alanın kullanıldığını sormalıyız.

Chung ve Yunes’in 2026 araştırması [6] skaler alanın Gauss–Bonnet yoğunluğuna bağlandığı belirli modelleri kara delik verileriyle sınar. Bu modeller, yukarıda yerel katkısının sıfır olduğunu söylediğimiz sabit katsayılı dört boyutlu terimle aynı değildir.

## Kaynakça

1. Lovelock, D. (1971), [The Einstein Tensor and Its Generalizations](https://doi.org/10.1063/1.1665613).
2. Boulware, D. G. ve Deser, S. (1985), [String-generated gravity models](https://doi.org/10.1103/PhysRevLett.55.2656).
3. Charmousis, C. (2008), [Higher order gravity theories and their black hole solutions](https://arxiv.org/abs/0805.0568).
4. Glavan, D. ve Lin, C. (2020), [Einstein-Gauss-Bonnet Gravity in Four-Dimensional Spacetime](https://arxiv.org/abs/1905.03601).
5. Gürses, M., Şişman, T. Ç. ve Tekin, B. (2020), [Is there a novel Einstein–Gauss–Bonnet theory in four dimensions?](https://arxiv.org/abs/2004.03390).

6. Chung ve Yunes (2026), [Black hole ringdown spectroscopy of curvature-coupled scalar and pseudoscalar fields](https://arxiv.org/abs/2506.14695).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [H.02 — Yüksek eğrilikli kütleçekim ve kuadratik teoriler](/library/h/h-02-yuksek-egrilikli-kutlecekim-ve-kuadratik-teoriler/)

<a href="/downloads/topic/h-03.md" download="topic-h-03.md">Markdown olarak indir (.md)</a>
