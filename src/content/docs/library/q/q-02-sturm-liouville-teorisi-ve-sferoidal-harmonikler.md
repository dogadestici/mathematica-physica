---
title: "Sturm–Liouville teorisi ve sferoidal harmonikler"
description: "Özadjoinlik, sınır koşulları, özdeğerler ve sferoidal açısal denklem."
contentType: topic
status: ready
topicId: "Q.02"
groupCode: "Q"
prerequisites: ["F.08", "J.04"]
prerequisiteReview: mapped
relatedTopics: ["F.08", "J.04"]
scope: |
  Özadjoinlik, sınır koşulları, özdeğerler ve sferoidal açısal denklem.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Q.02" data-record-type="topic"></div>

## Bir tel neden belli sesler çıkarır?

Bir gitar telini çektiğimizde tel istediği herhangi bir frekansta bağımsızca titreşmez. İki ucu sabitse ancak bu koşula uyan titreşim biçimleri kalıcı durabilir. Aynı matematiksel soru 19. yüzyılda Sturm ve Liouville'in diferansiyel denklemler çalışmalarında sistematik bir çerçeveye kavuştu. Bugün bu çerçeve hem titreşimlerde hem de dalga denklemlerinin açısal parçalarında karşımıza çıkar [1].

Bir **özdeğer problemi**, hangi $\lambda$ sayıları için verilen sınır koşullarını sağlayan sıfırdan farklı $y$ fonksiyonları bulunduğunu sorar. Bu fonksiyonlara **özfonksiyon** denir. Yaygın Sturm–Liouville biçimi

$$
-\frac{d}{dx}\left(p(x)\frac{dy}{dx}\right)+q(x)y=\lambda w(x)y
$$

şeklindedir. $p>0$ ve $w>0$ olsun; $w$ ağırlık fonksiyonudur. Denklemin kendisi yetmez: hangi aralıkta çalıştığımızı ve uçlardaki koşulları da söylemeliyiz.

## Uçları sabit tel

$0<x<L$ aralığında $p=w=1$, $q=0$ seçelim. Denkleme $y(0)=y(L)=0$ sınır koşullarını ekleriz. $\lambda=k^2>0$ için genel çözüm $y=A\sin kx+B\cos kx$'tir. İlk koşul $B=0$, ikincisi sıfırdan farklı çözüm için $\sin kL=0$ verir. Demek ki

$$
k_n=\frac{n\pi}{L},\quad \lambda_n=\left(\frac{n\pi}{L}\right)^2,\quad y_n(x)=\sin\frac{n\pi x}{L},\quad n=1,2,\ldots.
$$

$n$ büyüdükçe telin içindeki düğüm sayısı artar. Frekansla $\lambda$ arasındaki kesin ilişki fiziksel dalga denklemindeki katsayılara bağlıdır; burada yalnızca uzaysal özdeğer problemini çözdük.

## Ortogonallik neden ortaya çıkar?

İki çözüm $y_m,y_n$ için denklemleri sırasıyla $y_n,y_m$ ile çarpıp çıkaralım. Uygun öz-eşlenik sınır koşullarında sınır terimi sıfır olur ve

$$
(\lambda_m-\lambda_n)\int_a^b w(x)y_m(x)y_n(x)\,dx=0.
$$

Özdeğerler farklıysa integral sıfırdır. Buna $w$ ağırlığına göre **ortogonallik** denir. Yukarıdaki telde bu, farklı sinüs biçimlerinin birbirine dik olmasıdır. Tamlık ve özdeğerlerin özellikleri için katsayıların ve sınır koşullarının ayrıca uygun varsayımları sağlaması gerekir [1].

## Küreden sferoide

Bir kürede açısal denklem, $x=\cos\theta$ konunca ilişkili Legendre denklemine götürür. Sferoidal bir örnek ise

$$
\frac{d}{dx}\left[(1-x^2)\frac{dS}{dx}\right]+\left[\lambda+\gamma^2(1-x^2)-\frac{m^2}{1-x^2}\right]S=0,\qquad -1<x<1.
$$

Burada $m$ açısal mod sayısı, $\gamma$ ise küresel durumdan sapmayı belirleyen parametredir. Uçlarda uygun düzgünlük koşulları özdeğerleri seçer. $\gamma=0$ olduğunda denklem ilişkili Legendre denklemine döner ve düzgün çözümler için $\lambda=\ell(\ell+1)$ bulunur. $x=\pm1$ uçları tekil olduğundan bu örneği düzenli uçlu tel problemiyle aynı teoremin bütün varsayımlarını sorgulamadan özdeşleştirmeyelim [2].

Dönen kara deliklerde Teukolsky denkleminin açısal parçası **spin ağırlıklı** sferoidal harmoniklere götürür; yukarıdaki denklem onların skaler örneğidir, genel spin denklemi değildir. Ayrılma sabitinin işareti ve tanımı kaynaklar arasında değişebilir [3].

## Kaynakça

1. NIST DLMF, [Diferansiyel denklemler ve Sturm–Liouville problemleri](https://dlmf.nist.gov/1.13).
2. NIST DLMF, [Sferoidal dalga denklemi](https://dlmf.nist.gov/30.2).
3. S. A. Teukolsky, “Perturbations of a rotating black hole”, *Astrophysical Journal* **185** (1973), [doi:10.1086/152444](https://doi.org/10.1086/152444).

<a href="/downloads/topic/q-02.md" download="topic-q-02.md">Markdown olarak indir (.md)</a>
