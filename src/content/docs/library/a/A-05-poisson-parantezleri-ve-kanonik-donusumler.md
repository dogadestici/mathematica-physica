---
title: "Poisson parantezleri ve kanonik dönüşümler"
description: "Faz uzayında gözlenebilirlerin evrimi, simetri ve kanonik koordinat dönüşümleri."
contentType: topic
status: ready
topicId: "A.05"
groupCode: "A"
prerequisites: ["A.04"]
prerequisiteReview: mapped
relatedTopics: ["A.06", "A.07", "B.02", "B.03"]
conceptIds: ["involution"]
scope: |
  Kanonik Poisson parantezi, temel cebirsel özellikleri, zaman evrimi ve korunumu; kanonik dönüşümler, üreteçler ve uygulamalar.
outline: ["Okuma rehberi", "Poisson parantezi", "Zaman evrimi", "Kanonik dönüşümler", "Üreteç fonksiyonları", "Kuantumla ilişki", "Kaynakça ve doğrulama"]
---

<div data-reading-tools data-record-id="A.05" data-record-type="topic"></div>


<a id="0-okuma-rehberi"></a>
## Okuma rehberi

**Tanım — Gözlenebilir.** Hamilton mekaniğinde bir gözlenebilir, faz uzayındaki durumdan bir sayı üreten düzgün bir fonksiyondur. **Poisson parantezi**, iki gözlenebiliri birleştirip hareket denklemlerini ve korunumu ifade eden işlemdir. **Kanonik dönüşüm**, bu parantez yapısını koruyan koordinat değişimidir.

[Hamilton formalizmi](/library/a/a-04-hamilton-formalizmi/) ve kısmi türevler ön bilgidir. Tüm hesaplar yeterince düzgün fonksiyonlar ve yerel kanonik $(q^i,p_i)$ koordinatları için yapılır; tekrar eden indislerde toplam alınır.

<a id="1-hikaye"></a>
Gezegenlerin yörüngelerini incelerken bir niceliğin hareket boyunca sabit kaldığını bulmak büyük bir kolaylıktır. Fakat birden fazla sabit bilindiğinde şu soru ortaya çıkar: Bunlardan yeni bir sabit üretmenin sistematik bir yolu var mıdır? Siméon Denis Poisson’un 1809’da gök mekaniği üzerine çalışmaları, bugün Poisson parantezi dediğimiz işlemin tarihsel gelişimindeki önemli adımlardan biridir. Bu çalışmalar Lagrange’ın gezegensel hesaplara ilişkin önceki katkılarından ayrı düşünülmelidir. [Tarihsel inceleme](https://arxiv.org/abs/0902.0685).

Modern dilde iki faz uzayı fonksiyonundan üçüncü bir fonksiyon kuracağız. Bunun yalnızca bir hesap kısaltması olmadığını göreceğiz: Hareket boyunca değişim, kanonik dönüşümler ve simetri üreteçleri aynı işlem aracılığıyla ifade edilebilir. Yalnız işaret seçimi kaynaklar arasında değişebildiğinden önce kendi tanımımızı açıkça yazacağız.

## Poisson parantezi

**Tanım — Poisson parantezi.** Faz uzayı fonksiyonları $f(q,p,t)$ ve $g(q,p,t)$ için bu işlem

$$
\{f,g\}=\sum_i\left(\frac{\partial f}{\partial q^i}\frac{\partial g}{\partial p_i}-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q^i}\right).
$$

Bu seçimde temel ilişkiler $\{q^i,q^j\}=0$, $\{p_i,p_j\}=0$ ve $\{q^i,p_j\}=\delta^i_j$ olur [1]. Burada $\delta^i_j$, indisler eşitse 1, farklıysa 0 olan Kronecker deltasını gösterir. Ters sırada $\{p_j,q^i\}=-\delta^i_j$ olduğuna dikkat edin; bazı kaynaklar karşıt işaret konvansiyonu kullanır.

