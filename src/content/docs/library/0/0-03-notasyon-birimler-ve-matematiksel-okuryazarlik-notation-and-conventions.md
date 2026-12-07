---
title: "Notasyon, birimler ve matematiksel okuryazarlık"
description: "Matematiksel fizikte indisler, metrik ve ortak gösterimler için giriş notu."
contentType: topic
status: ready
topicId: "0.03"
groupCode: "0"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Einstein toplam konvansiyonu, serbest/kukla indisler, koordinat ve ortonormal çerçeveler, üst/alt indis, doğal ve geometrik birimler, Planck birimleri, boyut analizi, metrik imzası, Riemann işaret konvansiyonları, simetrizasyon ve antisimetrizasyon, Hodge ve Levi-Civita gösterimleri, asimptotik notasyon, mertebe açılımları, yerel/global ifadeler, koordinat bağımlılığı, fiziksel argüman ve matematiksel ispat ayrımı. Tüm kütüphane için ortak konvansiyonlar §9'da önerilir, bu dosya onların eğitim amaçlı açıklamasıdır.
outline: ["0. Okuma rehberi", "1. Hikâye", "2. Kalem ve kâğıt", "3. Konunun alandaki yeri", "4. Güncel literatür haritası", "5. Araştırmacının not defteri", "6. Kaynakça ve doğrulama kaydı"]
---

<div data-reading-tools data-record-id="0.03" data-record-type="topic"></div>


## 0. Okuma rehberi

Bu notun amacı, matematiksel fizikte sık karşılaşılan gösterimleri bir sözlük listesi olarak ezberletmek değil, bir ifadeyi okurken hangi bilginin denklemin içinde, hangisinin ise önceden yapılmış bir seçimde saklı olduğunu göstermektir. İlk bölümde indisleri ve toplama kuralını, ardından metrik yardımıyla indislerin nasıl indirildiğini ele alacağız. Ardından çerçeveleri, eğrilik işaretlerini, birimleri ve asimptotik gösterimi ele alacağız.

Okurdan cebirsel işlemlere, matris çarpımına ve vektör bileşenlerine aşinalık beklenir. Diferansiyel geometri veya genel görelilik bilgisi başlangıç için gerekli değildir. Bir vektörün ve bir lineer fonksiyonun soyut tanımları ileride genişletilecek; burada bileşenlerle yapılan işlemleri açıkça göstermekle yetineceğiz. Temel terimlerin İngilizceleri ilk kullanıldıkları yerde parantez içinde verilmiştir.

Bir kilogramın ne olduğunu nasıl tanımlarız? Uzun süre cevap, özel koşullarda saklanan fiziksel bir örneğe başvurmayı içeriyordu. Zamanla ölçüm bilimi daha farklı bir soruya yöneldi: Birimleri, doğa sabitlerinin üzerinde uzlaşılan sayısal değerleriyle tanımlayabilir miyiz?

