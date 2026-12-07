---
title: "Lagrange formalizmi"
description: "Genelleştirilmiş koordinatlar, hareket denklemleri, simetri ve korunum üzerinden analitik mekaniğe giriş."
contentType: topic
status: ready
topicId: "A.03"
groupCode: "A"
prerequisites: ["A.01", "A.02"]
prerequisiteReview: mapped
relatedTopics: ["A.04", "A.05", "A.07", "C.03"]
scope: |
  Lagrange denklemleri, genelleştirilmiş kuvvet ve momentumlar, çevrimsel koordinatlar, enerji, Routh indirgemesi, düzenlilik ve seçilmiş uygulamalar.
outline: ["Okuma rehberi", "Lagrange denklemleri", "Kuvvet ve momentum", "Merkezî kuvvet örneği", "Enerji ve eşdeğer Lagrange fonksiyonları", "Geometri ve sınırlamalar", "Kaynakça ve doğrulama"]
---

<div data-reading-tools data-record-id="A.03" data-record-type="topic"></div>


<a id="0-okuma-rehberi"></a>
## Okuma rehberi

Lagrange formalizmi, bir mekanik sistemin hareketini seçilen **genelleştirilmiş koordinatlar** cinsinden kurar. Bu koordinatlar Kartezyen konumlar, açılar ya da sistemin izin verilen hareketini tanımlayan başka değişkenler olabilir. Uygun bir koordinat seçimi kısıtları kendiliğinden sağlayabilir ve simetrileri görünür kılabilir.

**Tanım — Genelleştirilmiş koordinatlar.** Kısıtlar uygulandıktan sonra sistemin her izin verilen konumunu yerel olarak belirleyen bağımsız değişkenler $q^1,\ldots,q^n$'dir. Düzenli durumda koordinat sayısı $n$, konfigürasyon uzayının boyutuna ve sistemin serbestlik derecesine eşittir. Bu bölümde $L(q,\dot q,t)$, bu koordinatlar ve hızları üzerinde tanımlı Lagrange fonksiyonudur [1, 2].

[Varyasyonlar hesabı](/library/a/a-02-varyasyonlar-hesabi-ve-duragan-eylem-ilkesi-calculus-of-variations/) sayfasındaki Euler–Lagrange türetimi ve [mekaniğe giriş](/library/a/a-01-newton-dan-lagrange-a-mekanigin-donusumu/) sayfasındaki kısıt kavramı bu bölümün ön bilgisidir. Sonlu sayıda serbestlik derecesi ve yeterince düzgün fonksiyonlar kullanacağız.

<a id="1-hikaye"></a>
Birbirine bağlanmış cisimlerden oluşan bir düzende her ipin gerilmesini ve her yüzeyin tepki kuvvetini tek tek yazmak hızla zorlaşır. Lagrange’ın aradığı şey, her yeni mekanik düzenek için baştan yeni bir kuvvet muhasebesi yapmak zorunda bırakmayan bir dildi. [1788 tarihli Mécanique analytique](https://catalogue.bnf.fr/ark:/12148/cb307191158), bu arayışın en etkili eserlerinden biri oldu.

Buradaki fikir, kısıtların fiziksel olarak yok olması değildir. Onları probleme uygun koordinatları seçerken hesaba katarız; ideal kısıtlarla uygun varsayımlar altında hareketi bu koordinatların sayısı kadar denklemle ifade edebiliriz. Birazdan $L(q,\dot q,t)$ fonksiyonunu kurarken her sembolün neyi temsil ettiğini ve bu yöntemin hangi koşullarda işe yaradığını açıklayacağız.

## Hareket denklemini kurmak

Bağımsız genelleştirilmiş koordinatları $q^1,\ldots,q^n$, hızları $\dot q^1,\ldots,\dot q^n$ olsun. Lagrange fonksiyonu $L(q,\dot q,t)$ verildiğinde ve eylem sabit uçlu varyasyonlara göre durağanken her koordinat için

$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q^i}-\frac{\partial L}{\partial q^i}=0
\qquad(i=1,\ldots,n)
$$

