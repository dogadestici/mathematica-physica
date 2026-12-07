---
title: "Bağlantılar, paralel taşıma ve geodezikler"
description: "Kovaryant türev, paralel taşıma ve geodezik denklemi."
contentType: topic
status: ready
topicId: "C.04"
groupCode: "C"
prerequisites: ["C.01", "C.03"]
prerequisiteReview: mapped
relatedTopics: ["C.01", "C.03"]
scope: |
  Kovaryant türeve duyulan ihtiyaç, afin bağlantı, Christoffel sembolleri, dönüşüm yasası, paralel taşıma, torsiyon, metrik uyumluluk, Levi-Civita bağlantısının varlığı/tekliği, Koszul formülü, geodezik denklemi, afin parametrizasyon, üstel dönüşüm, normal koordinatlar, geodezik sapmaya giriş.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "İleri bağlantılar", "Kaynakça"]
---

<div data-reading-tools data-record-id="C.04" data-record-type="topic"></div>

## Okuma rehberi

Bir vektörün değişip değişmediğini anlamak için önce iki vektörü karşılaştırmamız gerekir. Fakat eğri bir yüzeyin iki ayrı noktasındaki teğet vektörler farklı teğet düzlemlerinde yaşar. Bunları nasıl karşılaştıracağız?

Bir **bağlantı** bu soruya yerel bir karşılaştırma kuralı verir. Önce neden sıradan türevin yeterli olmadığını göreceğiz; sonra paralel taşımayı ve geodezikleri bu kuralla kuracağız. [Manifoldlar](/library/c/c-01-manifoldlar-ve-diferansiyellenebilir-yapilar/) ile [metrik geometrisi](/library/c/c-03-tensorler-ve-metrik-geometrisi/) ön bilgidir [1, 2].

Düz bir kâğıtta iki ayrı noktadaki okları aynı yöne bakıyor mu diye karşılaştırmak kolay görünür. Peki bunu bir kürenin yüzeyinde, okları yüzeyden kaldırmadan nasıl yaparız? Kuzey kutbundan bir oku ekvatora taşıyıp farklı bir yoldan geri getirirseniz sonuç izlediğiniz yola bağlı olabilir.