Bir serbestlik derecesinde bu sonucun nereden geldiğini hesaplayalım. $f=q$ ve $g=p$ için $\partial q/\partial q=1$, $\partial p/\partial p=1$; bağımsız değişkenler olarak $\partial q/\partial p=\partial p/\partial q=0$'dır. Böylece $\{q,p\}=1\cdot1-0\cdot0=1$. Sırayı ters çevirince $\{p,q\}=0\cdot0-1\cdot1=-1$ bulunur. Burada $q$ ile $p$'yi bağımsız tutmak, bir yörünge boyunca zamanla ilişkili olamayacakları anlamına gelmez; kısmi türevde faz uzayının bağımsız koordinatları olarak ele alındıklarını söyler.

Parantez gerçek sabitler için doğrusal, antisimetrik ve çarpım bakımından türev gibidir:

$$
\{af+bg,h\}=a\{f,h\}+b\{g,h\},\quad
\{f,g\}=-\{g,f\},\quad
\{f,gh\}=\{f,g\}h+g\{f,h\}.
$$

Son bağıntı **Leibniz kuralı**dır. Ayrıca yeterince düzgün $f,g,h$ için **Jacobi özdeşliği**

$$
\{f,\{g,h\}\}+\{g,\{h,f\}\}+\{h,\{f,g\}\}=0
$$

sağlanır [1]. Bu özellikler çarpım ve parantezle birlikte fonksiyonların bir Poisson cebiri oluşturmasını sağlar. Tanımdaki çapraz türevlerin eşitliği Jacobi özdeşliğinin koordinatla doğrulanmasında kullanılır.

<a id="2-kalem-ve-kagit"></a>
## Zaman evrimi ve ilk integraller

Hamilton denklemlerini zincir kuralına uygularsak, bir yörünge boyunca

$$
\frac{df}{dt}=\frac{\partial f}{\partial t}+\{f,H\}.
$$

Dolayısıyla $f$ açıkça zamana bağlı değilse, $\{f,H\}=0$ onun hareket boyunca korunması için yeterlidir. **Tanım — İlk integral.** Bu eşitlik bir faz uzayı bölgesinde sağlanıyorsa $f$, o bölgede bir ilk integraldir; tek bir yörüngede korunması, bütün bölgede ilk integral olduğunu tek başına göstermez.

Bir boyutlu salınıcıda $H=p^2/(2m)+kq^2/2$ için $\{q,H\}=p/m$ ve $\{p,H\}=-kq$ bulunur; bunlar Hamilton denklemleridir. Ayrıca $\{H,H\}=0$'dır. Bununla birlikte $H$ açıkça zamana bağlıysa $dH/dt=\partial H/\partial t$ sıfır olmak zorunda değildir.

**Tanım — Poisson involüsyonu.** İki fonksiyonun Poisson parantezi sıfırsa bu ikili involüsyondadır; bir fonksiyon ailesi için koşul bütün çiftlerde $\{F_i,F_j\}=0$ olmasıdır. İntegrallenebilirlikte bu koşul bağımsızlıkla birlikte önem taşır; tek başına bir çiftin komütatif olması sistemi integrallenebilir yapmaz.

## Kanonik dönüşümler

**Tanım — Kanonik dönüşüm.** Terslenebilir ve yeterince düzgün $(q,p)\mapsto(Q,P)$ dönüşümü, her sabit zamanda kanonik Poisson yapısını koruyorsa kanoniktir. Yerel olarak bunu

$$
\{Q^i,Q^j\}=0,\qquad \{P_i,P_j\}=0,\qquad \{Q^i,P_j\}=\delta^i_j
$$

ilişkileriyle sınayabiliriz; parantezler eski koordinatlarla hesaplanır [1]. Bu koşullar, yeni değişkenler cinsinden genel parantezlerin de aynı biçimi almasını sağlar.

Örneğin bir boyutta $a\ne0$ sabit olmak üzere $Q=aq$ ve $P=p/a$ için $\{Q,P\}=1$'dir; dönüşüm kanoniktir. Buna karşılık $Q=2q$, $P=p$ seçimi $\{Q,P\}=2$ verdiğinden kanonik değildir. Eşit sayıda yeni ve eski değişken yazmak tek başına kanonikliği garantilemez.

## Üreteç fonksiyonu ve zamana bağlılık

Birinci tür olmayan, $F_2(q,P,t)$ biçimindeki üreteç için yerel olarak

