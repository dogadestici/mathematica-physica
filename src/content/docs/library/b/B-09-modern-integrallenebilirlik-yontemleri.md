---
title: "Modern integrallenebilirlik yöntemleri"
description: "Lax çiftleri, Toda kafesi ve integrallenemezlikte varyasyon denklemleri."
contentType: topic
status: ready
topicId: "B.09"
groupCode: "B"
prerequisites: ["B.01", "B.02"]
prerequisiteReview: mapped
relatedTopics: ["B.01", "B.02"]
scope: |
  Lax çiftleri, izospektral evrim, izlerden korunum yasaları, Toda kafesi, solitonlar, sonsuz boyutlu sistemler, monodromi yöntemleri, diferansiyel Galois teorisi, varyasyon ve normal varyasyon denklemleri, Ziglin ve Morales–Ramis teorisi, meromorfik integrallenebilirlik için gerekli koşullar, integrallenemezlik ispatları. Bi-Hamiltonyen sistemlere ve ters saçılmaya geçiş. Her teoremin analitiklik ve çözüm eğrisi gibi varsayımlarını belirt.
outline: ["Okuma rehberi", "Lax çifti", "Toda örneği", "Solitonlar ve saçılma", "İntegrallenemezlik", "Kaynakça"]
---

<div data-reading-tools data-record-id="B.09" data-record-type="topic"></div>

## Okuma rehberi

Bir hareket denklemine bakıp hangi niceliklerin korunacağını her zaman hemen göremeyiz. Bazen denklemi yeni bir biçimde yazmak, saklı kalmış korunum yasalarını ortaya çıkarır. Bu bölümde önce bir matrisin değişirken bazı özelliklerini nasıl koruyabildiğini göreceğiz; ardından bu fikri birbirine bağlı parçacıklardan oluşan Toda sistemine uygulayacağız.

Son bölümde ters yönde bir soruya geçeceğiz: Bir sistemin, belirli türden yeterli sayıda korunum niceliğine sahip olamayacağını nasıl kanıtlayabiliriz? Buradaki amaç ileri yöntemleri kullanabilmekten önce, her yöntemin hangi soruyu cevapladığını anlamaktır. [Hamilton formalizmi](/library/a/a-04-hamilton-formalizmi/) ve [integrallenebilirlik](/library/b/b-02-integrallenebilirlik-nedir/) yararlı ön bilgilerdir.

1950’lerde Enrico Fermi, John Pasta ve Stanislaw Ulam doğrusal olmayan bir titreşim zincirini bilgisayarda incelediler; hesabın programlanmasında Mary Tsingou da önemli bir rol oynadı. Beklenti, başlangıçta bir titreşim biçimine verilen enerjinin zamanla diğer biçimlere dağılmasıydı. Hesapta ise enerji belirli bir süre sonra başlangıçtaki dağılıma şaşırtıcı biçimde yaklaştı.

