# B.01–B.02 Kaynak Araştırması

## Kapsam ve notasyon

Bu not, B.01 Hamilton–Jacobi teorisi ve B.02 Liouville integrallenebilirliği için matematiksel iddiaları açık ders notları ve açık erişimli makalelerle doğrular. Kaynakların tam kayıtları ve doğrudan erişim bağlantıları en sonda verilmiştir; köşeli parantezli numaralar kaynak listesine, bölüm/denklem/sayfa notları ilgili dayanağa işaret eder.

İşaret tutarlılığı için bu not boyunca

\[
\omega=\sum_{i=1}^n dq^i\wedge dp_i,\qquad
\iota_{X_H}\omega=dH,\qquad
\{f,g\}=\sum_i\left(\frac{\partial f}{\partial q^i}\frac{\partial g}{\partial p_i}-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q^i}\right)
\]

alınmıştır. Böylece \(\dot q^i=H_{p_i}\), \(\dot p_i=-H_{q^i}\) ve \(\dot f=\{f,H\}\) olur. Başka kaynaklarda \(\omega\) veya Hamilton vektör alanı için ters işaret seçilebildiğinden, aşağıdaki aksiyon–açı formülleri bu konvansiyona göre yazılmıştır.

## B.01 — Hamilton–Jacobi teorisi

### Eylem ve Hamilton–Jacobi denklemi

Sabit başlangıç noktası ve zamanından \((q_0,t_0)\), bir klasik yörüngenin uç noktası \((q,t)\)'ye kadar eylemin uç nokta fonksiyonu

\[
S(q,t;q_0,t_0)=\int_{t_0}^{t}L(q_{\rm cl}(\tau),\dot q_{\rm cl}(\tau),\tau)\,d\tau
\]

Hamilton'ın **asal fonksiyonudur**: integral, serbest tüm eğriler üzerinde değil, Euler–Lagrange denklemlerini sağlayan klasik eğri üzerinde değerlendirilir. Uç noktayı değiştiren varyasyon ile \(\partial S/\partial q^i=p_i\), zamanı değiştiren varyasyon ile \(\partial S/\partial t=-H\) elde edilir. Bu nedenle

\[
\boxed{\;S_t+H\!\left(q,\frac{\partial S}{\partial q},t\right)=0\;}
\]

Hamilton–Jacobi (HJ) denklemi olur. Bu eylem fonksiyonu, başlangıç noktasından çıkan ekstremallerin bir **yerel alanı** içinde tanımlanır; tek bir uç noktaya farklı ekstremaller ulaşıyorsa tek değerli bir eylem koordinatı varsayılmamalıdır [9, §13, (13.20)–(13.24), ss. 132–133]. Eylemden uç momentumun türetilmesi ve HJ denkleminin elde edilmesi ayrıca [1, §4.7, (4.443)–(4.452)] ile [2, §4.4, (4.103)–(4.105)]'te gösterilir. Zaman bağımsız Hamiltonyen için \(S(q,\alpha,t)=W(q,\alpha)-Et\) yazılınca

\[
H\!\left(q,\frac{\partial W}{\partial q}\right)=E
\]

elde edilir; \(W\), Jacobi'nin karakteristik fonksiyonudur [1, §4.7, (4.456)–(4.457); 2, §4.4, (4.128)–(4.130)].

### Tam integral ve kanonik dönüşüm

Bir \(n\) serbestlik dereceli sistem için **tam integral**, HJ denkleminin \(n\) bağımsız parametre \(\alpha=(\alpha_1,\ldots,\alpha_n)\) içeren yerel çözüm ailesidir. Parametreler, yalnızca eklenebilen önemsiz sabit dışında, çözüm ailesini gerçekten taramalıdır. Tip-2 üreteç \(F_2=S(q,\alpha,t)\) seçilirse

\[
p_i=\frac{\partial S}{\partial q^i},\qquad
P_i=\alpha_i,\qquad
Q^i=\frac{\partial S}{\partial\alpha_i},\qquad
K=H+\frac{\partial S}{\partial t}.
\]

HJ denklemi \(K=0\) yaptığı için yeni \((Q,P)\) değişkenlerinin ikisi de sabittir; başlangıç verisini bulmak için \(Q=\beta\) eşitlikleri \(q=q(\alpha,\beta,t)\) biçiminde yerel olarak ters çevrilir [2, §4.4, (4.101)–(4.107)]. Bu terslenebilirlik için kullanılan yerel tamlık koşulu

