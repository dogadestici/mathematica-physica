---
title: "Kerr/CFT 2009: Ufuk yakınında holografi"
description: "Ekstremal Kerr sınır koşulları, asimptotik cebir ve Cardy entropi eşleşmesi."
contentType: topic
status: ready
topicId: "P.12"
groupCode: "P"
prerequisites: ["K.06", "E.08"]
prerequisiteReview: mapped
relatedTopics: ["K.06", "E.08"]
scope: |
  Ekstremal Kerr sınır koşulları, asimptotik cebir ve Cardy entropi eşleşmesi.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.12" data-record-type="topic"></div>

## Bir kara deliğin entropisini sınırdaki durumlar sayabilir mi?

Brown ve Henneaux, AdS$_3$ geometrisinin sınırında merkezi yükü olan iki simetri cebiri bulmuştu. Dönen dört boyutlu bir kara delikte de benzer bir hesabın işe yarayıp yaramayacağı açık değildi. Bardeen ve Horowitz 1999'da ekstremal Kerr'in ufkuna yaklaşırken bağımsız bir limit geometrisi elde etti. Guica, Hartman, Song ve Strominger 2008 ön baskısında, 2009'da yayımlanan makalelerinde bu boğazın sınırından tek bir Virasoro cebiri türetti [1, 2]. Buradaki hikâyenin merkezinde dönme var. Hem merkezi yükü hem de modların sıcaklıkla ilişkisini dönme belirliyor.

## Ufka yaklaşırken zamanı ve açıyı da değiştirmek

$G=c=\hbar=k_B=1$ ve $J=M^2>0$ seçelim. Boyer–Lindquist koordinatlarına şapka koyalım. Ekstremal Kerr'de $r_+=M$ ve $\Omega_H=1/(2M)$ olur. Ufka yakın bölgeyi büyütmek için

$$
\hat r=M(1+\lambda r),\qquad
\hat t=2M t/\lambda,\qquad
\hat\phi=\phi+t/\lambda
$$

yazıp yeni koordinatları sabit tutarak $\lambda\to0$ alırız. $\lambda$ burada boyutsuz yakınlaşma parametresidir. Açının kayması ufukla birlikte dönmemizi sağlar. Kerr metriğine bu dönüşüm konulduğunda

$$
ds^2=2J\Gamma(\theta)\left[-r^2dt^2+\frac{dr^2}{r^2}
+d\theta^2+\Lambda(\theta)^2(d\phi+r\,dt)^2\right]
$$

kalır. Burada $\Gamma=(1+\cos^2\theta)/2$ ve $\Lambda=2\sin\theta/(1+\cos^2\theta)$ fonksiyonlarıdır. $\Lambda$ bu bölümde açısal katsayıdır. $d\phi+r\,dt$ terimi dönme yönünün zaman ve radyal geometriyle ilişkisini taşır.

![Ekstremal Kerr için yakın ufuk ölçeklemesinin şeması.](/illustrations/nhek-olcekleme.svg)

## Sınır simetrisi ve dönme sıcaklığı

Özgün çalışmanın sınır koşulları, boğazın büyük $r$ bölgesinde $\zeta_f=f(\phi)\partial_\phi-r f'(\phi)\partial_r$ biçiminde üreteçlere izin verir. $f$ periyodik bir fonksiyondur. Açısal dönüşümle gelen ölçek değişimini radyal bileşen dengeler. Bu vektörlerin Fourier kipleri Witt cebiri verir. Bir önceki AdS örneğindeki gibi merkezi katkıyı ortaya çıkarmak için yüzey yüklerinin parantezini hesaplamak gerekir. Makalenin sınır koşulları ve Einstein eylemi için bu hesap $c_L=12J$ verir [2].

Neden sıcaklık da dönmeye bağlıdır? Ufukla birlikte dönen dış kipin frekansı $\hat\omega-m\Omega_H$ olur. Yakın ufuk koordinatlarına geçince $e^{-i\hat\omega\hat t+im\hat\phi}=e^{-i(2M\hat\omega-m)t/\lambda+im\phi}$. Böylece $m$ açısal kip sayısı olarak kalırken, sonlu kopma limiti için $2M\hat\omega-m$ farkı $\lambda$ ile birlikte küçülür. Dönmeli termal ağırlık $\exp[-(\hat\omega-m\Omega_H)/T_H]$ içinde $\hat\omega$ yerine bu frekans değişkenini koyduğumuzda $m$ katsayısı $(1/(2M)-\Omega_H)/T_H$ olur. Kerr'in sıfırdan farklı sıcaklığa sahip çözümlerinde

$$
\frac{1/(2M)-\Omega_H}{T_H}
=2\pi\frac{r_+-a}{r_+-M}\ \longrightarrow\ 2\pi.
$$

Burada $\Omega_H=a/(2Mr_+)$, $T_H=(r_+-M)/(4\pi Mr_+)$ ve $r_+-M=\sqrt{M^2-a^2}$ kullandık. Sol sektörde $e^{-m/T_L}$ ağırlığı için $T_L=1/(2\pi)$ kalır. Bu, ekstremal kara deliğin sonsuzdaki Hawking sıcaklığı $T_H=0$ ile uyumludur. İki sıcaklık farklı frekans değişkenlerine eşleniktir [2].

## Cardy hesabı

Uygun bir iki boyutlu konformal alan teorisi ve Cardy sayımının geçerli olduğu varsayımı altında kiral entropi

$$
S_{\rm CFT}=\frac{\pi^2}{3}c_LT_L
=\frac{\pi^2}{3}(12J)\frac1{2\pi}=2\pi J
$$

olur [2, 3]. Geometrik tarafta $A=4\pi(r_+^2+a^2)=8\pi J$ ve $S_{\rm BH}=A/4=2\pi J$. İki hesabın eşleşmesi holografik önerinin dayanağıdır. Tam bir ikili kuantum kuramı olduğunu kanıtlamak için durum uzayı, geçerli rejim ve gözlenebilirlerin eşlenmesi gibi ek bilgiler gerekir. Yakın ekstremal Kerr için saçılma hesabına uzanan çalışmalar bu ilişkinin kapsamını araştırmıştır [4].

## Kaynakça

1. Bardeen ve Horowitz, [The Extreme Kerr Throat Geometry](https://arxiv.org/abs/hep-th/9905099) (1999).
2. Guica, Hartman, Song ve Strominger, [The Kerr/CFT Correspondence](https://arxiv.org/abs/0809.4266) (2009).
3. Cardy, [Operator Content of Two-Dimensional Conformally Invariant Theories](https://doi.org/10.1016/0550-3213(86)90552-3) (1986).
4. Bredberg, Hartman, Song ve Strominger, [Black Hole Superradiance From Kerr/CFT](https://arxiv.org/abs/0907.3477) (2010).

## Bağlantılı okumalar

- [Holografi, AdS/CFT ve Kerr/CFT](/library/k/k-06-holografi-ads-cft-ve-kerr-cft/)
- [Yakın-ufuk geometrileri ve NHEK](/library/e/e-08-yakin-ufuk-geometrileri-ve-nhek/)

<a href="/downloads/topic/p-12.md" download="topic-p-12.md">Markdown olarak indir (.md)</a>
