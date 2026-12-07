---
title: "İntegrallenebilirlik nedir?"
description: "Korunum yasalarının sayısı, Poisson komütativitesi ve Liouville integrallenebilirliğinin koşulları."
contentType: topic
status: ready
topicId: "B.02"
groupCode: "B"
prerequisites: ["A.04", "A.05"]
prerequisiteReview: mapped
relatedTopics: ["A.05", "A.08", "B.01", "B.03", "B.04", "B.05", "B.07", "B.08"]
referenceIds: ["liouville-dynamics-note-1855", "iserles-integrable-systems-2012", "arnold-liouville-course-notes"]
conceptIds: ["integrability", "involution"]
scope: |
  Hamiltonyen Liouville integrallenebilirliği, ilk integraller, fonksiyonel bağımsızlık ve rank, Poisson involüsyonu, serbestlik derecesi, düzenli ortak seviye kümeleri, kuadratür, kompakt-bağlı düzenli düzeylerde Liouville–Arnold torusu ve eylem-açı değişkenleri, yerel/küresel sınırlar, rezonans ve süperintegrallenebilirlik ayrımı.
outline: ["Okuma rehberi", "İlk integral ve bağımsızlık", "Liouville tanımı", "Düzenli seviye kümesinden torusa", "İki boyutlu osilatör örneği", "İntegrallenebilirlik neyi garanti etmez?", "Hesap kontrolü", "Kaynakça"]
---

<div data-reading-tools data-record-id="B.02" data-record-type="topic"></div>

<a id="0-okuma-rehberi"></a>
## Okuma rehberi

Bir diferansiyel denklemi çözebilmek ile bir sistemi integrallenebilir olarak sınıflandırmak aynı iddia değildir. Bu bölümde **Liouville integrallenebilirliği** adı verilen Hamiltonyen kavramını kullanacağız: uygun bir $2n$ boyutlu faz uzayında, Hamiltonyeni de içeren $n$ bağımsız korunum niceliği birbirleriyle Poisson parantezi altında komüt etmelidir. Bu koşul düzenli bölgede hareketi değişmez, Lagrange altmanifoldları boyunca düzenler.

[Hamilton formalizmi](/library/a/a-04-hamilton-formalizmi/) ve [Poisson parantezleri](/library/a/a-05-poisson-parantezleri-ve-kanonik-donusumler/) ön bilgidir. [Hamilton–Jacobi teorisi](/library/b/b-01-hamiltonjacobi-teorisi/) denklemleri uyarlanmış bir kanonik dönüşümle çözmeye çalışır; bu bölüm ise böyle bir yöntemin hangi yapısal korunum verileriyle ilişkili olduğunu açıklar.

Kanonik koordinatlarda önceki bölümlerle aynı işaret seçimi kullanılacaktır:

$$
\{F,G\}=\sum_{i=1}^{n}\left(
\frac{\partial F}{\partial q^i}\frac{\partial G}{\partial p_i}
-\frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q^i}
\right).
$$

Bu tanımla $H$'nin akışı boyunca bir $F$ niceliğinin değişim hızı $\dot F=\{F,H\}$ olur.

