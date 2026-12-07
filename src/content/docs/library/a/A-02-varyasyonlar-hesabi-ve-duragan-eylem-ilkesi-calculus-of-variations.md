---
title: "Varyasyonlar hesabı ve durağan eylem ilkesi"
description: "Fonksiyoneller, sabit uçlu varyasyonlar ve Euler–Lagrange denkleminin türetimi."
contentType: topic
status: ready
topicId: "A.02"
groupCode: "A"
prerequisites: ["A.01"]
prerequisiteReview: mapped
relatedTopics: ["A.01", "A.03", "D.02", "D.03"]
scope: |
  Fonksiyoneller, birinci ve ikinci varyasyon, sınır koşulları, Euler–Lagrange denklemi, durağan eylem ve seçilmiş uygulamalar.
outline: ["Okuma rehberi", "Fonksiyondan fonksiyonele", "Euler–Lagrange denklemi", "Durağan eylem", "İkinci varyasyon", "Uygulamalar", "Kaynakça ve doğrulama"]
---

<div data-reading-tools data-record-id="A.02" data-record-type="topic"></div>


<a id="0-okuma-rehberi"></a>
## Okuma rehberi

Bir fonksiyonun en küçük değerini ararken değişkeni biraz değiştiririz. Varyasyonlar hesabında ise karşılaştırılan nesne tek bir sayı değil, **bir fonksiyonun tamamıdır**: iki nokta arasında çizilebilen yollar gibi. Bu sayfada bir fonksiyonele küçük yol değişimleri uygulayıp Euler–Lagrange denklemini çıkaracağız; ardından mekanikte eylemin neden her zaman minimum olmak zorunda olmadığını göreceğiz.

Tek değişkenli türev, integral ve kısmi türev bilgisi beklenir. [Newton'dan Lagrange'a](/library/a/a-01-newton-dan-lagrange-a-mekanigin-donusumu/) sayfası hareket denklemleri ve genelleştirilmiş koordinatlara hazırlık sağlar. Burada yeterince düzgün fonksiyonlarla, sonlu bir zaman aralığında çalışacağız.