Ölçüler ve Ağırlıklar Genel Konferansı [2018’de SI tanımlarını yeniden düzenledi](https://www.bipm.org/en/committees/cg/cgpm/26-2018/resolution-1); yeni tanımlar 20 Mayıs 2019’da yürürlüğe girdi. Bu gelişme fiziksel niceliklerin bir gecede değiştiği anlamına gelmez: Değişen, ölçü birimlerinin hangi kurallarla tanımlandığıdır. Matematiksel fizikte $c=1$ yazarken de bir doğa yasasını değiştirmeyiz; uzunluk ve zaman birimlerini birbirine bağlayan kullanışlı bir seçim yaparız. Bu bölüm boyunca gösterim seçimi ile fiziksel iddiayı ayrı tutacağız.

## 1. Gösterim neden önemlidir?

Bir denklem, üzerinde anlaşılmış kurallarla okunur. Aynı metrik, farklı yazarlar tarafından $(-,+,+,+)$ veya $(+,-,-,-)$ imzasıyla yazılabilir. Bu tercih tek başına bir fiziksel çelişki değildir; fakat başka bir kaynaktan alınan bağıntı, işaretleri dönüştürülmeden kullanılırsa hesap yanlış görünebilir. Benzer biçimde, bir indis bazen tek bir bileşeni, bazen de bütün bileşenler üzerinden yapılacak toplamı gösterir.

Bu notlarda aksi belirtilmedikçe dört boyutlu uzayzamanda $(-,+,+,+)$ imzasını kullanacağız. Yunan indisleri $0,1,2,3$ değerlerini alacak. Latin indisleri kullanıldığında bunların uzaysal koordinatlara mı yoksa bir çerçeveye mi ait olduğu ayrıca belirtilecek. Bunlar değişmez doğa yasaları değil, tutarlı biçimde uygulanması gereken gösterim seçimleridir. Carroll'un [ders notlarının ilk bölümünde](https://arxiv.org/pdf/gr-qc/9712019) karşıt metrik imzası kullanan kaynaklara da dikkat çekilir [1, §1, denklem (1.8)].

## 2. Kalem ve kâğıt

### 2.1. İndis ve bileşen

Bir vektörün seçilmiş bir bazdaki bileşenlerini $V^0,V^1,V^2,V^3$ ile gösterelim. Üst indis, burada üs alma işlemi değildir: $V^2$, ikinci bileşenin adıdır. Buna karşılık $(V^2)^2$, ikinci bileşenin karesidir. Parantez kullanımı bu iki anlamı ayırır.

Kısaca $V^\mu$ yazmak, $\mu$ yerine izin verilen değerlerden biri konduğunda karşılık gelen bileşeni belirtir. Dolayısıyla $V^\mu$ tek bir sayı değil, seçilen bazda etiketlenmiş dört bileşen için kullanılan ortak gösterimdir. Bir eşitlikteki indisin hangi değerleri alacağı ve nesnelerin hangi bazda yazıldığı bilinmeden ifade tam olarak yorumlanamaz.

### 2.2. Einstein toplam kuralı

**Tanım — Einstein toplam kuralı.** Bir terimde aynı indis bir kez üstte ve bir kez altta tekrar ederse, aksi belirtilmedikçe o indisin bütün değerleri üzerinden toplam alınır. Örneğin $A_\mu$ alt indisli bir nicelik ve $V^\mu$ bir vektörün bileşenleri olsun. Dört boyutta

$$
A_\mu V^\mu
= \sum_{\mu=0}^{3} A_\mu V^\mu
= A_0V^0+A_1V^1+A_2V^2+A_3V^3.
\tag{2.1}
$$

Sağ tarafta $\mu$ yerine aynı aralıktaki başka bir harf yazılması toplamı değiştirmez: $A_\mu V^\mu=A_\nu V^\nu$. **Tanım — Kukla indis.** Bir terimde üzerinden toplanan ve sonuçta serbest kalmayan indise kukla indis (dummy index) denir. Seçtiğimiz isim değil, aynı terimdeki eşleşme ve aralık önemlidir. Örneğin $A_\mu=(1,2,0,0)$ ve $V^\mu=(3,4,0,0)$ ise toplam $1\cdot3+2\cdot4=11$ olur. Toplam kuralının aynı kullanımı [1, §1, denklem (1.9)] içinde de görülebilir.

### 2.3. Serbest ve kukla indisler

Her indis toplanmak zorunda değildir. **Tanım — Serbest indis.** Bir eşitliğin her teriminde aynı konumda, yani üstte veya altta, bir kez görünen ve üzerinde toplam alınmayan indis serbest indistir (free index). Örneğin

$$
B_\mu = M_{\mu\nu}V^\nu
\tag{2.2}
$$

ifadesinde $\nu$ kukla, $\mu$ serbest indistir. Eşitlik $\mu=0,1,2,3$ değerlerinin her biri için bir bileşen eşitliğini temsil eder. Mesela $\mu=0$ alındığında

$$
B_0=M_{00}V^0+M_{01}V^1+M_{02}V^2+M_{03}V^3.
\tag{2.3}
$$

İfadeyi okurken şu iki kontrol işe yarar: Bir terimde toplanan bir indis bu gösterimde tam iki kez, biri üstte diğeri altta yer almalıdır. Serbest indisler ise eşitliğin her iki yanında ve her toplama teriminde aynı biçimde bulunmalıdır. Örneğin $A_\mu V^\mu+B_\nu$ ifadesinde ilk terim skalerdir, ikinci terimde ise $\nu$ serbesttir; ek bir yapı belirtilmedikçe bu iki terim toplanamaz. $A_\mu V^\mu W^\mu$ yazımı da aynı indisi bir terimde üç kez kullandığı için bu kuralla belirsizdir.

### 2.4. Metrik ve indis indirme

**Tanım — Metrik.** Bir metrik, vektör çiftlerine sayı atayan simetrik ve terslenebilir bir tensördür. Koordinat bazındaki bileşenlerini $g_{\mu\nu}$ ile gösterelim. Metrik yardımıyla $V^\nu$ vektöründen alt indisli bileşenler

$$
V_\mu=g_{\mu\nu}V^\nu
\tag{2.4}
$$

ile elde edilir. Burada $\nu$ üzerinden toplam alınır, $\mu$ ise serbesttir. Alt indisli bileşenleri üst indisliye geri çevirmek için ters metrik $g^{\mu\nu}$ kullanılır: $V^\mu=g^{\mu\nu}V_\nu$. Üst ve alt indisler süs değildir; bir vektör ile metrik aracılığıyla ilişkili kovektörün bileşenlerini ayırır. Eğri uzaylarda ve genel koordinatlarda bu ayrım özellikle önemlidir.

### 2.5. Minkowski metriği: işaretin etkisi

Düz uzayzamanda bir eylemsiz koordinat sistemi seçelim ve $x^\mu=(ct,x,y,z)$ yazalım. $c$ ışığın boşluktaki hızıdır; $ct$ ile uzaysal koordinatlar aynı uzunluk boyutuna sahiptir. Seçtiğimiz imzada Minkowski metriği ve tersi

$$
\eta_{\mu\nu}=\operatorname{diag}(-1,1,1,1),
\qquad
\eta^{\mu\nu}=\operatorname{diag}(-1,1,1,1)
\tag{2.5}
$$

şeklindedir. İndis indirme kuralını her bileşen için açarsak

$$
V_0=-V^0,\qquad V_1=V^1,\qquad V_2=V^2,\qquad V_3=V^3.
\tag{2.6}
$$

Böylece vektörün metrikle hesaplanan karesi

$$
g(V,V)=V_\mu V^\mu
=-(V^0)^2+(V^1)^2+(V^2)^2+(V^3)^2.
\tag{2.7}
$$

Örneğin $V^\mu=(2,1,0,0)$ için $V_\mu=(-2,1,0,0)$ ve $g(V,V)=-4+1=-3$ elde edilir. Bu örnekte bileşenlerin sayısal değerleri, karşılaştırılabilir birimlerle yazılmış kabul edilmiştir. Seçtiğimiz $(-,+,+,+)$ imzasında sıfırdan farklı bir vektörün karesi negatifse **zaman benzeri** (timelike), pozitifse **uzay benzeri** (spacelike), sıfırsa **ışık benzeri** veya **null** olarak adlandırılır. Sıfır vektör bu üçlü sınıflandırmanın dışında tutulur. Karşıt metrik imzasında bu işaretler ters döner; geometrik sınıflandırmanın kendisi seçilen yazımdan bağımsızdır [1, §1].

Bu işlem, indislerin mekanik biçimde yer değiştirmesi değil, metrikle yapılan bir dönüşümdür. Özellikle genel bir metrik diyagonal olmak zorunda olmadığından, indis indirmek her durumda yalnızca bir işaret değiştirmek anlamına gelmez.

### 2.6. Koordinat ve ortonormal çerçeveler

Bir koordinat sistemi, her noktada $\partial_\mu=\partial/\partial x^\mu$ koordinat bazını verir. Bu bazın elemanları genel olarak birim uzunlukta veya birbirine dik değildir. Buna karşılık ortonormal bir çerçeve (orthonormal frame) $e_{\hat a}$, seçtiğimiz imzada $g(e_{\hat a},e_{\hat b})=\eta_{\hat a\hat b}$ koşulunu sağlar. Şapkalı indisler çerçeve bileşenlerini belirtir. Bir çerçeve vektörü $e_{\hat a}=e_{\hat a}{}^\mu\partial_\mu$ olarak açıldığında

$$
g_{\mu\nu}e_{\hat a}{}^\mu e_{\hat b}{}^\nu=\eta_{\hat a\hat b}.
\tag{2.8}
$$

Örneğin düz düzlemde kutupsal koordinatlarla $ds^2=dr^2+r^2d\phi^2$ yazıldığında, $r>0$ bölgesinde $e_{\hat r}=\partial_r$ ve $e_{\hat\phi}=r^{-1}\partial_\phi$ ortonormaldir. Çünkü $g(\partial_\phi,\partial_\phi)=r^2$ iken $g(e_{\hat\phi},e_{\hat\phi})=1$ olur. $r=0$ noktasında bu koordinat çerçevesinin tanımsız olması tek başına düzlemin eğri olduğu anlamına gelmez. Çerçeve katsayıları ve metrik arasındaki genel ilişki için [1, §3, denklem (3.118)] bakılabilir.

### 2.7. Simetrizasyon ve antisimetrizasyon

İki indis için ağırlıklı simetrizasyon ve antisimetrizasyonu

$$
A_{(\mu\nu)}=\frac12(A_{\mu\nu}+A_{\nu\mu}),\qquad
A_{[\mu\nu]}=\frac12(A_{\mu\nu}-A_{\nu\mu})
\tag{2.9}
$$

olarak tanımlarız. Buradan doğrudan $A_{\mu\nu}=A_{(\mu\nu)}+A_{[\mu\nu]}$ ve $A_{(\mu\nu)}=A_{(\nu\mu)}$, $A_{[\mu\nu]}=-A_{[\nu\mu]}$ çıkar. Örneğin $A_{12}=3$, $A_{21}=1$ ise simetrik bileşen $2$, antisimetrik bileşen $1$ olur. İkiden fazla indis için tüm permütasyonların ortalaması alınır; farklı kaynaklar bu çarpanı farklı tanımlayabilir.

### 2.8. Yönelim, Levi-Civita gösterimi ve Hodge yıldızı

Dört boyutlu bir koordinat dizisinde $[0123]=+1$ seçelim. Tamamen antisimetrik **Levi-Civita sembolü** çift permütasyonlarda $+1$, tek permütasyonlarda $-1$, tekrar eden indislerde sıfırdır. Bu sembol tek başına genel koordinat dönüşümlerinde sıradan bir tensör gibi dönüşmez. Seçilen yönelimle ilişkili hacim tensörünün alt indisli bileşenleri ise

$$
\varepsilon_{\mu\nu\rho\sigma}=\sqrt{|\det g|}\,[\mu\nu\rho\sigma]
\tag{2.10}
$$

şeklindedir. Yönelim seçimi ters çevrilirse hacim formunun işareti değişir. İndisler metrikle yükseltildiğinde Lorentz imzasında işaret değişebileceğinden, sembol ile tensörü veya üst ve alt indisli bileşenleri aynı nesne saymak güvenli değildir.

Hodge yıldızı (Hodge star), yönelimli ve metrikli $n$ boyutlu bir uzayda $p$-formları $(n-p)$-formlara gönderir. $\alpha$ ve $\beta$ aynı dereceden formlar, $\mathrm{vol}_g$ seçilen hacim formu olmak üzere $\alpha\wedge *\beta=\langle\alpha,\beta\rangle_g\,\mathrm{vol}_g$ ile tanımlanabilir. Metrik üzerinde $s$ adet negatif yön varsa, bu tanım altında

$$
**\alpha=(-1)^{p(n-p)+s}\alpha.
\tag{2.11}
$$

Örneğin dört boyutlu Lorentz imzasında $s=1$ ve $p=2$ için $**\alpha=-\alpha$ olur. İşaret hem dereceye hem imzaya bağlıdır; aynı formülü başka bir kaynaktan kullanmadan tanımları karşılaştırmak gerekir [2, Ek A.1].

### 2.9. Eğrilik konvansiyonu

Bir bağlantı $\nabla$ ve $X,Y,Z$ vektör alanları için bu kütüphanede eğrilik operatörünü

$$
R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z
\tag{2.12}
$$

olarak seçiyoruz. Son terim, koordinat dışı bazlarda genel olarak sıfır değildir. Koordinat bazında $[\partial_\mu,\partial_\nu]=0$ olduğundan, vektör alanı bileşenleri üzerinde

$$
[\nabla_\mu,\nabla_\nu]V^\rho
=R^\rho{}_{\sigma\mu\nu}V^\sigma,\qquad
R_{\sigma\nu}=R^\rho{}_{\sigma\rho\nu}.
\tag{2.13}
$$

Burada ilk komütatör $[\nabla_\mu,\nabla_\nu]V$ ifadesinin vektör alanına uygulanan yönlü türevler olarak anlaşılmasıyla yazılmıştır. Torsiyonlu bağlantıda $[\nabla_\mu,\nabla_\nu]$ ifadesi $\nabla_\nu V$ üzerindeki alt türev indisini de kovaryant türevleyen işlem olarak kullanılırsa ek torsiyon terimi ortaya çıkar; iki kullanım birbirine karıştırılmamalıdır. (2.12) ve Ricci daraltması [1, §3, (3.71), (3.90)] ile aynı sırayı kullanır. Karşıt işaretli eğrilik tanımları da vardır; bir kaynaktan denklem aktarılırken tanım önce karşılaştırılmalıdır.

Ricci skalerini $R=g^{\mu\nu}R_{\mu\nu}$, Einstein tensörünü $G_{\mu\nu}=R_{\mu\nu}-\tfrac12 Rg_{\mu\nu}$ olarak tanımlıyoruz. Enerji-momentum tensörü $T_{\mu\nu}$ enerji yoğunluğu boyutuyla kullanıldığında SI birimlerinde

$$
G_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}T_{\mu\nu}.
\tag{2.14}
$$

