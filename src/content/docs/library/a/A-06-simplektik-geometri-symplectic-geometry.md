---
title: "Simplektik geometri"
description: "Faz uzayının kapalı, dejenere olmayan iki-formu ve Hamilton akışının geometrisi."
contentType: topic
status: ready
topicId: "A.06"
groupCode: "A"
prerequisites: ["A.04", "A.05"]
prerequisiteReview: mapped
relatedTopics: ["A.07", "A.08", "C.01", "C.06"]
scope: |
  Simplektik manifold ve kanonik iki-form, Hamilton vektör alanı, Darboux teoremi, faz hacmi, Lagrange altmanifoldları ve Poisson yapıları.
outline: ["Okuma rehberi", "Simplektik iki-form", "Kotanjant demeti", "Hamilton alanı", "Darboux ve hacim", "Altmanifoldlar ve genellemeler", "Kaynakça ve doğrulama"]
---

<div data-reading-tools data-record-id="A.06" data-record-type="topic"></div>


<a id="0-okuma-rehberi"></a>
## Okuma rehberi

Hamilton denklemleri belirli koordinatlarla yazılabilir; simplektik geometri ise bu denklemlerin arkasındaki yapıyı koordinattan bağımsız ele alır. Temel nesne, faz uzayındaki teğet vektör çiftlerine sayı atayan özel bir **iki-form**dur. Bu yapı bir uzaklık ölçüsü değildir: temel görevi Hamilton akışını ve kanonik dönüşümleri tanımlamaktır.

[Hamilton formalizmi](/library/a/a-04-hamilton-formalizmi/) ve [Poisson parantezleri](/library/a/a-05-poisson-parantezleri-ve-kanonik-donusumler/) ön bilgidir. Vektör alanı ve diferansiyel form kavramlarına ilk kez rastlayan okur tanımları kullanarak ilerleyebilir; daha sistematik gelişim [manifoldlar](/library/c/c-01-manifoldlar-ve-diferansiyellenebilir-yapilar/) ve [diferansiyel formlar](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/) sayfalarındadır.

<a id="1-hikaye"></a>
Hamilton’ın denklemlerinde bir konum ile ona eşlenik momentum birlikte görünür. Bu ikiliğin altında koordinat isimlerinden bağımsız bir yapı olabilir mi? 19. yüzyıl mekaniğinde kanonik dönüşümler ve korunan parantezler üzerinden gelişen soru, daha sonra diferansiyel geometri diliyle yeniden kuruldu. Hamilton’ın [1834 makalesi](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf) bu tarihin erken basamaklarındandır; makaleyi bugünkü soyut manifold tanımıyla özdeşleştirmemeliyiz.

Modern simplektik geometri, hareketi bir faz uzayı üzerindeki kapalı ve dejenere olmayan iki-formla ifade eder. Bu tanım ilk bakışta soyut gelebilir; ama amacı somuttur: Konum ve momentum koordinatlarını değiştirsek bile hangi hareket yapısının korunduğunu ayırt etmek. Önce iki-formun yerel örneğini yazıp sonra neden Hamilton vektör alanını belirlediğini göreceğiz.

## Simplektik iki-form

**Tanım — Manifold.** Düzgün bir manifold, her noktasının çevresinde açık bir $\mathbb R^m$ bölgesiyle koordinatlandırılabilen ve koordinat geçişleri düzgün olan uzaydır; bütün uzayın tek bir koordinat sistemiyle örtülmesi gerekmez.

**Tanım — İki-form.** Bir $\omega$ iki-formu, her $x\in M$ noktasında iki teğet vektörü alıp antisimetrik ve her girdisinde doğrusal bir sayı veren düzgün bir yapıdır.

**Tanım — Simplektik manifold.** $(M,\omega)$ çiftine, eğer iki-form kapalı ve dejenere değilse, simplektik manifold denir [1]:

1. **Kapalılık:** $d\omega=0$.
2. **Dejenere olmama:** Her noktada, bütün $w$ vektörleri için $\omega(v,w)=0$ ise $v=0$.

İkinci koşul, bir vektörün bütün vektörlerle eşleşmesi sıfır olduğunda kendisinin de sıfır olmasıdır; “formun her vektör çiftinde sıfırdan farklı olması” anlamına gelmez. Antisimetriklik nedeniyle zaten $\omega(v,v)=0$'dır. Sonlu boyutlu bir simplektik manifoldun boyutu çift sayıdır; $2n$ ile göstereceğiz.

Bu iki koşul farklıdır. Örneğin $\mathbb R^2$ üzerinde $\omega=x\,dx\wedge dy$ kapalıdır; fakat $x=0$ doğrusu üzerinde dejenere olduğu için bütün düzlemde simplektik değildir. Buna karşılık $x>0$ bölgesinde dejenere değildir.

