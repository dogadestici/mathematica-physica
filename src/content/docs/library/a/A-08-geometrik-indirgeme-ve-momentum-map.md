---
title: "Geometrik indirgeme ve momentum map"
description: "Simetrilerin Hamiltonyen faz uzayını nasıl daha küçük bir dinamik sisteme indirdiği."
contentType: topic
status: ready
topicId: "A.08"
groupCode: "A"
prerequisites: ["A.06", "A.07"]
prerequisiteReview: mapped
relatedTopics: ["A.05", "A.06", "A.07", "B.01", "C.07", "D.04"]
referenceIds: ["marsden-weinstein-1974", "marsden-symmetry-reduction-1981", "marsden-ratiu-1986", "sjamaar-lerman-1991", "mclachlan-modin-verdier-2016", "tokasi-pickl-2022", "arms-cushman-gotay-1991"]
conceptIds: ["momentum-map", "symplectic-reduction", "poisson-reduction"]
scope: |
  Grup etkileri, simplektik ve Hamiltonyen grup etkileri, momentum map (momentum haritası), eşdeğişimlilik, korunmuş nicelikler ve grup hareketleri, Marsden–Weinstein indirgemesi, düzenli değerler ve serbest/uygun grup etkisi koşulları, Poisson indirgemesi, serbestlik derecesinin azaltılması, merkezî kuvvet örneği ve görelilikte simetri indirgemesi.
outline: ["Okuma rehberi", "Simetriden indirgemeye", "Momentum haritası", "Marsden–Weinstein indirgemesi", "Merkezî kuvvet örneği", "Poisson yapısı ve tekil uzaylar", "Kaynakça"]
---

<div data-reading-tools data-record-id="A.08" data-record-type="topic"></div>


<a id="0-okuma-rehberi"></a>
## Okuma rehberi

Bir mekanik sistemin simetrisi çoğu zaman bir korunmuş nicelik verir. **Tanım — Simplektik indirgeme.** Uygun koşullarda momentum haritasının bir düzeyine geçip sonra o düzeyde aynı simetri yörüngesinde bulunan noktaları özdeşleştirerek hareketi daha küçük bir simplektik faz uzayında kurma yöntemidir [1, 2]. Böylece hem korunum yasası hem de simetrinin taşıdığı gereksiz serbestlik birlikte ele alınır; gereken düzenlilik koşulları aşağıda verilecektir.

[Simplektik geometri](/library/a/a-06-simplektik-geometri-symplectic-geometry/) ve [Noether teoremi](/library/a/a-07-noether-teoremi-ve-simetri/) önerilen ön bilgilerdir. Aşağıda $\omega=\sum_i dq^i\wedge dp_i$ ve $\iota_{X_H}\omega=dH$ işaret seçimi kullanılır; başka bir kaynak karşıt işaret seçerse momentum haritası ve Poisson parantezi tanımları birlikte uyarlanmalıdır.

Bu bölümün sonunda okur, bir grup etkisinin Hamiltonyen olup olmadığını tanıyabilir, momentum haritasını kurabilir, indirgenmiş uzayın hangi varsayımlarla simplektik olduğunu belirtebilir ve merkezî kuvvet örneğinde serbestlik derecesinin nasıl azaldığını hesaplayabilir.

<a id="1-hikaye"></a>
Bir sistemde aynı fiziksel düzeni yalnızca farklı açıdan döndürerek yeniden tarif ettiğimizi düşünelim. Bütün bu döndürülmüş durumları ayrı ayrı hesaplamak gereksiz tekrarlar yaratabilir. Simetriyi ve ona karşılık gelen korunmuş niceliği bulduktan sonra, gerçekten farklı hareketlerin kaldığı daha küçük bir uzay kurulabilir mi?

