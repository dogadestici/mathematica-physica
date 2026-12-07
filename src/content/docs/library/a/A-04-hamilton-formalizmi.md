---
title: "Hamilton formalizmi"
description: "Legendre dönüşümü, kanonik hareket denklemleri ve faz uzayına giriş."
contentType: topic
status: ready
topicId: "A.04"
groupCode: "A"
prerequisites: ["A.03"]
prerequisiteReview: mapped
relatedTopics: ["A.05", "A.06", "B.01", "B.02"]
scope: |
  Legendre dönüşümü, düzenlilik, Hamilton denklemleri, faz akışı, enerji, Liouville teoremi ve kısıtlı sistemlere giriş.
outline: ["Okuma rehberi", "Konum ve momentum", "Legendre dönüşümü", "Hamilton denklemleri", "Örnekler ve enerji", "Faz akışı", "Kaynakça ve doğrulama"]
---

<div data-reading-tools data-record-id="A.04" data-record-type="topic"></div>


<a id="0-okuma-rehberi"></a>
## Okuma rehberi

Lagrange formalizminde hareketi $q$ konumları ve $\dot q$ hızlarıyla betimledik. Hamilton formalizminde hızların yerini uygun koşullarda **eşlenik momentumlar** alır. Hareket, konum ve momentumların birlikte oluşturduğu faz uzayında bir akış olarak görülür. Bu dil korunum yasaları, simetriler ve dinamik sistemler için özellikle yararlıdır.

[Lagrange formalizmi](/library/a/a-03-lagrange-formalizmi/) sayfasındaki genelleştirilmiş momentum ve Euler–Lagrange denklemleri ön bilgidir. Tüm türetimde sonlu sayıda serbestlik derecesi, yeterince düzgün fonksiyonlar ve bir kanonik koordinat bölgesi kullanılır.

<a id="1-hikaye"></a>
Hamilton bu yönteme doğrudan gezegenlerle başlamamıştı. Işığın bir ortamda izlediği yolları incelerken, tek tek ışınları takip etmek yerine bir fonksiyonun bütün ışın ailesi hakkında bilgi verebildiğini görmüştü. Ardından benzer bir soruyu mekaniğe taşıdı: Çok sayıda cismin hareketi, her yörüngeyi baştan çözmek yerine tek bir fonksiyon yardımıyla düzenlenebilir miydi? [1834 tarihli çalışmasında](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf) bu soruyu karakteristik fonksiyon üzerinden ele aldı.

Bir yıl sonraki çalışmasıyla yöntemin başka bir parçası, zamana bağlı baş fonksiyon da belirginleşti. Bugünkü derslerde $q$ ve $p$ çiftleriyle çizdiğimiz faz uzayı Hamilton’ın makalesinde modern simplektik geometri diliyle hazır durmuyordu. O dil daha sonra gelişti. Fakat sorunun özü aynı kaldı: Hareketi daha uygun değişkenlere taşırsak, çözümü görmeyi kolaylaştırabilir miyiz? Şimdi önce hızın yerini momentumun nasıl aldığını görelim.

## Konfigürasyon uzayından faz uzayına

**Tanım — Faz uzayı.** Bir sistemin anlık durumlarını bir araya getiren uzay faz uzayıdır; Hamilton mekaniğinde bir durum, konum ve eşlenik momentum çiftini $(q,p)$ içerir. $n$ serbestlik derecesinde kanonik koordinatlar $2n$ boyut verir. Eşlenik momentumlar

$$
p_i=\frac{\partial L}{\partial\dot q^i}
$$

olarak tanımlanır. Konfigürasyon uzayı $Q$ ise standart kanonik faz uzayı, her $q\in Q$ noktasına o noktadaki kovektörleri bağlayan **kotanjant demeti** $T^*Q$'dur. Bir kovektör $p\in T_q^*Q$, $q$'daki teğet vektörlere doğrusal biçimde sayı atar; yerel koordinatlarda faz uzayı $(q^i,p_i)$ ile yazılır ve $\dim T^*Q=2n$ olur. Her nokta anlık bir durumu, Hamilton hareketi ise bu uzayda bir eğriyi temsil eder. Daha genel Hamiltonyen kuramda faz uzayı herhangi bir $2n$ boyutlu simplektik manifold olabilir; $T^*Q$ kanonik mekaniğin standart örneğidir. Momentum, her koordinat seçiminde kütle ile hızın basit çarpımı değildir [1].

Hamilton yaklaşımı fiziksel sistemi değiştirmez: Legendre dönüşümünün terslenebildiği bölgede Lagrange denklemlerinin farklı bir gösterimini verir.

<a id="2-kalem-ve-kagit"></a>
## Legendre dönüşümü ve tersinirlik

Önce momentum tanımından $\dot q^i$ hızlarını $q,p,t$ cinsinden çözmek isteriz. Hızlara göre Hessian

