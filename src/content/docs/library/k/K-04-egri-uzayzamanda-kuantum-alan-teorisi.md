---
title: "Eğri uzayzamanda kuantum alan teorisi"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "K.04"
groupCode: "K"
prerequisites: ["K.03", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "K.03"]
conceptIds: ["backreaction"]
scope: |
  Kuantizasyon, gözlemciye bağlı vakum, pozitif/negatif frekans, Bogoliubov dönüşümü, Unruh ve Hawking, parçacık üretimi, Hadamard durumları, renormalize T_mu_nu, trace anomaly, semiclassical Einstein equations, backreaction, kuantum enerji koşulları, buharlaşma ve bilgi problemi.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="K.04" data-record-type="topic"></div>

## Okuma rehberi

“Boşlukta hiç parçacık yok” derken hangi gözlemcinin parçacık tanımını kullanıyoruz? Düz uzayzamanda eylemsiz gözlemciler için yararlı bir vakum seçimi vardır. Eğri veya zamanla değişen bir uzayzamanda ise bütün durumlar için tek, ayrıcalıklı bir zaman ve parçacık tanımı bulunmayabilir. Bu bölümün ana sorusu, farklı gözlemcilerin ve farklı zamanlardaki modların aynı kuantum durumu nasıl betimlediğidir.