İlk karşılaşmada $d\omega$ ve $\wedge$ sembolleri belirsiz gelebilir. $dx\wedge dy$, iki teğet vektörün oluşturduğu yönlü alanı ölçen bir iki-formdur; $d$ ise diferansiyel formların dış türevidir. İki boyutta $d(x\,dx\wedge dy)=dx\wedge dx\wedge dy=0$: aynı $dx$ iki kez geçtiği için çarpım sıfır olur. Ama $x=0$ doğrusu üzerinde formun katsayısı sıfırdır; orada sıfırdan farklı bir $v$ için bile her $w$ ile $\omega(v,w)=0$ elde edilir. Demek ki kapanıklık tek başına dejenere olmamayı garanti etmez. Bu işlemler [diferansiyel formlarda](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/) örneklerle açıklanır.

<a id="2-kalem-ve-kagit"></a>
## Kotanjant demeti ve kanonik yapı

**Tanım — Kotanjant demeti.** $T^*Q$, her $q\in Q$ noktasına $T_qQ$ üzerindeki doğrusal fonksiyonlar olan kovektörleri bağlayan uzayların birleşimidir; yani $T^*Q=\bigcup_{q\in Q}T_q^*Q$. Yerel koordinatlarda bir kovektörün bileşenleri $p_i$, koordinatlar ise $q^i$ olarak yazılır. Kanonik bir-form ve bu notta kullanacağımız simplektik form

$$
\theta=\sum_i p_i\,dq^i,\qquad
\omega=-d\theta=\sum_i dq^i\wedge dp_i
$$

olarak seçilir [2]. $d^2=0$ olduğundan $d\omega=0$'dır. Tek serbestlik derecesinde $v=a\partial_q+b\partial_p$ ve $w=c\partial_q+d\partial_p$ için

$$
\omega(v,w)=ad-bc.
$$

Bu ifade bütün $w$'ler için sıfırsa önce $w=\partial_p$, sonra $w=\partial_q$ seçilerek $a=b=0$ bulunur; dolayısıyla form dejenere değildir. $\theta$ koordinatlardan bağımsız tanımlanır; yukarıdaki toplam onun yerel gösterimidir [2]. Bazı kaynaklarda $\omega=d\theta$ seçildiği için sonraki işaretler de değişir.

## Hamilton vektör alanı

**Tanım — Hamilton vektör alanı.** Bu sayfadaki işaret seçimine göre, her $H:M\to\mathbb R$ Hamiltonyenine

$$
\iota_{X_H}\omega=dH
$$

bağıntısını sağlayan tek $X_H$ vektör alanı karşılık gelir. Burada $\iota_X\omega$, iki-formun ilk girdisine $X$ konmasıyla elde edilen bir-formdur. Dejenere olmama, bu bağıntının her noktada tek bir $X_H$ belirlemesini sağlar [1]. Kanonik koordinatlarda $X_H=A^i\partial_{q^i}+B_i\partial_{p_i}$ yazarsak

$$
\iota_{X_H}\omega=A^i\,dp_i-B_i\,dq^i=dH
$$

ve dolayısıyla

$$
X_H=\frac{\partial H}{\partial p_i}\frac{\partial}{\partial q^i}
-\frac{\partial H}{\partial q^i}\frac{\partial}{\partial p_i}.
$$

Bir integral eğrinin teğeti $X_H$ olduğundan $\dot q^i=\partial H/\partial p_i$, $\dot p_i=-\partial H/\partial q^i$ elde edilir. Böylece soyut tanım önceki bölümdeki Hamilton denklemlerini geri verir. Bu konvansiyonda $X_H(f)=\{f,H\}$'dır; burada parantez [önceki sayfadaki](/library/a/a-05-poisson-parantezleri-ve-kanonik-donusumler/) işaretle tanımlanmıştır.

## Darboux teoremi ve faz hacmi

**Darboux teoremi**, her simplektik manifoldun her noktası çevresinde $\omega=\sum_i dq^i\wedge dp_i$ biçimini alan yerel koordinatlar bulunduğunu söyler [1]. Bu, bütün manifoldun tek bir kanonik koordinat sistemiyle kaplanabileceği ya da farklı simplektik manifoldların küresel olarak aynı olduğu anlamına gelmez. Yerel normal biçim ile küresel topoloji ayrı konulardır.

$\omega$ dejenere olmadığından $\omega^n/n!$ bir hacim formudur. Zamandan bağımsız $H$ için Cartan özdeşliği ve $d\omega=0$ kullanılarak