$\Lambda$ kozmolojik sabit, $G$ Newton kütleçekim sabitidir. Bu eşitlik $x^0=ct$ gibi uzunluk boyutlu koordinatlar ve burada belirtilen tensör tanımlarıyla okunmalıdır. $c=1$ birimlerinde $c^{-4}$ görünmez; bu, $c$ fiziksel olarak değiştiği için değil, birim seçimi nedeniyledir.

### 2.10. Birimler ve boyut analizi

Bir niceliğin sayısal değeri, seçilen birime bağlıdır; boyut ise uzunluk $L$, kütle $M$ ve zaman $T$ gibi temel türlere göre ifade edilir. SI'da $[c]=LT^{-1}$, $[G]=L^3M^{-1}T^{-2}$ ve $[\hbar]=ML^2T^{-1}$ olduğundan kütle $m$ için

$$
\left[\frac{Gm}{c^2}\right]
=\frac{(L^3M^{-1}T^{-2})M}{L^2T^{-2}}=L.
\tag{2.15}
$$

Dolayısıyla $Gm/c^2$, kütlenin geometrik birimlerde uzunluk olarak karşılığıdır; bu miktar kendi başına Schwarzschild yarıçapı değildir: yüksüz ve dönmeyen çözüm için yarıçap $2Gm/c^2$'dir. $c=1$ seçimi zaman ve uzunluğu, $G=c=1$ seçimi kütleyi de uzunlukla ilişkilendirir. Kuantum bağlamında $\hbar=1$ seçimi ayrıca belirtilmelidir.