Tullio Levi-Civita’nın paralel taşıma fikri, eğri bir geometride bu karşılaştırmanın nasıl yapılacağını açıklayan araçlardan biriydi. Jan Schouten da bağlantı kavramıyla ilgili sonuçları bağımsız geliştirdi [tarihsel bağlam](https://mathshistory.st-andrews.ac.uk/Biographies/Schouten/). Bağlantı yalnızca koordinat sembollerinden ibaret değildir; hangi taşıma kuralını seçtiğimizi söyler. Aşağıda kapalı bir yolun ardından ortaya çıkan farkın eğrilikle nasıl ilişkili olduğunu göreceğiz.

## Koordinat bazının da değiştiğini unutmayalım

Düzlemde orijinden uzaklaşırken yönü her yerde aynı olan bir ok düşünelim. Kartezyen bazda bileşenleri sabit olabilir. Kutupsal koordinatlarda ise $\partial_r$ ve $\partial_\phi$ baz yönleri bulunduğumuz noktaya göre değişir. Bu nedenle yalnız bileşenlerin türevini almak, okun gerçek geometrik değişimini tek başına vermez: bazın değişimini de hesaba katmalıyız.

**Tanım — Afin bağlantı.** $X,Y$ düzgün vektör alanlarına $\nabla_XY$ vektör alanını atayan, $X$'te fonksiyonlarla doğrusal ve $Y$'de Leibniz kuralını sağlayan işlemdir:

$$
\nabla_{fX+gZ}Y=f\nabla_XY+g\nabla_ZY,\qquad
\nabla_X(fY)=X(f)Y+f\nabla_XY.
$$

$\nabla_XY$, $Y$'nin $X$ yönündeki **kovaryant türevi**dir. Koordinat bazının değişimini

$$
\nabla_{\partial_i}\partial_j=\Gamma^k{}_{ij}\partial_k
$$

ile gösterirsek

$$
(\nabla_XY)^k=X^i(\partial_iY^k+\Gamma^k{}_{ij}Y^j)
$$

bulunur. $\Gamma^k{}_{ij}$ bağlantı katsayılarıdır. Genel olarak tensör bileşenleri gibi dönüşmezler; koordinat değişiminde dönüşümün ikinci türevlerini de içeren ek terim ortaya çıkar. Buna rağmen bütün $\nabla_XY$ bir vektör alanıdır [1].

## Paralel taşıma

Bir $\gamma(t)$ eğrisi boyunca $V(t)$ vektörünü düşünelim. **Paralel taşıma**, vektörün eğri yönündeki kovaryant türevinin sıfır olmasıdır:

$$
\frac{DV^k}{dt}=\frac{dV^k}{dt}+\Gamma^k{}_{ij}\dot\gamma^iV^j=0.
$$

Başlangıç vektörü verildiğinde bu doğrusal diferansiyel denklem, uygun düzgünlük altında yol boyunca vektörü belirler. Farklı yollar genel olarak farklı sonuçlar verebilir; bu yol bağımlılığı eğrilikle ilişkilidir. “Paralel” sözcüğünün anlamı seçilen bağlantıya bağlıdır.

## Hangi bağlantıyı seçiyoruz?

Bir manifold tek başına tek bir bağlantı belirlemez. Metriğimiz varsa sık kullanılan doğal seçimi iki koşulla buluruz. **Torsiyon**

$$
T(X,Y)=\nabla_XY-\nabla_YX-[X,Y]
$$

ile tanımlanır. Bağlantı **metrikle uyumlu** ise $\nabla g=0$'dır: paralel taşınan vektörlerin metrikle hesaplanan iç çarpımları yol boyunca korunur.

**Levi-Civita teoremi:** Düzgün bir pseudo-Riemann metriği için torsiyonsuz ve metrikle uyumlu tek bağlantı vardır [1, 2]. Bileşenleri

$$
\Gamma^k{}_{ij}=\frac12g^{k\ell}(\partial_i g_{j\ell}+\partial_j g_{i\ell}-\partial_\ell g_{ij})
$$

olur. Bu formül keyfî bir afin bağlantı için değil, tam olarak bu iki koşulla seçilen bağlantı içindir.

## Geodezik: kendi hızını paralel taşımak

Bir eğrinin hız vektörü yol boyunca kendisine paralel taşınıyorsa eğriye, uygun parametreyle, **geodezik** deriz:

$$
\nabla_{\dot\gamma}\dot\gamma=0,\qquad
\ddot x^k+\Gamma^k{}_{ij}\dot x^i\dot x^j=0.
$$

Buradaki parametreye **afin parametre** denir. Parametreyi doğrusal olmayan bir biçimde değiştirince aynı geometrik yol genel olarak sağ tarafı sıfır olmayan bir denkleme uyar. Riemann geometrisinde yeterince kısa geodezik parçaları yerel olarak uzunluğu en aza indirir; bunun bütün geodezik için küresel minimum anlamına gelmediğine dikkat edin. Lorentz geometrisinde zaman benzeri geodezikler için uzunluk yorumu farklıdır [2].

## Örnek: düzlemde kutupsal koordinatlar

$ds^2=dr^2+r^2d\phi^2$ için $r>0$ bölgesinde Levi-Civita formülünden sıfırdan farklı katsayılar

$$
\Gamma^r{}_{\phi\phi}=-r,\qquad
\Gamma^\phi{}_{r\phi}=\Gamma^\phi{}_{\phi r}=\frac1r
$$

bulunur.

Örneğin ilk katsayıyı açıkça hesaplayalım. Metrik bileşenleri $g_{rr}=1$, $g_{\phi\phi}=r^2$ ve $g_{r\phi}=0$; ters metrikte $g^{rr}=1$'dir. Levi-Civita formülünde

$$
\Gamma^r{}_{\phi\phi}=-\tfrac12g^{rr}\partial_r g_{\phi\phi}=-\tfrac12(2r)=-r.
$$

Aynı formülle $\Gamma^\phi{}_{r\phi}=\tfrac12g^{\phi\phi}\partial_r g_{\phi\phi}=\tfrac12(r^{-2})(2r)=1/r$ bulunur. Dolayısıyla

$$
\ddot r-r\dot\phi^2=0,\qquad
\ddot\phi+\frac{2}{r}\dot r\dot\phi=0
$$

olur. İkinci denklem $\frac{d}{dt}(r^2\dot\phi)=0$ diye de yazılır. Buradaki ek terimler düzlemde gerçek bir kuvvetin varlığını göstermez; dönen ve ölçeği değişen kutupsal bazdan gelir. Kartezyen koordinatlarda aynı geodezik $\ddot x=\ddot y=0$ ile verilen doğru çizgisidir. $r=0$ noktasında kutupsal harita geçerli değildir; hesabı başka bir haritayla sürdürürüz.

## Yerel geometriye açılan kapı

Bir noktadan verilen başlangıç hızıyla çıkan geodeziği belirli bir süre izlemek, uygun yerel bölgede **üstel dönüşümü** tanımlar. Bu dönüşümün verdiği normal koordinatlarda seçilen noktada Levi-Civita katsayıları sıfır yapılabilir. Bu, eğriliğin o noktada mutlaka sıfır olduğu anlamına gelmez: bağlantının türevleri ve eğrilik kalabilir [1].

Birbirine yakın geodeziklerin ayrılmasının eğrilikle ilişkisi **geodezik sapma** denkleminde incelenir. Bu, bağlantının tek bir yol üzerindeki etkisinden yol ailesinin davranışına geçiştir; eğrilik tensörünün işaret konvansiyonu seçilmeden sapma formülünün işareti karşılaştırılmamalıdır.

Brook ve Stevens [2025 ön baskılarında](https://arxiv.org/abs/2504.04674), Kerr geometrisinde null geodeziklerin uzatılabilirliği ile eğrilik skalerlerinin davranışını karşılaştırıyor. Bu, bir yolun yerel denklemi ile bütün uzayzamandaki kaderinin farklı sorular olduğunu somutlaştırır.

## Kaynakça

1. David Tong, *General Relativity*, Bölüm 3, bağlantı, paralel taşıma ve geodezikler. [Cambridge açık ders notu](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S3.html).
2. Sean M. Carroll, *Lecture Notes on General Relativity*, Bölüm 3. [Açık ders notu](https://arxiv.org/abs/gr-qc/9712019).
3. MIT OpenCourseWare, *Geometry of Manifolds*, Riemann geometrisi ve geodezikler dersleri. [Açık ders notları](https://ocw.mit.edu/courses/18-965-geometry-of-manifolds-fall-2004/pages/lecture-notes/).


<a href="/downloads/topic/c-04.md" download="topic-c-04.md">Markdown olarak indir (.md)</a>
