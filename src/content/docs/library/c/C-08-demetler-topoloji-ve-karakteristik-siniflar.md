---
title: "Demetler, topoloji ve karakteristik sınıflar"
description: "Lif demetleri, holonomi ve topolojik değişmezlere giriş."
contentType: topic
status: ready
topicId: "C.08"
groupCode: "C"
prerequisites: ["C.06", "C.07"]
prerequisiteReview: mapped
relatedTopics: ["C.06", "C.07"]
scope: |
  Lif, vektör ve principal demetler, yerel trivializasyon, geçiş fonksiyonları, bağlantılar, holonomi, gauge alanlarının geometrisi, homotopi, temel grup, de Rham kohomolojisi, Euler karakteristiği, Chern ve Pontryagin sınıfları, Chern–Weil teorisi, topolojik değişmezler ve Chern–Simons formlarına hazırlık.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "İleri bağlantılar", "Kaynakça"]
---

<div data-reading-tools data-record-id="C.08" data-record-type="topic"></div>

## Okuma rehberi

Bir manifoldun her noktasına bir vektör uzayı iliştirdiğimizi düşünelim. Örneğin kürenin her noktasında ayrı bir teğet düzlemi vardır. Bu düzlemleri bir araya getirdiğimizde oluşan yapı **teğet demeti**dir. Demet düşüncesi bu örneği genelleştirir: her noktanın üzerinde bir “lif” bulunur ve yakın noktalardaki lifler yerel olarak tutarlı biçimde bir araya gelir.

Bu yapı, alanların yalnız yerel formüllerle değil, farklı koordinat bölgelerinde nasıl birbirine bağlandığıyla da ilgilenir. [Diferansiyel formlar](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/) ve [Lie grupları](/library/c/c-07-lie-gruplari-ve-lie-cebirleri/) ön bilgidir [1, 2].

Bir kürenin her noktasına o noktadaki teğet düzlemi iliştirelim. Her küçük bölgede bu düzlemleri koordinatlarla tarif edebiliriz; ama bütün küre üzerinde aynı seçimi kesintisiz sürdürmek başka bir sorudur. Yerel parçaların birbirine nasıl yapıştırıldığı, uzayın küresel yapısını ortaya çıkarabilir.