Planck uzunluğu

$$
\ell_{\mathrm P}=\sqrt{\frac{\hbar G}{c^3}},\qquad
\left[\frac{\hbar G}{c^3}\right]=L^2.
\tag{2.16}
$$

NIST'in 2022 CODATA tablosunda $\ell_{\mathrm P}=1.616\,255(18)\times10^{-35}\,\mathrm m$ olarak verilir [3]. Parantez, standart belirsizliğin son basamaklara uygulandığını gösterir. Sayısal değerler ve kaynak sürümü zamanla güncellenebileceğinden sabit değerleri tarihle birlikte okumak gerekir.

### 2.11. Asimptotik gösterim ve limitler

$f(x)=O(g(x))$ ifadesi, örneğin $x\to0$ iken, $|f(x)|\le C|g(x)|$ eşitsizliğinin bir $C>0$ ve yeterince küçük $|x|$ için sağlandığını söyler. $f(x)=o(g(x))$ ise uygun tanım bölgesinde $f(x)/g(x)\to0$ demektir. Bunlar eş anlamlı değildir: $x^2=O(x^2)$ ama $x^2$ için $o(x^2)$ geçerli değildir.

Somut olarak $f(x)=x^3$, $g(x)=x^2$ alalım. $0<|x|<1$ olduğunda $|x^3|\le|x^2|$ olduğu için $f=O(g)$'dir; burada $C=1$ seçimi yeter. Ayrıca $f/g=x\to0$ olduğundan daha güçlü olan $f=o(g)$ da sağlanır. Buna karşılık $f=x^2$ seçersek $f/g=1$'dir: oran sıfıra gitmediği için küçük $o$ koşulu sağlanmaz. Gösterimdeki eşitlik işareti bir fonksiyon sınıfına ait olmayı kısaltır; $O(g)$ tek bir özel fonksiyonun adı değildir.

