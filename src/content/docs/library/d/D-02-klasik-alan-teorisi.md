---
title: "Klasik alan teorisi"
description: "Açıklamalar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "D.02"
groupCode: "D"
prerequisites: ["A.02", "C.03", "C.06"]
prerequisiteReview: mapped
relatedTopics: ["A.02", "C.03", "C.06"]
conceptIds: ["gauge", "electromagnetic-field"]
personIds: ["james-clerk-maxwell"]
referenceIds: ["maxwell-1865"]
scope: |
  Parçacık ve alan, sonsuz serbestlik dereceleri, skaler/vektör/tensör alanlar, Lagrangian yoğunluğu, alan Euler–Lagrange denklemleri, Klein–Gordon ve Maxwell alanı, gauge değişmezliği, Noether akımları, kanonik ve Hilbert enerji-momentum tensörleri, Belinfante yaklaşımına giriş, minimal/minimal olmayan bağlaşım, alanın geometriyle etkileşimi.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="D.02" data-record-type="topic"></div>

## Okuma rehberi

Bir parçacığın konumunu öğrenmek için her anda birkaç sayı yeterlidir. Bir göldeki su yüksekliğini betimlemek içinse her yerdeki yüksekliği söylememiz gerekir. **Alan** fikri bu ikinci tür betimlemedir: uzayzamanın her olayına bir değer ya da geometrik nesne atar. Burada alanları klasik, yani kuantumlaştırılmamış olarak ele alacağız [1, 2]. $c=1$ ve metrik imzası $(-,+,+,+)$ olsun.

