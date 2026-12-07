# Temel kavramlar: kaynak ve tanım denetimi

Bu not, hazır durumdaki 0.03, A.01–A.08 ve B.01–B.02 sayfalarında okurun karşılaşacağı temel terimleri kısa, yerinde tanımlarla desteklemek için hazırlanmıştır. Aşağıdaki kaynakların tümü ücretsiz ve açık erişimlidir. Tanım eklerken ileri matematik önbilgisini tekrar anlatmak yerine, terimin mekanik içindeki görevini ve gerekli varsayımlarını birer kez açıkça vermek amaçlanır.

## Notasyon ve işaret eşlemesi

Proje şu kanonik konvansiyonu kullanıyor:

\[
\omega=\sum_i dq^i\wedge dp_i,\qquad \iota_{X_H}\omega=dH,\qquad
\{f,g\}=\sum_i\left(f_{q^i}g_{p_i}-f_{p_i}g_{q^i}\right),
\]

dolayısıyla \(\dot q^i=H_{p_i}\), \(\dot p_i=-H_{q^i}\) ve \(\dot f=\{f,H\}+\partial_t f\). Kaynaklar farklı konvansiyonlar kullanabilir:

- MIT 18.966, Lecture 3, kotanjant demetinde \(\omega=d\alpha=\sum_i dp_i\wedge dq^i\) yazar; bu, projedeki \(\omega\)'nın eksi işaretlisidir.
- Tong’un diferansiyel geometri notları \(\iota_{X_H}\omega=-dH\) yazar; aynı Hamilton denklemlerini elde etmek için orada kullanılan \(\omega\), bu projedekinin eksi işaretlisidir.
- Marsden’in momentum haritası tanımı \(d\langle J,\xi\rangle(v)=\omega(\xi_P,v)\) biçimindedir; bu, projedeki \(d\langle J,\xi\rangle=\iota_{\xi_P}\omega\) ile aynıdır.

Dolayısıyla farklı kaynaklardan formül taşırken yalnızca Hamilton denklemlerinin görünüşünü değil, iki-form ve Hamilton vektör alanı tanımlarını birlikte karşılaştırmak gerekir. Poisson parantezinin sırası da \(\dot f=\{f,H\}\) olacak biçimde sabit tutulmalıdır.

## İlk göründüğü yerde verilmesi önerilen tanımlar

### A.01 — Konfigürasyon uzayı ve genelleştirilmiş koordinatlar

Konfigürasyon uzayı \(Q\), kısıtları sağlayan bütün mümkün konfigürasyonların düzgün uzayıdır; bir nokta \(q\in Q\) sistemin konumunu, yerel koordinatlar \(q^1,\ldots,q^n\) ise bu konfigürasyonu ifade eder. Bir açı da koordinat olabilir; dolayısıyla her koordinat uzunluk değildir. Bağımsız koordinat sayısı, düzenli bir yerel bölgede \(Q\)'nun boyutudur. A.01'deki sarkaç örneği bu tanım için iyi bir ilk karşılaşmadır.

### A.04 — Faz uzayı, eşlenik momentum ve Hamiltonyen

Hamilton mekaniğinde bir **durum**, yalnızca konumdan değil konum ve eşlenik momentum çiftinden oluşur. Faz uzayı bu anlık durumların uzayıdır. Düzenli bir Lagrange sistemi için Legendre dönüşümü

\[
FL:TQ\longrightarrow T^*Q,\qquad (q,\dot q)\longmapsto
\left(q,p_i=\frac{\partial L}{\partial\dot q^i}\right)
\]

hızları momentum koordinatlarına taşır; Legendre dönüşümü terslenebilirse kanonik Hamilton faz uzayı \(T^*Q\)'dur ve \(\dim T^*Q=2n\). Bir faz uzayının her zaman bir kotanjant demeti olması gerekmez: genel Hamiltonyen geometri, herhangi bir simplektik manifold üzerinde kurulabilir. Bu ayrım A.04'teki \(T^*Q\) açıklamasını A.06'daki genel tanıma bağlar.

Hamiltonyen \(H:M\to\mathbb R\), faz uzayında tanımlı ve hareketi üreten düzgün fonksiyondur. Standart, otonom ve doğal mekanik sistemlerde çoğunlukla toplam enerjiye eşittir; bu özdeşlik tanımın kendisi değildir ve açık zaman bağımlılığında \(H\) korunmak zorunda değildir. Bir kez verilen \(H\), seçilen simplektik form aracılığıyla Hamilton vektör alanını ve akışı belirler.

### A.06 — Manifold, iki-form ve simplektik manifold