Bu sonucun hemen “sistem bütünüyle çözüldü” anlamına gelmediğine dikkat edelim. Ama yeni bir soru açtı: Doğrusal olmayan etkileşimde düzen nasıl korunabilir? Zabusky ve Kruskal 1965’te ilişkili bir dalga denklemini incelerken çarpışmadan sonra biçimlerini koruyan dalgalara soliton adını verdi. Lax 1968’de bazı böyle denklemlerin evrimini değişmeyen spektral niceliklerle ifade eden yöntemi geliştirdi. FPU zinciri, KdV denklemi ve Toda sistemi aynı model değildir; aralarındaki bağlantı, farklı düzenlilik sorularını karşılaştırmayı mümkün kılar. [Hesapların ve soliton adının tarihçesi](https://physics.aps.org/articles/v6/15).

## Değişen matrisin değişmeyen sayıları

Bir kare matris düşünelim. **Özdeğer**, sıfırdan farklı bir $v$ vektörü için $Lv=\lambda v$ eşitliğini sağlayan $\lambda$ sayısıdır. Matrisin bütün özdeğerlerine, çokluklarıyla birlikte, **spektrum** denir. Matrisin elemanları zamanla değişse bile spektrumu sabit kalabilir; bu tür değişime **izospektral evrim** denir.

**Tanım — Lax çifti.** Bir hareket denklemi, faz uzayı değişkenlerine bağlı iki kare matrisle

$$
\dot L=[M,L]=ML-LM
$$

biçiminde yazılabiliyorsa $(L,M)$ bir Lax çiftidir. Köşeli parantez matrislerin **komütatörü**, yani iki çarpım sırasının farkıdır. $L$ ve $M$'nin ne olduğunu söylemeden bu denklem tek başına bir modeli tanımlamaz [1, 2].

Bu biçim neden işe yarar? Bir matrisin **izi**, köşegen elemanlarının toplamıdır. Matris çarpımında iz döngüsel olduğundan $\operatorname{tr}(AB)=\operatorname{tr}(BA)$. Dolayısıyla pozitif bir $k$ tam sayısı için

$$
\frac{d}{dt}\operatorname{tr}(L^k)
=k\operatorname{tr}\bigl(L^{k-1}[M,L]\bigr)=0.
$$

Son eşitlikte iki terim döngüsel iz özelliğiyle birbirini götürür. Demek ki $\operatorname{tr}(L),\operatorname{tr}(L^2),\ldots$ korunur. Sonlu boyutlu bir matris için bu sayıların hepsi bağımsız olmak zorunda değildir. Üstelik korunuyor olmaları, aralarındaki Poisson parantezlerinin sıfır olduğu anlamına da tek başına gelmez. Liouville integrallenebilirliği iddiasında bağımsızlık ve involüsyon ayrıca kontrol edilir [1].

## Örnek: iki parçacıklı açık Toda sistemi

Bir doğru üzerinde iki parçacık alalım. Konumları $q_1,q_2$, momentumları $p_1,p_2$ ve Hamiltonyenleri

$$
H=\frac12(p_1^2+p_2^2)+e^{q_1-q_2}
$$

olsun. Parçacıklar birbirine yaklaştığında üstel etkileşim büyür. Hamilton denklemleri

$$
\dot q_i=p_i,\qquad \dot p_1=-e^{q_1-q_2},\quad \dot p_2=e^{q_1-q_2}
$$

verir. Önce doğrudan bir şey fark edelim: iki momentumun türevlerini topladığımızda $\dot p_1+\dot p_2=0$ olur. Yani toplam momentum korunur.

Şimdi aynı hareketi bir matrisle yazalım. $a=\tfrac12e^{(q_1-q_2)/2}$, $b_i=-p_i/2$ ve

$$
L=\begin{pmatrix}b_1&a\\a&b_2\end{pmatrix},\qquad
M=\begin{pmatrix}0&a\\-a&0\end{pmatrix}
$$

seçelim. Yukarıdaki hareket denklemlerinden $\dot b_1=2a^2$, $\dot b_2=-2a^2$ ve $\dot a=a(b_2-b_1)$ çıkar. Gerçekten

$$
[M,L]=\begin{pmatrix}2a^2&a(b_2-b_1)\\a(b_2-b_1)&-2a^2\end{pmatrix}=\dot L.
$$

Köşegendeki iki eleman sırasıyla $\dot b_1$ ve $\dot b_2$; köşegen dışındakiler ise $\dot a$'dır. Böylece dört matris elemanının her biri, ilk başta bulduğumuz hareket denklemleriyle uyuşur. Bazı kaynaklar komütatörü $[L,M]$ sırasıyla yazar; orada aynı hareketi elde etmek için $M$'nin işareti de buna göre seçilmelidir.

İzler tanıdık nicelikleri verir:

$$
\operatorname{tr}L=-\frac{p_1+p_2}{2},\qquad
\operatorname{tr}(L^2)=\frac{p_1^2+p_2^2}{4}+\frac12e^{q_1-q_2}=\frac H2.
$$

İlk iz toplam momentum, ikincisi enerjidir. Bu örnekte $P=p_1+p_2$ ve $H$ Poisson komüt eder; çünkü etkileşim yalnız $q_1-q_2$ farkına bağlıdır. Diferansiyelleri genel noktalarda bağımsızdır. Böylece iki serbestlik derecesi için integrallenebilirlik koşulu sağlanır. Daha uzun Toda zincirinde matris yöntemi ek integralleri düzenli biçimde bulmaya yardım eder; bunların involüsyonu yine ayrı bir sonuçtur [1].

## Solitonlar ve ters saçılma

Şimdi parçacık sayısını artırıp alan denklemlerine geçersek, bilinmeyen artık sonlu sayıda koordinat değil, uzay ve zamanda değişen bir fonksiyon olabilir. **Soliton**, uygun bir doğrusal olmayan dalga denkleminde biçimini koruyarak ilerleyen ve başka solitonlarla etkileşimin ardından ayırt edilebilir biçimde kalan özel dalga çözümüdür. Her kararlı görünen dalga soliton değildir.

Ters saçılma yöntemi, belirli doğrusal olmayan denklemlerin evrimini ilişkili bir doğrusal spektral problemin verilerine taşır; bu veriler zamanla daha basit evrilir, sonra çözüm yeniden kurulur. Lax çiftleri bu bağlantının nasıl kurulabildiğini açıklar [2, 3]. Sonsuz boyutlu problemlerde sınır koşulları, fonksiyon uzayı ve spektral problemin tanımı gerekir; sonlu boyutlu iz hesabını değiştirmeden her alan denklemine uygulayamayız.

## Yeterli ilk integral bulunamayabilir mi?

Diyelim ki özel bir çözüm $z_0(t)$ biliyoruz. Ona çok yakın bir hareketi $z(t)=z_0(t)+\delta z(t)$ biçiminde düşünelim. $\dot z=X_H(z)$ denkleminde küçük sapmanın birinci mertebesini tutarsak

$$
\delta\dot z=DX_H(z_0(t))\,\delta z
$$

elde edilir. Bu doğrusal denklem **varyasyon denklemi**dir. Çözüm boyunca harekete teğet gibi bilinen doğrultular ayrıldığında kalan ilgili denkleme **normal varyasyon denklemi** denir. Bir çözümün çevresindeki bu daha basit doğrusal problem, bütün sistem için güçlü bilgiler taşıyabilir.

Morales–Ramis yaklaşımında karmaşık analitik bir Hamiltonyen sistem, durağan olmayan bir çözüm eğrisi ve bu eğrinin bağlantılı çevresinde meromorfik ilk integraller ele alınır. Uygun koşullarda sistem Liouville anlamında meromorfik integrallenebilir ise varyasyon denkleminin diferansiyel Galois grubunun birim bileşeni değişmelidir (abelyen olmalıdır) [4]. **Diferansiyel Galois grubu**, doğrusal diferansiyel denklemin çözümleri arasındaki cebirsel ilişkileri koruyan simetrileri tanımlar.

Bu sonuç bir **gerekli koşuldur**. Gruptaki birim bileşenin değişmeli olmadığını göstermek, belirtilen meromorfik integrallenebilirlik türünü dışlayabilir. Değişmeli olması ise tek başına yeterli sayıda ilk integral bulunduğunu kanıtlamaz. Aynı nedenle sonlu süreli kaotik görünen sayısal bir yörünge de bu teoremin yerine geçmez. Ziglin'in monodromi yaklaşımı ve daha yüksek mertebe varyasyon denklemleri bu araştırma çizgisindeki diğer araçlardır [4].

Bi-Hamiltonyen yöntemlerde ise aynı evrim iki uyumlu Poisson yapısı üzerinden yazılır; uygun ek koşullarda bu yapı korunum yasaları dizisi üretmeye yardımcı olur. Birden fazla gösterim bulunması kendi başına bütün integrallerin bağımsızlığını garanti etmez [2].

Antonopoulou ve Kamvissis’in [2026 ön baskısı](https://arxiv.org/abs/2603.09224), Lax çiftleri ve KdV başlangıç/sınır değer problemlerindeki yöntemleri yeniden ele alıyor. Bir Lax çifti bulmak, her olası sınır koşulunun otomatik olarak çözüldüğü anlamına gelmez.

## Kaynakça

1. *Classical and Quantum Integrable Systems*, ders 8, “Lax pairs, and the spectral parameter.” [Açık ders notu](https://vu-ff.github.io/integrability/en/lectures/8/). Toda kafesi, izler ve involüsyon ayrımı.
2. N. Beisert, *Introduction to Integrability*, ETH Zürich ders notları, §2.1. [Açık PDF](https://people.phys.ethz.ch/~nbeisert/lectures/Int-16HS-Notes.pdf). Lax çiftleri ve korunmuş izler.
3. P. D. Lax, “Integrals of nonlinear equations of evolution and solitary waves,” *Communications on Pure and Applied Mathematics* 21 (1968), 467–490. [DOI](https://doi.org/10.1002/cpa.3160210503). Özgün Lax çifti yaklaşımı.
4. J. J. Morales-Ruiz, J.-P. Ramis ve C. Simó, “Integrability of Hamiltonian systems and differential Galois groups of higher variational equations,” *Annales scientifiques de l’École Normale Supérieure* 40 (2007), 845–884. [Yazarın açık nüshası](https://www.maia.ub.edu/dsg/2005/0506simo.pdf) · [DOI](https://doi.org/10.1016/j.ansens.2007.09.002). Birinci mertebe Morales–Ramis sonucunun daha yüksek varyasyon denklemlerine genişletilmesi.


<a href="/downloads/topic/b-09.md" download="topic-b-09.md">Markdown olarak indir (.md)</a>