$$
W_{ij}=\frac{\partial^2L}{\partial\dot q^i\partial\dot q^j}
$$

ve $\det W\ne0$ ise ters fonksiyon teoremiyle bu çözüm ilgili noktanın çevresinde yerel olarak elde edilir [2]. Bu koşul **yerel** tersinirliği sağlar; ayrıca küresel olarak tek bir ters fonksiyon bulunduğunu garanti etmez. Seçilen bölgede $\dot q^i=\dot q^i(q,p,t)$ yazılabildiğinde Hamilton fonksiyonu

$$
H(q,p,t)=\sum_i p_i\dot q^i-L(q,\dot q,t)
$$

olarak tanımlanır; sağdaki hızlar momentum cinsinden ifade edilmelidir. Bu değişken dönüşümü Legendre dönüşümüdür.

**Tanım — Hamiltonyen.** Legendre dönüşümünden elde edilen $H$, faz uzayında tanımlı ve Hamilton denklemleri aracılığıyla hareketi üreten fonksiyondur. $H$ çoğu basit otonom sistemde fiziksel toplam enerjiye eşittir; zamana bağlı koordinatlarda veya daha genel modellerde bu özdeşlik ayrıca sınanmalıdır [1].

## Hamilton denklemlerinin türetimi

$H=\sum_i p_i\dot q^i-L$ ifadesinin diferansiyelini alalım. $p_i=\partial L/\partial\dot q^i$ kullandığımızda hız diferansiyelleri birbirini götürür:

$$
dH=\sum_i\left(\dot q^i\,dp_i-\frac{\partial L}{\partial q^i}\,dq^i\right)
-\frac{\partial L}{\partial t}\,dt.
$$

Dış genelleştirilmiş kuvvetleri ayrıca yazmadığımız sistemde Euler–Lagrange denklemi $\dot p_i=\partial L/\partial q^i$ verir. Bunu $H(q,p,t)$ diferansiyeliyle karşılaştırınca

$$
\boxed{\dot q^i=\frac{\partial H}{\partial p_i},\qquad
\dot p_i=-\frac{\partial H}{\partial q^i}}
$$

ve $\partial H/\partial t=-\partial L/\partial t$ elde edilir [1]. Bunlar $n$ adet ikinci mertebe denklem yerine $2n$ adet birinci mertebe denklem oluşturur. İki yazım düzenli dönüşümün geçerli olduğu bölgede eşdeğerdir.

## Örnek: harmonik salınıcı

$m,k>0$ için

$$
L=\frac12m\dot q^2-\frac12kq^2,
\qquad p=m\dot q.
$$

$\dot q=p/m$ olduğundan

$$
H=\frac{p^2}{2m}+\frac12kq^2.
$$

Hamilton denklemleri $\dot q=p/m$ ve $\dot p=-kq$ verir; birincinin türevi ikincisiyle birleştirilince $m\ddot q+kq=0$ bulunur. Sabit pozitif enerji $H=E$ için faz uzayındaki eğriler

$$
\frac{q^2}{2E/k}+\frac{p^2}{2mE}=1
$$

elipslerdir. $E=0$ ise tek noktalı denge durumudur. Bu örnekte $H$ mekanik enerjidir ve açık zaman bağımlılığı olmadığı için korunur.

![Konum ve momentum düzleminde farklı enerjilere karşılık gelen elipsler; oklar hareketin yönünü gösterir.](/illustrations/faz-uzayi-osilator.svg)

Bu resimde bir nokta cismin uzaydaki yeri değildir: yatay bileşeni **konum**, düşey bileşeni **momentum** olan bir durumdur. Sağ uçta $q>0$ ve $p=0$ olduğundan cisim bir an durur; $\dot p=-kq<0$ olduğu için ardından aşağıya doğru ilerler. Üstte $p>0$ olduğu için $\dot q=p/m>0$ ve hareket sağa yönelir. Bu iki kontrol okların neden saat yönünde olduğunu gösterir. Dıştaki elips daha büyük enerjiye karşılık gelir; cisim enerji kaybetmediğinden yörünge boyunca bir elipsten diğerine geçmez.

## Hamilton fonksiyonu ve enerji

Hareket boyunca zincir kuralı ve Hamilton denklemleri

$$
\frac{dH}{dt}=\frac{\partial H}{\partial t}
$$

verir. Dolayısıyla $H$'nin açık zaman bağımlılığı yoksa hareket boyunca sabittir. Fakat $H$'yi her koordinat sisteminde sorgulamadan fiziksel toplam enerjiyle özdeşleştirmek doğru değildir; zamana bağlı koordinat dönüşümleri bu ilişkiyi değiştirebilir [1, 3].

Örneğin eylemsiz bir çerçevede serbest parçacığın konumu $x=q+vt$ olsun; $v$ sabit ve $q$ hareketli koordinattır. $L=\tfrac12m(\dot q+v)^2$ için $p=m(\dot q+v)$ ve

$$
H=\frac{p^2}{2m}-vp.
$$