elde edilir [1]. Kısmi türev alırken koordinatlar ve hızlar ayrı girdiler olarak ele alınır. Basit mekanik sistemlerde, hıza bağlı olmayan potansiyel için sık kullanılan seçim $L=T-V$'dir; bu seçim bütün sistemlerde geçerli tek olasılık değildir.

Pratikte önce sistem ve kısıtlar belirlenir; ardından bağımsız koordinatlar, $T$ ve $V$ yazılır. Her koordinat için denklem kurulup başlangıç veya sınır koşulları seçilir. Kuvvetler doğrudan $L$ içinde temsil edilmiyorsa, uygun genelleştirilmiş kuvvetler eklenmelidir [2].

<a id="2-kalem-ve-kagit"></a>
## Genelleştirilmiş kuvvet ve momentum

Kuvvetlerin sanal işi $\delta W=\sum_i Q_i\,\delta q^i$ biçimindeyse $Q_i$, $q^i$ koordinatına karşılık gelen genelleştirilmiş kuvvettir. Bir açıya karşılık gelen kuvvetin birimi torktur; genelleştirilmiş kuvvet mutlaka newton cinsinden olmak zorunda değildir.

Potansiyel $V$ içinde zaten hesaba katılmamış kuvvetlerin katkısını $Q_i^{\rm ext}$ ile gösterirsek

$$
\frac{d}{dt}\frac{\partial L}{\partial\dot q^i}-\frac{\partial L}{\partial q^i}=Q_i^{\rm ext}.
$$

Potansiyelde yer alan kuvvet aynı zamanda sağ tarafa eklenirse iki kez sayılır. Örneğin $L=\frac12m\dot x^2-\frac12kx^2$ olan bir sisteme ayrıca $F_{\rm fr}=-b\dot x$ kuvveti etki ederse ($m,k>0$, $b\geq0$),

$$
m\ddot x+b\dot x+kx=0.
$$

Sürtünme burada genelleştirilmiş kuvvet olarak açıkça eklenmiştir; yalnızca $T-V$ ile temsil edildiği ileri sürülmez [2].

Koordinata eşlenik **genelleştirilmiş momentum**

$$
p_i=\frac{\partial L}{\partial\dot q^i}
$$

olarak tanımlanır. Euler–Lagrange denklemi $\dot p_i=\partial L/\partial q^i+Q_i^{\rm ext}$ olur. Eğer $L$ bir $q^i$ koordinatına açıkça bağlı değilse ve ilgili $Q_i^{\rm ext}=0$ ise $q^i$ **çevrimsel koordinat**, $p_i$ ise korunmuş bir niceliktir. Genelleştirilmiş momentum seçilen koordinata bağlıdır; her zaman $m$ çarpı bir Kartezyen hız değildir.

## Örnek: düzlemde merkezî kuvvet

Sabit bir merkez çevresinde, düzlemde hareket eden $m>0$ kütleli parçacığı ele alalım. $r>0$ uzaklık, $\phi$ açı ve $V(r)$ merkezî potansiyel olsun. Polar koordinatlarda

$$
L=\frac{m}{2}\left(\dot r^2+r^2\dot\phi^2\right)-V(r).
$$

$r$ koordinatı için $\partial L/\partial\dot r=m\dot r$ ve $\partial L/\partial r=mr\dot\phi^2-V'(r)$ olduğundan

$$
m\ddot r-mr\dot\phi^2=-V'(r).
$$

Açı $\phi$ Lagrange fonksiyonunda açıkça görünmez. Bu yüzden

$$
p_\phi=mr^2\dot\phi=\ell,\qquad \dot\ell=0.
$$

$\ell$ merkeze göre açısal momentumdur. Böylece iki koordinatlı problemde açısal hareket bir korunum bağıntısıyla ilişkilendirilir. $\dot\phi=\ell/(mr^2)$ ifadesini radyal denkleme koyarsak

$$
m\ddot r=-\frac{dV_{\rm etk}}{dr},\qquad
V_{\rm etk}(r)=V(r)+\frac{\ell^2}{2mr^2}.
$$