\[
\det\left(\frac{\partial^2 S}{\partial q^i\,\partial\alpha_j}\right)\ne0
\]

olmalıdır. Geometrik tanımda bu, \((q,\alpha)\mapsto(q,d_qS_\alpha)\) eşlemesinin yerel difeomorfizma olmasıdır [3, §2.1, Tanım 3 ve (3.1) çevresi]. Dolayısıyla “tam integral” yalnızca parametreli bir çözüm değil, faz uzayında geçerli bir yerel koordinat dönüşümü verecek düzenlilik koşulunu da taşır.

### Karakteristikler ve geometrik yorum

Bir düzgün \(S\) çözümünün grafiği \(\operatorname{graph}(dS)\subset T^*Q\), \(d(dS)=0\) nedeniyle Lagrange altmanifoldudur. HJ koşulu bu grafiğin Hamilton akışı altında değişmez olmasını sağlar; grafik üzerindeki Hamilton vektör alanı, konfigürasyon uzayındaki bir vektör alanına izdüşer ve onun integral eğrileri faz uzayındaki Hamilton yörüngelerine kaldırılır. Bu, karakteristiklerin neden Hamilton denklemleri olduğunu ve HJ çözümünün yörünge ailesini neden dalga-cephesi benzeri eş-eylem yüzeyleriyle düzenlediğini açıklar [3, §2.1, Teorem 1–2, özellikle (1)–(2); 9, §13 “Characteristics”, (13.28)–(13.36), ss. 135–138]. Bu grafik/izdüşüm yorumu yereldir: izdüşüm tekil hale gelirse aynı yörünge ailesi için tek değerli bir \(S(q,t)\) koordinatı sürdürülemeyebilir.

### Formül kontrolleri ve örnekler

**Serbest parçacık (bir boyut).** \(H=p^2/(2m)\) için

\[
S(q,\alpha,t)=\alpha q-\frac{\alpha^2}{2m}t
\]

HJ denklemini doğrudan sağlar. Buradan \(p=S_q=\alpha\), \(Q=S_\alpha=q-\alpha t/m=\beta\) ve

\[
q(t)=\beta+\frac{\alpha}{m}t,\qquad p(t)=\alpha
\]

çıkar; karma türev \(S_{q\alpha}=1\) olduğundan tam integral yerel olarak düzenlidir. Sabit iki uç nokta için aynı yörüngenin asal eylemi \(S_{\rm cl}=m(q-q_0)^2/[2(t-t_0)]\)'dir; bu ifade \(\int L\,dt\)'nin doğru yörünge üzerinde hesaplanmasıyla bulunur [1, §4.7, (4.443)–(4.447); 2, §4.4, (4.104)–(4.107)].

**Harmonik osilatör.** \(H=p^2/(2m)+m\omega^2q^2/2\) için enerji sabiti \(E\) ile ayrılmış çözüm

\[
S(q,E,t)=-Et\;\pm\!\int^q\sqrt{2mE-m^2\omega^2x^2}\,dx
\]

olur. \(p=S_q=\pm\sqrt{2mE-m^2\omega^2q^2}\) ve \(\beta=S_E\) eşitliği

\[
t+\beta=\pm\frac1\omega\arcsin\!\left(\sqrt{\frac{m\omega^2}{2E}}\,q\right),
\qquad
q(t)=\pm\sqrt{\frac{2E}{m\omega^2}}\sin\!\bigl(\omega(t+\beta)\bigr)
\]

sonucunu verir; \(p(t)=\pm\sqrt{2mE}\cos(\omega(t+\beta))\). Bu, \(S_q\)'nun türevi ile HJ denklemine geri koyarak denetlenebilir [2, §4.4, (4.121)–(4.127), basılı ss. 75–76]. Bu karekök dalı için \(S_{qE}=m/p\); dönüm noktalarında \(p=0\) olduğundan tek bir bu koordinat/dal grafiği tam-integral çizelgesi olarak kullanılamaz. Başka bir yerel dal/çizelge gerekir.

Bu örneklerde “kuadratür” bir integrali hesaplamaya indirgemeyi anlatır; integralin her zaman elementer fonksiyonlarla kapanacağını söylemez. Ayrılma ansatzı da seçilmiş koordinatlara bağlı ek bir yapıdır; HJ denkleminin genel biçimi veya Liouville tanımı, herhangi bir önceden sabit koordinat sisteminde değişkenlerine ayırmayı tek başına garanti etmez [1, §4.7; 2, §4.4–4.5].