Örnek olarak $\sin x=x-x^3/6+O(x^5)$, $x\to0$ iken yazılmış bir açılımdır. Limite hangi değişkenin girdiği, başka hangi parametrelerin sabit tutulduğu ve tahminin hangi bölgede geçerli olduğu belirtilmelidir. Bir yerel koordinat hesabında bulunan sonuç, ek gerekçe olmadan bütün uzay için geçerli küresel bir sonuç sayılmaz. Benzer şekilde koordinatların bozulduğu bir noktada bir bileşenin ıraksaması, geometrik bir tekilliğin kanıtı değildir; değişmez nicelikler ve uygun genişletme ayrıca incelenmelidir [1, §3].

## 3. Konunun alandaki yeri

Bu gösterimler kütüphanenin ortak dilidir. İndisler ve metrik, tensörlerle çalışan geometri ve genel görelilik bölümlerinde; birim dönüşümleri teorik ve gözlemsel sonuçların karşılaştırılmasında; asimptotik gösterim ise yaklaşık çözümlerde kullanılır. Buradaki seçimler bir ispatın yerine geçmez: bir teoremin varsayımları, bir limitin geçerliliği ve fiziksel yorum her konu için ayrıca gösterilmelidir.

## 4. Kaynak ve literatür çerçevesi

