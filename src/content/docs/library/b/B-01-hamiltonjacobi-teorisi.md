---
title: "Hamilton–Jacobi teorisi"
description: "Hamiltonyen hareketi, eylem fonksiyonu ve kanonik dönüşüm aracılığıyla birinci mertebe bir denklemle çözümleme."
contentType: topic
status: ready
topicId: "B.01"
groupCode: "B"
prerequisites: ["A.04", "A.05"]
prerequisiteReview: mapped
relatedTopics: ["A.04", "A.05", "A.08", "B.02", "B.03", "E.04"]
referenceIds: ["hamilton-1834-dynamics", "hamilton-1835-second-essay", "sussman-wisdom-sicm-2015", "iserles-integrable-systems-2012"]
conceptIds: ["hamilton-jacobi-equation", "complete-integral"]
scope: |
  Zaman-bağımlı ve durağan Hamilton–Jacobi denklemleri, Hamiltonyen karakteristikler, üreteç fonksiyonları ve kanonik dönüşümler, tam integralin yerel düzenlilik koşulu, serbest parçacık ve harmonik osilatör örnekleri, Kepler probleminde değişkenlerine ayırma, Lagrange altmanifoldu yorumu, dönüm noktaları ve tekil izdüşüm sınırları.
outline: ["Okuma rehberi", "Hamilton'ın karakteristik fonksiyonundan eyleme", "Denklemin kanonik dönüşümden türetimi", "Tam integral ve karakteristikler", "Serbest parçacık ve harmonik osilatör", "Kepler probleminde ayırma", "Geometrik anlam ve sınırlar", "Kaynakça"]
---

<div data-reading-tools data-record-id="B.01" data-record-type="topic"></div>

<a id="0-okuma-rehberi"></a>
## Okuma rehberi

Hamilton–Jacobi teorisi, Hamilton denklemlerini çözmenin başka bir yolunu verir. Bilinmeyenler artık her başlangıç verisi için ayrı ayrı konum ve momentum fonksiyonları değil, bu yörüngeleri türeten bir eylem fonksiyonudur. Fonksiyon bulunabilirse hareket, birinci mertebeden kısmi diferansiyel denklemin çözümüne ve ardından türev almaya indirgenir.

[Hamilton formalizmi](/library/a/a-04-hamilton-formalizmi/) ve [kanonik dönüşümler](/library/a/a-05-poisson-parantezleri-ve-kanonik-donusumler/) önerilen ön bilgilerdir. [Geometrik indirgeme](/library/a/a-08-geometrik-indirgeme-ve-momentum-map/) başka bir sadeleştirme yöntemini gösterir; indirgeme simetri yörüngelerini bölüm alırken Hamilton–Jacobi yaklaşımı uyarlanmış kanonik koordinatlar arar.

Bu bölümde kanonik koordinatlarda

$$
\omega=\sum_{i=1}^{n}dq^i\wedge dp_i,\qquad
\dot q^i=\frac{\partial H}{\partial p_i},\qquad
\dot p_i=-\frac{\partial H}{\partial q^i}
$$

işaret seçimi kullanılır. Eylem fonksiyonu $S$'nin birimi eylemdir; $\partial S/\partial q^i$ momentum, $\partial S/\partial t$ enerji birimindedir.

<a id="1-hikaye"></a>
Hamilton’ın sorusunu bir ışın üzerinden düşünelim. Farklı noktalardan geçen ışık yollarını tek tek hesaplamak yerine, onları bir arada tarif eden bir fonksiyon kurulabilir mi? Hamilton optikte geliştirdiği bu yaklaşımı 1834 ve 1835’te dinamiğe taşıdı [1]. Bir mekanik sistemin çok sayıdaki yörüngesini, uygun bir fonksiyonun türevlerinden elde etmeyi hedefliyordu.

Tarihsel metinlerde iki yakın fikri ayırmak gerekir: Sabit enerjiyle ilişkili karakteristik fonksiyon ve zamanı da içeren baş fonksiyon aynı nesne değildir. Jacobi’nin sonraki çalışmaları yöntemin gelişmesine katkı verdi; bugün bu yüzden Hamilton–Jacobi adını kullanıyoruz. Bizi ilgilendiren soru şu: Hareket denklemlerini doğrudan çözmek yerine, yeni değişkenleri sabit yapacak bir üreteç bulabilir miyiz? Aşağıdaki kısmi diferansiyel denklem bu arayıştan doğacak. [Hamilton’ın iki makalesi ve optik bağlantısı](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/).

## Hamilton'ın karakteristik fonksiyonundan eyleme

