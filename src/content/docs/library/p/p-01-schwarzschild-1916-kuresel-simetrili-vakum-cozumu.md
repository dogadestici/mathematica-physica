---
title: "Schwarzschild 1916: Küresel simetrili vakum çözümü"
description: "Özgün koordinatları ve modern alan yarıçapını ayırarak çözümün merkezi hesabı."
contentType: topic
status: ready
topicId: "P.01"
groupCode: "P"
prerequisites: ["E.01"]
prerequisiteReview: mapped
relatedTopics: ["E.01"]
scope: |
  Özgün koordinatları ve modern alan yarıçapını ayırarak çözümün merkezi hesabı.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.01" data-record-type="topic"></div>

## Cepheden gelen çözüm

Einstein Kasım 1915'te genel göreliliğin alan denklemlerinin son biçimini sunduğunda, bu doğrusal olmayan denklemlerin kesin çözümlerini bulmak zor bir problem gibi görünüyordu. Karl Schwarzschild o sırada savaşta görev yapıyordu. Aynı yılın sonunda küresel simetrili bir kütlenin alanını betimleyen kesin çözümü elde etti; çalışması 13 Ocak 1916'da Prusya Bilimler Akademisi'ne sunuldu [1, 2].

Bu makaleyi okurken iki tarihi birbirinden ayıralım: Schwarzschild'in 1916'da bulduğu dış vakum geometrisi ile olay ufkunun bugün kullandığımız küresel yorumu aynı anda tamamlanmış değildi. Çözümün koordinatları, tekilliklerin anlamı ve kara delik yorumu daha sonraki çalışmalarla aydınlandı. Şimdi özgün makaledeki geometriye modern bir hesapla ulaşalım.

## Soru ve varsayımlar

Kütle dağılımının **dışında** madde bulunmasın; elektrik yükü ve kozmolojik sabit sıfır olsun. Alanın zamandan bağımsız ve küresel simetrik olduğu dış bölgeyi ele alalım. $R_{\mu\nu}=0$ vakum alan denklemleridir. Buradaki $R_{\mu\nu}$, metrikten ve onun türevlerinden kurulan Ricci tensörüdür. Ricci'nin sıfır olması bütün eğriliğin sıfır olduğu anlamına gelmez.

Önce $G=c=1$ kullanalım ve $r$'yi **alan yarıçapı** olarak seçelim: Simetri kürelerinin alanı $4\pi r^2$'dir. $r$ merkezden ölçülen düzlemsel cetvel mesafesi olmak zorunda değildir. En genel statik, küresel simetrili metrik uygun koordinatlarda

$$
ds^2=-e^{2\nu(r)}dt^2+e^{2\lambda(r)}dr^2+r^2(d\theta^2+\sin^2\theta\,d\phi^2)
$$

şeklinde yazılır. Bilinmeyenler $\nu$ ve $\lambda$ fonksiyonlarıdır; kesme işareti $r$'ye göre türevi gösterir. Zamansal işaret eksi seçilmiştir. Bu koordinat biçimi aşağıdaki hesapta dış statik bölgede kullanılır.

## Vakum denklemlerini çözmek

Metrikten bağlantı katsayıları ve Ricci tensörü hesaplanıp vakum koşulu uygulandığında, bağımsız bileşenlerden şu denklemler elde edilir [3]:

