---
title: "Hawking 1975: Kara deliklerin parçacık yaratımı"
description: "Eğri uzayzamanda alan, Bogoliubov dönüşümü ve termal tayfın temel adımları."
contentType: topic
status: ready
topicId: "P.08"
groupCode: "P"
prerequisites: ["K.04", "E.10"]
prerequisiteReview: mapped
relatedTopics: ["K.04", "E.10"]
scope: |
  Eğri uzayzamanda alan, Bogoliubov dönüşümü ve termal tayfın temel adımları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.08" data-record-type="topic"></div>

## Aynı alanı ölçen iki gözlemci kaç parçacık bulur?

Kütleçekimsel çöküşü düşünelim. Bir alanın başlangıçtaki durumunu, çöküşten çok önce uzak bölgede ölçerseniz, alanı vakum olarak hazırlayabilirsiniz. Çöküş bittikten sonra uzak bir dedektörün gördüğü şey nedir? Soru ilk bakışta önemsiz görünebilir. Ama **vakum**, seçilen pozitif frekanslı kipleri yok eden durumdur. Çöküş boyunca bir kipi geriye izlediğimizde, erken zamandaki frekans ayrımıyla geç zamandaki ayrım birbirine karışabilir.

1973'te [kara delik mekaniğinin dört yasası](/library/p/p-06-bardeen-carter-hawking-1973-kara-delik-mekanigi/) alan ve yüzey kütleçekimi için termodinamiğe benzeyen bir ilişki kurmuştu. Hawking 1974'te kısa duyurusunu yayımladı ve 1975'te çöküş geometrisi üzerinde kuantum alan hesabını ayrıntılandırdı. Düzenli bir başlangıç durumundan, uzak gelecekte termal çarpan içeren bir parçacık tayfı elde etti [1, 2]. Hesapta metrik klasik bir arka plandır.

## Geç gelen bir ışını geriye doğru izleyelim

$G=c=\hbar=k_B=1$ olsun. Geç zamanda dışarı kaçan bir ışını, uzak gözlemcinin gecikmeli zamanı $u$ ile etiketleyelim. Erken bölgede düzgün bir ışın koordinatına $U$, ufku belirleyen son kaçış sınırına $U_H$ diyelim. Geç zamanda geometrik optik yaklaşımında

$$
U_H-U\simeq C e^{-\kappa u},\qquad C>0
$$

olur. $\kappa>0$ son durağan kara deliğin yüzey kütleçekimidir. Bu bağıntı geç gelen ışınların erken bölgede ne kadar dar bir aralığa sıkıştığını söyler. Uzakta pozitif frekanslı $e^{-i\omega u}$ kipini, $u=-\ln[(U_H-U)/C]/\kappa$ yazıp geri taşıyalım:

$$
e^{-i\omega u}\simeq \left(\frac{U_H-U}{C}\right)^{i\omega/\kappa},\qquad U<U_H.
$$

Üstel bağıntının kaynağı için Schwarzschild örneğine bakalım. $r_s=2M$ ve $r_*=r+2M\ln|r/(2M)-1|$ ile dışarı giden ışın $u=t-r_*$ sabitini taşır. İleri zaman $v=t+r_*$ sonlu kalırken $u=v-2r_*$ büyür. Ufka yakınken $u\simeq-4M\ln(r-r_s)+\text{sabıt}$ davranışı, uygun ölçekler logaritmaya katıldığında, $\kappa=1/(4M)$ değerini ve üstel ilişkiyi verir. Düzgün bir çöküşte erken ışın etiketinin kritik değere uzaklığı, bu yakınlıkla ilk mertebede orantılıdır [2].

## Frekans karışımı nasıl sıcaklığa dönüşür?

**Bogoliubov katsayıları** $\alpha$ ve $\beta$, bir kipin eski pozitif ve negatif frekanslı kipler üzerindeki katsayılarıdır. Kuantum kuramında $\beta$ sıfırdan farklıysa erken vakumda geç zaman parçacık sayısının beklenti değeri sıfırdan farklıdır. Yukarıdaki kuvveti Fourier çözümlemek için $x=U_H-U>0$ ve $b=\omega/\kappa$ alalım. Bir yakınsama çarpanı ile iki integral şu aynı Laplace dönüşümüne indirgenir:

$$
\int_0^\infty x^{ib}e^{-(\epsilon\pm i\omega')x}\,dx
=\Gamma(1+ib)(\epsilon\pm i\omega')^{-1-ib},\qquad \epsilon>0.
$$

$\Gamma$ gama fonksiyonudur ve $\omega'>0$ erken bölgedeki frekanstır. $\epsilon\to0^+$ iken karmaşık sayının açısı iki işaret için $\pm\pi/2$ olur. Dolayısıyla küçük ve büyük genliğin büyüklük oranı $e^{-\pi b}$, karelerinin oranı $e^{-2\pi\omega/\kappa}$ çıkar. Uygun normalize edilmiş geç zaman dalga paketlerinde bozonik Bogoliubov normalizasyonu, bu ayrıntılı denge oranından

$$
\bar n_{\omega}^{\,\mathrm{ufuk}}=\frac{1}{e^{2\pi\omega/\kappa}-1},
\qquad T_H=\frac{\kappa}{2\pi}
$$

Planck çarpanını verir. Bu kısa hesap geç zaman yaklaşımıdır. Sürekli frekanslı tek bir kipi normalleştirilebilir bir dalga paketi gibi kullanmak sonsuzluklara yol açar [2, 3].

## Dedektöre gerçekten ne ulaşır?

Işınım dış bölgedeki eğrilikten de saçılır. Schwarzschild'de kütlesiz skaler alan için açısal momentum etiketi $\ell$ olan bir kipin sonsuza ulaşma olasılığı $\Gamma_\ell(\omega)$ ile gösterilir. Uzak tayfta Planck çarpanı bu **geçirgenlik katsayısıyla** çarpılır. Kuyrukta ya da düşük frekansta ölçülecek sinyali yorumlarken bu ayrım önemlidir [4]. Fiziksel birimlerde Schwarzschild sıcaklığı $T_H=\hbar c^3/(8\pi GMk_B)$ olur. Kütleyi iki katına çıkarınca sıcaklık yarıya düşer. Sonuç yarı klasik bir kuramsal öngörüdür. Alanın geri tepkisi ve buharlaşmanın son evresi ek dinamik gerektirir.

![Schwarzschild uzayzamanında ışınsal sınırlar.](/illustrations/schwarzschild-penrose.svg)

*Bu şema ideal Schwarzschild uzantısının nedensel yapısını gösterir. Hawking hesabındaki çöken yıldızın erken bölgesi ayrıca modellenir.*

## Kaynakça

1. Hawking, [Black hole explosions?](https://doi.org/10.1038/248030a0) (1974).
2. Hawking, [Particle Creation by Black Holes](https://doi.org/10.1007/BF02345020) (1975).
3. Unruh, [Notes on black-hole evaporation](https://doi.org/10.1103/PhysRevD.14.870) (1976).
4. Page, [Particle emission rates from a black hole](https://doi.org/10.1103/PhysRevD.13.198) (1976).

## Bağlantılı okumalar

- [Eğri uzayzamanda kuantum alan teorisi](/library/k/k-04-egri-uzayzamanda-kuantum-alan-teorisi/)
- [Kara delik mekaniği ve termodinamiği](/library/e/e-10-kara-delik-mekanigi-ve-termodinamigi/)

<a href="/downloads/topic/p-08.md" download="topic-p-08.md">Markdown olarak indir (.md)</a>