Bir **düzgün manifold**, her noktası çevresinde \(\mathbb R^n\)'nin açık kümesine benzer, koordinat dönüşümleri düzgün olan uzaydır. Bir **iki-form** her noktada iki teğet vektörü alan ve antisimetrik, bilineer biçimde bir sayı veren düzgün tensör alanıdır. İki-formun **kapalı** olması \(d\omega=0\); **dejenere olmaması** ise \(\omega(v,w)=0\) her \(w\) için sağlandığında ancak \(v=0\) olabilmesidir. Bu iki koşulu taşıyan çift \((M,\omega)\) bir **simplektik manifold**dur.

Kanonik faz uzayında \(\omega=\sum_i dq^i\wedge dp_i\) biçimi örnektir. Dejenere olmama, \(v\mapsto\iota_v\omega\) eşlemesini her noktada terslenebilir yapar; böylece her düzgün \(H\) için \(\iota_{X_H}\omega=dH\) denklemi tek bir Hamilton vektör alanı tanımlar. Kapalılık, bu geometrik yapının koordinat değişimlerinde tutarlı davranmasının parçasıdır. \(T^*Q\)'nun doğal simplektik formu bir koordinat tesadüfü değildir.

Burada “manifold” ve “iki-form” için gereken kısa hatırlatma verilmeli; koordinatlar, teğet/kotanjant uzaylar ve diferansiyel formların sistematik inşası C.01 ve C.06'ya bırakılmalıdır. A.06'nın mevcut ana tanımı doğru olmakla birlikte, bu sezgisel ara basamaklar okurun tanımı izlemesini kolaylaştırır.

### A.05 — Poisson parantezi, korunum ve ilk integral

Kanonik koordinatlarda **Poisson parantezi**, iki faz uzayı fonksiyonunun

\[
\{f,g\}=\sum_i\left(\frac{\partial f}{\partial q^i}\frac{\partial g}{\partial p_i}
-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q^i}\right)
\]

biçiminde birleştirilmesidir. Hamilton akışı boyunca bir gözlenebilirin değişimi \(\dot f=\{f,H\}+\partial_t f\)'dir. Bu nedenle otonom durumda ve açıkça zamana bağlı olmayan bir \(F\) için \(\{F,H\}=0\), \(F\)'nin hareket boyunca korunduğunu söyler; bu tür bir niceliğe **ilk integral** denir. Açıkça zamana bağlı bir korunum niceliği için doğru koşul \(\partial_tF+\{F,H\}=0\)'dır.

İki fonksiyonun Poisson parantezi sıfırsa **involüsyondadır** denir. \(F_1,\ldots,F_k\)'nin **fonksiyonel bağımsızlığı**, düzenli bölgede diferansiyelleri \(dF_i\)'nin doğrusal bağımsız olması, eşdeğer olarak \(d(F_1,\ldots,F_k)\)'nin rankının \(k\) olmasıdır. Bağımsızlık yerel bir koşuldur; rankın düştüğü kritik kümelerde ayrı belirtilmelidir. İlk integrallerin sayısı ile involüsyonu farklı koşullardır.

### A.08 — Momentum haritası ve simplektik indirgeme

Bir Lie grubu \(G\)'nin simplektik faz uzayı \((P,\omega)\) üzerindeki etkisi için **momentum haritası** \(J:P\to\mathfrak g^*\), her \(\xi\in\mathfrak g\) üretecine bir fonksiyon bağlayan düzgün bir fonksiyondur. Eşdeğer olarak

\[
d\langle J,\xi\rangle=\iota_{\xi_P}\omega
\]

olur; burada \(\xi_P\) grup etkisinin sonsuz küçük vektör alanıdır. Yani \(\langle J,\xi\rangle\), simetri hareketini Hamiltonyen olarak üretir. Hamiltonyen \(G\)-değişmezse bu bileşenler dinamik boyunca korunur. Eşdeğişimlilik momentum haritasının ek özelliğidir; tanımın salt varlığıyla karıştırılmamalıdır.

Bir momentum değeri \(\mu\)'de **simplektik indirgeme**, önce \(J^{-1}(\mu)\) düzeyine kısıtlayıp sonra bu düzeyde aynı \(G_\mu\) yörüngesinde olan durumları özdeşleştirir:

\[
P_\mu=J^{-1}(\mu)/G_\mu.
\]

Bu bölümün düzgün bir simplektik manifold olması için \(\mu\)'nün düzenli değer olması ve \(G_\mu\)'nun etkisinin uygun düzgünlük koşullarını (örneğin serbest ve proper etki) sağlaması gerekir. Bu varsayımlar bozulduğunda bölüm uzayı tekil veya katmanlı olabilir.

### B.02 — Liouville integrallenebilirliği ve eylem-açı sonucu

Boyutu \(2n\) olan bir Hamiltonyen faz uzayında, Hamiltonyeni de içeren \(n\) bağımsız ilk integral ikişer ikişer Poisson komüt ediyorsa sistem (ilgili düzenli bölgede) **Liouville anlamında integrallenebilirdir**. “Bağımsız” ve “involüsyonda” tanımın iki ayrı parçasıdır. Bunun sonucu her yörüngenin kapalı veya çözümün elementer fonksiyonlu olması değildir.