$$
 e^{-2\lambda}(2r\lambda'-1)+1=0,
 \qquad e^{-2\lambda}(2r\nu'+1)-1=0.
$$

İlk denklemde $f(r)=e^{-2\lambda(r)}$ diyelim. $f'=-2\lambda'f$ olduğundan denklem

$$
rf'+f=1,\qquad (rf)'=1
$$

halini alır. İntegrasyon sonucu $f=1-C/r$ bulunur. İkinci denklemle birinciyi topladığımızda $\nu'+\lambda'=0$ çıkar. Dolayısıyla $e^{2\nu}=A e^{-2\lambda}=A(1-C/r)$ olur. Sonsuzda zaman koordinatını düz uzay zamanıyla uyumlu normalize edersek $A=1$ seçilir.

Sabit $C$ için zayıf alan sınırına bakarız: $g_{tt}\simeq-(1+2\Phi/c^2)$ ve Newton potansiyeli $\Phi=-GM/r$ olduğundan $C=2GM/c^2$ bulunur. Böylece birimleri geri koyduğumuzda

$$
ds^2=-\left(1-\frac{2GM}{c^2r}\right)c^2dt^2
+\frac{dr^2}{1-2GM/(c^2r)}+r^2d\Omega^2,
\quad d\Omega^2=d\theta^2+\sin^2\theta\,d\phi^2.
$$

Buradaki $M$, uzak alandan ölçülen kütle parametresidir. Vakum küresel dış bölgede bu hesap, kaynak maddenin merkezde nokta gibi fiziksel olarak var olduğunu varsaymaz: Bir yıldızın uygun dış bölgesi için de geçerlidir. Ancak yıldızın içini betimlemek için madde denklemleri ve uygun eşleştirme gerekir.

## Makaledeki yarıçap ile bugünkü yarıçap

Schwarzschild, Einstein'ın o zamanki koordinat koşuluna uyacak farklı değişkenler kullandı. Özgün makalede radyal değişken $\rho$ ile modern alan yarıçapı $r$, uygun gösterimde $r^3=\rho^3+r_s^3$ bağıntısıyla ilişkilidir; $r_s=2GM/c^2$ [1, 3]. Dolayısıyla $\rho>0$ özgün dış bölgede $r>r_s$'ye karşılık gelir. Formülleri karşılaştırırken aynı sembolün farklı koordinatlarda kullanılması kolayca karışıklık yaratır.

Bugünkü biçimde $r=r_s$'de $g_{rr}$ ıraksar. Bunu hemen fiziksel bir sonsuzluk sayamayız. Örneğin ileri Eddington–Finkelstein zamanı $v=t+r_*/c$ ile ve

$$
r_*=r+r_s\ln\left|\frac r{r_s}-1\right|
$$

tanımıyla metrik

$$
ds^2=-\left(1-\frac{r_s}{r}\right)c^2dv^2+2c\,dv\,dr+r^2d\Omega^2
$$

olur; bu bileşenler $r=r_s$'de düzgündür. Bu geçiş dış bölgeden uygun uzantıya yapılır; ufkun kara delik olay ufku olarak küresel yorumu için yalnızca yerel koordinat dönüşümünden fazlası gerekir.

## Eğrilik gerçekten nerede sonsuz?

Koordinat seçiminden bağımsız bir nicelik olan Kretschmann skaleri, yani Riemann eğrilik tensörünün kendiyle daralması, bu çözümde

$$
K=R_{abcd}R^{abcd}=\frac{48G^2M^2}{c^4r^6}
$$

şeklindedir. $r=r_s$'de sonlu, $r\to0$ iken ıraksaktır. Böylece dış koordinatların ufuktaki sorunu ile ideal çözümün $r=0$ eğrilik tekilliği ayırt edilir. Bunun fiziksel bir yıldızın merkezinde mutlaka gerçekleştiğini söyleyemeyiz: Dış vakum çözümü yıldızın maddesinin içine doğrudan uygulanmaz.

## Okuma soruları

1. $r\gg r_s$ iken metrik bileşenleri hangi düz uzay değerlerine yaklaşır?
2. Yukarıdaki ilk vakum denkleminde $f=1-C/r$ sonucunu yerine koyarak doğrulayın.
3. Alan yarıçapının tanımı ile bir $t=\mathrm{sabıt}$ dilimindeki radyal uzunluk arasındaki farkı açıklayın.
4. $K$'nin ufukta sonlu olması neden tek başına bütün küresel uzantıyı tarif etmez?

Daha geniş geometrik bağlam için [Schwarzschild uzayzamanı](/library/e/e-01-schwarzschild-uzayzamani/) bölümüne dönebilirsiniz.

## Kaynakça

1. Schwarzschild (1916), özgün makalenin İngilizce çevirisi, [arXiv:physics/9905030](https://arxiv.org/abs/physics/9905030).
2. Schwarzschild ve Einstein arasındaki yazışmalar üzerine tarihsel inceleme, [arXiv:2312.01865](https://arxiv.org/abs/2312.01865).
3. Fromholz, Poisson ve Will (2013), “The Schwarzschild metric: It's the coordinates, stupid!”, [arXiv:1308.0394](https://arxiv.org/abs/1308.0394).
4. Eddington (1924), “A Comparison of Whitehead's and Einstein's Formulae”, [DOI](https://doi.org/10.1038/113192a0).

<a href="/downloads/topic/p-01.md" download="topic-p-01.md">Markdown olarak indir (.md)</a>
