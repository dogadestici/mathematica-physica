---
title: "Liouville–Arnold teoremi"
description: "Düzenli değişmez toruslar ve eylem-açı koordinatları."
contentType: topic
status: ready
topicId: "B.03"
groupCode: "B"
prerequisites: ["B.02", "A.06"]
prerequisiteReview: mapped
relatedTopics: ["A.06", "B.02"]
scope: |
  Düzenli seviye kümeleri, değişmez manifoldlar, kompakt ve bağlantılı bileşenler, değişmez toruslar, Liouville–Arnold teoreminin koşulları ve ispatı, aksiyon-açı değişkenleri, frekans vektörleri, periyodik ve yarı periyodik hareket, rezonanslar, topolojik engeller ve Hamiltonyen monodromi. Global aksiyon-açı koordinatlarının her sistemde var olmadığına dikkat et.
outline: ["0. Okuma rehberi", "1. Hikâye", "2. Kalem ve kâğıt", "3. Konunun alandaki yeri", "4. Güncel literatür haritası", "5. Araştırmacının not defteri", "6. Kaynakça ve doğrulama kaydı"]
---


<div data-reading-tools data-record-id="B.03" data-record-type="topic"></div>

## Okuma rehberi

Liouville–Arnold teoremi, yeterli sayıda bağımsız korunum yasasının geometrik sonucunu açıklar. Sonuç, belirli bir ortak seviye kümesinin çevresinde hareketi torus üzerindeki doğrusal akışa dönüştürür. [İntegrallenebilirlik](/library/b/b-02-integrallenebilirlik-nedir/) ve [simplektik geometri](/library/a/a-06-simplektik-geometri-symplectic-geometry/) ön bilgidir.