Hawking’in kara delik hesabından önce Leonard Parker, genişleyen evrende kuantum alanlarının başlangıçtaki ve sonraki parçacık tanımlarının farklılaşabileceğini araştırmıştı. 1966 tezinin [2025’te erişime açılan nüshası](https://arxiv.org/abs/2507.05372), bu sorunun tarihsel bağlamını gösterir; arşiv tarihi araştırmanın yapıldığı tarih değildir. Her eğrilik veya her genişleme otomatik olarak parçacık üretir demek doğru olmaz.

1970’lerin başında kara deliklerin alanıyla termodinamik arasındaki benzerlik tartışılıyordu. Jacob Bekenstein kara deliğe entropi atfetmeyi önerdi; fakat klasik genel görelilikte kara delikten dışarı ışınım çıkmadığı düşünülüyordu. Stephen Hawking, çöken bir yıldızın uzayzamanında kuantum alanını inceleyerek 1974–75’te uzak gözlemcilerin belirli koşullarda termal ışıma görebileceğini gösterdi [1]. Bu hesapta geometri klasik arka plan, madde alanı ise kuantumdur; tam bir kuantum kütleçekimi hesabı değildir.

William Unruh 1976’da başka bir soruya baktı: Düz Minkowski uzayında düzgün ivmelenen ideal bir algılayıcı, eylemsiz gözlemcinin vakumunda ne ölçer [2]? Sonuç, vakum durumuyla parçacık algılama kavramının gözlemci ve hareketine duyarlı olabileceğini gösterdi. Hawking ve Unruh etkileri ilişkili fikirler taşır, ancak aynı fiziksel düzenek değildir.

## Alan denklemi ve mod seçimi

$(-,+,+,+)$ imzasında, kütlesi $m$ ve eğrilik bağlaşımı $\xi$ olan skaler alan için $c=\hbar=1$ birimleriyle

$$
(\Box-m^2-\xi R)\phi=0
$$

alalım. $\Box=\nabla_\mu\nabla^\mu$, $R$ Ricci skaleridir. $\xi=0$ minimal bağlaşımdır. Alanın çözümlerini uygun bir mod takımıyla açar ve pozitif frekans seçimine göre yaratma–yok etme operatörleri tanımlarız. Fakat genel zaman bağımlı geometride bu seçimi bütün gözlemciler için tek biçimde belirleyen zamansı Killing simetrisi bulunmayabilir.

İki tam mod takımı arasındaki ilişkiyi şematik olarak

$$
v_j=\sum_i(\alpha_{ji}u_i+\beta_{ji}u_i^*)
$$

şeklinde yazalım. $\alpha$ ve $\beta$ **Bogoliubov katsayılarıdır**; yıldız karmaşık eşleniği gösterir. Modların uygun normalizasyonu ve operatör dönüşümüyle, $u$-vakumundaki $v_j$ parçacık sayısının beklenen değeri

$$
\langle0_u|\hat N^{(v)}_j|0_u\rangle=\sum_i|\beta_{ji}|^2
$$

olur. Sürekli modlarda toplam integrale, uygun dalga paketlerine ve düzenlemeye dönüşebilir. Bu, farklı gözlemcilerin her zaman keyfî bir biçimde farklı fizik gördüğü değil; ölçüm düzeneği ve mod ayrıştırmasının açıkça belirtilmesi gerektiği anlamına gelir [3].

## Unruh ve Hawking sıcaklıkları

Düz uzayda düzgün öz ivmesi $a$ olan ideal algılayıcının uygun uzun-zaman limiti için Unruh sıcaklığı

$$
T_U=\frac{\hbar a}{2\pi c k_B}
$$

olarak bulunur. Schwarzschild kara deliğinin asimptotik sonsuzdaki Hawking sıcaklığı ise fiziksel kütlesi $M$, sabit $G$ ve Boltzmann sabiti $k_B$ ile

$$
T_H=\frac{\hbar c^3}{8\pi G M k_B}
$$

şeklindedir [1, 2]. Bunlar farklı düzeneklerin sonuçlarıdır. Gerçek bir çöküşte ışımanın uzak gözlemciye ulaşan tayfı saçılma ve **greybody**, yani frekansa bağlı geçiş katsayılarından da etkilenir. Astrofiziksel kara deliklerden Hawking ışımasının doğrudan gözlendiğini iddia etmiyoruz.

![Farklı gözlemciler ve mod seçimleri arasında parçacık tanımının karşılaştırılması.](/illustrations/vakum-gozlemci.svg)

## Enerji tensörü ve geri etki

Kuantum alanın $\hat T_{\mu\nu}$ operatörünün aynı noktadaki beklenti değeri doğrudan tanımlandığında ıraksamalarla karşılaşılır. Uygun fiziksel kısa-mesafe davranışı sağlayan **Hadamard durumları**, kovaryant yeniden normalizasyon için önemli bir sınıftır [3]. Yeniden normalize edilmiş beklentiyle yarı-klasik denklem şematik olarak

$$
G_{\mu\nu}+\Lambda g_{\mu\nu}
=\frac{8\pi G}{c^4}\langle\hat T_{\mu\nu}\rangle_{\rm ren}
$$

şeklinde yazılır. Sol tarafta seçilen yeniden normalizasyon koşullarına bağlı yerel eğrilik karşı-terimleri de bulunabilir. **Geri etki**, kuantum alanın beklenti değerinin geometriyi değiştirmesidir; sabit arka planda alan hesabı geri etkiyi kendiliğinden çözmez. İz anomalisi de klasik iz sıfırken uygun kuantum yeniden normalizasyonunda izin sıfırdan farklı olabilmesine bir örnektir.

2025’te Amos Ori ve Noa Zilberman, çöken küresel bir ışınsal kabuk modelinde kuantum alanının enerji akısını hesapladı [4]. Bu, seçilen geometri ve vakum altında yarı-klasik bir sonuçtur; Hawking ışımasının astronomik gözlemi veya geri etki probleminin tamamının çözümü değildir. Bilgi problemi, buharlaşmanın tam kuantum açıklamasında hâlâ araştırılan daha geniş bir sorudur.

## Kaynakça

1. Hawking, S. W. (1975), [Particle Creation by Black Holes](https://doi.org/10.1007/BF02345020).
2. Unruh, W. G. (1976), [Notes on black-hole evaporation](https://doi.org/10.1103/PhysRevD.14.870).
3. Wald, R. M. (1994), [Quantum Field Theory in Curved Spacetime and Black Hole Thermodynamics](https://doi.org/10.7208/chicago/9780226870274.001.0001).
4. Ori, A. ve Zilberman, N. (2025), [Computation of the semiclassical outflux emerging from a collapsing spherical null shell](https://arxiv.org/abs/2503.00622).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [K.03 — Kuantum alan teorisinin yapısı](/library/k/k-03-kuantum-alan-teorisinin-yapisi/)
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/k-04.md" download="topic-k-04.md">Markdown olarak indir (.md)</a>