$$
p_i=\frac{\partial F_2}{\partial q^i},\qquad Q^i=\frac{\partial F_2}{\partial P_i},\qquad
K=H+\frac{\partial F_2}{\partial t}
$$

yazılır; son eşitlikte $H$ ve $\partial F_2/\partial t$ eski değişkenler $Q,P,t$ cinsine çevrilerek değerlendirilir [1]. Bu formüllerin kullanılabilmesi için dönüşümün gerekli yerel tersinirliği bulunmalıdır. Yeni Hamilton fonksiyonunu $K$ ile gösterdik; üreteç türüne göre işaretler değişebilir.

Örneğin $F_2=(q-vt)P$ için $p=P$, $Q=q-vt$ ve $K=H-vP$ olur. Serbest parçacıkta $H=p^2/(2m)$ ise $K=P^2/(2m)-vP$. Dönüşüm zamana bağlı olduğunda yalnızca $q,p$ yerine $Q,P$ koymak yetmez; üretecin zaman türevi de hesaba katılır.

Bir faz uzayı fonksiyonu $G$ için sonsuz küçük dönüşüm, seçtiğimiz işaretle $\delta f=\varepsilon\{f,G\}$ biçiminde tanımlanabilir. Örneğin üreteç $G=p$ seçilirse $\delta q=\varepsilon\{q,p\}=\varepsilon$ ve $\delta p=\varepsilon\{p,p\}=0$: momentum uzaysal ötelemeyi üretir. Burada $p$ faz uzayı üzerinde bir fonksiyondur; bütün faz uzayında sabit bir sayı olarak alınmaz. Simetri ile korunumun genel bağlantısı [Noether teoremi](/library/a/a-07-noether-teoremi-ve-simetri/) bölümünde ele alınır.

<a id="3-konunun-alandaki-yeri"></a>
## Kuantumla ilişki ve sınırı

Kanonik kuantumlaştırmada klasik $q,p$ değişkenleri uygun operatörlerle ilişkilendirilir ve temel klasik paranteze karşılık $[\hat q,\hat p]=i\hbar$ bağıntısı ortaya çıkar. Bu ilişki önemli bir yol göstericidir; ancak **her** klasik fonksiyonun parantezini tüm durumlarda doğrudan operatör komütatörüne çevirmek genel bir reçete değildir. Operatörlerin sırası ve tanım bölgeleri ayrıca incelenmelidir [1].

<a id="4-guncel-literatur-haritasi"></a>
## İleri okuma

Poisson yapısının geometrik anlamı [simplektik geometri](/library/a/a-06-simplektik-geometri-symplectic-geometry/) bölümünde; involüsyon ve bağımsız ilk integraller [integrallenebilirlik](/library/b/b-02-integrallenebilirlik-nedir/) bölümünde geliştirilecektir.

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap kontrolü

Önce işaret konvansiyonunu ve hangi değişkenlerin bağımsız tutulduğunu yazın. Bir korunum iddiasında açık zaman türevini unutmayın. Dönüşümde hem tersinirliği hem temel parantezleri kontrol edin; zamana bağlı üreteçte yeni Hamilton fonksiyonunu ayrıca hesaplayın.

<a id="6-kaynakca-ileri-okuma-ve-dogrulama-kaydi"></a>
Parantez yalnızca kısa gösterim değildir: Escobar-Ruiz ve arkadaşları [2025 ön baskısında](https://arxiv.org/abs/2506.17519), iki boyutlu süperintegrallenebilir sistemlerde korunumların oluşturduğu Poisson cebirlerini inceliyor.

## Kaynakça ve doğrulama

1. MIT OpenCourseWare, [*Canonical Transformations, Hamilton–Jacobi Equations, and Action–Angle Variables*](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/f00f7f68ac7ba346a0868efb7430582c_MIT8_09F14_Chapter_4.pdf), §4.1–4.2. Kanonik dönüşümler, üreteçler ve Poisson parantezleri.
2. University of Maryland, [Klasik mekanik ders notları](https://physics.umd.edu/grt/taj/410a/410anotessupps.html). Zamana bağlı kanonik dönüşümler ve örnekler.


<a href="/downloads/topic/a-05.md" download="topic-a-05.md">Markdown olarak indir (.md)</a>