**Kaynak kontrol tarihi: 6 Aralık 2026.** [1] genel görelilikte başlangıç düzeyinde notasyon ve geometrik tanımlar için ders notudur. [2] diferansiyel formlar ve Hodge işaretleri için belirli bir araştırma makalesinin konvansiyon ekidir; diğer kaynakların aynı konvansiyonu kullanacağı varsayılmamalıdır. [3] sabitlerin 2022 CODATA değerlerini verir; NIST daha yeni bir ayarlama yayımladığında sayısal değer ayrıca güncellenmelidir. Bu bölüm bir güncel araştırma literatürü taraması iddiası taşımaz: bu notun amacı bir kaynak ve notasyon çerçevesi kurmaktır.

## 5. Araştırmacının not defteri

Bir hesap veya makale okunurken önce indis aralıklarını, koordinatları ve kullanılan bazı yazın. Sonra metrik imzasını, eğrilik tensörünün hangi sırayla tanımlandığını ve Ricci daraltmasını karşılaştırın. Yönelim ve Hodge işareti önemliyse ikisini de belirtin. Son olarak $c$, $G$ ve $\hbar$ için hangi birimlerin kullanıldığını kontrol edin; örnek bir denklemin her iki yanının boyutunu ve seçilen basit bir limiti sınayın. Bir kaynakla işaret uyuşmuyorsa fiziksel bir farklılık olduğu sonucuna varmadan önce bu seçimleri dönüştürün.

Bir matematiksel ispat, varsayımlarından sonucu gösterir. Fiziksel sezgi ise hangi modelin veya yaklaşımın yararlı olabileceğini açıklayabilir, fakat tek başına o sonucun kanıtı değildir. Bu ayrım özellikle koordinat bağımlı ifadelerde ve yalnızca belirli bölgede geçerli yaklaşık çözümlerde önemlidir.

Güncel hesaplarda $c=1$ yazılması, SI’daki ışık hızı tanımını değiştiren yeni bir fizik yasası değildir: zaman ve uzunluğu ilişkilendiren uygun birim seçimini anlatır. [BIPM’nin 2018 kararı](https://www.bipm.org/en/committees/cg/cgpm/26-2018/resolution-1), sabitlere dayanan SI tanımlarının kendisini okumak için birincil kaynaktır.

## 6. Kaynakça ve doğrulama kaydı

[1] Sean M. Carroll, *Lecture Notes on General Relativity*, 1997, arXiv:gr-qc/9712019, §1 ve §3. [Açık erişim](https://arxiv.org/abs/gr-qc/9712019). İndisler, metrik, çerçeveler ve eğrilik tanımları.

[2] David Andriot, “Heterotic string from a higher dimensional perspective”, arXiv:1102.1434v2, 2011, Ek A.1. [Açık erişim](https://arxiv.org/abs/1102.1434). Diferansiyel formlar ve Hodge yıldızının seçilen işaret konvansiyonu.

[3] P. J. Mohr ve diğerleri, “CODATA recommended values of the fundamental physical constants: 2022”, *Reviews of Modern Physics* 97, 025002 (2025), Tablo XXXIII. [NIST üzerinden tam metin](https://physics.nist.gov/cuu/pdf/RevModPhys.97.025002.pdf). Planck uzunluğunun değeri ve belirsizliği.




<a href="/downloads/topic/0-03.md" download="topic-0-03.md">Markdown olarak indir (.md)</a>