Bu ek terimin kaynağını açıkça izleyelim. Başlangıçta $m\ddot r=mr\dot\phi^2-V'(r)$ idi. Korunan $\ell=mr^2\dot\phi$ yerine konunca ilk terim $\ell^2/(mr^3)$ olur. Öte yandan $-d[\ell^2/(2mr^2)]/dr=\ell^2/(mr^3)$ olduğundan bu katkı etkili potansiyelin türeviyle yazılır. Burada türev alınırken $\ell$ sabit tutulur. Terim açısal hareketin radyal denkleme etkisini kaydeder; yeni bir dış potansiyel varsayımı değildir.

Bu sonuç **sabit $\ell$ için radyal hareketi** açıklar; açıyı bulmak için daha sonra $\dot\phi=\ell/(mr^2)$ ayrıca çözülür. $r=0$ polar koordinatların tekil olduğu noktadır ve bu ifadeler orada doğrudan kullanılmaz.

### Routh indirgemesi

Bir çevrimsel koordinatın momentumunu sabitleyip onu diğer denklemlerden çıkarmanın sistematik yolu **Routh indirgemesi**dir. Bu örnekte $\ell$ sabitken $\dot\phi=\ell/(mr^2)$ çözümü kullanılarak

$$
R=L-\ell\dot\phi
=\frac12m\dot r^2-V(r)-\frac{\ell^2}{2mr^2}
$$

elde edilir. $R$'nin $r$ için Euler–Lagrange denklemi yukarıdaki radyal denklemi verir. İşaret önemlidir: korunmuş momentumu sabitleyip $\dot\phi$'yi doğrudan $L$'ye koymak genel olarak doğru indirgenmiş hareket denklemini vermez. Buradaki seçimde $R=L-p_\phi\dot\phi$ kullanılmıştır; bazı kaynaklar Routh fonksiyonunu ters işaretle tanımlar.

## Enerji ne zaman korunur?

Lagrange enerjisini

$$
E_L=\sum_i\dot q^i p_i-L
$$

ile tanımlayalım. Hareket denklemleri kullanıldığında genel kuvvetler dahil

$$
\frac{dE_L}{dt}=\sum_iQ_i^{\rm ext}\dot q^i-\frac{\partial L}{\partial t}.
$$

Dolayısıyla $Q_i^{\rm ext}=0$ ve $L$ zamana açıkça bağlı değilse $E_L$ korunur [3]. Basit, zamandan bağımsız koordinatlarla yazılmış $T$ hıza göre ikinci dereceden ve $V$ hıza bağlı değilse $E_L=T+V$ olur. Genel durumda bu özdeşlik ayrıca incelenmelidir.

Sürtünmeli yay örneğinde $E_L=\frac12m\dot x^2+\frac12kx^2$ ve

$$
\frac{dE_L}{dt}=-b\dot x^2\leq0.
$$

Bu sonuç modelde mekanik enerjinin kaybını gösterir; sistem ve çevre birlikte ele alındığında toplam enerjinin ne olduğu ayrı bir modelleme sorusudur.

## Aynı hareket için farklı Lagrange fonksiyonları

$F(q,t)$ yeterince düzgün bir fonksiyon olsun. $L'=L+dF/dt$ seçilirse eylemler yalnızca $F(q(t_2),t_2)-F(q(t_1),t_1)$ sınır terimi kadar farklıdır. Uç konum ve zamanlar sabitken bu farkın varyasyonu sıfırdır; dolayısıyla iki Lagrange fonksiyonu aynı Euler–Lagrange denklemlerini verir [3]. Buna rağmen kanonik momentumun ifadesi değişebilir: $p_i'=p_i+\partial F/\partial q^i$. Aynı hareket denklemleri, momentum gösteriminin de değişmeyeceği anlamına gelmez.

<a id="3-konunun-alandaki-yeri"></a>
## Geometri ve yöntemin sınırları

Bir parçacığın konfigürasyon uzayında kinetik enerji yerel koordinatlarla

$$
T=\frac12m\,g_{ij}(q)\dot q^i\dot q^j
$$