William Rowan Hamilton, 1834 tarihli dinamik makalesinde çok parçacıklı hareketi tek bir karakteristik fonksiyonun araştırılmasına indirgeme fikrini ortaya koydu [1]. 1835 tarihli ikinci makalesi, zamana açıkça bağlı bölümü **principal function** olarak ayırdı ve özelliklerini geliştirdi [2]. Bugün Hamilton–Jacobi denklemi dediğimiz çerçeve bu çalışmalardan doğdu; modern kanonik dönüşüm dili, tarihi metinlerde kullanılan gösterimle her ayrıntıda aynı değildir.

Yöntemin gücü aynı zamanda sınırını da açıklar: genel bir Hamiltonyen için uygun fonksiyonu bulmak zor olabilir, hatta kapalı biçimde bulunmayabilir. Hamilton–Jacobi denklemini yazabilmek, denklemin çözülebilir olduğunu göstermez [3].

<a id="2-kalem-ve-kagit"></a>
## Kanonik dönüşümden Hamilton–Jacobi denklemine

Eski konumlar $q$, yeni momentumlar $P$ ve zaman $t$ değişkenlerine bağlı, yeterince düzgün bir tip-2 üreteç $S(q,P,t)$ alalım. Ürettiği dönüşüm yerel olarak

$$
p_i=\frac{\partial S}{\partial q^i},\qquad
Q^i=\frac{\partial S}{\partial P_i}
$$

eşitlikleriyle tanımlanır.

Burada küçük $q,p$ eski konum ve momentumları, büyük $Q,P$ ise kurmak istediğimiz yeni kanonik değişkenleri gösterir. $S$ bir fonksiyondur: eski konumları, yeni momentumları ve zamanı girdi olarak alır. $\partial S/\partial q^i$ alınırken $P$ ve $t$ sabit tutulur; $\partial S/\partial P_i$ alınırken de $q$ ve $t$ sabit tutulur. Bu türevler eski ve yeni değişkenleri birbirine bağlar. $K$ ise hareketi yeni değişkenlerde anlatacak Hamiltonyendir.

Üretecin açık zaman bağımlılığı nedeniyle yeni Hamiltonyen

$$
K(Q,P,t)=H(q,p,t)+\frac{\partial S}{\partial t}
$$

olur [3, 4]. Amacımız $K=0$ seçmektir; böylece yeni değişkenler için Hamilton denklemleri $\dot Q^i=\dot P_i=0$ verir. Eski değişkenler yeni koordinat dönüşümünden geri elde edilir. $p_i=\partial S/\partial q^i$ yerleştirilince zaman-bağımlı **Hamilton–Jacobi denklemi** elde edilir. **Tanım — Hamilton–Jacobi denklemi.** Eylem fonksiyonu $S(q,t)$ için Hamiltonyenin momentum girdisini $\partial S/\partial q$ ile değiştiren birinci mertebeden kısmi diferansiyel denklem şudur:

$$
\boxed{\frac{\partial S}{\partial t}
+H\left(q,\frac{\partial S}{\partial q},t\right)=0.}
$$

Bu birinci mertebeden kısmi diferansiyel denklem Hamiltonyen yörüngeleri bir eylem fonksiyonunun türevleri üzerinden kodlar [3]. Türetim, bir çözüm bulunduğunda neden işe yaradığını gösterir: uygun kanonik dönüşüm hareketi sabit yeni koordinatlara taşır. Tek başına çözümün varlığını veya tüm faz uzayını kapsamasını garanti etmez.

Hamiltonyen zamandan bağımsızsa ayrılmış biçim

$$
S(q,P,t)=W(q,P)-E(P)t
$$

kullanılabilir. Burada $W$ **karakteristik fonksiyon**, $E(P)$ ise yeni sabit momenta bağlı enerjidir. Denklem

$$
H\left(q,\frac{\partial W}{\partial q}\right)=E(P)
$$

haline gelir. $W$'nin kendisi üreteç olarak seçilirse yeni Hamiltonyen $E(P)$ olur; dolayısıyla $\dot P_i=0$ ve $\dot Q^i=\partial E/\partial P_i$. $W-Et$ üreteci yeni Hamiltonyeni sıfırlayan eşdeğer seçimi verir.

<a id="3-tam-integral-ve-karakteristikler"></a>
## Tam integral ve karakteristikler

**Tanım — Tam integral.** $n$ serbest parametreye bağlı $W=W(q,\alpha_1,\ldots,\alpha_n)$ çözüm ailesine, parametreler çözüm ailesini yerel olarak tarıyorsa tam integral denir. Parametreler yeni momentumlar rolünü oynar. Bu ailenin yerel kanonik dönüşüm üretmesi için karışık Hessianın tekil olmaması gerekir:

$$
\det\left(
\frac{\partial^2 W}{\partial q^i\,\partial\alpha_j}
\right)\ne0.
$$

