---
title: "Sembolik ve sayısal matematiksel fizik"
description: "Matematiksel fiziğe araştırma odaklı, kaynaklı bir giriş."
contentType: topic
status: ready
topicId: "L.04"
groupCode: "L"
prerequisites: ["A.06", "C.03"]
prerequisiteReview: mapped
relatedTopics: ["A.06", "C.03"]
scope: |
  Mathematica/xAct, SymPy, SageMath/SageManifolds, tensör hesabı, sembolik ODE/PDE, sayısal integrasyon, simplektik integratörler, korunum testleri, hassasiyet, kökler ve kritik noktalar, parametre taraması, bifurcation, Poincaré kesitleri, bilimsel görselleştirme, analitik limit, doğrulama ve tekrarlanabilir araştırma. Yazılım ve sürüm bilgilerini kayıt altına al.
outline: ["0. Okuma rehberi", "1. Hikâye", "2. Kalem ve kâğıt", "3. Konunun alandaki yeri", "4. Güncel literatür haritası", "5. Araştırmacının not defteri", "6. Kaynakça ve doğrulama kaydı"]
---

<div data-reading-tools data-record-id="L.04" data-record-type="topic"></div>

## Hesap yapmak ile sonucu anlamak

Bir diferansiyel denklemi bilgisayara çözdürdüğümüzde ne elde ederiz? Çoğu zaman bir sayı listesi veya uzun bir ifade. Bunun doğru fiziksel sorunun cevabı olup olmadığını ise bilgisayar bizim yerimize söylemez. İlk önemli alışkanlık, bir hesap başlamadan önce beklenen sınırları ve sonunda yapılacak kontrolleri yazmaktır.

Bilgisayarlı cebirin erken döneminde araştırmacılar büyük ifadeleri elde yönetmenin sınırlarına dayanmıştı. 1960’larda Martinus Veltman’ın parçacık fiziği hesapları için geliştirdiği Schoonschip ve daha sonra başka sistemler, simgesel hesapların araştırma araçlarına dönüşmesinde rol oynadı [1]. Bugün ücretsiz ve açık kaynaklı SymPy ile SageMath gibi araçlar kullanılabilir; Mathematica ve xAct da kullanılan başka araçlardır, fakat Mathematica ücretli bir ürün olabilir. Aşağıdaki örnek herhangi bir ücretli yazılıma bağlı değildir.

## Sembolik işlem neyi kanıtlar?

Bir yayın $f(x)=(x^2-1)/(x-1)$ ifadesini $x+1$ diye sadeleştiriyorsa iki ifadenin $x=1$ noktasında aynı tanım kümesine sahip olmadığını hatırlamalıyız. Sadeleştirme, ilk ifadenin tanımlı olduğu yerde geçerli bir eşitlik verir; eksik noktayı kendiliğinden geri getirmez. Aynı dikkat $\sqrt{x^2}=|x|$ için de gerekir: $x$ gerçek değilse veya işareti belirtilmemişse sonuç değişir.

Sembolik tensör hesaplarında da koordinat sırası, imza, indis konumları ve Riemann tensörünün işaret kuralı kaydedilmelidir. Bir programın verdiği $R_{\mu\nu}=0$ sonucunu ters metrik, simetriler, bilinen limitler ve mümkünse başka bir yöntemle karşılaştırmak gerekir. SymPy’nin diferansiyel geometri ve matris araçları ile SageManifolds bu tür araştırmalar için açık belgelere sahiptir [2, 3].

## Salınıcıyı iki farklı adımla yürütelim

$\dot q=p$, $\dot p=-q$ denklemlerini, yani birim kütleli ve birim frekanslı harmonik salınıcıyı alalım. Gerçek çözümde $H=(p^2+q^2)/2$ sabittir. Basit Euler adımı

$$
q_{n+1}=q_n+h p_n,\qquad p_{n+1}=p_n-hq_n
$$

verir. Yerine koyup açtığımızda $H_{n+1}=(1+h^2)H_n$ buluruz. Yani $h\ne0$ için enerji her adımda artar; bu artış fiziksel bir dış kuvvetten değil yöntemden gelir.

Şimdi momentumu önce güncelleyelim:

$$
p_{n+1}=p_n-hq_n,\qquad q_{n+1}=q_n+h p_{n+1}.
$$

Bu **simplektik Euler** yöntemidir. Güncellemenin Jacobian determinantı birdir; bu bir serbestlik dereceli örnekte faz düzlemindeki alanı korur. Yöntem tam enerjiyi her adımda korumaz: $0<h<2$ için bu salınıcıda enerji tipik olarak sınırlı biçimde dalgalanır. Alan korunumu tek başına faz hatasının küçük olduğunu veya daha genel her problemde doğru çözüm bulunduğunu kanıtlamaz [4].

![İki sayısal yöntemde enerji davranışının şematik karşılaştırması.](/illustrations/sayisal-enerji.svg)

Şekil nitelikseldir; belirli bir deneyin ölçülmüş verisi değildir. Gerçek bir karşılaştırmada aynı başlangıç koşullarıyla $h$, $h/2$ ve $h/4$ kullan; aynı fiziksel sürede kesin çözümden uzaklığı ve enerji hatasını karşılaştır. Adım küçülürken hata beklenen mertebede azalmıyorsa uygulamayı, yuvarlama hatalarını ve varsayımları gözden geçir.

## Sayısal araştırmada hangi soruları sorarız?

Parametre taraması, bir parametreyi sistematik değiştirip çözümlerin nasıl değiştiğini incelemektir; elde edilen birkaç nokta tek başına bütün parametre uzayını temsil etmez. Bir **bifürkasyon**, parametre değişirken dinamik davranışın nitel yapısının değişmesidir. Bir **Poincaré kesiti**, sürekli bir yörüngenin seçilmiş bir yüzeyi belirli yönde her kestiği noktaları gösterir. Kesit tanımı, örnekleme yönü ve entegrasyon süresi belirtilmezse resim yanıltıcı olabilir.

Kök ararken başlangıç aralığını ve çözümün denkleme geri konulduğundaki kalıntıyı, diferansiyel denklem çözerken hata toleransını ve adım kontrolünü kaydet. Bir grafik yakınsamayı göstermez; eksenler, birimler, başlangıç koşulları ve gerekirse belirsizlikler açıklanmalıdır. Bir korunumun yaklaşık sağlanması yararlı kontroldür ama yeterli değildir: Yanlış yörünge de aynı enerjiye sahip olabilir.

Wang ve çalışma arkadaşları 2021’de Schwarzschild geometrisindeki belirli Hamiltonyen sistemler için açık simplektik integratörler kurdu [5]. Bu örnek, oyuncak salınıcıdaki geometrik fikrin daha karmaşık bir araştırmada da kullanılabildiğini gösterir; her yöntemin her metrikte aynı biçimde uygulanacağı anlamına gelmez.

Tekrarlanabilir bir not defterinde denklemler, birimler, sınır/başlangıç koşulları, yazılım ve sürüm, hassasiyet, rastgele tohum varsa değeri ve grafiği üreten kod bulunur. Hesabın yeni bir sürümde değişip değişmediği böyle sınanabilir.

## Kaynakça

1. Veltman, M. ve Williams, D. N. (1993), [Schoonschip '91](https://arxiv.org/abs/hep-ph/9306228).
2. [SymPy belgeleri: geometri ve tensör araçları](https://docs.sympy.org/latest/modules/diffgeom.html).
3. [SageManifolds resmî proje ve belgeleri](https://sagemanifolds.obspm.fr/).
4. Hairer, E., Lubich, C. ve Wanner, G., [Geometric Numerical Integration](https://doi.org/10.1007/3-540-30666-8).
5. Wang, Y., Sun, W., Liu, F. ve Wu, X. (2021), [Construction of Explicit Symplectic Integrators in General Relativity. I. Schwarzschild Black Holes](https://arxiv.org/abs/2102.00373).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [A.06 — Simplektik geometri (Symplectic Geometry)](/library/a/a-06-simplektik-geometri-symplectic-geometry/)
- [C.03 — Tensörler ve metrik geometrisi](/library/c/c-03-tensorler-ve-metrik-geometrisi/)

<a href="/downloads/topic/l-04.md" download="topic-l-04.md">Markdown olarak indir (.md)</a>
