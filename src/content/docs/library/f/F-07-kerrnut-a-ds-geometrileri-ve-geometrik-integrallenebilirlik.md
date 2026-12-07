---
title: "Kerr–NUT–(A)dS geometrileri ve geometrik integrallenebilirlik"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "F.07"
groupCode: "F"
prerequisites: ["C.07", "F.01", "F.03"]
prerequisiteReview: mapped
relatedTopics: ["C.07", "F.01", "F.03"]
scope: |
  Tek/çift boyutlu canonical metric, principal tensor'dan geometri, Einstein denklemlerinin uygulanması, Killing tower, fonksiyonel bağımsızlık, involüsyon, tam geodezik integrallenebilirlik, geometrik teklik sonuçları, off-shell çözümler, yüksek boyut ve simetri koşulları. Gizli simetri, tam integrallenebilirlik, süperintegrallenebilirlik ve ayrılabilirlik aynı kavramlar değildir.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.07" data-record-type="topic"></div>

## Okuma rehberi

Farklı bir kara delik metriği gördüğümüzde her denklemle sıfırdan uğraşmak zorunda mıyız? Bazı geometriler, dönme, kozmolojik sabit ve NUT parametreleri değişse bile ortak bir gizli simetri yapısı taşır. Kerr–NUT–(A)dS ailesi bunun önemli bir örneğidir. Bu bölümde önce dört boyutlu somut bir metrik yazacağız; ardından bu yapıların yüksek boyutlarda neyi garanti ettiğini ve hangi koşulların gerektiğini açıklayacağız [1, 2].

Dört boyutlu Kerr uzayzamanında bulunan gizli simetri, yalnızca o özel örneğe ait bir rastlantı mıydı? Boyut sayısı arttığında daha fazla dönme düzlemi ortaya çıkabilir; böylece parçacık hareketinin ayrılabilirliği ve yeterince korunum yasası bulunup bulunmadığı yeniden sorulmalıdır.