Eylemsiz çerçevedeki kinetik enerji ise $p^2/(2m)$'dir. Bu örnekte $H$ yine korunur, fakat seçilen hareketli koordinatlardaki Hamilton fonksiyonu o çerçevenin seçtiğimiz fiziksel enerji ifadesiyle aynı değildir. Zamana bağlı bir dış potansiyelde ise $\partial H/\partial t$ genellikle sıfır olmaz; sistemin enerji alışverişi modelin parçasıdır.

<a id="3-konunun-alandaki-yeri"></a>
## Faz akışı ve Liouville teoremi

Kanonik koordinatlarda Hamilton vektör alanı

$$
X_H=\sum_i\left(\frac{\partial H}{\partial p_i}\frac{\partial}{\partial q^i}
-\frac{\partial H}{\partial q^i}\frac{\partial}{\partial p_i}\right)
$$

ile gösterilir. İntegral eğrileri Hamilton denklemlerini sağlar. $H$ iki kez sürekli türevlenebilirse bu alanın kanonik faz uzayı koordinatlarındaki diverjansı

$$
\sum_i\left(\frac{\partial^2H}{\partial q^i\partial p_i}
-\frac{\partial^2H}{\partial p_i\partial q^i}\right)=0
$$

olur. Karışık türevlerin eşitliğiyle bu sonuç, düzgün Hamilton akışının kanonik faz hacmini koruduğunu ifade eden **Liouville teoreminin** yerel temelidir [3]. Teorem tek tek yörüngelerin birbirine göre uzaklığını veya bir bölgenin şeklini koruduğunu söylemez; ayrıca hareketin düzenli olduğunu ya da $H$'nin her durumda sabit kaldığını da iddia etmez. Zamana açıkça bağlı düzgün bir Hamilton fonksiyonu da ilgili akış boyunca faz hacmini korur.

## Tekil sistemler

$\det W=0$ olduğunda momentum tanımları hızları tümüyle belirlemeyebilir. Örneğin $L=\frac12m(\dot q^1)^2$ için $p_2=0$ ortaya çıkar; bu bağıntı faz uzayı değişkenleri üzerinde bir kısıttır. Böyle durumlarda yukarıdaki sıradan Legendre dönüşümü bütün hızlar için uygulanamaz. Kısıtların korunması ve gerekirse ek koşulların belirlenmesi ayrı bir Hamiltonyen kısıt analizi gerektirir. Tekillik, tek başına her zaman aynı fiziksel yoruma sahip değildir.

<a id="4-guncel-literatur-haritasi"></a>
## İleri okuma

[Poisson parantezleri ve kanonik dönüşümler](/library/a/a-05-poisson-parantezleri-ve-kanonik-donusumler/) gözlenebilirlerin zaman evrimini; [simplektik geometri](/library/a/a-06-simplektik-geometri-symplectic-geometry/) faz uzayının koordinatlardan bağımsız yapısını geliştirecek. [Hamilton–Jacobi teorisi](/library/b/b-01-hamiltonjacobi-teorisi/) hareket denklemlerini farklı bir yöntemle ele alacak.

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap kontrolü

Önce $p_i=\partial L/\partial\dot q^i$ bağıntısını ve hız Hessianını hesaplayın. $H$'yi yazdıktan sonra sağ tarafta çözülmemiş hız kalmadığını kontrol edin. Hamilton denklemlerinden başlangıçtaki Lagrange denklemini geri elde edin. Son olarak açık zaman bağımlılığını ve kullanılan koordinatların fiziksel enerji yorumunu ayrı değerlendirin.

<a id="6-kaynakca-ileri-okuma-ve-dogrulama-kaydi"></a>
Sayısal hesapta da geometrik yapıyı koruma sorusu sürüyor. Mei, Wu ve Jiang [2025 ön baskılarında](https://arxiv.org/abs/2504.12567) ayrılmayan Hamiltonyen sistemler için simplektik integratörler öneriyor; sonuçların kapsamı makaledeki genişletilmiş faz uzayı ve yöntem varsayımlarıyla birlikte okunmalı.

## Kaynakça ve doğrulama

1. MIT OpenCourseWare, [*Advanced Classical Mechanics*, Hamilton mekaniğine giriş](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/d9bac33f6c60b304dc0398e99b327102_MIT8_09F14_full.pdf). Legendre dönüşümü ve Hamilton denklemleri.
2. University of Maryland, [mekanik ders kitabı](https://www.physics.umd.edu/dsat/docs/Book12Nov2019.pdf), §1.5. Momentum–hız dönüşümünün düzenliliği ve yerel tersinirlik.
3. MIT OpenCourseWare, [*Classical Mechanics III* ders notları](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/pages/lecture-notes/). Faz uzayı, kanonik yapı ve Hamilton akışı.


<a href="/downloads/topic/a-04.md" download="topic-a-04.md">Markdown olarak indir (.md)</a>
