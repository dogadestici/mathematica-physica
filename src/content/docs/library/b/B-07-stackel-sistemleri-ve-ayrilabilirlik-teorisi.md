---
title: "Stäckel sistemleri ve ayrılabilirlik teorisi"
description: "Hamilton–Jacobi denkleminde ayrılma, Stäckel matrisi ve geometrik yapılar."
contentType: topic
status: ready
topicId: "B.07"
groupCode: "B"
prerequisites: ["B.01", "C.03", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["B.01", "C.03", "C.04"]
conceptIds: ["separability"]
scope: |
  Ayrılabilir koordinatlar, ortogonal ayrılabilirlik, Stäckel matrisi ve metrikleri, Killing tensörlerinin özvektör dağılımları, Killing–Stäckel cebiri, Levi-Civita koşulları, Benenti sistemleri, Nijenhuis/Haantjes geometrisinin ilgili kısımları, Hamilton–Jacobi ve Schrödinger ayrılabilirliği, Robertson koşulu. Ayrılabilirlik, integrallenebilirlik ve geometrik simetri arasındaki kesin bağlantılar ve varsayımlar.
outline: ["Okuma rehberi", "Değişkenleri ayırmak", "Stäckel matrisi", "Geometrik yapı", "Kuantum ve sınırlar", "Kaynakça"]
---

<div data-reading-tools data-record-id="B.07" data-record-type="topic"></div>

## Okuma rehberi

Bir problemi çözmeye çalışırken bazen bütün değişkenler birbirine karışmış görünür. Fakat uygun bir bakış açısı seçildiğinde problem daha küçük parçalara ayrılabilir. Örneğin bir noktayı düzlemde $(x,y)$ ile de, merkeze uzaklığı ve açısıyla $(r,\phi)$ ile de tarif ederiz. Merkezî bir kuvvet söz konusuysa ikinci seçim, problemi anlamayı kolaylaştırır.

Bu bölümde bu fikri Hamilton–Jacobi denklemine uygulayacağız. Önce bir örnek çözecek, sonra Stäckel matrisinin neyi düzenlediğini göreceğiz. [Hamilton–Jacobi teorisi](/library/b/b-01-hamiltonjacobi-teorisi/) ve [integrallenebilirlik](/library/b/b-02-integrallenebilirlik-nedir/) yararlı ön bilgilerdir. Diferansiyel geometriyi henüz bilmiyorsanız geometrik bölümü bir sonraki okuma için bırakabilirsiniz.

Hamilton–Jacobi denklemini yazmak bir şey, onu gerçekten çözmek başka bir şeydir. Küresel koordinatlarda ayrılan bir denklem, gelişigüzel seçilmiş koordinatlarda aynı kolaylıkla ayrılmayabilir. 19. yüzyılın sonunda Paul Stäckel şu tür soruları sistematikleştirdi: Hangi ortogonal koordinatlarda değişkenleri ayırabiliriz ve ayrılabilirliği hangi katsayı yapısı mümkün kılar?

Bugün Stäckel matrisi olarak adlandırılan yapı bu soruyu düzenlemenin yollarından biridir; daha sonraki geometrik çalışmalar aynı konuyu Killing tensörleriyle ilişkilendirmiştir [tarihsel ve geometrik tartışma](https://www.sciencedirect.com/science/article/pii/S0393044099000510). Aşağıda önce matrisin sütunlarıyla değişkenler arasındaki ilişkiyi bir örnekte görecek, ardından ayrılabilirliğin hangi varsayımlara bağlı olduğunu açıklayacağız.

## Değişkenleri ayırmak

Bir parçacığın düzlemdeki Hamiltonyeni $H=(p_x^2+p_y^2)/(2m)+V_x(x)+V_y(y)$ olsun. Potansiyel iki parçaya ayrılmıştır: ilki yalnız $x$'e, ikincisi yalnız $y$'ye bağlıdır. Enerjiyi $E$ ile gösterirsek zamandan bağımsız Hamilton–Jacobi denklemi

$$
\frac{1}{2m}\left[\left(\frac{\partial W}{\partial x}\right)^2+\left(\frac{\partial W}{\partial y}\right)^2\right]+V_x(x)+V_y(y)=E
$$

olur. $W$'yi $W_x(x)+W_y(y)$ biçiminde arayalım. Yerine koyup $x$ ve $y$ terimlerini iki yana ayırırsak

$$
\frac{(W_x')^2}{2m}+V_x(x)=E-\left[\frac{(W_y')^2}{2m}+V_y(y)\right].
$$

Sol taraf yalnız $x$'e, sağ taraf yalnız $y$'ye bağlıdır. Eşitlik bu değişkenlerin birbirinden bağımsız değişebildiği bir bölgede sağlanacaksa iki taraf da aynı sabit $\alpha$ olmalıdır. Böylece tek bir kısmi diferansiyel denklem yerine

$$
\frac{(W_x')^2}{2m}+V_x(x)=\alpha,\qquad
\frac{(W_y')^2}{2m}+V_y(y)=E-\alpha
$$

elde edilir. Her denklem tek değişkenlidir. Örneğin uygun bölgede $W_x=\int\sqrt{2m(\alpha-V_x(x))}\,dx$ yazabiliriz; kökün işareti ve gerçek olması seçilen bölgeye bağlıdır.

**Tanım — Toplamsal ayrılabilirlik.** Hamilton–Jacobi denkleminin uygun yerel çözümü $W(q^1,\ldots,q^n)=\sum_i W_i(q^i)$ biçiminde yazılıp denklem bağımsız tek değişkenli denklemlere indirgenebiliyorsa, denklem bu koordinatlarda toplamsal ayrılabilirdir. İntegrallenebilirliği kurmak için çözüm ailesinin yeterli sayıda bağımsız parametre taşıması ve tamlık koşulu da gerekir [1].

Örnekte $\alpha$, $x$ yönündeki enerjidir. $H_x=p_x^2/(2m)+V_x(x)$ ve $H_y=p_y^2/(2m)+V_y(y)$ ayrı ayrı korunur; farklı değişkenlere bağlı olduklarından $\{H_x,H_y\}=0$. İki nicelik düzenli bölgede bağımsızdır. Böylece ayrılma, bu örnekte iki serbestlik derecesi için Liouville integrallenebilirliğini de görünür kılar. Bağımsızlığın bozulduğu noktaları ayrıca incelemeliyiz.

## Stäckel matrisi neyi kaydeder?

Daha genel sistemlerde ayrılma sabitlerini düzenli biçimde toplamak isteriz. Her satırı yalnız bir koordinata bağlı, terslenebilir $n\times n$ boyutlu $S$ matrisini düşünelim. Örneğin $S_{ij}=S_{ij}(q^i)$ olsun. **Stäckel matrisi** dediğimiz bu matrisle ayrılmış ilişkiler sık kullanılan bir gösterimde

$$
\frac12p_i^2+U_i(q^i)=\sum_{j=1}^{n}S_{ij}(q^i)F_j,\qquad i=1,\ldots,n
$$

şeklindedir. Burada her $U_i$ yalnız $q^i$'ye bağlıdır; $F_j$ ayrılma sabitleri olarak ortaya çıkar. Matris terslenebildiği bölgede $F_j$ fonksiyonlarını $(q,p)$ cinsinden çözebiliriz. Bu yapının sağladığı düzgünlük ve bağımsızlık koşulları altında $F_j$'ler ikişer ikişer Poisson komüt eden integrallerdir; seçilen ailede bir üye Hamiltonyen olarak alınır [2].

İki bağımsız parçacık yönü örneğinde $S$ birim matris seçilebilir: $F_1=H_x$, $F_2=H_y$. Toplam Hamiltonyen de $H=F_1+F_2$'dir. Genel bir Stäckel matrisi, koordinatlara bağlı katsayıları içerse de her satırın yalnız bir koordinata bağlı olması ayrılmayı mümkün kılan düzendir. Sadece herhangi bir terslenebilir matris yazmak yeterli değildir.

Bu ifadeyi iki satırda açalım. Kütleleri birim seçip $q^1=x$, $q^2=y$, $U_1=V_x$, $U_2=V_y$ alırsak $S=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ için ilk satır $p_x^2/2+V_x=F_1$, ikinci satır $p_y^2/2+V_y=F_2$ olur. Burada $F_1$ ve $F_2$ başlangıç verisine göre sayısal değer alan fonksiyonlardır. $H=F_1+F_2$ olduğundan toplam enerjiyi elde etmek için bu iki denklemi toplarız. $S^{-1}=S$ olduğundan bu örnekte matris denklemini çözmek ek bir iş gerektirmez; daha karmaşık durumda ters matris bu çözümü düzenler.

**Tanım — Ortogonal koordinatlar.** Koordinat eğrilerinin teğet yönleri, ele alınan metrik bakımından birbirine dikse koordinatlar ortogonaldir. Düzlemde kutupsal koordinatlar $r>0$ bölgesinde buna örnektir. Birçok Stäckel sonucu doğal Hamiltonyenlerin ortogonal ayrılabilirliği için ifade edilir; daha genel koordinatlarda ek koşullar gerekir [1, 2].

## Geometri neden önemli?

Kutupsal koordinatlar bir hesap hilesi olmanın ötesinde uzayın geometrisiyle bağlantılıdır. Bazı ayrılma sabitleri momentumlarda ikinci derecelidir; kinetik kısımları ikinci dereceden Killing tensörleriyle ifade edilir. **Killing tensörü**, serbest parçacık hareketi boyunca uygun momentum polinomunu koruyan geometrik tensördür. Ortogonal ayrılabilirlik için uygun bağımsız Killing tensörlerinin ortak yönleri koordinatları belirler. Potansiyel varsa ayrıca potansiyelle uyumluluk gerekir; her Killing tensörü her potansiyeli ayırmaz [1].

Levi-Civita koşulları ayrılabilirliği diferansiyel denklemler üzerinden sınar. Benenti sistemleri, uygun bir tensörden ayrılabilir yapı ve korunum nicelikleri üretmenin önemli bir sınıfıdır. Nijenhuis ve Haantjes tensörleri de uygun özvektör yönlerinin koordinatlara uyup uymadığını incelemede kullanılır. Bunlar bu girişte adlandırdığımız ileri araçlardır; tek başına bir adın bulunması ayrılabilirlik ispatı değildir [1, 3].

## Kuantum denklemine geçerken

Klasik Hamilton–Jacobi denkleminin ayrılması, kuantum Schrödinger denkleminin her gösterimde otomatik ayrılması demek değildir. Kuantum denkleminde metrikten gelen diferansiyel operatör ve seçilen operatör sıralaması hesaba katılır. **Robertson koşulu**, belirli ortogonal durumlarda kuantum ayrılabilirliğine ilişkin geometrik bir koşuldur; kesin sonuç seçilen operatör ve varsayımlara bağlıdır [4].

Bir problemde önce koordinatların tanımlı olduğu bölgeyi, sonra $W$ için ayrılma biçimini ve sabitlerin bağımsızlığını kontrol edin. Küresel ayrılabilirlik ayrıca topolojiye ve koordinat tekilliklerine bağlı olabilir: yerel bir çözüm bütün uzayı tek bir formülle kapsamayabilir.

Kress ve Matveev’in [2025 çalışması](https://arxiv.org/abs/2501.18082), Stäckel sistemlerinden gelen belirli kuadratik Hamiltonyenleri kuantum operatörlerine taşırken komütasyon ve ayrılma sorunlarını inceliyor. Klasik ayrılmadan kuantum ayrılmasına geçişin neden ayrıca kanıt gerektirdiğine somut bir örnek.

## Kaynakça

1. V. P. Frolov, P. Krtouš ve D. Kubizňák, “Black holes, hidden symmetries, and complete integrability,” *Living Reviews in Relativity* 20 (2017), 6. [Açık makale](https://arxiv.org/abs/1705.05482). Ortogonal ayrılma ve Killing tensörleri.
2. J. An, “When is an axisymmetric potential separable?” *Monthly Notices of the Royal Astronomical Society* 435 (2013), 3045–3057. [Açık makale](https://arxiv.org/abs/1307.6933). Stäckel matrisi ve potansiyel koşulları.
3. A. Ibort, F. Magri ve G. Marmo, “Bihamiltonian structures and Stäckel separability,” *Journal of Geometry and Physics* 33 (2000), 210–228. [Yayınevi kaydı ve özet](https://www.sciencedirect.com/science/article/pii/S0393044099000510).
4. M. Błaszak, Z. Domański, A. Sergyeyev ve B. M. Szablikowski, “Integrable quantum Stäckel systems,” *Physics Letters A* 377 (2013), 2564–2572. [Açık makale](https://arxiv.org/abs/1305.5686).


<a href="/downloads/topic/b-07.md" download="topic-b-07.md">Markdown olarak indir (.md)</a>
