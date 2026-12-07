---
title: "Diferansiyel formlar ve Cartan formalizmi"
description: "Diferansiyel formlar, dış türev ve Cartan yapı denklemleri."
contentType: topic
status: ready
topicId: "C.06"
groupCode: "C"
prerequisites: ["C.03", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["C.03", "C.04"]
conceptIds: ["holonomy"]
scope: |
  p-formlar, wedge çarpımı, dış türev, iç çarpım, pullback, Cartan formülü, Hodge duali, codifferential, Laplace–de Rham operatörü, çerçeveler, tetrad/vielbein, spin bağlantısı, Cartan yapı denklemleri, eğrilik iki-formları. KY tensörleri, topolojik terimler ve geometrik alan teorisi için temel.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "İleri bağlantılar", "Kaynakça"]
---

<div data-reading-tools data-record-id="C.06" data-record-type="topic"></div>

## Okuma rehberi

Bir nehirde suyun hızını her noktada bir okla gösterebiliriz. Fakat bazen istediğimiz şey okun kendisi değil, belirli bir çizgi veya yüzey boyunca ne kadar etki toplandığıdır. Diferansiyel formlar, yönlü uzunluk, alan ve daha yüksek boyutlu hacimler üzerinde integral kurmanın dilini sağlar.

Önce bir-form ve iki-formların neye etki ettiğini örnekleyeceğiz. Ardından dış türevin farklı integral teoremlerini nasıl birleştirdiğini ve aynı dilin bağlantı ile eğriliği nasıl yazdığını göreceğiz. [Tensörler](/library/c/c-03-tensorler-ve-metrik-geometrisi/) ve [bağlantılar](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/) yararlı ön bilgilerdir [1, 2].

Bir eğri boyunca çizgi integrali, bir yüzey üzerinde akı ve bir hacimde toplam kaynak: Bunlar farklı işlemler gibi görünür. Fakat sınır ile iç bölge arasında bir ilişki kurduklarında ortak bir yapıya sahip olduklarını fark ederiz. Diferansiyel formlar bu ilişkileri, koordinatlara her defasında yeniden dönmeden ifade etmemizi sağlar.