Liouville–Arnold sonucu için ortak seviye bileşeni ayrıca düzenli, kompakt ve bağlantılı olmalıdır. Bu koşullarda seviye bir \(n\)-torustur; torusun bir komşuluğunda eylem-açı koordinatları vardır ve Hamilton akışı sabit açısal frekanslarla doğrusal ilerler. Bu yerel-komşuluk ifadesi bütün faz uzayında tek bir global eylem-açı sistemi vaat etmez.

## Kaynaklar ve doğrulanan yerler

1. Massachusetts Institute of Technology OpenCourseWare, *8.09(F14) Advanced Classical Mechanics*, Chapter 1, “Hamiltonian Mechanics,” özellikle (1.24)–(1.26), basılı s. 7; Chapter 4, §4.2 “Poisson Brackets and the Symplectic Condition,” (4.43) ve §4.3, (4.329)–(4.332). [Resmî açık PDF](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/d9bac33f6c60b304dc0398e99b327102_MIT8_09F14_full.pdf) · [Ders notları sayfası](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/pages/lecture-notes/). Kanonik momentumların \(q\) ile birlikte faz uzayı koordinatları oluşu, Legendre dönüşümü, Hamilton denklemleri, Poisson parantezi ve korunmuş nicelik.
2. David Tong, *General Relativity*, Chapter 2 “Introducing Differential Geometry,” §2.3.1 “Covectors and One-Forms,” (2.71), ve “Phase Space and Hamilton’s Equations,” (2.88)–(2.89), devamındaki simplektik/Poisson anlatımı (özellikle (2.89) ve (2.88) karşılaştırması). [Cambridge açık ders notu](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S2.html). Kotanjant vektör ve bir-form, faz uzayı, simplektik iki-form ve Hamiltonyen vektör alanı. Bu kaynak \(\iota_{X_H}\omega=-dH\) kullanır; işaret notuna bakılmalıdır.
3. Denis Auroux, *Geometry of Manifolds*, MIT OpenCourseWare 18.966, “Symplectic Geometry, Lecture 3,” p. 1, §§1–1.1. [Resmî açık PDF](https://ocw.mit.edu/courses/18-966-geometry-of-manifolds-spring-2007/05a8f27da65e592f5c4ef8ff2d52ee0c_lect03.pdf). Simplektik manifold tanımı; \(T^*X\)'in Liouville bir-formundan doğal simplektik form alması; sıfır kesitinin Lagrange altmanifoldu olması. Bu kaynakta \(\omega=d\alpha=\sum_i dp_i\wedge dq^i\) yazıldığı için kanonik işaret proje konvansiyonunun tersidir.
4. Jerrold E. Marsden, *Lectures on Geometric Methods in Mathematical Physics*, CBMS-NSF Regional Conference Series in Applied Mathematics 37, SIAM (1981), Chapter 3 “Symmetry and Reduction,” Definition 3.2, pp. 29–30; Theorem 3.3, pp. 31–32. [Yazarın Caltech arşivindeki açık PDF](https://www.cds.caltech.edu/~marsden/volume/LGMMP/lgmmp.pdf). Momentum haritası, eşdeğişimlilik, invariant Hamiltonyen altında korunum, momentum düzeyindeki bölüm ve indirgenmiş simplektik form. Tanım, proje konvansiyonundaki \(d\langle J,\xi\rangle=\iota_{\xi_P}\omega\) ile aynı yöndedir.
5. A. Iserles, “Integrable Systems – Lecture 2: Action-angle variables,” Mathematical Tripos Part II, University of Cambridge, Michaelmas 2012, pp. 1–2, özellikle integrallenebilir sistem tanımı, karışık Hessian koşulu ve Theorem 3 (Arnold–Liouville). [Açık ders notu PDF](https://www.damtp.cam.ac.uk/user/na/PartII/IntegrableSystems/Lect02.pdf). Bağımsız ve involüsyondaki ilk integraller; kompakt-bağlantılı düzenli düzeyden torus, yerel eylem-açı değişkenleri ve kuadratür.

## Çapraz kontrol

- Faz uzayını \(T^*Q\) ile tanımlarken “kanonik Lagrange sistemi” koşulunu belirt; daha genel simplektik faz uzaylarını dışlama.
- “Hamiltonyen = enerji” ifadesini genel bir tanım gibi kullanma.
- Korunum niceliği açıkça zamana bağlıysa \(\partial_tF\) terimini atlama.
- “Kapalı form” ile “kapalı iki-form”u karıştırma; ikincisi \(d\omega=0\) demektir.
- Liouville–Arnold torus sonucunun düzenlilik, kompaktlık ve bağlantılılık koşullarını her özet kullanımında koru.
- Konu dosyalarında kaynaklar mevcut dizin kayıtlarıyla eşleştirilmeli; bu not kavram kataloğunun yerine geçmez.