Koşul sağlanmıyorsa $q$ ve $\alpha$ yeni kanonik değişkenleri belirlemek için yerel koordinat oluşturmaz; farklı parametre veya koordinat yaması gerekebilir [4].

Hamilton–Jacobi denklemi birinci mertebeden olduğundan, karakteristik eğrileri Hamilton denklemlerinin yörüngeleridir [3, §6.1]. Bu bakımdan çözüm, faz uzayındaki hareketi tek tek izlemek yerine, bu yörüngelerin oluşturduğu aileyi bir fonksiyonla kodlar. Sabit zamanlı $W$ için

$$
\Lambda_\alpha=\left\{(q,p):p_i=\frac{\partial W}{\partial q^i}(q,\alpha)\right\}
$$

grafiği, tanımlı olduğu bölgede bir Lagrange altmanifoldu oluşturur. $H(q,\partial_qW)=E(\alpha)$ eşitliği bu altmanifoldu sabit enerji yüzeyine yerleştirir.

### Serbest parçacık: denklemi doğrudan çözmek

Bir boyutta $H=p^2/(2m)$ olsun. Herhangi bir sabit $P$ için

$$
S(q,P,t)=Pq-\frac{P^2}{2m}t
$$

Hamilton–Jacobi denklemini sağlar; çünkü $\partial_qS=P$ ve $\partial_tS=-P^2/(2m)$. Ayrıca $\partial^2S/\partial q\,\partial P=1$ olduğundan bu, yerel olarak tam bir üreteçtir. Dönüşüm

$$
p=P,\qquad Q=q-\frac{P}{m}t
$$

verir. Yeni değişkenler sabittir ve başlangıçta $Q=q(0)$ seçildiğinde

$$
q(t)=Q+\frac{P}{m}t
$$

elde edilir. Basit örnek, çözümün bir kısmi diferansiyel denklem ailesinden nasıl çıkarıldığını gösterir.

### Harmonik osilatör: karakteristik fonksiyonun integrali

Bir boyutta

$$
H(q,p)=\frac{p^2}{2m}+\frac12m\omega^2q^2
$$

ve $E>0$ alalım. Durağan Hamilton–Jacobi denklemi $p=\partial_qW$ yerine konarak

$$
\frac{1}{2m}\left(\frac{\partial W}{\partial q}\right)^2
+\frac12m\omega^2q^2=E
$$

verir. İzinli bölgedeki iki yerel dal

$$
W_\pm(q,E)=\pm\int_0^q
\sqrt{2mE-m^2\omega^2u^2}\,du,\qquad
|q|<\sqrt{\frac{2E}{m\omega^2}}
$$

şeklindedir [3]. Pozitif dal için

$$
\frac{\partial W_+}{\partial E}
=\frac{1}{\omega}
\arcsin\left(q\sqrt{\frac{m\omega^2}{2E}}\right).
$$

Yeni açıya karşılık gelen $\partial_EW_+-t$ sabit tutulunca bu dal üzerinde $q(t)=A\sin(\omega(t+t_0))$ elde edilir; $A=\sqrt{2E/(m\omega^2)}$ ve faz sabiti başlangıç koşuluna göre belirlenir. Bu ifade tek başına dönüm noktasından sonraki hareketi kapsamaz: momentumun işareti orada değiştiğinden tam yörüngeyi sürdürmek için öteki yerel dal gerekir.

<a id="4-konunun-alandaki-yeri"></a>
## Kepler probleminde değişkenlerine ayırma

Kepler Hamiltonyeni küresel koordinatlarda

$$
H=\frac{1}{2m}\left(p_r^2+\frac{p_\theta^2}{r^2}
+\frac{p_\phi^2}{r^2\sin^2\theta}\right)-\frac{\mu}{r}
$$

olsun. Potansiyelin küresel simetrisi ve eksen seçimi, karakteristik fonksiyon için

$$
W(r,\theta,\phi)=W_r(r)+W_\theta(\theta)+L_z\phi
$$

ansatzını doğal kılar. Yerine koyma, $p_\phi=L_z$ ve bir açısal ayırma sabiti $L^2$ vererek

$$
\left(\frac{dW_\theta}{d\theta}\right)^2
+\frac{L_z^2}{\sin^2\theta}=L^2,\qquad
\left(\frac{dW_r}{dr}\right)^2
+\frac{L^2}{r^2}-\frac{2m\mu}{r}=2mE
$$

denklemlerine ayırır. Her denklem tek değişkenli bir integrale dönüşür. Bu çözüm yolu Kepler probleminin klasik değişkenlerine ayırma örneğidir [3]. Ayırma sabitlerinin fiziksel anlamı ve yörüngenin kapalı olup olmaması ayrıca incelenmelidir; ayırma işlemi bu sonuçları tek başına vermez.