Modern demet kuramı, Hassler Whitney ve Charles Ehresmann dâhil pek çok matematikçinin katkılarıyla gelişti. Karakteristik sınıflar ise bu tür yapıların küresel özelliklerini incelemek için geliştirilen araçlardandır; demet kavramıyla aynı şey değildir [Whitney](https://mathshistory.st-andrews.ac.uk/Biographies/Whitney/), [Hatcher’ın notları](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html). Bu bölümde önce taban, lif ve yerel yapıştırma kavramlarını somutlaştıracağız.

## Lif ve yerel çarpım

**Tanım — Lif demeti.** $\pi:E\to M$ izdüşümüyle verilen bir demette $M$ taban, $E$ toplam uzay, $\pi^{-1}(p)$ ise $p$ üzerindeki liftir. Her $p$ yakınında $\pi^{-1}(U)$, izdüşümle uyumlu biçimde $U\times F$ çarpımına benzer; buna **yerel trivializasyon** denir. Bu yerel çarpımlar bütün tabanda tek bir çarpıma birleşmek zorunda değildir [1].

Möbius şeridi bu fark için görsel bir örnektir: çemberin küçük bir parçası üzerinde şerit sıradan bir dikdörtgen gibi görünür, fakat çemberin tamamı boyunca uçlar bükülerek bağlanır. Yerel bakışta görülemeyen bu bağlanma biçimi küresel yapının parçasıdır.

**Vektör demetinde** her lif vektör uzayıdır ve yerel trivializasyonlar liflerde doğrusal dönüşümlerle ilişkilidir. Teğet demeti $TM$ ve kotanjant demeti $T^*M$ örnektir. İki yerel çerçevenin örtüştüğü yerde birbirine dönüşmesini sağlayan matris değerli fonksiyonlara **geçiş fonksiyonları** denir; üç bölgenin ortak kesişiminde tutarlılık koşulunu sağlamaları gerekir.

En basit örnek $E=\mathbb R\times\mathbb R$ ve $\pi(x,v)=x$ olsun. $M=\mathbb R$ tabanı üzerindeki her $x$ için lif $\pi^{-1}(x)=\{(x,v):v\in\mathbb R\}$ bir gerçek doğrudur. $s(x)=(x,x^2)$ fonksiyonu her liften bir eleman seçer ve $\pi(s(x))=x$ sağlar; dolayısıyla bir kesittir. Bu örnekte bütün uzay açıkça bir çarpımdır. Möbius örneği ise aynı yerel fikrin küresel çarpım olmadan da kurulabildiğini gösterir.

**Principal $G$-demeti**, liflerinde Lie grubunun serbest ve geçişli sağ etkisi bulunan ve yerel olarak tabanla $G$'nin çarpımı gibi görünen demettir. Vektör demetleri uygun temsillerle principal demetlere bağlanabilir. Bir **kesit**, her taban noktasında o noktanın lifinden bir elemanı düzgün biçimde seçer. Her demette bütün taban üzerinde tek bir düzgün kesitin belirli ek özelliklerle var olacağı varsayılmamalıdır [1].

## Bağlantı, holonomi ve gauge alanları

Bir yol boyunca farklı liflerdeki nesneleri karşılaştırmak için bir bağlantı seçebiliriz. Vektör demetindeki kovaryant türev bunun bir biçimidir. Principal demette bağlantı, toplam uzayda hangi yönlerin yatay sayılacağını belirler; böylece tabandaki yol yatay olarak kaldırılır.

**Holonomi**, bir noktadan başlayıp kapalı bir yol boyunca paralel taşınan nesnenin başlangıca dönünce geçirdiği dönüşümdür. Farklı kapalı yolların dönüşümleri bir holonomi grubu oluşturur. Eğrilik küçük çevrimlerdeki holonomiyi etkiler; ancak küresel topoloji nedeniyle düz bir bağlantının da büyük kapalı yollarda sıfır olmayan holonomisi olabilir.

Fizikte yerel bir çerçeve seçimi **gauge seçimi** olarak düşünülebilir. İki bölgede farklı çerçeveler seçmek aynı geometrik alanın farklı ifadelerini verir; geçiş fonksiyonları bu ifadeleri ilişkilendirir. Yang–Mills bağlantısı ve eğriliği bu dilde ifade edilir [2]. Yerel potansiyelin her yerde tek bir formülle yazılamaması kendi başına fiziksel tekillik olduğu anlamına gelmez.

## Yollar, formlar ve topoloji

Kapalı bir yolu taban noktasını sabit tutarak sürekli biçimde başka bir kapalı yola dönüştürebiliyorsak bu yollar **homotopiktir**. Bu sınıflar yol birleştirmesiyle **temel grubu** $\pi_1(M)$ oluşturur. Çemberde bir yolu kaç kez sardığıyla sınıflandırabiliriz: $\pi_1(S^1)\cong\mathbb Z$. Buna karşılık $\mathbb R^2$'de her kapalı yol bir noktaya büzülebilir.

Önceki bölümde kapalı ve tam formları ayırmıştık. **de Rham kohomolojisi**, $p$ derecesinde kapalı formları, aralarındaki fark tam olduğunda eşdeğer sayar:

$$
H^p_{\mathrm{dR}}(M)=\frac{\ker(d:\Omega^p\to\Omega^{p+1})}{\operatorname{im}(d:\Omega^{p-1}\to\Omega^p)}.
$$

Bu bölüm gösterimini okumak için parçalarına ayıralım: $\Omega^p$, $M$ üzerindeki düzgün $p$-formların uzayıdır. $\ker d$, dış türevi sıfır olan yani kapalı formlardır. $\operatorname{im}d$ ise bir derece daha düşük bir formun dış türevi olarak elde edilen tam formlardır. Bölüm işareti, sayısal bir bölme yapmaktan çok, farkı tam olan iki kapalı formu aynı sınıfta toplamak anlamındadır. $d^2=0$ sayesinde tam formlar zaten kapalıdır; bu yüzden bu işlem anlamlıdır. $p=0$ için alttaki görüntü sıfır alınır.

Örneğin $S^1$ üzerindeki açı bir-formu kapalıdır; çember boyunca integrali $2\pi$ olduğu için küresel olarak tam değildir. Buradaki açı $\theta$ tek bir küresel gerçek değerli koordinat değildir; $d\theta$ ifadesi yerel açılar arasında tutarlı olarak yapışan küresel bir-formu belirtir [3].

## Karakteristik sınıflar neyi ölçer?

Bazı demetlerin küresel olarak nasıl büküldüğünü, taban uzayın kohomolojisindeki sınıflarla ayırt edebiliriz. Bunlara **karakteristik sınıflar** denir. Chern sınıfları karmaşık vektör demetleri, Pontryagin sınıfları gerçek vektör demetleri, Euler sınıfı ise uygun yönlendirilmiş gerçek demetler için örneklerdir. Tanımları ve hangi sınıfların mevcut olduğu demetin türüne bağlıdır [3].

Chern–Weil kuramında bağlantının eğriliğinden kurulan uygun invariant polinomlar kapalı formlar verir; bunların de Rham kohomoloji sınıfı bağlantı seçimine bağlı değildir. Yerel formüller bağlantıya bağlı olsa da sınıf küresel demet bilgisini taşır. Chern–Simons formları bu kapalı formlarla yerel türev ilişkileri kurar; küresel tanımları ve normalizasyonları ayrıca ele alınmalıdır. Bu kısa açıklama tam sınıflandırma veya her karakteristik sınıfın de Rham verisiyle eksiksiz saptandığı iddiası değildir; torsiyon bilgisi reel kohomolojide kaybolabilir.

Hassler ve ortaklarının [2025 ön baskısında](https://arxiv.org/abs/2509.04595) genişletilmiş teğet demeti ve yerel simetri yapıları kullanılır. Bu, yukarıdaki vektör demeti tanımının bir araştırma bağlamına nasıl uzandığını gösteren ileri bir örnektir; aynı nesneler oldukları anlamına gelmez.

## Kaynakça

1. MIT OpenCourseWare, *Geometry of Manifolds*, vektör demetleri ve teğet demeti dersleri. [Açık ders notları](https://ocw.mit.edu/courses/18-965-geometry-of-manifolds-fall-2004/pages/lecture-notes/).
2. David Skinner, *Advanced Quantum Field Theory*, principal demetler, bağlantı ve holonomi. [Cambridge ders sayfası](https://www.damtp.cam.ac.uk/user/dbs26/AQFT.html).
3. Allen Hatcher, *Vector Bundles and K-Theory*, vektör demetleri ve karakteristik sınıflar. [Yazarın açık kitabı](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html).


<a href="/downloads/topic/c-08.md" download="topic-c-08.md">Markdown olarak indir (.md)</a>