Bu düşünce 1970’lerde Marsden–Weinstein ve Meyer’in çalışmalarıyla modern simplektik indirgeme biçiminde sistematikleşti. İşlem “korunan sayıyı yerine koy ve bir koordinatı sil” kadar basit değildir: Önce uygun momentum değeri seçilir, sonra bu değeri koruyan grup etkisiyle bölüm alınır; uzayın düzgün olması için koşullar gerekir. [Geometrik indirgeme üzerine derleme](https://arxiv.org/abs/math/0501098). Merkezî kuvvet örneğinde bu soyut adımların nasıl hesap tasarrufu sağladığını göreceğiz.

## Simetriden indirgemeye

Bu bölümde aynı harfin büyük ve küçük yazılması farklı şeylere işaret ediyor. Önce onları tanıyalım: $P$, sistemin bütün mümkün konum ve momentum durumlarından oluşan **faz uzayıdır**. Küçük $p$ bir momentum bileşeni olabilir; $P$ ise uzayın tamamıdır. $z\in P$ yazdığımızda faz uzayının tek bir noktasını, yani sistemin o andaki bir durumunu seçeriz. Bu noktada $J(z)$, momentum haritasının o duruma atadığı değerdir. Örneğin $J(q,p)=p$ ise konumu 2, momentumu 3 olan durumda $J(2,3)=3$ olur.

Bir haritayı ad ve yönüyle görmek yardımcı olabilir: $J:P\to\mathfrak g^*$, “$P$'den bir durum al ve ona $\mathfrak g^*$ içinde bir değer ata” demektir. Burada $G$ simetri dönüşümlerinin grubu, $\mathfrak g$ onun sonsuz küçük dönüşümlerini içeren Lie cebiri, $\mathfrak g^*$ ise bu üreteçlere doğrusal olarak sayı atayan fonksiyonların uzayıdır. $J$ harfi ile $J(z)$ aynı şey değildir: ilki kuralın tamamı, ikincisi bu kuralın belirli bir $z$ durumundaki sonucudur.

Bazen $J(P)$ de yazılabilir: büyük $P$ bir küme olduğundan bu, tek bir değeri değil, $\{J(z):z\in P\}$ görüntü kümesini, yani haritanın bütün durumlarda aldığı değerleri belirtir. Benzer biçimde $J^{-1}(\mu)=\{z\in P:J(z)=\mu\}$, sonucu seçilen $\mu$ değerine eşit olan bütün durumların kümesidir. Üstteki $-1$ burada sayıların tersi değil, **ters görüntü** gösterimidir; haritanın terslenebilir olması gerekmez. Öteleme örneğinde $J(q,p)=p$ olduğundan $J^{-1}(3)$, momentumu 3 olan bütün $(q,3)$ noktalarından oluşur.

Somut bir örnekte bunlar daha kolay görünür. Doğrultu boyunca ötelemelerde $q\mapsto q+a$, $p\mapsto p$ alalım. Grup parametresi $a$ bir uzunluktur; bu simetrinin sonsuz küçük yönü $\partial_q$'dur. $\omega=dq\wedge dp$ için $\iota_{\partial_q}\omega=dp$. Dolayısıyla aşağıdaki tanımda $dJ=dp$ ve sabit sıfır seçilirse $J(q,p)=p$ elde edilir. Fiziksel anlamı şudur: öteleme simetrisine karşılık gelen momentum haritası, bu örnekte alıştığımız doğrusal momentumdur. Kaynağın kotanjant demeti için verdiği genel formül bu örneği kapsar [2, 8].

Noether teoremi, sürekli simetrileri hareket boyunca korunan niceliklerle ilişkilendirir. Burada $G$, çarpımı ve tersi düzgün olan bir **Lie grubu**; $\mathfrak g$, birim elemandaki teğet uzaydan gelen ve Lie paranteziyle donatılmış **Lie cebiri**; $\mathfrak g^*$ ise bu cebirin doğrusal fonksiyonlarından oluşan dual uzaydır [2].

**Tanım — Hamiltonyen grup etkisi ve momentum haritası.** Faz uzayı $P$ üzerindeki bir grup etkisi simplektik formu $\omega$ koruyorsa ve düzgün $J:P\to\mathfrak g^*$ dönüşümü her $\xi\in\mathfrak g$ için $J_\xi=\langle J,\xi\rangle$ bileşeniyle $dJ_\xi=\iota_{\xi_P}\omega$ koşulunu sağlıyorsa, etki Hamiltonyen, $J$ ise momentum haritasıdır [2]. Burada $\xi_P$, $\xi$ simetri üretecinin sonsuz küçük vektör alanıdır. $G=\mathrm{SO}(3)$ için $\mathfrak g^*$, standart iç çarpımla üç boyutlu vektörler gibi gösterilebilir ve momentum haritası açısal momentumu verir.

Jerrold Marsden ile Alan Weinstein, 1974 tarihli çalışmalarında simetrili sistemlerden yeni simplektik uzaylar kurmak için genel bir indirgeme çerçevesi geliştirdi; makaledeki örnekler dönme simetrili sistemleri, akışkanları ve genel göreliliği de kapsıyordu [1]. Bu yöntem yalnızca bir değişkeni sabitlemek değildir. Sabitlenen momentum değerini koruyan altgrup belirlenir ve bu altgrubun yörüngeleri bölüm uzayında tek bir durum sayılır [1, 2].

<a id="2-kalem-ve-kagit"></a>
## Momentum haritası

$(P,\omega)$ bir simplektik manifold olsun ve $G$, $P$ üzerinde $\omega$'yı koruyan soldan bir grup etkisiyle hareket etsin. Her grup elemanının $\omega$'yı koruması, etkinin simplektik olduğunu söyler. $\xi\in\mathfrak g$ için sonsuz küçük üreteç alanı

$$
\xi_P(z)=\left.\frac{d}{dt}\right|_{t=0}\exp(t\xi)\cdot z
$$

ve eşleşme fonksiyonu $J_\xi(z)=\langle J(z),\xi\rangle$ olsun. Bu sayfadaki işaret seçimine göre momentum haritası koşulu

$$
 dJ_\xi=\iota_{\xi_P}\omega
$$

eşitliğinin her $\xi$ için sağlanmasıdır [2]. Bu bağıntı, simetri yönündeki akışın Hamiltonyen bir fonksiyonla üretildiğini söyler. Bir grubun yalnızca simplektik dönüşümler yapması böyle bir global $J$'nin varlığını tek başına garanti etmez.

Momentum haritası eşdeğişimli seçilebiliyorsa

$$
J(g\cdot z)=\operatorname{Ad}_{g^{-1}}^*J(z)
$$

olur; burada soldan etki için standart eşlenik-dual gösterimi kullanılmıştır [2]. Bu eşitlik, faz uzayındaki simetrinin momentum değerleri üzerindeki etkisini tutarlı kılar. Eşdeğişimlilik sağlanmıyorsa sapma bir cocycle ile ölçülebilir; bu durumda indirgeme formüllerini eşdeğişimli durummuş gibi kullanmamak gerekir.

Simetrinin korunumu da bu tanımdan çıkar. $H$ grup etkisi altında değişmiyorsa $dH(\xi_P)=0$'dır. Hamiltonyen akış boyunca

$$
\frac{d}{dt}J_\xi(z(t))
=dJ_\xi(X_H)
=\omega(\xi_P,X_H)
=-dH(\xi_P)=0.
$$

Dolayısıyla $J$ sabittir. Bu, Noether teoreminin faz uzayındaki biçimidir; momentum haritası vektör değerli olduğunda her bileşen ayrı bir korunum yasası verir [2].

Bir konfigürasyon manifoldu $Q$ üzerindeki grup etkisi kotanjant demetine doğal biçimde yükseltilir. Kanonik bir-form $\theta$ ve $\omega=-d\theta=\sum_i dq^i\wedge dp_i$ için, yükseltilmiş etki Hamiltonyendir ve momentum haritası

$$
\langle J(q,p),\xi\rangle=p\bigl(\xi_Q(q)\bigr)
$$

şeklinde yazılır. Burada $p\in T_q^*Q$, $\xi_Q$ ise $Q$ üzerindeki sonsuz küçük üreteçtir [2]. Öteleme için bu formül toplam doğrusal momentumu, dönme için açısal momentumu verir.

## Marsden–Weinstein indirgemesi

Bir $\mu\in\mathfrak g^*$ momentum değerini sabitleyelim. Bu değeri koruyan altgrup

$$
G_\mu=\{g\in G\mid \operatorname{Ad}_{g^{-1}}^*\mu=\mu\}
$$

olsun. $J^{-1}(\mu)$ düzey kümesi $G$'nin tamamı altında değil, genel olarak yalnızca $G_\mu$ altında değişmez.

$G_\mu$'nün tanımındaki $g$ bir dönüşüm, $\mu$ ise önceden seçtiğimiz momentum değeridir. $\operatorname{Ad}_{g^{-1}}^*\mu=\mu$ şartı, o dönüşümün bu değeri değiştirmediğini söyler. Örneğin üç boyutta belirli sıfırdan farklı bir açısal momentum vektörü seçtiğimizde, bu vektörün ekseni etrafındaki dönmeler onu sabit tutar; başka bir eksen etrafındaki genel dönme ise yönünü değiştirir. Dolayısıyla sabitlediğimiz momentum düzeyini bölümlemek için bütün dönmeleri değil, düzeyi koruyan bu altgrubu kullanırız.

İndirgenmiş faz uzayı

$$
P_\mu=J^{-1}(\mu)/G_\mu
$$

olarak tanımlanır [1, 2]. **Tanım — İndirgenmiş faz uzayı.** $P_\mu$, momentum düzeyinde aynı $G_\mu$ yörüngesinde bulunan durumları tek nokta sayan bölüm uzayıdır. Burada $\mu$ düzenli değer demek, her $z\in J^{-1}(\mu)$ için $dJ_z:T_zP\to\mathfrak g^*$ örten olması demektir. Etki serbesttir, eğer hiçbir nokta özdeşlik dışı bir grup elemanı tarafından sabitlenmiyorsa. Etkinin uygun (proper) olması, $(g,z)\mapsto(g\cdot z,z)$ dönüşümünün kompakt kümelerin ters görüntülerini kompakt kümelere göndermesi demektir. Bu koşullar bölümün düzgün manifold yapısını güvenceye alır [1, 2]. Dahil etme $i:J^{-1}(\mu)\hookrightarrow P$ ve bölüm izdüşümü $\pi:J^{-1}(\mu)\to P_\mu$ için indirgenmiş iki-form tek olarak

$$
\pi^*\omega_\mu=i^*\omega
$$

eşitliğiyle belirlenir; bu koşullarda $\omega_\mu$ simplektiktir [1, 2]. Serbestlik ve düzgünlük koşulları teknik süs değildir: bunlar bölümün yerel olarak düzgün bir manifold olmasını sağlar.

Hamiltonyen $H$ de $G$-değişmezse, $J^{-1}(\mu)$ üzerinde kısıtlanır ve bölüm uzayına $H_\mu$ olarak iner. İndirgenmiş Hamiltonyen akış, özgün akışın simetri yörüngeleri özdeşleştirilmiş hâlidir. Düzenli durumda boyut sayımı

$$
\dim P_\mu=\dim P-\dim G-\dim G_\mu
$$

sonucunu verir: düzey kümesine geçiş $\dim G$ koşul getirir, sonra $G_\mu$ yörüngeleri bölüm alınır. $\mu=0$ için $G_0=G$ olduğundan alışılmış $J^{-1}(0)/G$ ifadesi elde edilir.

## Merkezî kuvvet: açısal hareketi ayırmak

Kütlesi $m$ olan bir parçacık için $Q=\mathbb R^3\setminus\{0\}$ ve

$$
H(q,p)=\frac{|p|^2}{2m}+V(r),\qquad r=|q|
$$

olsun. Potansiyel yalnızca $r$'ye bağlı olduğundan $G=\mathrm{SO}(3)$ dönmeleri Hamiltonyeni korur. $\xi$ bir dönme üreteci olduğunda $\xi_Q(q)=\xi\times q$ ve kotanjant kaldırmanın momentum haritası

$$
J(q,p)=q\times p=\mathbf L
$$

olur; bu, açısal momentum vektörüdür [1, 2, 5]. Doğrudan kontrol de yapılabilir:

$$
\frac{d}{dt}(q\times p)
=\dot q\times p+q\times\dot p
=\frac{p}{m}\times p+q\times\left(-V'(r)\frac{q}{r}\right)=0.
$$

Şimdi sıfırdan farklı bir $\mu$ seçip $J^{-1}(\mu)$ düzeyine geçelim. Bu düzeyde $q$ ile $p$ paralel olamayacağından, $\mu$ çevresindeki dönmelerin izotropi grubu $G_\mu\cong\mathrm{SO}(2)$ serbestçe etki eder. Üç boyutlu başlangıç faz uzayının boyutu altıdır; düzey kümesi üç boyut indirir, $\mathrm{SO}(2)$ bölümüyse bir boyut daha azaltır. Sonuç iki boyutlu indirgenmiş uzaydır ve bu örnekte $T^*\mathbb R_+$ ile özdeşleştirilebilir.

İndirgenmiş koordinatlar yarıçap $r$ ve radyal momentum $p_r=q\cdot p/r$ olur. Açısal momentumun büyüklüğü $\ell=|\mu|$ sabit kaldığı için Hamiltonyen

$$
H_\mu(r,p_r)=\frac{p_r^2}{2m}+\frac{\ell^2}{2mr^2}+V(r)
$$

biçimine iner [1, 2, 5]. İkinci terim merkezkaç katkısıdır. Açısal değişkenler kaybolmuş görünse de açısal momentum değeri hâlâ indirgenmiş Hamiltonyende bulunur; indirgeme bu fiziksel parametreyi silmez, yalnızca sabit simetri yörüngesini dinamik koordinatlardan çıkarır.

Bu örnekte $\mu\ne0$ seçimi önemlidir. $\mu=0$ düzeyinde dönme etkisi genel olarak serbest değildir; dolayısıyla düzgün manifold sonucu doğrudan uygulanamaz. Sıfır açısal momentum düzeyindeki yörüngeler farklı izotropi tipleri üretir; $r=0$ çarpışma sınırı ise $Q=\mathbb R^3\setminus\{0\}$ tanım alanından ayrıca dışlanmıştır ve ayrı incelenmelidir [4, 5].

<a id="3-konunun-alandaki-yeri"></a>
## Poisson yapısı, tekillikler ve uygulamalar

Bir simplektik grubun tüm faz uzayını bölümlemek her zaman düzgün bir simplektik manifold vermez. Daha genel **Poisson indirgemesinde**, grup değişmez fonksiyonların cebiri Poisson parantezi altında kapalıdır; uygun bölüm koşullarında bu cebir $P/G$ üzerinde bir Poisson yapısı tanımlar [3, 7]. Poisson yapısı dejenere olabilir; bu nedenle bölüm uzayı tek bir simplektik manifold değil, farklı simplektik yapraklardan oluşabilir.

Düzenli değer veya serbest etki varsayımları bozulduğunda indirgenmiş uzayın farklı izotropi tiplerine karşılık gelen parçaları ortaya çıkar. Uygun etki varsayımları altında bu parçalar **katmanlı simplektik uzay** yapısı taşır; Hamiltonyen akış katmanları korur [4, 7]. Bu yüzden tekil bir bölümde tek bir boyut formülü ya da tek bir global koordinat takımı kullanmak doğru değildir.

Kütleçekim uygulamalarında bir uzayzamanın Killing vektör alanı, kotanjant faz uzayında $J_\xi=p_a\xi^a$ momentum bileşenini üretir. Geodezik Hamiltonyeni Killing akışı altında değişmiyorsa bu bileşen korunur. Durağan ve eksensimetrik geometrilerde enerji ve eksenel açısal momentumun sabitlenmesi, geodezik denklemlerini daha düşük boyutlu radyal/etkin bir probleme indirgemeye yardım eder. Bu, tam Marsden–Weinstein indirgemesinin varsayımları ve seçilen bölüm düzeyi ayrıca incelenmeden “her değişkeni silme” kuralına dönüştürülmemelidir; kısıt yüzeyleri, izotropi grupları ve tekil yörüngeler hesaba katılır [1, 2].

Yakın dönem uygulama örneklerinden biri, çok parçacıklı klasik mekaniği öteleme ve dönme simetrilerine göre indirgedikten sonra benzerlik grubunu kullanarak şekil uzayına geçişi inceler [6]. Bu çalışma, aynı matematiksel yapının yalnızca merkezî kuvvet örneğine değil, çok-cisimli sistemlerde kolektif konum ve yönelimi ayırma problemine de uygulandığını gösterir.

<a id="4-guncel-literatur-haritasi"></a>
## İleri okuma

Önce Marsden'in simetri ve indirgeme üzerine açık ders notlarını okuyup momentum haritası tanımı ile indirgeme teoremini bu sayfadaki işaret seçimiyle karşılaştırın [2]. Merkezî kuvvet indirgemesinin yörünge uzayı hesabı için [5], Poisson uzaylarında bölüm için [3], düzenlilik koşulları kalktığında oluşan katmanlı yapılar için Sjamaar ve Lerman'a [4] geçin. Çok parçacıklı mekanikte şekil uzayına uygulamayı [6] örnek çalışma olarak kullanın.

Sonraki bağlantılar: [Hamilton–Jacobi teorisi](/library/b/b-01-hamiltonjacobi-teorisi/) indirgenmiş dinamiği çözme yöntemlerini; [Lie grupları ve Lie cebirleri](/library/c/c-07-lie-gruplari-ve-lie-cebirleri/) grup etkilerinin cebirsel temelini; [genel görelilikte hareket ve gözlemciler](/library/d/d-04-genel-gorelilikte-hareket-ve-gozlemciler/) ise uzayzaman simetrilerinin geodeziklerdeki rolünü geliştirir.

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap defteri

Bir indirgeme hesabında şu sırayı izleyin:

1. Faz uzayını, simplektik formu, grup etkisini ve soldan/sağdan etki seçimini yazın.
2. $\xi_P$ vektör alanını bulun; $dJ_\xi=\iota_{\xi_P}\omega$ eşitliğini seçilen işaretle doğrudan sınayın.
3. Momentum haritasının eşdeğişimliliğini ve Hamiltonyenin grup değişmezliğini ayrı kontrol edin. Korunum için yalnızca “geometrik simetri” ifadesine dayanmayın.
4. Seçilen $\mu$ için düzenli değer koşulunu, $G_\mu$ grubunu, serbestliği ve etki için uygunluk koşulunu belirtin.
5. Bölümün boyutunu hem genel formülle hem örnekteki bağımsız koordinatlarla hesaplayın.
6. İndirgenmiş formun $\pi^*\omega_\mu=i^*\omega$ bağıntısını ve inen Hamiltonyenin özgün yörüngeleri verdiğini kontrol edin.

Merkezî kuvvet örneğinde çapraz çarpım türevi sıfır olmalı, $p_r$ momentumunun birimi momentum olmalı ve her terimin enerji birimi taşıdığı görülmelidir. $\ell=0$ sınırına geçerken serbest grup etkisi varsayımını yeniden inceleyin; sıfır momentum düzeyi, $\ell\ne0$ için kullanılan düzgün iki-boyutlu indirgenmiş manifoldla aynı tekil-yapısız duruma sahip değildir.

<a id="6-kaynakca-ileri-okuma-ve-dogrulama-kaydi"></a>
Bu soru alan teorilerinde daha zorlaşır. Diez ve Rudolph [2024 ön baskılarında](https://arxiv.org/abs/2409.05829) sonsuz boyutlu ve tekil simplektik indirgemeyi Yang–Mills gibi örneklerle inceliyor; sonlu boyutta kullandığımız her aracı koşulsuz taşımıyorlar.

## Kaynakça

1. Jerrold E. Marsden ve Alan Weinstein, “Reduction of Symplectic Manifolds with Symmetry,” *Reports on Mathematical Physics* **5**(1), 121–130 (1974). [Yayınevi kaydı ve DOI](https://doi.org/10.1016/0034-4877(74)90021-4) · [Weinstein'ın 2011 tarihli sunumu](https://www.mathtube.org/sites/default/files/slides/IntroMarsdenSymmetry_2011-07-20_Weinstein.pdf) (özgün makalenin kendisi değil, makaleden bir özeti de içeren sunum). İndirgeme teoreminin açık anlatımı için [2]'ye bakın.
2. Jerrold E. Marsden, *Lectures on Geometric Methods in Mathematical Physics*, CBMS-NSF Regional Conference Series in Applied Mathematics 37, SIAM (1981), “Symmetry and Reduction,” Tanım 3.2 ve Teorem 3.3, s. 29–31. [Yazarın Caltech arşivindeki açık ders notları](https://www.cds.caltech.edu/~marsden/volume/LGMMP/lgmmp.pdf). Momentum haritası, eşdeğişimlilik ve indirgeme teoremi.
3. Jerrold E. Marsden ve Tudor S. Ratiu, “Reduction of Poisson Manifolds,” *Letters in Mathematical Physics* **11**, 161–169 (1986). [Caltech yazar arşivi ve DOI](https://authors.library.caltech.edu/records/11f7n-ry376). Poisson manifoldları kategorisinde indirgeme.
4. Reyer Sjamaar ve Eugene Lerman, “Stratified Symplectic Spaces and Reduction,” *Annals of Mathematics* **134**(2), 375–422 (1991). [Açık yazar nüshası](https://people.maths.ox.ac.uk/beem/papers/symplectic_stratified_spaces.pdf) · [Annals of Mathematics kaydı ve DOI](https://annals.math.princeton.edu/1991/134-2/p05). Düzenlilik varsayımlarının kalktığı tekil indirgeme.
5. Robert I. McLachlan, Klas Modin ve Olivier Verdier, “Symmetry Reduction for Central Force Problems,” *European Journal of Physics* **37**(5), 055003 (2016). [Açık erişimli arXiv metni](https://arxiv.org/abs/1512.04631) · [Yayınevi DOI](https://doi.org/10.1088/0143-0807/37/5/055003). $\mathrm{SO}(3)$/açısal momentum ve merkezî kuvvet yörünge uzayı.
6. Sahand Tokasi ve Peter Pickl, “Symplectic Reduction of Classical Mechanics on Shape Space,” *Foundations of Physics* **52**, 106 (2022). [Açık erişimli makale ve DOI](https://doi.org/10.1007/s10701-022-00613-6). Çok parçacıklı sistemler, Öklid grubu ve şekil uzayı uygulaması.
7. James M. Arms, Richard H. Cushman ve Mark J. Gotay, “A Universal Reduction Procedure for Hamiltonian Group Actions,” *The Geometry of Hamiltonian Systems*, MSRI Publications **22**, 33–51 (1991). [Yazarların açık makale nüshası](https://www.pims.math.ca/~gotay/ACG.pdf). Poisson bölüm yapısı ve proper etki altında indirgeme.
8. J. E. Marsden ve T. S. Ratiu, *Introduction to Mechanics and Symmetry*, §2.7. [Yazarın açık ders metni](https://www.cds.caltech.edu/~marsden/volume/LecturesOnMechanics/lom.pdf). Kotanjant kaldırma ve momentum haritası.


<a href="/downloads/topic/a-08.md" download="topic-a-08.md">Markdown olarak indir (.md)</a>