biçiminde yazılabilir. Buradaki $g_{ij}$, bu örnekte konfigürasyon uzayındaki pozitif tanımlı metrik bileşenleridir. Potansiyel yoksa Euler–Lagrange denklemleri uygun afin parametreyle geodezik denklemlerini verir. Böylece mekanik ile diferansiyel geometri arasında doğrudan bir bağ kurulur; bunun ayrıntıları [metrik geometrisi](/library/c/c-03-tensorler-ve-metrik-geometrisi/) ve geodezikler konularında geliştirilecektir.

Bir Lagrange fonksiyonunun hızlara göre Hessian matrisi $W_{ij}=\partial^2L/(\partial\dot q^i\partial\dot q^j)$ terslenebilirse fonksiyon o noktada **düzenli**dir; bu, momentum–hız ilişkisini yerel olarak ters çevirmeye ve Hamilton yaklaşımına geçişe yardımcı olur. Matris tekilse ek kısıtlar ortaya çıkabilir; analiz daha dikkatli yapılmalıdır. Her tekil Lagrange fonksiyonunun aynı tür fiziksel kısıtı temsil ettiği varsayılmaz.

Hıza bağlı etkileşimler de mümkündür. Örneğin elektromanyetik alanda uygun potansiyellerle kurulan bir Lagrange fonksiyonu hızla doğrusal terim içerir; bu nedenle $L=T-V$ ifadesindeki $V$'yi her zaman yalnızca konumun sıradan potansiyel enerjisi olarak yorumlamak doğru değildir. Bu örneğin tam türetimi alan teorisi ve elektromanyetizma bağlamında yapılmalıdır.

<a id="4-guncel-literatur-haritasi"></a>
## İleri okuma

MIT'nin [Lagrange denklemleri ders notları](https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec20/) [1], genelleştirilmiş koordinatlar ve sarkaç örneklerini; [genelleştirilmiş kuvvetler notları](https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/92a4d399be92cb47ad7b4849debbffb8_lec15.pdf) [2] kuvvetlerin denkleme nasıl eklendiğini açıklar. Momentum ve faz uzayına geçiş [Hamilton formalizmi](/library/a/a-04-hamilton-formalizmi/) sayfasının konusudur.

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap kontrolü

Koordinatların bağımsızlığını ve kısıtları önce belirleyin; her kuvvetin potansiyelde mi sağ tarafta mı temsil edildiğini kaydedin. Türevleri alırken $q$ ile $\dot q$'yu ayrı değişken sayın. Korunum iddiasında ilgili koordinatın veya zamanın **açıkça** bulunup bulunmadığını ve dış kuvvetin etkisini kontrol edin. Sonuçları bilinen bir özel durumla ve boyut analiziyle karşılaştırın.

<a id="6-kaynakca-ileri-okuma-ve-dogrulama-kaydi"></a>
Ters soru bugün de araştırılıyor: Verilen her hareket denklemi bir Lagrange fonksiyonundan gelir mi? Shen ve Sun [2024 ön baskılarında](https://arxiv.org/abs/2411.15846) belirli ikinci mertebe sistem sınıflarında bu soruyu ve bunun sayısal integratörlerle ilişkisini inceliyor.

## Kaynakça ve doğrulama

1. MIT OpenCourseWare, [“Energy Methods: Lagrange's Equations”](https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec20/). Koordinatlar ve Euler–Lagrange örnekleri.
2. MIT OpenCourseWare, [“Constraints and Degrees of Freedom”](https://ocw.mit.edu/courses/2-003j-dynamics-and-control-i-spring-2007/92a4d399be92cb47ad7b4849debbffb8_lec15.pdf). Sanal iş ve genelleştirilmiş kuvvetler.
3. MIT OpenCourseWare, [*Advanced Classical Mechanics*](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/d9bac33f6c60b304dc0398e99b327102_MIT8_09F14_full.pdf). Korunum, çevrimsel koordinatlar ve Lagrange fonksiyonunun dönüşümleri.


<a href="/downloads/topic/a-03.md" download="topic-a-03.md">Markdown olarak indir (.md)</a>