Élie Cartan, 20. yüzyılın başlarında dış diferansiyel yöntemlerini ve hareketli çerçeveleri bağlantı ile eğriliğin incelenmesinde güçlü bir biçimde kullandı ([1923 çalışması](https://numdam.org/articles/10.24033/asens.751/)). Dış cebirin bütün tarihini tek bir kişiye bağlamıyoruz. Cartan’ın katkısını anlamak için önce daha temel bir soru soracağız: Bir bir-form bir yöne ne yapar ve dış türev bir alandaki değişimi nasıl kaydeder?

## Formlar ve wedge çarpımı

**Tanım — $p$-form.** Bir $p$-form, her noktada $p$ teğet vektör alıp dönüşümlü, çoklu doğrusal bir sayı veren düzgün tensör alanıdır. Sıfır-form düzgün fonksiyondur; bir-form kovektör alanıdır. İki-form iki vektör alır ve sıraları değiştirilince işareti değişir. $n$ boyutlu bir uzayda $p>n$ için $p$-form sıfırdır.

İki bir-formdan iki-form kuran **wedge** çarpımı şu kuralla belirlenir:

$$
(\alpha\wedge\beta)(v,w)=\alpha(v)\beta(w)-\alpha(w)\beta(v).
$$

Bu yüzden $dx\wedge dy=-dy\wedge dx$ ve $dx\wedge dx=0$'dır. Düzlemde $dx\wedge dy(v,w)$, iki vektörün oluşturduğu yönlü paralelkenarın alanıdır. Genel $p$-form $\alpha$ ve $q$-form $\beta$ için $\alpha\wedge\beta=(-1)^{pq}\beta\wedge\alpha$ olur [1].

Örneğin $v=2\partial_x+\partial_y$ ve $w=\partial_x+3\partial_y$ olsun. $dx(v)=2$, $dy(v)=1$, $dx(w)=1$, $dy(w)=3$ olduğundan

$$
(dx\wedge dy)(v,w)=2\cdot3-1\cdot1=5.
$$

Sırayı değiştirirsek $-5$ elde ederiz. Mutlak değer alanı, işaret ise seçilen yönelime göre vektörlerin sırasını kaydeder. Bir alan ölçüsünün neden iki vektör kullandığını bu örnekte görebiliriz.

## Dış türev ve Stokes teoremi

**Dış türev**, $p$-formdan $(p+1)$-form üreten ve $d^2=0$ sağlayan işlemdir. Bir fonksiyon için $df=(\partial_i f)dx^i$. Düzlemde $\alpha=P(x,y)dx+Q(x,y)dy$ alırsak

$$
d\alpha=(\partial_xQ-\partial_yP)\,dx\wedge dy.
$$

Örneğin $\alpha=x\,dy$ için $d\alpha=dx\wedge dy$. Birim kare üzerinde sağ tarafın integrali 1'dir; aynı sonuç $\alpha$'nın karenin pozitif yönlü sınırındaki integralinden çıkar. Bu, **Stokes teoreminin** bir örneğidir:

$$
\int_{\partial M}\alpha=\int_M d\alpha.
$$

Burada $M$ uygun yönlendirilmiş bir manifold, $\alpha$ ise sınır ve integral için uygun düzgünlükte $(\dim M-1)$-formdur. Sınır yönü seçilen yönelimle uyumlu olmalıdır [1].

$d\alpha=0$ ise form **kapalı**, $\alpha=d\beta$ ise **tam**dır. $d^2=0$ nedeniyle tam her form kapalıdır. Tersi genel olarak küresel düzeyde doğru değildir: düzlemden orijin çıkarıldığında $\alpha=(-y\,dx+x\,dy)/(x^2+y^2)$ kapalıdır, fakat birim çember üzerindeki integrali $2\pi$ olduğundan küresel olarak tam değildir. Bu fark topolojik bilgi taşır.

## İç çarpım, geri çekme ve Hodge yıldızı

Bir $X$ vektör alanının $p$-formun ilk girdisine konması $\iota_X\alpha$ iç çarpımını verir. Düzgün $F:M\to N$ dönüşümü formları $N$'den $M$'ye **geri çeker**; dış türevle uyumluluk $d(F^*\alpha)=F^*(d\alpha)$ biçimindedir. Lie türeviyle ilişkisi Cartan özdeşliğidir:

$$
\mathcal L_X\alpha=d(\iota_X\alpha)+\iota_X(d\alpha).
$$

**Hodge yıldızı**, yönlendirilmiş ve metrikli $n$ boyutlu uzayda $p$-formları $(n-p)$-formlara taşır. Öklid düzleminde $dx\wedge dy$ yönelimi seçilirse $*1=dx\wedge dy$, $*dx=dy$, $*dy=-dx$ ve $*(dx\wedge dy)=1$ olur. Dolayısıyla bir-formlarda $*^2=-1$'dir. Genel işaret boyuta, dereceye ve metrik imzasına bağlıdır; Lorentz imzasındaki formüller ayrıca belirtilmelidir [2].

**Kodiferansiyel** $\delta$, metrik ve uygun sınır koşulları altında $d$'nin biçimsel eşleniğidir; dereceyi bir azaltır. **Laplace–de Rham operatörü** $\Delta=d\delta+\delta d$ ile tanımlanır. İşaret konvansiyonları kaynaklar arasında değişebildiğinden, özellikle Lorentz imzasında açık tanım kullanılmalıdır.

## Cartan çerçevesi ve yapı denklemleri

Koordinat bir-formları yerine yerel bir eşçerçeve $e^a$ seçebiliriz; metrik $g=\eta_{ab}e^a\otimes e^b$ olsun. Dört boyutlu uzayzamanda böyle bir ortonormal eşçerçeveye **tetrad**, genel boyutta vielbein denir. Bağlantıyı bir-formlar $\omega^a{}_b$ ile yazarsak Cartan denklemleri

$$
T^a=de^a+\omega^a{}_b\wedge e^b,\qquad
\Omega^a{}_b=d\omega^a{}_b+\omega^a{}_c\wedge\omega^c{}_b
$$

olur. $T^a$ torsiyon iki-formu, $\Omega^a{}_b$ eğrilik iki-formudur. Levi-Civita bağlantısında $T^a=0$'dır. Çerçeve değişirken bağlantı bir-formu da değişir; eğrilik ise uygun geometrik dönüşüm kuralına uyar [2].

Örneğin düzlemde $e^1=dr$, $e^2=r\,d\phi$ seçelim. $r>0$ için $\omega^1{}_2=-d\phi$, $\omega^2{}_1=d\phi$ seçimi torsiyonu sıfırlar. Ayrıca $d(d\phi)=0$ olduğundan bu bölgede eğrilik iki-formu sıfırdır. Kutupsal bazın değişmesi, düzlemin eğri olması demek değildir.

Cartan’ın araçlarının ileri uygulamaları sürüyor: Hassler, Osten ve Swash’ın [2025 ön baskısı](https://arxiv.org/abs/2509.04595), Cartan-geometrik yapıları genişletilmiş alan teorisine taşıyor. Bu, yukarıdaki diferansiyel form hesabının kendisinden daha kapsamlı bir kuramsal modeldir.

## Kaynakça

1. MIT OpenCourseWare, *Geometry of Manifolds*, diferansiyel formlar ve Stokes teoremi. [Açık ders notları](https://ocw.mit.edu/courses/18-965-geometry-of-manifolds-fall-2004/pages/lecture-notes/).
2. David Tong, *General Relativity*, Bölüm 3, eşçerçeveler ve Cartan formalizmi. [Açık ders notu](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S3.html).
3. Denis Auroux, *Geometry of Manifolds*, Lecture 1: forms and Lie derivative. [Açık PDF](https://ocw.mit.edu/courses/18-966-geometry-of-manifolds-spring-2007/18712cf471e0a850ae3458dc68fb2407_lect01.pdf).


<a href="/downloads/topic/c-06.md" download="topic-c-06.md">Markdown olarak indir (.md)</a>
