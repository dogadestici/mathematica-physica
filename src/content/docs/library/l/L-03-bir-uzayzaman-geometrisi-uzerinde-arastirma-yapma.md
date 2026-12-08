---
title: "Bir uzayzaman geometrisi üzerinde araştırma yapma"
description: "Matematiksel fiziğe araştırma odaklı, kaynaklı bir giriş."
contentType: topic
status: ready
topicId: "L.03"
groupCode: "L"
prerequisites: ["C.03", "C.04", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["C.03", "C.04", "D.03"]
scope: |
  Koordinatlar/parametreler, imza, determinant/ters metrik, tanım bölgesi, Christoffel, eğrilik/değişmezler, alan denklemi ve kaynak doğrulama, ufuk/tekillik, enerji koşulları, açık/gizli simetriler, geodezik/Hamiltonian, integrallenebilirlik/süperintegrallenebilirlik, alan ayrılabilirliği, pertürbasyon, analitik/sayısal kontrol. Her projede tüm adımların gerekli olmadığını belirt.
outline: ["0. Okuma rehberi", "1. Hikâye", "2. Kalem ve kâğıt", "3. Konunun alandaki yeri", "4. Güncel literatür haritası", "5. Araştırmacının not defteri", "6. Kaynakça ve doğrulama kaydı"]
---

<div data-reading-tools data-record-id="L.03" data-record-type="topic"></div>

## Bir metriğe bakmak: ne biliyoruz, neyi henüz bilmiyoruz?

Elimize bir uzayzaman metriği verildiğini düşünelim. Bir denklem satırında $g_{\mu\nu}$ bileşenleri yazıyor. Bundan hemen “bir kara delik bulduk” sonucuna varabilir miyiz? Hayır. Önce hangi noktalardan söz ettiğimizi, hangi kuramın denklemlerini çözdüğümüzü ve koordinatların nerede geçerli olduğunu bilmeliyiz. Araştırma, hesap makinesine formülü girmekten önce bu soruları açıkça yazmakla başlar.

1915 sonlarında Einstein alan denklemlerini ortaya koyduğunda bu doğrusal olmayan denklemlerin tam çözümlerinin nasıl bulunacağı açık bir soruydu. Karl Schwarzschild, küresel simetri ve statiklik varsayımları altında boşluk denklemlerini ele aldı; 1916’da yayımlanan çözüm, simetrinin zor bir problemi nasıl sadeleştirebileceğini gösterdi [1]. Ama çözümün hangi koordinatlarla ifade edildiği ve belli yarıçaplardaki görünür tekilliklerin ne anlama geldiği ayrı sorulardı. Daha sonra Eddington ve Finkelstein türü koordinatlar, ufukta bozulan bir koordinat gösteriminin kendisini fiziksel tekillikle karıştırmamayı açıkça gösterdi [2].

## İlk örnek: küresel simetrik boşluk

$G=c=1$ birimlerinde, $M>0$ ve $r>2M$ için Schwarzschild dış bölgesi

$$
ds^2=-\left(1-\frac{2M}{r}\right)dt^2+\left(1-\frac{2M}{r}\right)^{-1}dr^2+r^2(d\theta^2+\sin^2\theta\,d\phi^2)
$$

ile yazılır. $t$ zaman, $r$ alan yarıçapı, $\theta$ ve $\phi$ küresel açılardır. İmzamız $(-,+,+,+)$; bu formülün yazıldığı dış bölgede $\partial_t$ zaman benzeri, $\partial_\phi$ dönme yönündedir. $M$ uzunluk boyutundadır; sıradan birimlerde $M$ yerine $GM_{\rm fiziksel}/c^2$ geçer.

Metrik köşegendir; bu yüzden ters metriğin köşegen bileşenleri sıfır olmadıkları bölgede ilgili bileşenlerin tersidir. Determinant $g=-r^4\sin^2\theta$ olur. Kutuplarda $\sin\theta=0$ çıkması küresel açı koordinatlarının orada bozulmasını da yansıtır. Determinantı tek başına geometrik tekillik dedektörü saymak doğru değildir.

$\Gamma^\alpha{}_{\mu\nu}=\tfrac12g^{\alpha\beta}(\partial_\mu g_{\beta\nu}+\partial_\nu g_{\beta\mu}-\partial_\beta g_{\mu\nu})$ bağlantı katsayılarını, bunlar da eğrilik tensörünü verir. İşaret konvansiyonlarını kayıt altına alalım: farklı kaynaklarda Riemann tensörünün genel işareti ters seçilebilir. Schwarzschild dış bölgesinde $R_{\mu\nu}=0$; yani kozmolojik sabitsiz Einstein denklemlerinde burada enerji-momentum tensörü sıfırdır. Bu, merkezdeki kaynağın veya uzayzamanın her yerinin boş olduğu sonucunu tek başına vermez.

## Ufuk mu, eğrilik tekilliği mi?

$K=R_{\alpha\beta\gamma\delta}R^{\alpha\beta\gamma\delta}$ Kretschmann skaleridir: eğriliğin koordinat seçiminden bağımsız bir skaler ölçüsüdür. Bu çözümde

$$
K=\frac{48M^2}{r^6}.
$$

$r=2M$ için $K=3/(4M^4)$ sonludur; $r\to0$ iken ise ıraksar. Tek bir skalerin sonlu olması her problemde düzenliliği kanıtlamaz. Burada ayrıca ufukta düzgün kalan koordinatlar kurabiliriz: $v=t+r_*$ ve $dr_*/dr=(1-2M/r)^{-1}$ olsun. O zaman

$$
ds^2=-\left(1-\frac{2M}{r}\right)dv^2+2\,dv\,dr+r^2d\Omega^2,
\qquad d\Omega^2=d\theta^2+\sin^2\theta\,d\phi^2.
$$

Bu giriş yapan Eddington–Finkelstein gösteriminde metrik $r=2M$ üzerinde düzenlidir; $r=0$ ise eğrilik skaleriyle de görülen farklı bir sorundur. Olay ufkunun küresel tanımı yalnız bu yerel koordinat hesabından değil, uzayzamanın nedensel yapısından anlaşılır [2].

![Metrik incelemesinde koordinat, eğrilik ve fiziksel yorum adımları.](/illustrations/uzayzaman-inceleme.svg)

## Hareket ve simetri: bir hesap yapalım

Metrik $t$ ve $\phi$ değişkenlerine açıkça bağlı değildir. Bunlara karşılık gelen Killing vektörleri, uygun geodezik boyunca korunmuş nicelikler üretir. Birim kütleli parçacık ve öz zaman $\tau$ için $E=(1-2M/r)\,dt/d\tau$ ve $L=r^2d\phi/d\tau$ tanımlayalım. Hareketi simetri sayesinde ekvator düzlemine yerleştirip $g_{\mu\nu}\dot x^\mu\dot x^\nu=-1$ kullanırsak

$$
\dot r^2+\left(1-\frac{2M}{r}\right)\left(1+\frac{L^2}{r^2}\right)=E^2.
$$

Nokta $\tau$ türevidir. İkinci terim etkin potansiyeldir; dönüm noktaları $\dot r=0$ ile bulunur. Bu denklem parçacığın bütün küresel yörüngesini tek başına çizmez; başlangıç koşulları ve uygun koordinat bölgesi gerekir. Fotonlarda normalizasyon $-1$ yerine $0$ alınır.

## Kendi araştırmana aktarırken

İnceleme sırası soruya göre değişir: koordinat aralığı ve parametreler; ters metrik ve imza; eğrilik değişmezleri; seçilen kuramın alan denklemleri ve varsa kaynak; ufukların nedensel tanımı; Killing simetrileri ve geodezikler. Enerji koşulları yalnız belirli bir madde kaynağı tanımlandığında anlamlı biçimde sınanır. Gizli simetri, Killing tensörleri ve Hamilton–Jacobi ayrılması araştırılabilir; integrallenebilirlik veya süperintegrallenebilirlik için gerekli bağımsız korunumların ayrıca gösterilmesi gerekir. Kararlılık ve pertürbasyonlar da arka plan çözümünün bulunmasından farklı problemlerdir.

Yeni bir sonuç ararken hesapları bilinen limitlerde sınamak, farklı koordinatlarda skalerleri karşılaştırmak ve sayısal yörüngelerin korunum hatalarını izlemek iyi başlangıçtır. Örneğin dönme parametresi sıfıra giderken Kerr sonucunun Schwarzschild’e yaklaşması bir kontroldür; tek başına tüm hesabın kanıtı değildir.

## Kaynakça

1. Schwarzschild, K. (1916), [On the gravitational field of a mass point according to Einstein’s theory](https://arxiv.org/abs/physics/9905030), İngilizce çeviri.
2. Carroll, S. M., [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019), özellikle Schwarzschild geometrisi ve koordinatları.
3. Frolov, V. P., Krtouš, P. ve Kubizňák, D. (2017), [Black holes, hidden symmetries, and complete integrability](https://arxiv.org/abs/1705.05482).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [C.03 — Tensörler ve metrik geometrisi](/library/c/c-03-tensorler-ve-metrik-geometrisi/)
- [C.04 — Bağlantılar, paralel taşıma ve geodezikler](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/)
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/l-03.md" download="topic-l-03.md">Markdown olarak indir (.md)</a>