## B.02 — İntegrallenebilirlik nedir?

### Liouville tanımı

\((M^{2n},\omega)\) bir simplektik manifold ve \(H\in C^\infty(M)\) olsun. Liouville anlamında integrallenebilirlik, Hamiltonyen dâhil

\[
F=(F_1,\ldots,F_n),\qquad F_1=H,
\]

fonksiyonlarının bir ailesi bulunmasıdır; bu aile düzenli noktalar kümesinde fonksiyonel olarak bağımsız ve ikişer ikişer Poisson-komütatiftir:

\[
dF_1\wedge\cdots\wedge dF_n\ne0,
\qquad
\{F_i,F_j\}=0\quad(1\le i,j\le n).
\]

Fonksiyonel bağımsızlık, düzenli bölgede \(\operatorname{rank}dF=n\) demektir; birçok kaynak bunu tüm faz uzayında yoğun açık kümede bağımsızlık diye yazar. \(F_1=H\) ve komütasyon, \(\dot F_i=\{F_i,H\}=0\) verdiğinden kalan \(F_i\)'ler ilk integrallerdir [4, §1.4, Tanım 1.26 ve Teorem 1.28; 5, §3.1, Tanım 3.1]. “Fonksiyonel bağımsız” sözü sabit nokta başına lineer bağımsız diferansiyeller anlamındadır; yalnızca fonksiyonların farklı yazılmış olması yetmez.