<a id="1-hikaye"></a>
1696’da Johann Bernoulli, iki nokta arasında sürtünmesiz kayan bir cismin en kısa sürede hangi yolu izleyeceğini sordu. İlk akla gelen düz çizgi, en kısa yol olsa da en hızlı yol olmak zorunda değildi: Daha dik başlayan bir eğri cisme erken hız kazandırabilirdi. Soru tek bir sayı değil, bütün bir eğri arıyordu; **brakistokron** problemi denen bu soru varyasyonlar hesabının tarihinde önemli bir yer tuttu. [Problemin tarihsel anlatımı](https://mathshistory.st-andrews.ac.uk/HistTopics/Brachistochrone/).

18. yüzyıl ortasında genç Joseph-Louis Lagrange, eğriyi küçük miktarlarda değiştirerek sonucu inceleyen bir yöntem üzerinde Euler’le yazıştı. Euler ve Lagrange’ın katkıları, bu tür soruları tek tek geometrik numaralarla çözmek yerine genel bir denkleme götürdü. Aşağıda o fikri kullanacağız: Yolu biraz değiştirip eylemin ilk değişiminin ne zaman sıfır olduğunu soracağız. Sıfır ilk değişim her zaman en küçük değer demek değildir.

## Fonksiyondan fonksiyonele

Bir $f(x)$ fonksiyonu sayıya sayı atar. **Tanım — Fonksiyonel.** Bir fonksiyonel, uygun bir fonksiyonu veya yolu alıp ona bir sayı atayan kuraldır. Mekanikte $L(q,\dot q,t)$, konum, hız ve zamanı bir sayıya gönderen **Lagrange fonksiyonu**; bu fonksiyonun zamana göre integrali ise yolun **eylemidir**:

$$
S[q]=\int_{t_1}^{t_2}L(q(t),\dot q(t),t)\,dt
$$

$S[q]$ her uygun $q(t)$ yoluna bir sayı atar. İki farklı yol genellikle farklı eylem değerleri verir. Basit, korunumlu mekanik sistemlerde çoğu kez $L=T-V$ seçilir; bu biçim bütün etkileşimler için zorunlu değildir. $L$ enerji boyutu taşıyorsa eylemin boyutu enerji × zamandır [1].

Seçilmiş $q(t)$ yoluna yakın yolları $q_\varepsilon(t)=q(t)+\varepsilon\eta(t)$ ile tanımlayalım. $\varepsilon$ küçük gerçek bir parametre, $\eta(t)$ ise değişimin biçimidir. Başlangıç ve bitiş konumları sabit tutuluyorsa

$$
\eta(t_1)=\eta(t_2)=0.
$$

![Aynı iki uç noktayı birleştiren bir yol ve ona yakın iki varyasyon.](/illustrations/parametreli-yollar.svg)

Şekilde yatay eksen zaman, düşey eksen konumdur. Koyu eğri seçtiğimiz $q(t)$ yolunu; kesikli eğriler ise $\varepsilon$'ın farklı değerleriyle elde edilen yakın yolları temsil eder. İki uç aynı kalır: $\eta$'nın uçlarda sıfır olması tam olarak bunu sağlar. Yolun arada nasıl değişeceğini $\eta(t)$ belirler. Eylemin durağan olmasını istediğimizde yalnız şekle çizilmiş iki yolu değil, koşullara uyan bütün küçük değişimleri düşünürüz.

**Tanım — Birinci varyasyon.** Eylemin seçilen yol ailesi boyunca $\varepsilon=0$ noktasındaki türevi, eylemin bu yöndeki birinci varyasyonudur:

$$
\delta S[q;\eta]=\left.\frac{d}{d\varepsilon}S[q+\varepsilon\eta]\right|_{\varepsilon=0}.
$$

Bir yol **durağan** ise izin verilen her $\eta$ için $\delta S=0$ olur. Bu koşul, eylemin bütün yollar arasında en küçük değerini aldığı sonucunu tek başına vermez [1].

<a id="2-kalem-ve-kagit"></a>
## Euler–Lagrange denkleminin türetimi

$L$'nin ilgili değişkenlerinde yeterince türevlenebilir, $q$ ve $\eta$'nın da aşağıdaki işlemlere izin verecek kadar düzgün olduğunu varsayalım. Zincir kuralıyla

$$
\delta S=\int_{t_1}^{t_2}
\left(\frac{\partial L}{\partial q}\eta+
\frac{\partial L}{\partial\dot q}\dot\eta\right)dt.
$$

Bu kısmi türevlerde $q$ ve $\dot q$, $L(q,\dot q,t)$ fonksiyonunun ayrı girdileri olarak tutulur; türev alındıktan sonra seçilen yol üzerine yerleştirilir. İkinci terime kısmi integrasyon uygularsak

$$
\delta S=
\left[\frac{\partial L}{\partial\dot q}\eta\right]_{t_1}^{t_2}
+\int_{t_1}^{t_2}\left(
\frac{\partial L}{\partial q}-\frac{d}{dt}\frac{\partial L}{\partial\dot q}
\right)\eta\,dt.
$$

Uçlar sabit olduğundan $\eta(t_1)=\eta(t_2)=0$ ve köşeli parantezdeki **sınır terimi** kaybolur. Varyasyonlar hesabının temel lemmasına göre geriye kalan integral bütün uygun $\eta$'lar için sıfırsa, yeterli düzgünlük altında integrandaki katsayı sıfırdır. Dolayısıyla

$$
\boxed{\frac{d}{dt}\frac{\partial L}{\partial\dot q}-\frac{\partial L}{\partial q}=0.}
$$

Bu **Euler–Lagrange denklemi**dir [1, 2]. Birden fazla bağımsız koordinat için her $q^i$ adına ayrı bir denklem elde edilir. Uç değerler serbest bırakılırsa sınır terimi kendiliğinden kaybolmaz; seçilen probleme uygun ek sınır koşulları gerekir.

### Fonksiyonel türev

Sabit uçlu varyasyonlar için birinci varyasyon

$$
\delta S=\int_{t_1}^{t_2}\frac{\delta S}{\delta q(t)}\,\eta(t)\,dt,
\qquad
\frac{\delta S}{\delta q(t)}=
\frac{\partial L}{\partial q}-\frac{d}{dt}\frac{\partial L}{\partial\dot q}
$$

biçiminde yazılabilir. Buradaki fonksiyonel türev, bu problemde sınır terimi ayrıldıktan sonra $\eta$'nın katsayısını gösterir. Farklı sınır koşulları veya daha yüksek türev içeren fonksiyoneller ek terimler doğurabilir.

## Hamilton'un durağan eylem ilkesi

Belirtilen uç zamanlarda konumlar sabitken, Hamilton ilkesinde fiziksel hareket uygun karşılaştırma yolları arasında eylemi **durağan** kılar. Bu ifade fiziksel cismin geleceği önceden bildiği anlamına gelmez; denklemlerin sınır değerleriyle kurulabilen matematiksel bir ifade biçimidir. Başlangıç konumu ve hızıyla kurulan Newton problemi ile iki uç konumun sabitlendiği bu varyasyonel problem aynı tür sınır verilerine sahip değildir; sınır değer probleminde çözüm bulunması veya tekliği ayrıca incelenmelidir.

Sabit kütleli tek boyutlu bir parçacık için

$$
L=\frac12m\dot q^2-V(q),\qquad m>0
$$

alalım. $\partial L/\partial\dot q=m\dot q$ ve $\partial L/\partial q=-V'(q)$ olduğundan Euler–Lagrange denklemi

$$
m\ddot q=-V'(q)
$$

verir: bu, $F=-V'(q)$ konservatif kuvveti için Newton'un hareket yasasıdır [2]. Bu eşdeğerlik belirtilen model için gösterilmiştir; her kuvvet ve kısıt için sorgusuzca $L=T-V$ kullanılamaz.

## Durağan, minimum demek değildir

Birinci varyasyon sıfır olduğunda eylemin yakın yollarda artıp artmadığını anlamak için daha yüksek mertebeye bakarız. $q_\varepsilon=q+\varepsilon\eta$ boyunca, burada **ikinci varyasyonu**

$$
\delta^2S[q;\eta]=\left.\frac{d^2}{d\varepsilon^2}S[q+\varepsilon\eta]\right|_{\varepsilon=0}
$$

olarak tanımlayalım. Bazı kaynaklar Taylor açılımındaki $1/2$ katsayısını tanımın içine alır; iki gösterim de tanım açıkça verildiğinde kullanılabilir. İkinci varyasyonun işareti yerel davranış hakkında bilgi verir, fakat tek başına her fonksiyon uzayında minimum için yeterli bir kanıt sayılmaz.

### Somut karşı örnek

Harmonik salınıcıda $L=\frac12m(\dot q^2-\omega^2q^2)$, $m,\omega>0$ olsun. $q(0)=q(T)=0$ uç koşulları altında $q(t)=0$ durağan bir çözümdür. İzin verilen $q_\varepsilon(t)=\varepsilon\sin(n\pi t/T)$ yolları için, $n$ pozitif tam sayı olduğunda doğrudan integrasyon

$$
S[q_\varepsilon]-S[0]
=\frac{m\varepsilon^2T}{4}
\left[\left(\frac{n\pi}{T}\right)^2-\omega^2\right]
$$

verir. $T>\pi/\omega$ seçilirse $n=1$ için fark negatiftir; yeterince büyük $n$ için pozitiftir. Dolayısıyla sıfır yolu bazı yakın yönlerde eylemi artırırken başka yönlerde azaltır: bu durumda durağan çözüme minimum denemez. Sıfır eylem farkının birinci mertebede değil, $\varepsilon^2$ mertebesinde başlaması da durağanlıkla tutarlıdır.

<a id="3-konunun-alandaki-yeri"></a>
## Yöntemin başka kullanımları

**En hızlı iniş eğrisi** veya brakistokron probleminde, iki nokta arasında yerçekimi etkisiyle ve belirli idealizasyonlarla kayan bir parçacığın iniş süresi fonksiyonel olarak ele alınır. Aranan yolun en kısa geometrik yol olması gerekmez: hız yol boyunca değişir [3].

**Fermat ilkesi** geometrik optikte ışık yollarını optik yol uzunluğu veya geçiş süresinin durağanlığı üzerinden ifade eder. **Geodezikler** de uygun koşullarda uzunluk ya da enerji fonksiyonellerinin durağan eğrileri olarak ele alınabilir; durağanlık küresel olarak en kısa yol olmayı garanti etmez. Lorentz imzalı uzayzamanda zaman benzeri eğriler için öz zamanın yorumu Öklid uzunluğundan farklıdır.

Alan teorisinde değişken bir yol $q(t)$ yerine uzayzamana bağlı alan olur ve integral uzayzaman üzerinde alınır. Kısmi integrasyon yine hareket denklemleri ve sınır terimleri üretir. Einstein–Hilbert eylemi de bu daha geniş çerçevede ele alınır; geometrik sınır terimlerinin işlenmesi ayrı dikkat gerektirir ve bu bölümde türetilmemiştir.

<a id="4-guncel-literatur-haritasi"></a>
## İleri okuma

MIT'nin [varyasyonlar hesabı ders notları](https://ocw.mit.edu/courses/18-s096-matrix-calculus-for-machine-learning-and-beyond-january-iap-2023/pages/lecture-notes-and-readings/) [1], fonksiyonel türevi ve sabit uçlu kısmi integrasyonu adım adım açıklar. [Klasik mekanik notları](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/pages/lecture-notes/) [2] yöntemi mekanik sistemlere taşır.

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap kontrolü

Bir varyasyon hesabına başlarken hangi fonksiyonların karşılaştırıldığını, uçların sabit olup olmadığını ve fonksiyonelin hangi türevlere bağlı olduğunu yazın. Kısmi integrasyondan çıkan sınır terimini gösterin; onu yalnızca uygun koşullar altında sıfırlayın. Son olarak elde edilen diferansiyel denklemde işaretleri, boyutları ve bilinen basit bir sınır durumunu denetleyin.

<a id="6-kaynakca-ileri-okuma-ve-dogrulama-kaydi"></a>
Bugün bu fikir bilgisayara da taşınıyor. Shen ve Sun [2024 ön baskılarında](https://arxiv.org/abs/2411.15846) eylemi ayrıklaştırarak yöntemler kuruyor ve Kepler hesabındaki korunum davranışını inceliyor. Bu, her sayısal yöntemin bütün korunan nicelikleri tam koruduğu anlamına gelmez.

## Kaynakça ve doğrulama

1. MIT OpenCourseWare, [*Calculus of Variations* ders notları](https://live.ocw.mit.edu/courses/18-s096-matrix-calculus-for-machine-learning-and-beyond-january-iap-2023/mit18_s096iap23_lec10.pdf). Fonksiyoneller ve sabit uçlu Euler–Lagrange türetimi.
2. MIT OpenCourseWare, [*A Review of Analytical Mechanics*, §1.5](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/04c9b750af0e52b90121e2fe00edf434_MIT8_09F14_Chapter_1.pdf). Varyasyonlar ve mekanikte eylem.
3. MIT OpenCourseWare, [*Relativity*, varyasyonlar hesabı ders slaytları](https://ocw.mit.edu/courses/8-033-relativity-fall-2006/resources/lecture8_euler/). Brakistokron ve Euler–Lagrange örnekleri.


<a href="/downloads/topic/a-02.md" download="topic-a-02.md">Markdown olarak indir (.md)</a>