Bir sistemde yeterince korunum yasası bulunduğunu varsayalım. Bu bilgi yörüngelerin geometrisi hakkında da bir şey söyler mi? Liouville’in [1853’te sunduğu, 1855’te yayımlanan notu](https://www.numdam.org/item/JMPA_1855_1_20__137_0/) dinamik denklemlerinin integrasyonu üzerineydi. Daha sonraki geometrik çalışmalar aynı soruyu faz uzayının biçimi üzerinden ele aldı.

Modern Liouville–Arnold teoreminde uygun bir ortak seviye kümesi düzenli, bağlantılı ve kompakt olduğunda bir torusla ilişkilendirilir; onun çevresindeki hareket etki–açı değişkenleriyle okunabilir. Bu sonucun bütün teknik koşulları Liouville’in özgün kısa notunda bugünkü sunumuyla bulunmaz. Tarih bize bir fikrin nasıl zenginleştiğini gösteriyor; matematiksel hesap ise kompaktlık veya bağımsızlık ortadan kalkınca neden dikkat etmemiz gerektiğini gösterecek.

## Tanımlar ve teorem

Bir sistemin bütün hareketini tek seferde görmek güç olabilir. Önce daha basit bir soru soralım: Hareket sırasında hangi sayılar değişmeden kalıyor? Örneğin sürtünmesiz bir sarkaçta enerji sabittir. Başlangıçtaki enerjiyi seçtiğimiz anda, sarkaç faz uzayındaki bütün noktalara gidemez; yalnız o enerjiye karşılık gelen eğri üzerinde kalır.

Birden fazla korunmuş nicelik varsa her biri hareketin gerçekleşebileceği yeri biraz daha sınırlar. Aşağıdaki teorem, yeterince bağımsız korunum yasası bulduğumuzda geriye kalan kümenin nasıl bir şekli olduğunu söyler. Ancak her şeklin torus olacağına hemen karar vermeyeceğiz: bunun için gereken koşulları da göreceğiz.

Formülde kullanacağımız işaretleri önce tanıyalım. $n$, sistemin serbestlik derecesi sayısıdır: iki bağımsız konum koordinatı varsa $n=2$ gibi. $M$, bütün konum ve momentum durumlarının oluşturduğu faz uzayı; $z$, bu uzayın bir noktasıdır. $\omega$, bu uzayda Hamilton hareketini tanımlamak için kullandığımız simplektik iki-formdur. $F_i(z)$, seçilen $z$ durumunda ölçülen $i$'inci korunmuş niceliktir. $c_i$ ise o nicelik için sabitlediğimiz sayıdır. $H=F_1$ yazmak, Hamiltonyeni korunan nicelikler listesinin ilk üyesi seçtiğimiz anlamına gelir.

Örneğin iki ayrı yayın enerjilerini $F_1$ ve $F_2$ ile gösterip $F_1=2$, $F_2=3$ seçelim. Birinci enerjiye sahip bütün noktalar bir küme, ikinci enerjiye sahip bütün noktalar başka bir küme oluşturur. $\Sigma_{(2,3)}$ bu iki şartı **aynı anda** sağlayan durumlardır. Bir tek yörüngeyi değil, bu değerlere sahip bütün mümkün başlangıç durumlarını içerir.

**Tanım — İlk integral.** Hamilton akışı boyunca sabit kalan düzgün faz uzayı fonksiyonudur. İki fonksiyonun Poisson parantezi sıfırsa bunlar **involüsyondadır**. $F_1,\ldots,F_n$ fonksiyonları bir noktada bağımsızsa $dF_1,\ldots,dF_n$ diferansiyelleri orada doğrusal bağımsızdır.

$(M,\omega)$ $2n$ boyutlu simplektik manifold, $H=F_1$ otonom Hamiltonyen olsun. $F_i$ fonksiyonları ikişer ikişer involüsyonda olsun. Ortak seviye

$$
\Sigma_c=\{z\in M:F_i(z)=c_i,\ i=1,\ldots,n\}
$$

üzerinde diferansiyeller bağımsızsa $c$ düzenli değerdir ve $\Sigma_c$ düzgün $n$ boyutlu manifolddur. **Liouville–Arnold teoremi:** Bu seviyenin bağlı bir bileşeni kompakt ise $T^n=\mathbb R^n/(2\pi\mathbb Z)^n$ torusuna difeomorftur. Bu torusun bir komşuluğunda simplektik formun $\omega=\sum_i dI_i\wedge d\theta_i$ olduğu eylem-açı koordinatları bulunur ve Hamiltonyen yalnız $I$'ya bağlıdır [1, 2].

Bu ifadede geçen koşulları ayrı ayrı okuyalım. **Seviye kümesi**, korunan niceliklerin seçtiğimiz değerlere eşit olduğu noktaların kümesidir. **Düzenli** demek, burada korunum yasalarının diferansiyellerinin bağımsız olmasıdır. **Bağlı** demek, seçtiğimiz parçanın birbirinden kopuk olmamasıdır. **Kompaktlık** ise bu sonucun geçerli olduğu ortamda hareketin sonsuza kaçabileceği bir bölgeyle uğraşmadığımızı güvenceye alan matematiksel koşuldur. Bu koşullardan biri eksikse torus sonucunu ayrıca gerekçelendirmemiz gerekir.

**Tanım — Eylem-açı koordinatları.** $I_i$ yakın torusları ayırt eden eylemler, $\theta_i$ ise her biri $2\pi$ periyotlu açılardır. Hareket denklemleri

$$
\dot I_i=0,\qquad \dot\theta_i=\Omega_i(I)=\frac{\partial H}{\partial I_i}
$$

olduğundan $\theta_i(t)=\theta_i(0)+\Omega_i t$ olur. Bütün sıfırdan farklı frekanslar ortak bir periyoda uyumluysa yörünge kapanır. Frekanslar arasında sıfırdan farklı tam sayı bağıntısı yoksa yörünge torusta yoğundur [2].

Burada nokta zamana göre türevdir: $\dot I_i=0$, $I_i$'nin hareket boyunca değişmediğini söyler. $\Omega_i$ ise açının birim zamanda değişim hızıdır. Bir saatin iki ibresini düşünelim: İkisinin de başlangıç konumuna birlikte dönmesi için ortak bir süre bulunursa hareket tekrar eder. Hızların oranı irrasyonelse tam bir ortak dönüş süresi bulunmaz; noktalar zamanla torusun her açık bölgesine yaklaşır. “Yoğun” sözcüğünü bu anlamda kullanıyoruz; yörüngenin sonlu sürede her noktadan geçtiği anlamında değil.

## İspatın geometrik fikri

Önce “teğet olmak” ne demek, onu düşünelim. Bir küre üzerinde yürüyen kişinin anlık hızı, kürenin dışına doğru değil yüzey boyunca yönelir. Aşağıda da korunum niceliklerinin ürettiği hareketler ortak seviyeyi terk etmez; bu anlamda seviyeye teğettir. Kanıtın bütünü daha fazla matematik gerektirir; burada ana adımların neden makul olduğunu anlatıyoruz.

$\{F_i,F_j\}=0$ olduğundan her $X_{F_i}$ ortak seviyeye teğettir ve bu vektör alanlarının akışları komüt eder. Diferansiyellerin bağımsızlığı, simplektik formun dejenere olmamasıyla $X_{F_i}$ alanlarının bağımsızlığını verir. Kompaktlık bu alanların seviye üzerindeki akışlarını bütün zamanlar için tanımlar. Böylece $\mathbb R^n$'in geçişli bir etkisi elde edilir; kompaktlık ve bağlılık, izotropi altgrubunun tam ranklı bir kafes olmasını ve seviyenin $\mathbb R^n/\Lambda\cong T^n$ olmasını sağlar. Eylem-açı koordinatlarının kurulması ayrıca simplektik formun yerel normal biçimini kullanır [2].

## Örnek ve sınırlar

Bir yay-kütle sisteminin faz düzlemini düşünelim. Konum yatay, momentum düşey eksen olsun. Enerji sabitlendiğinde nokta bir elips üzerinde döner. İki bağımsız osilatörde iki ayrı elips vardır. İkisinin üzerindeki konumları birlikte seçtiğimizde bir çember çarpımı, yani simit yüzeyi gibi düşünülebilen iki boyutlu bir torus elde ederiz. Şimdi bu resmi denklemlere dökelim.

İki bağımsız harmonik osilatör için $H_i=p_i^2/(2m)+m\omega_i^2q_i^2/2$, $H=H_1+H_2$ alınsın. $\{H_1,H_2\}=0$; $H_1=E_1>0$, $H_2=E_2>0$ düzeyi iki çemberin çarpımıdır. $I_i=E_i/\omega_i$ ve $H=\omega_1I_1+\omega_2I_2$ olur. Frekans oranı rasyonelse bütün bu torustaki yörüngeler kapalıdır; irrasyonelse her biri torusta yoğundur. Enerjilerden biri sıfır olduğunda düzenlilik kaybolur ve teorem aynı düzeye doğrudan uygulanamaz.

Teorem bir torusun **komşuluğu** içindir. Kritik seviyeler veya torusların küresel olarak birbirine bağlanma biçimi, bütün faz uzayında tek eylem-açı sistemi kurulmasını engelleyebilir; bu tür bir engel Hamiltonyen monodromidir [3]. Kompakt olmayan seviyelerde torus sonucu kendiliğinden çıkmaz.

Değişmez toruslar güncel araştırmada da karşımıza çıkar. Fernández-Mora, Haro ve Mondelo [2024’te sundukları çalışmada](https://arxiv.org/abs/2411.11772), belirli analitiklik ve hata koşulları altında yaklaşık toruslardan tam torusların varlığına giden bilgisayar destekli yöntemleri inceliyor.

## Kaynakça

1. A. Iserles, *Integrable Systems: Action-angle variables*, Cambridge Üniversitesi, ders 2, s. 1–2. [Açık ders notu](https://www.damtp.cam.ac.uk/user/na/PartII/IntegrableSystems/Lect02.pdf).
2. *Classical and Quantum Integrable Systems*, ders 5, §§5.3–5.6. [Liouville–Arnold teoremi ve ispatı](https://vu-ff.github.io/integrability/en/lectures/5/).
3. J. J. Duistermaat, “On global action-angle coordinates,” *Communications on Pure and Applied Mathematics* 33 (1980), 687–706. [DOI](https://doi.org/10.1002/cpa.3160330602).

<a href="/downloads/topic/b-03.md" download="topic-b-03.md">Markdown olarak indir (.md)</a>