$$
\mathcal L_{X_H}\omega=d(\iota_{X_H}\omega)+\iota_{X_H}(d\omega)=d(dH)=0
$$

bulunur. Bu nedenle Hamilton akışı $\omega$'yı ve onun hacim formunu korur [3]. Bu sonuç [Hamilton formalizmindeki](/library/a/a-04-hamilton-formalizmi/) faz hacmi hesabının koordinattan bağımsız karşılığıdır. Akışın var olduğu zaman aralığında geçerlidir; bütün vektör alanlarının her zaman için küresel akışı bulunduğu varsayılmaz.

<a id="3-konunun-alandaki-yeri"></a>
## Altmanifoldlar ve genellemeler

**Tanım — Lagrange altmanifoldu.** $2n$ boyutlu bir simplektik manifoldun $n$ boyutlu bir $N$ altmanifolduna $\omega$'nın geri çekimi sıfırsa $N$ Lagrange altmanifoldudur. Örneğin $T^*Q$ içindeki $p_i=0$ sıfır kesitinde teğet yönlerde $dp_i=0$ olduğundan $\omega$ sıfıra çekilir; boyutu $n$'dir. Bu terim, sayısal bir fonksiyon olan Lagrange fonksiyonuyla karıştırılmamalıdır.

Bir **presimplektik** form kapalıdır ama dejenere olabilir. O durumda $\iota_X\omega=dH$ denkleminin çözümü her $H$ için mevcut veya tek olmak zorunda değildir; kısıtlı sistemlerde bu durum özellikle önemlidir. **Poisson manifoldları** ise fonksiyonlar üzerinde uygun cebirsel özellikleri sağlayan bir Poisson paranteziyle tanımlanır; simplektik yapı buna bir örnektir, ancak genel Poisson yapısı dejenere olabilir [4].

<a id="4-guncel-literatur-haritasi"></a>
## İleri okuma

[Geometrik indirgeme ve momentum map](/library/a/a-08-geometrik-indirgeme-ve-momentum-map/) simetriler altında faz uzayının nasıl sadeleştirildiğini ele alacak. [Noether teoremi](/library/a/a-07-noether-teoremi-ve-simetri/) simetri ve korunum bağlantısını tamamlar. MIT'nin [manifold geometrisi notları](https://ocw.mit.edu/courses/18-966-geometry-of-manifolds-spring-2007/pages/lecture-notes/) kavramlar için ücretsiz bir kaynaktır [1, 3].

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap kontrolü

Önce $\omega$ ve $\iota_{X_H}\omega$ için işaret seçimini yazın. Formun hem kapalı hem dejenere olmayan bir yapı olup olmadığını ayrı sınayın. Hamilton alanını hesaplarken iç çarpımı açıkça yapıp Hamilton denklemlerine dönün; yerel koordinat sonucunu küresel bir iddiaya dönüştürmeden önce topolojiyi kontrol edin.

<a id="6-kaynakca-ileri-okuma-ve-dogrulama-kaydi"></a>
Güncel bir örnekte Gay-Balmaz ve Wu [2024 ön baskılarında](https://arxiv.org/abs/2412.19368), Lie gruplarındaki stokastik Hamiltonyen sistemler için geometrik yapıyı koruyan ayrık yöntemler geliştiriyor. Bu sonuç belirli yöntem ve varsayımlar içindir.

## Kaynakça ve doğrulama

1. MIT OpenCourseWare, [*Symplectic Geometry*, Lecture 3](https://ocw.mit.edu/courses/18-966-geometry-of-manifolds-spring-2007/05a8f27da65e592f5c4ef8ff2d52ee0c_lect03.pdf). Simplektik manifold ve Darboux teoremi.
2. Yakov Eliashberg, Stanford Üniversitesi, [*Eilenberg Lectures*, §3.3](https://math.stanford.edu/~eliash/Public/Site/Eilenberg_Lectures_files/stein7.pdf). Kotanjant demetinin kanonik formu.
3. MIT OpenCourseWare, [*Symplectic Geometry*, Lecture 4](https://ocw.mit.edu/courses/18-966-geometry-of-manifolds-spring-2007/864a8cbd55d8d9696a717db38f8668a9_lect04.pdf). Hamilton vektör alanı ve akışın simplektik yapıyı koruması.
4. MIT OpenCourseWare, [*Topics in Geometry: Dirac Geometry* notları](https://ocw.mit.edu/courses/18-969-topics-in-geometry-dirac-geometry-fall-2006/84ec6aea9629b385337e398d35974294_18_969_geometry.pdf). Simplektik ve Poisson yapıları.


<a href="/downloads/topic/a-06.md" download="topic-a-06.md">Markdown olarak indir (.md)</a>