## Geometrik anlam ve sınırlar

Üreteç $dW$ biçiminde faz uzayında bir Lagrange grafiği tanımlar. Karakteristikler bu grafiği Hamiltonyen akış boyunca taşır. Konum uzayına izdüşüm tekil hale geldiğinde tek değerli $W(q)$ temsili bozulabilir: farklı karakteristikler aynı konuma gelir veya grafiğin konum bileşeni düzgün koordinat olmaktan çıkar. Bu durumda eylem fonksiyonu birden çok dalda tanımlanabilir; dal sınırı, Hamilton hareketinin kendisinin tekilliğiyle karıştırılmamalıdır.

Hamilton–Jacobi çözümü bulmak bir yöntemin başarılı uygulanmasıdır; tüm faz uzayında global çözüm ya da bütün sistemler için integrallenebilirlik sonucu değildir. Tam integral yalnızca düzenli bir bölgede var olabilir. [İntegrallenebilirlik](/library/b/b-02-integrallenebilirlik-nedir/) ve [Liouville–Arnold teoremi](/library/b/b-03-liouvillearnold-teoremi/) korunumların ve düzenli değişmez torusların hangi ek koşullarla ortaya çıktığını ayrıntılandırır.

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap kontrolü

Bir Hamilton–Jacobi çözümünü kullanırken şu kontrolleri sırayla yapın:

1. Hamilton denklemleri ve Poisson paranteziyle uyumlu işaret seçimini yazın.
2. Üretecin yeni Hamiltonyenini hesaplayın; zaman türevi $\partial_tS$ terimini atlamayın.
3. Bulduğunuz fonksiyonu PDE'ye geri koyun ve her terimin enerji birimini taşıdığını doğrulayın.
4. Parametre sayısını serbestlik derecesiyle karşılaştırın; karışık Hessianın determinantını düzenli bölgede kontrol edin.
5. $\partial S/\partial P_i$ sabitleri başlangıç koşullarıyla belirleyin ve geri dönüşümden $p_i=\partial S/\partial q^i$ elde edildiğini doğrulayın.
6. Dönüm noktaları, koordinat tekillikleri ve izdüşümün bozulduğu bölgelerde çözüm dalını yeniden değerlendirin.

Osilatör örneğinde $W$ eylem biriminde, $\partial_EW$ zaman birimindedir. Kepler örneğinde de açısal ayırma sabitlerinin momentum veya açısal momentum birimleri taşıması ve her radial denklem teriminin enerji birimine uyması gerekir.

<a id="6-kaynakca"></a>
Yöntemin farklı geometrik ortamlara uzatılması sürüyor. Azuaje ve Tempesta [2025 ön baskısında](https://arxiv.org/abs/2507.11715), sönümlü sistemlerle ilişkili yapılarda Hamilton–Jacobi ayrılmasını inceliyor; bu ileri çalışma, aşağıdaki klasik denklemin doğrudan bütün sönümlü sistemler için geçerli olduğu anlamına gelmez.

## Kaynakça

1. William Rowan Hamilton, “On a General Method in Dynamics,” *Philosophical Transactions of the Royal Society of London*, Part II (1834), 247–308. [Trinity College Dublin açık metni](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf) · [DOI: 10.1098/rstl.1834.0017](https://doi.org/10.1098/rstl.1834.0017). Karakteristik fonksiyon ve dinamiğin tek bir fonksiyon üzerinden ifadesi.
2. William Rowan Hamilton, “Second Essay on a General Method in Dynamics,” *Philosophical Transactions of the Royal Society of London*, Part I (1835), 95–144. [Trinity College Dublin açık metni](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/SecEssay.pdf). Principal function’ın tanımlanması ve ilk makaledeki yöntemin geliştirilmesi.
3. Gerald Jay Sussman ve Jack Wisdom, *Structure and Interpretation of Classical Mechanics*, 2. basım, MIT Press (2015), Bölüm 6, özellikle §§6.1–6.1.2. [MIT Press açık erişim metni: Hamilton–Jacobi denklemi, harmonik osilatör ve Kepler çözümü](https://mitp-content-server.mit.edu/books/content/sectbyfn/books_pres_0/9579/sicm_edition_2.zip/chapter006.html).
4. A. Iserles, “Integrable Systems – Lecture 2: Action-angle variables,” Mathematical Tripos Part II, Cambridge University (Michaelmas 2012), s. 1–2. [Açık ders notu](https://www.damtp.cam.ac.uk/user/na/PartII/IntegrableSystems/Lect02.pdf). Tam kanonik dönüşüm üretecinin düzenlilik koşulu ve eylem-açı çerçevesi.

<a href="/downloads/topic/b-01.md" download="topic-b-01.md">Markdown olarak indir (.md)</a>