Krtouš, Frolov ve Kubizňák 2008’de principal konformal Killing–Yano yapısı ile belirli yüksek boyutlu Kerr–NUT–(A)dS geometrilerinin özellikleri arasındaki ilişkiyi inceledi ([çalışma](https://arxiv.org/abs/0804.4705)). Sonuç belirli varsayımlara sahip bir aile içindir; her yüksek boyutlu dönen geometriye kendiliğinden genişletilmez. Biz önce bu geometrilerde ortak yapının hangi sorunu çözdüğünü inceleyeceğiz.

## Önce bir koordinat seçimi

Dört boyutta $\Sigma=r^2+y^2$ ve yalnızca gösterilen değişkene bağlı iki fonksiyon $\Delta_r(r)$, $\Delta_y(y)$ alalım. Uygun Lorentz işaretli yerel bölgede şu **kanonik metrik** yazılabilir:

$$
\begin{aligned}
ds^2={}&-\frac{\Delta_r}{\Sigma}(d\tau+y^2d\psi)^2
+\frac{\Delta_y}{\Sigma}(d\tau-r^2d\psi)^2\\
&+\frac{\Sigma}{\Delta_r}dr^2+\frac{\Sigma}{\Delta_y}dy^2.
\end{aligned}
$$

$\tau$ ve $\psi$ koordinatlarında metrik bileşenleri değişmediği için $\partial_\tau$ ve $\partial_\psi$ yerel Killing alanlarıdır. $r,y$ yalnızca isimdir; birinin her durumda küresel yarıçap veya ötekinin doğrudan açı olduğunu varsaymıyoruz. İfadenin hangi bölgede düzgün olduğu, $\Sigma$ ve $\Delta$ fonksiyonlarının davranışına bağlıdır.

Fonksiyonları henüz Einstein denklemleriyle sınırlamadık: Bu nedenle bu aileye **off-shell** kanonik metrik denir. “Off-shell” bir metriğin kesinlikle alan denklemlerini çözemediği demek değildir; denklemlerin henüz şart olarak uygulanmadığını belirtir [1].

## Bildiğimiz Kerr'i geri bulalım

$a\ne0$ için

$$
y=a\cos\theta,\quad \tau=t-a\varphi,\quad \psi=\frac{\varphi}{a},\quad
\Delta_r=r^2-2Mr+a^2,\quad \Delta_y=a^2-y^2
$$

seçelim. O zaman $\Sigma=r^2+a^2\cos^2\theta$, $\Delta_y=a^2\sin^2\theta$ ve

$$
d\tau+y^2d\psi=dt-a\sin^2\theta\,d\varphi,
\quad
d\tau-r^2d\psi=dt-\frac{r^2+a^2}{a}d\varphi.
$$

Bunları metriğe yerleştirince Kerr'in Boyer–Lindquist biçimi elde edilir. $dy=-a\sin\theta\,d\theta$ olduğu için $\Sigma dy^2/\Delta_y=\Sigma d\theta^2$ de çıkar. Bu, kanonik formun soyut bir adlandırmadan ibaret olmadığını gösterir. $a=0$ için yukarıdaki koordinat değişiminde $1/a$ bulunduğundan doğrudan bu dönüşüme koymak yerine uygun limiti başka koordinatlarla almak gerekir.

## Asal tensör ve denklemler

Bir önceki bölümde tanımladığımız asal tensör, uygun kanonik ailede kapalı konformal Killing–Yano iki-formudur. Yerel olarak $h=db$ şeklinde bir potansiyelden üretilebilir. Bu yapının dış çarpımları, Hodge eşlenikleri ve kareleri, Killing vektörleri ve Killing tensörlerinden oluşan **Killing kulesini** verir [1]. Bunlar metriğin görünür $\tau,\psi$ simetrilerinin ötesindeki korunumları açıklar.

Einstein denklemlerini kozmolojik sabitle ayrıca uygularsak $\Delta_r,\Delta_y$'nin biçimi kısıtlanır ve uygun koşullarda Kerr–NUT–(A)dS ailesi elde edilir. Bu adı oluşturan parçalar dönme, NUT parametreleri ve kozmolojik sabitle ilişkilidir. Yerel metrik biçimi tek başına ufukların varlığını, topolojiyi veya sınırdaki nedenselliği belirlemez. Asal tensörden kanonik forma ve teklik sonuçlarına giderken kullanılan genel konum, bağımsız özdeğer ve imza varsayımlarına dikkat edilmelidir; Lorentz imzasındaki null özdeğerli karşı örnekler en geniş biçimdeki koşulsuz iddiaları sınırlar [2, 3].

## Yüksek boyutta kaç sabit gerekir?

$D$ boyutlu bir uzayzamanda $T^*M$ faz uzayı $2D$ boyutludur. Geodezik Hamiltonyen $H=\tfrac12g^{ab}p_ap_b$ için Liouville anlamında integrallenebilirlik, düzenli bölgede $H$ dâhil **$D$ tane fonksiyonel bağımsız ve çiftler hâlinde Poisson parantezi sıfır** integral gerektirir. Bu son özelliğe **involüsyon** denir. Örneğin dört boyutta dört integral gerekir; bu sayı uzayzamandaki vektör alanlarının sayısıyla karıştırılmamalıdır.

Standart yüksek boyutlu Kerr–NUT–(A)dS kanonik ailesinde Killing kulesi uygun düzenli bölgelerde böyle bir küme sağlar; bu, geodezik denklemlerinin integrallenebilirliğiyle ve Hamilton–Jacobi denkleminin ayrılabilmesiyle ilişkilidir [1, 2]. Fakat dört ayrı kavramı ayıralım:

- **Gizli simetri:** Açık noktasal simetri olarak hemen görünmeyen geometrik korunum yapısı.
- **İntegrallenebilirlik:** Bağımsız ve involüsyondaki yeterli sayıda integralin bulunması.
- **Ayrılabilirlik:** Belirli bir denklemin uygun koordinatlarda daha basit parçalara ayrılması.
- **Süperintegrallenebilirlik:** İntegrallenebilirlik için gereken sayının ötesinde ek bağımsız integraller bulunması.

Biri hakkında kanıt, bağlam ve varsayımlar belirtilmeden diğerlerinin hepsini otomatik olarak vermez. Ek integrallerin tamamının birbiriyle involüsyonda olması da süperintegrallenebilirliğin genel tanımı değildir.

## Tek ve çift boyutlar

$D=2n$ çift boyutta kanonik yapı $n$ özdeğer yönü ve $n$ ilişkili simetri koordinatıyla düzenlenir. $D=2n+1$ tek boyutta ise yapıya fazladan bir yön eklenir; tek boyutlu formülü, çift boyutlu ifadeye sadece bir koordinat daha ekleyerek yazmak doğru değildir. Ayrıntılı genel metrik ve kule inşası [1]'de verilir. Bu bölümde somut katsayılarını yalnızca dört boyutta yazdık; yüksek boyutlu sonuçları kullanılan düzenlilik ve imza koşullarıyla birlikte okumak gerekir.

Bu geometrilerde yalnız parçacık yolları değil, alan denklemleri de inceleniyor. Gray ve Kubizňák’ın [2024 çalışması](https://arxiv.org/abs/2401.03553), dört boyutlu dönen geometrilerde pertürbasyonlar için simetri operatörlerine odaklanır; bu, geodezik integrallenebilirliğinden ayrı bir problemdir.

## Kaynakça

1. Valeri P. Frolov, Pavel Krtouš ve David Kubizňák, [“Black holes, hidden symmetries, and complete integrability”](https://arxiv.org/abs/1705.05482): kanonik metrik, Killing kulesi ve ayrılabilirlik.
2. Pavel Krtouš, Valeri P. Frolov ve David Kubizňák, [“Hidden Symmetries of Higher Dimensional Black Holes and Uniqueness of the Kerr–NUT–(A)dS spacetime”](https://arxiv.org/abs/0804.4705).
3. Valeri P. Frolov ve diğerleri, [“New metrics admitting the principal Killing–Yano tensor”](https://doi.org/10.1103/PhysRevD.97.104071): bazı Lorentz imzalı istisnalar.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [C.07 — Lie grupları ve Lie cebirleri](/library/c/c-07-lie-gruplari-ve-lie-cebirleri/)
- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)
- [F.03 — Killing tensörleri ve gizli simetriler](/library/f/f-03-killing-tensorleri-ve-gizli-simetriler/)

<a href="/downloads/topic/f-07.md" download="topic-f-07.md">Markdown olarak indir (.md)</a>