<a id="1-ilk-integral-ve-bagimsizlik"></a>
Bir hareket problemini “çözdüm” demek ne anlama gelir? Bazı basit sistemlerde bir enerji denklemi yazar, ardından tek bir integral alırız. Çok serbestlik dereceli bir sistemde ise bir korunum yasası genellikle yeterli değildir. 19. yüzyılda Joseph Liouville, hangi koşullarda dinamik denklemlerinin integrallere indirgenebileceği üzerinde çalıştı; [notunu 1853’te sundu ve 1855’te yayımladı](https://www.numdam.org/item/JMPA_1855_1_20__137_0/).

Bugün integrallenebilirlik derken sadece yeterince çok sabit bulmayı değil, onların birbirleriyle uygun Poisson ilişkilerine sahip olmasını ve bağımsızlığını da sorarız. Kompakt toruslar ve etki–açı değişkenleriyle yapılan modern geometrik anlatı sonraki gelişmelerin ürünüdür; bu dili Liouville’in kısa notuna aynen yüklemeyelim. Şimdi “bağımsız sabit” sözünün ne demek olduğunu basit örneklerle görelim.

## İlk integral ve fonksiyonel bağımsızlık

**Tanım — İlk integral.** Hamilton akışı boyunca sabit kalan faz uzayı fonksiyonu $F$'ye ilk integral denir:

$$
\{F,H\}=0.
$$

Bu eşitlik $dF(X_H)=0$ ile aynı şeyi söyler. Hamiltonyen $H$ de kendi akışı boyunca sabittir; dolayısıyla $H$ ilk integral ailesinin doğal üyelerinden biridir.

İki korunum niceliğinin bulunması, bunların iki ayrı kısıt getirdiği anlamına ancak fonksiyonlar bağımsızsa gelir. **Tanım — Fonksiyonel bağımsızlık.** Düzenli bir noktada $F_1,\ldots,F_k$ fonksiyonlarının diferansiyelleri doğrusal bağımsızsa bu fonksiyonlar o noktada fonksiyonel olarak bağımsızdır:

$$
dF_1\wedge\cdots\wedge dF_k\ne0
$$

olmasıyla ifade edilir. Yerel koordinatlarda bu, $dF_i$ satırlarından oluşan Jacobian matrisinin rankının $k$ olmasıdır. Rankın düştüğü noktalar kritik noktalardır; oralarda seviye kümesinin boyutu veya biçimi değişebilir.

Bağımsızlığı basit bir örnekle görelim. Düzlemde $F_1(x,y)=x$ ve $F_2(x,y)=y$ için $dF_1=dx$, $dF_2=dy$ bağımsızdır: $x$ değişirken $y$ sabit tutulabilir. Buna karşılık $F_1=x$ ve $G=2x$ alırsak $dG=2dF_1$ olur; $G$'nin değeri $F_1$ bilindiğinde zaten bellidir. İki farklı yazılış, iki ayrı bilgi anlamına gelmez. $dF_1\wedge dF_2\ne0$ ifadesi, diferansiyel formlar dilinde tam da bu yerel bağımsızlığı kaydeder.

**Tanım — Poisson involüsyonu.** Bir fonksiyon ailesi, bütün çiftlerinde Poisson parantezi sıfırsa involüsyondadır:

$$
\{F_i,F_j\}=0\qquad\text{bütün }i,j\text{ için}
$$

eşitliğidir. Birbirinden bağımsız ilk integraller bulmak tek başına yetmez: bunların Hamilton akışları da uyumlu, yani Poisson anlamında komütatif olmalıdır. Merkezi kuvvette üç açısal momentum bileşeni korunur, fakat

$$
\{L_x,L_y\}=L_z
$$

olduğu için üçü birden involüsyonda değildir. Bu, “çok sayıda korunum niceliği” ile Liouville integrallenebilirliği arasındaki ayrımı gösterir [2, 3].

<a id="2-liouville-tanimi"></a>
## Liouville integrallenebilirliği

$(M,\omega)$, boyutu $2n$ olan bir simplektik manifold ve $H:M\to\mathbb R$ otonom bir Hamiltonyen olsun. **Tanım — Liouville integrallenebilirliği.** Bir açık bölgede

$$
F_1=H,\quad F_2,\ldots,F_n
$$

fonksiyonları tanımlı, fonksiyonel bağımsız ve ikişer ikişer involüsyonda ise sistem o bölgede **Liouville anlamında integrallenebilirdir** [2]. Daha genel bir tanımda $H$'nin bağımsız komütatif integrallerin düzgün bir fonksiyonu olması istenir. $dH\ne0$ olan uygun yerel bir bölgede aile yeniden seçilerek $H$ ilk sıraya alınabilir. $dH=0$ noktasında ise $H$ bağımsız ailenin üyesi olamaz; o noktayı bu yerel değişimle kapsadığımızı varsaymamalıyız.

$n$ sayısının nedeni geometriktir. Simplektik $2n$ boyutlu bir uzayda, birbirleriyle involüsyondaki bağımsız fonksiyon ailesi en çok $n$ üyeye ulaşabilir. Bir düzenli $c=(c_1,\ldots,c_n)$ değeri için ortak seviye

$$
\Sigma_c=\{z\in M:F_1(z)=c_1,\ldots,F_n(z)=c_n\}
$$

diferansiyeller bağımsız kaldığı sürece $2n-n=n$ boyutludur. Her $X_{F_i}$ bu ortak seviye üzerinde teğettir; vektör alanları bağımsızdır ve birbirleriyle involüsyondan dolayı simplektik form altında ortogonaldir. Dolayısıyla düzenli ortak seviye, bir **Lagrange altmanifoldu**dur.

Bu sayfadaki tanım Hamiltonyen Liouville tanımıdır. Genel dinamikte, Hamiltonyen olmayan denklemlerde veya diferansiyel cebirde “integrallenebilirlik” başka anlamlarda kullanılabilir; bunları tek bir tanım altında toplamayacağız.

## Düzenli kompakt seviyeden değişmez torusa

Liouville–Arnold teoremi, integral sayısının ötesinde düzenli seviye kümesinin geometrisini belirler. Ortak seviyenin bir bağlı bileşeni $\Sigma_c$:

- her noktada düzenli, yani $dF_1,\ldots,dF_n$ bağımsız;
- kompakt;
- bağlantılı

ise $\Sigma_c$ düzgün biçimde $n$ boyutlu torus $T^n$ ile özdeştir. Bu torusun bir komşuluğunda eylem-açı koordinatları $(I_1,\ldots,I_n,\theta_1,\ldots,\theta_n)$ seçilebilir; Hamiltonyen yalnızca eylemlere bağlıdır ve hareket

$$
\dot I_i=0,\qquad
\dot\theta_i=\frac{\partial H(I)}{\partial I_i}
=\Omega_i(I)
$$

şeklinde doğrusal açı akışına dönüşür [2, 3]. **Eylem-açı koordinatlarında** $I_i$, yakın değişmez torusları etiketleyen ve akış boyunca sabit kalan eylem değişkenleridir; $\theta_i\in\mathbb R/(2\pi\mathbb Z)$ ise torus üzerindeki periyodik konum değişkenleridir. Buradaki eylemler, A.02'de tanımlanan yol fonksiyoneli $S[q]$ ile aynı nesne değildir. Her hareket bu koordinatlarda sabit hız vektörüyle ilerler. Yörüngenin kapanışını, $k\cdot\Omega=0$ eşitliğini sağlayan tam sayı vektörleri $k\in\mathbb Z^n$ belirler: böyle ilişkiler varsa yörünge uygun bir alt-torusun kosetinde yoğundur; hiçbir sıfırdan farklı tam sayı ilişkisi yoksa bütün $T^n$'de yoğundur. Sıfır olmayan frekanslar ortak bir periyoda uyumluysa yörünge periyodiktir. Dolayısıyla “rasyonel bağımsızlık” burada frekanslar arasında tam sayı katsayılı bir sıfır bağıntısının bulunmaması anlamına gelir.

Kompaktlık ve düzenlilik sonucun parçasıdır. Teorem tek bir düzenli torusun çevresinde eylem-açı koordinatları verir; buradan bütün faz uzayını kapsayan tek bir global koordinat sistemi çıktığı söylenemez. Kritik düzeylerde torus çevrimleri küçülebilir veya seviye kümesi tekil hale gelebilir. Kompakt olmayan düzeylerde de torus sonucu otomatik değildir; tam akış varsayımlarıyla silindir benzeri yapılar ortaya çıkabilir, fakat bunlar ayrı bir sonuçtur [3].

**Kuadratürle çözüm** ifadesi, sonucun temel cebirsel işlemler ve tek değişkenli integrallerle elde edilebileceği anlamına gelir; integrallerin ilkel fonksiyonları elementer olmak zorunda değildir [2]. Eliptik integraller veya sayısal değerlendirme gerekebilir. Bu nedenle “integrallenebilir” sözü, her yörüngenin sinüs ve kosinüs gibi kapalı bir elementer ifadeyle yazıldığı vaadi değildir.

<a id="3-osilator-ornegi"></a>
## İki boyutlu ayrık osilatör

İki serbestlik derecesi için

$$
H_i(q_i,p_i)=\frac{p_i^2}{2m}
+\frac12m\omega_i^2q_i^2,\qquad
H=H_1+H_2,\qquad \omega_i>0
$$

alalım. $H_1$ yalnızca $(q_1,p_1)$, $H_2$ ise yalnızca $(q_2,p_2)$ değişkenlerine bağlı olduğundan

$$
\{H_1,H_2\}=0,\qquad \{H,H_i\}=0.
$$

Dolayısıyla $H_1,H_2$ iki boyutlu faz uzayında gereken iki komütatif ilk integraldir. $E_1>0$ ve $E_2>0$ ortak düzeyinde her osilatörün enerji eğrisi bir çemberdir; ortak düzenli seviye $S^1\times S^1=T^2$ olur. Rank, osilatörlerden biri tam denge noktasındayken düşer; bu sınırda teorem aynı düzenli torus varsayımlarıyla uygulanamaz [2, 3].

Hareketin periyodik olup olmaması $\omega_1/\omega_2$ oranına bağlıdır. Oran rasyonelse her iki açısal değişken ortak bir periyottan sonra başlangıç değerine döner; oran irrasyonelse yörünge torusu yoğun biçimde dolaşır. Her iki durumda da sistem Liouville anlamında integrallenebilirdir. Böylece integrallenebilirlik, “bütün yörüngeler periyodiktir” demek değildir.

<a id="4-integrallenebilirlik-sinirlari"></a>
## İntegrallenebilirlik neyi garanti etmez?

İlk olarak, ayrılabilirlik ile integrallenebilirlik aynı kavram değildir. Koordinatlarda Hamilton–Jacobi denklemini ayırmak komütatif integraller bulmanın etkili bir yolu olabilir; ancak bir sistemin integrallenebilirliği tek bir koordinat sisteminde ayrılmasına indirgenmez. Tersine, denklemin bazı koordinatlarda ayrılması global düzenlilik ve kompaktlık koşullarını kendiliğinden sağlamaz.

İkinci olarak, integrallenebilirlikle **süperintegrallenebilirlik** ayrıdır. İkincisinde Hamiltonyenle komüt eden $n$'den fazla bağımsız ilk integral bulunabilir; bu ek integrallerin tümü birbirleriyle involüsyonda olmak zorunda değildir. Merkezi kuvvetteki açısal momentum cebiri bunun yararlı bir örneğidir: ek korunum yasaları vardır, fakat her bileşenle oluşturulan aile komütatif olmaz.

Üçüncü olarak, düzenli düzey koşullarını kontrol etmeden torus sonucu kullanmak doğru değildir. Hesapta rankın düştüğü noktalar, kompakt olmayan seviye kümeleri ve tekil sınırlar ayrıca incelenmelidir. Teorem tekil fiberler hakkında aynı biçimde bir sonuca varmaz.

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap kontrolü

Bir integrallenebilirlik iddiası için:

1. Faz uzayının $2n$ boyutunu ve Hamiltonyeni belirtin.
2. İlk integralleri açıkça yazın; her biri için $\{F_i,H\}=0$ hesabını yapın.
3. Bütün çiftler için $\{F_i,F_j\}=0$ koşulunu ayrı doğrulayın.
4. $dF_1\wedge\cdots\wedge dF_n$ veya Jacobian rankıyla bağımsızlığı sınayın ve rankın düştüğü küme(leri) belirleyin.
5. Ortak seviye bileşeninin düzenli, bağlı ve kompakt olup olmadığını ayrıca kontrol edin.
6. Eylem-açı değişkenlerine geçiyorsanız açısal değişkenlerin periyotlarını, eylemlerin boyutunu ve frekans oranlarını denetleyin.

İki osilatörde $H_i$ enerji birimi taşır ve $\{H_1,H_2\}=0$ doğrudan değişken kümelerinin ayrılığından çıkar. Denge noktalarında birinci türevler sıfırlanabildiği için bağımsızlık kaybını açıkça işaretleyin. Bu denetim, düzenli torusla kritik sınırdaki çember/nokta fiberlerini birbirine karıştırmayı önler.

<a id="6-kaynakca"></a>
İntegrallenebilirlikle koordinatlarda ayrılmayı ayırmak bugün de önemlidir. Šnobl’un [2024 ön baskısı](https://arxiv.org/abs/2408.04457), belirli bir üç boyutlu örnekte kuadratik integraller bulunmasına rağmen Hamilton–Jacobi denkleminin hiçbir ortogonal koordinat sisteminde ayrılmamasını inceliyor.

## Kaynakça

1. Joseph Liouville, “Note sur l'intégration des équations différentielles de la Dynamique, présentée au Bureau des Longitudes le 29 juin 1853,” *Journal de Mathématiques Pures et Appliquées*, Série 1, **20** (1855), 137–138. [Numdam açık taraması ve künyesi](https://www.numdam.org/item/JMPA_1855_1_20__137_0/). Liouville'in dinamik denklemlerinin integrasyonu üzerine kısa tarihsel notu; modern Liouville–Arnold teoreminin bugünkü bütün topolojik biçimini tek başına bu nota atfetmemek gerekir.
2. A. Iserles, “Integrable Systems – Lecture 2: Action-angle variables,” Mathematical Tripos Part II, Cambridge University (Michaelmas 2012), s. 1–2. [Açık ders notu](https://www.damtp.cam.ac.uk/user/na/PartII/IntegrableSystems/Lect02.pdf). Fonksiyonel bağımsızlık, involüsyon, Hamiltoniyenin aileye dahil edilmesi, kompakt bağlı düzeyde torus ve kuadratür.
3. “The Liouville–Arnold theorem,” *Classical and Quantum Integrable Systems*, Lecture 5, §§5.3–5.6. [Açık ders notu](https://vu-ff.github.io/integrability/en/lectures/5/). Düzenli bağlı kompakt seviye varsayımları, değişmez torus, doğrusal açı akışı ve kompaktlık/akış tamlığı sınırları. Notun kaynakçası V. I. Arnold, *Mathematical Methods of Classical Mechanics*, §49'a yönlendirir.

<a href="/downloads/topic/b-02.md" download="topic-b-02.md">Markdown olarak indir (.md)</a>