Bir düzenli ortak seviye \(\Lambda_c=F^{-1}(c)\)'de \(\dim\Lambda_c=2n-n=n\). Komütasyon, \(X_{F_i}\)'lerin ortak seviyeye teğet ve aralarında simplektik-ortogonal olmasını sağlar; düzenlilikte bu \(n\) vektör alanı teğet uzayı gerdiği için \(\omega|_{\Lambda_c}=0\), yani ortak seviye Lagrange altmanifoldudur [4, Teorem 1.28'in kanıtı, (77)–(78); 5, Teorem 3.2]. Bu hesapta Hamiltonyenin aileye dâhil edilmesi, akışı koruyan düzey kümelerini aynı eşzamanlı seviye tanımına alır.

### Düzenli kompakt seviye ve aksiyon–açı sonucu

Liouville–Arnold sonucu için ortak seviyenin düzenli olması gerekir: \(dF\)'nin rankı seviye kümesinin her noktasında \(n\) olsun. Kompakt ve bağlantılı bir düzenli bileşen \(\Lambda_c\) üzerinde düzgün teğet Hamilton alanlarının akışları tamdır; bileşen bu koşullarda bir \(n\)-torustur. Teoremin aksiyon–açı kısmı, bu torusun bir **komşuluğunda** kanonik koordinatlar \((\theta_1,\ldots,\theta_n,I_1,\ldots,I_n)\), \(\theta_i\in\mathbb R/2\pi\mathbb Z\), verir. Uygun kanonik konvansiyonda

\[
\omega=\sum_i d\theta_i\wedge dI_i,
\qquad H=H(I),
\qquad \dot I_i=0,
\qquad \dot\theta_i=\frac{\partial H}{\partial I_i}(I).
\]

Dolayısıyla açı koordinatları her torusta sabit frekansla doğrusal ilerler; hareket rezonanssızsa torusta yoğun, frekanslar ortak rasyonel oranlıysa kapalı olabilir [4, Teorem 1.28; 5, §3.1, Teorem 3.2; 6, “The action-angle theorem”]. Tüm seviye kümesi bağlantısızsa sonuç her bağlantılı bileşene ayrı uygulanır; düzenli olmayan/tekil bir seviyede bu teorem aynı sonucu vermez.

Kotanjant koordinatlarında \(\vartheta=\sum_i p_i\,dq^i\) Liouville bir-formu ile, torus üzerindeki bir homoloji çevrimi \(\gamma_k\) için standart aksiyon normalizasyonu

\[
I_k=\frac{1}{2\pi}\oint_{\gamma_k}\vartheta
   =\frac{1}{2\pi}\oint_{\gamma_k}\sum_i p_i\,dq^i
\]

olarak alınabilir. \(2\pi\) açısal periyot konvansiyonuna bağlıdır; örneğin bir çevrim boyunca \(J_k=\oint p\,dq\) tanımını kullanıp açı periyodunu 1 seçmek de mümkündür [2, §4.6, (4.173)–(4.176), basılı s. 84; 6, (aksiyon formülü), ss. 1–2].

### Yerel ve küresel; kuadratürün anlamı

Liouville–Arnold koordinatları her bir kompakt bağlantılı düzenli torusun **yakınında** elde edilir. Bu ifade, bütün düzenli değer tabanı üzerinde tek bir aksiyon–açı koordinat sistemi bulunduğunu söylemez. Torus demetinin global topolojisi veya çevrimlerin taşınırken değişen integral tabanı global koordinatları engelleyebilir; monodromi bu engelin temel örneğidir. Duistermaat’ın çalışmasının açık erişimli tartışması, yerel teoremi ve globalde özdeş olmayan monodromi matrisinin ürün torus demeti olmayı engellediğini açıklar [7, ss. xxxii–xxxiv]; özgün makalenin tam bibliyografik kaydı [8]'dedir.

“İntegrallenebilir” sözü, genel olarak **kuadratürlerle** çözülebilme anlamına gelir: gerekli indirgeme yapıldıktan sonra çözüm sonlu sayıda integral ve tersleme ile verilir. Bu, sonucun elementer fonksiyonlarda yazılacağı veya bütün başlangıç koşullarını örten tek bir global formül bulunacağı anlamına gelmez. Yerel aksiyon–açı formu akışı doğrusal hale getirir; ancak aksiyon integralleri özel fonksiyonlar doğurabilir, tekil değerler düzenli koordinatları bozar ve global topoloji yerel açıların tek bir global açı ailesi olarak seçilmesini önleyebilir [4, §1.4, Tanım 1.27 ve Teorem 1.28; 7–8]. HJ'de tam integralin/kuadratürlerin bulunması da pratikte kolay çözüm, elementer kapalı ifade veya sabit koordinatlarda ayrılabilirlik vaadi değildir.

## Kaynakça ve doğrulama yerleri

1. David Tong, *Classical Dynamics*, Bölüm 4, §4.7 “The Hamilton-Jacobi Equation” ve §4.7.1 “Action and Angles from Hamilton-Jacobi”, Department of Applied Mathematics and Theoretical Physics, University of Cambridge, ders notu, t.y. [Açık bölüm](https://www.damtp.cam.ac.uk/user/tong/dynamics/dynhtml/S4.html). Uç nokta eylemi ve \(p=\partial W/\partial q\): (4.443)–(4.447); eylemden HJ denklemi: (4.448)–(4.452); zaman bağımsız denklem: (4.456)–(4.457).
2. Massachusetts Institute of Technology OpenCourseWare, *8.09(F14) Advanced Classical Mechanics*, Chapter 4, “Canonical Transformations, Hamilton-Jacobi Equations, and Action-Angle Variables,” Fall 2014, özellikle §§4.4–4.6, basılı ss. 72–87. [Resmî ders ve notlar sayfası](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/pages/lecture-notes/) · [Açık PDF](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/d9bac33f6c60b304dc0398e99b327102_MIT8_09F14_full.pdf). HJ/kanonik dönüşüm: (4.101)–(4.107); osilatör: (4.121)–(4.127); ayrılmış zaman-bağımsız denklem: (4.128)–(4.135); aksiyon ve açı: (4.173)–(4.176); Kepler ayrılması: §§4.5, (4.155)–(4.160), (4.198)–(4.199).
3. Narciso Román-Roy, “An Overview of the Hamilton–Jacobi Theory: the Classical and Geometrical Approaches and Some Extensions and Applications,” *Mathematics* 9(1), 85 (2021). [DOI: 10.3390/math9010085](https://doi.org/10.3390/math9010085) · [Açık tam metin](https://www.mdpi.com/2227-7390/9/1/85). §2.1, basılı ss. 3–4: Hamilton vektör alanı ve karakteristik izdüşümü, Teorem 1–2; tam çözüm, Tanım 3; §3.1, basılı ss. 6–7: üreteç fonksiyonu ve HJ/kanonik dönüşüm bağı.
4. Pau Mir ve Eva Miranda, *Notes of the course “Geometry and Dynamics of singular symplectic manifolds”*, Ağustos 2021, Universitat Politècnica de Catalunya, §§1.4, basılı ss. 7–9. [Açık PDF](https://web.mat.upc.edu/eva.miranda/notes). Tanım 1.26: \(2n\)-boyutta \(n\) bağımsız, involüsyondaki integral; Tanım 1.27–1.28: kuadratür ve Liouville–Arnold varsayımları/sonucu, (60), düzenli seviye bileşeninde torus ve komşulukta aksiyon koordinatları.
5. Robert Cardona ve Eva Miranda, “Integrable systems and closed one forms,” *Journal of Geometry and Physics* 131 (2018), 204–209. [DOI: 10.1016/j.geomphys.2018.05.013](https://doi.org/10.1016/j.geomphys.2018.05.013) · [Açık yazar nüshası, arXiv:1712.08156](https://arxiv.org/abs/1712.08156). §3.1, basılı ss. 206–207: Tanım 3.1 ve Teorem 3.2; düzenlilik, kompakt bağlantılı seviye, torus ve komşulukta aksiyon–açı koordinatları.
6. Boris Khesin, “Ch 2. Action-angle variables,” *Integrable Systems* ders notu, Department of Mathematics, University of Toronto, t.y., ss. 1–2. [Açık PDF](https://www.math.utoronto.ca/khesin/teaching/integrable/action_angle.pdf). “Recall: The Arnold–Liouville theorem” ve “The action-angle theorem”: düzenli bağımsız involütif integraller, kompakt-bağlantılı seviye koşulu, \(H=H(I)\), açı akışı; aksiyon formülünün çevrim integrali.
7. Richard H. Cushman, “Classical mechanics and Hans Duistermaat,” Erik P. van den Ban ve Johan A.C. Kolk (ed.), *Geometric Aspects of Analysis and Mechanics: In Honor of the 65th Birthday of Hans Duistermaat*, Progress in Mathematics 292, Birkhäuser/Springer (2011), ss. xxxii–xxxiv. [Kitap DOI: 10.1007/978-0-8176-8244-6](https://doi.org/10.1007/978-0-8176-8244-6) · [Açık PDF nüshası](https://webspace.science.uu.nl/~kolk0101/Duistermaat%20IM/DuisPROC.pdf). Yerel aksiyon–açı sonucunun küçük düzenli değer komşuluğunda geçerliliği ve global torus demetinde monodromi açıklaması.
8. J. J. Duistermaat, “On global action-angle coordinates,” *Communications on Pure and Applied Mathematics* 33(6) (1980), 687–706. [DOI: 10.1002/cpa.3160330602](https://doi.org/10.1002/cpa.3160330602). Global aksiyon–açı engelleri için özgün bibliyografik kayıt; burada asıl dayanak açık erişimli [7]'deki tartışmadır.
9. Peter J. Olver, *The Calculus of Variations*, School of Mathematics, University of Minnesota (2022), Chapter 13 “Lagrangian and Hamiltonian Mechanics,” §§“Hamilton–Jacobi Theory” and “Characteristics,” ss. 132–138. [Açık PDF](https://www-users.cse.umn.edu/~olver/ln_/cvc.pdf). Teorem 13.3 ve (13.20)–(13.24): yerel ekstremal alanında eylem, uç momentum ve HJ denklemi; (13.28)–(13.36): HJ karakteristiklerinin Hamilton denklemleriyle çakışması.

## Çapraz kontrol özeti

- HJ işaretleri \(p=S_q\), \(S_t=-H\) birlikte kullanıldı; dolayısıyla denklem \(S_t+H(q,S_q,t)=0\)'dır.
- Tam integral koşulu, yalnızca \(n\) parametre yazılmasına değil, \(\det S_{q\alpha}\ne0\) yerel terslenebilirliğine dayanır.
- Osilatör HJ çözümü yerine koyma ve \(\beta=S_E\) bağıntısını ters çevirme ile kontrol edildi; dönüm noktaları yerel grafiğin sınırıdır.
- B.02'deki sayı \(2n\)-boyut, \(n\) bağımsız integral ve \(n\) boyutlu ortak seviye sırasıyla açıkça ayrıldı. Aksiyon–açı sonucu için düzenlilik, bağlantılılık ve kompaktlık koşulları belirtildi; sonuç tüm tabana değil, torus çevresine aittir.
- Frekansın rasyonel oranlı olup olmaması periyodiklik/dolma davranışını belirler; integrallenebilirlik tek başına her yörüngenin kapalı olduğunu söylemez.