Bir mıknatısın başka bir cisme uyguladığı etki aradaki boşluktan nasıl geçer? 19. yüzyılda alan fikri, etkileşimi yalnızca uzaktaki iki cisim arasında yazmak yerine uzayın her noktasındaki fiziksel büyüklüklerle düşünmenin bir yolunu açtı. James Clerk Maxwell’in [1865 makalesi](https://doi.org/10.1098/rstl.1865.0008), elektrik ve manyetik olguları dinamik bir alan çerçevesinde ele alan önemli bir adımdı.

Maxwell’in özgün gösterimi bugünkü kısa tensör denklemleriyle aynı değildi; modern alan kuramının bütün dilini de tek bir makaleye yüklememeliyiz. Fakat soru hâlâ tanıdıktır: Bir noktadaki alanın değişimi komşu noktalardaki değerlerle nasıl ilişkilidir? Şimdi bir alanı ve eylemini tanımlayarak parçacık mekaniğinden alan denklemlerine geçeceğiz.

## Alandan denkleme

Bir **skaler alan** $\phi(x)$ her olaya bir sayı atar; sıcaklık basit bir örnektir. Vektör alanı bir vektör, tensör alanı ise daha genel bir geometrik nesne atar. Alan, her konumda bağımsız değişebildiğinden sistemin sonsuz sayıda serbestlik derecesi vardır.

Eylem $S=\int\mathcal L\,d^4x$ olsun. **Lagrange yoğunluğu** $\mathcal L$, alanın ve birinci türevlerinin fonksiyonudur. Sınırda sıfır olan küçük $\delta\phi$ değişimleri için parçalı integrasyon yaparsak

$$
\delta S=\int\left[\frac{\partial\mathcal L}{\partial\phi}-\partial_\mu\left(\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\right)\right]\delta\phi\,d^4x.
$$

Her böyle değişimde $\delta S=0$ istenmesi köşeli parantezin sıfır olmasını gerektirir. Bu, alan için Euler–Lagrange denklemidir. Türev indisi $\mu=0,1,2,3$ değerlerini alır; tekrarlanan üst ve alt indisler toplanır.

## Skaler alan örneği

Gerçek bir alan ve potansiyel $V$ için

$$
\mathcal L=-\frac12\partial_\mu\phi\,\partial^\mu\phi-V(\phi),\qquad \Box\phi-V'(\phi)=0,
$$

burada $\Box=\partial_\mu\partial^\mu=-\partial_t^2+\nabla^2$ ve $V'$ sıradan türevdir. $V=m^2\phi^2/2$ seçimi Klein–Gordon denklemini verir. Uzaysal olarak sabit bir alan için denklem $\ddot\phi+m^2\phi=0$ olur: her noktası birlikte salınan basit bir osilatör elde ederiz. Buradaki $m$, seçilen doğal birimlerde kütle parametresidir.

## Elektromanyetik alan ve gauge

Dört-potansiyelden $A_\mu$ alan şiddetini $F_{\mu\nu}=\partial_\mu A_\nu-\partial_\nu A_\mu$ ile kurarız. $F$ elektrik ve manyetik alanı birlikte taşır. Bir $\chi$ fonksiyonu için $A_\mu\mapsto A_\mu+\partial_\mu\chi$ değişimi $F$'yi değiştirmez; buna **gauge serbestliği** denir. Farklı potansiyeller aynı fiziksel alanı anlatabilir.

$$
\mathcal L=-\frac14F_{\mu\nu}F^{\mu\nu}-J^\mu A_\mu,\qquad \partial_\mu F^{\mu\nu}=J^\nu.
$$

Bu ifade kaynaklı Maxwell denklemlerinin bir çiftini verir; diğer çift $\partial_{[\alpha}F_{\beta\gamma]}=0$ doğrudan $F=dA$ tanımından gelir. Köşeli parantez indislerde antisimetrikleştirmedir. Akım $J^\mu$ korunmalıdır: $\partial_\mu J^\mu=0$. Yukarıdaki denklemin türevini alıp $F$'nin antisimetrisini kullanarak bunu kontrol edebilirsiniz [1].

## Simetri ve enerji-momentum

Sürekli bir eylem simetrisi uygun koşullarda korunumlu bir **Noether akımı** verir: $\partial_\mu j^\mu=0$. Uzayzaman ötelemeleriyle ilişkili kanonik enerji-momentum tensörü

$$
T^\mu{}_{\nu,\mathrm{kan}}=\frac{\partial\mathcal L}{\partial(\partial_\mu\phi)}\partial_\nu\phi-\delta^\mu{}_{\nu}\mathcal L
$$

şeklindedir. Bu tensör her zaman simetrik değildir. Belinfante iyileştirmesi uygun türev terimleri ekleyerek ilgili koşullarda simetrik bir tensör sağlar. Genel görelilikte kullanılan **Hilbert tensörü** ise madde eyleminin metrikle değişiminden tanımlanır; ayrıntısı bir sonraki bölümdedir. Yerel tensörlerin farklı ifadeleri, uygun sınır koşulları altında aynı toplam korunan yükleri verebilir [1, 2].

## Eğri uzayzamana geçiş

Minimal bağlaşımda $\eta$ yerine $g$, hacim elemanı yerine $\sqrt{-g}\,d^4x$ kullanırız; skalerin birinci kovaryant türevi sıradan türevine eşittir. Örneğin $S_\phi=-\frac12\int\sqrt{-g}(g^{\mu\nu}\partial_\mu\phi\partial_\nu\phi+m^2\phi^2)d^4x$. Daha genel olarak $R\phi^2$ gibi eğrilikle doğrudan bağlaşım da eklenebilir; buna minimal olmayan bağlaşım denir. Demek ki yalnızca koordinat değişmezliği her olası alan teorisini tek başına seçmez.

![Bir skaler alanın konuma göre değişimini gösteren örnek eğri.](/illustrations/skaler-alan.svg)

Eğri örnek bir andaki tek boyutlu alan profilidir; alanın zamanla nasıl değiştiği, başlangıç verileri ve hareket denklemiyle belirlenir.

Kerr uzayzamanında alanların nasıl yayıldığı da araştırılmaya devam ediyor. Wardell ve Kavanagh’ın [2021 çalışması, 2024 revizyonu](https://arxiv.org/abs/2011.03548), dönen kara delik çevresindeki elektromanyetik pertürbasyonları inceliyor. Buradaki klasik Maxwell alanı ile bu özel eğri geometrideki araştırma arasında bir bağ kurabiliriz.

## Kaynakça

1. David Tong, [*Quantum Field Theory*, §1: Classical Field Theory](https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S1.html): alan eylemleri ve Noether teoremi.
2. David Tong, [*General Relativity*, §§3–4](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html): eğri uzayzamanda alanlar ve enerji-momentum.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [A.02 — Varyasyonlar hesabı ve durağan eylem ilkesi (Calculus of Variations)](/library/a/a-02-varyasyonlar-hesabi-ve-duragan-eylem-ilkesi-calculus-of-variations/)
- [C.03 — Tensörler ve metrik geometrisi](/library/c/c-03-tensorler-ve-metrik-geometrisi/)
- [C.06 — Diferansiyel formlar ve Cartan formalizmi](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kaynaklar
- [A Dynamical Theory of the Electromagnetic Field](/sources/#maxwell-1865)

### Araştırmacılar
- [James Clerk Maxwell](/people/#james-clerk-maxwell)

### Kavramlar
- [Gauge / Gauge](/catalogs/glossary/#gauge)
- [Elektromanyetik alan / Electromagnetic field](/catalogs/glossary/#electromagnetic-field)

<a href="/downloads/topic/d-02.md" download="topic-d-02.md">Markdown olarak indir (.md)</a>
