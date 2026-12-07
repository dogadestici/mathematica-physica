---
title: "Newton'dan Lagrange'a: Mekaniğin dönüşümü"
description: "Kuvvetlerden kısıtlara ve genelleştirilmiş koordinatlara analitik mekaniğe giriş."
contentType: topic
status: ready
topicId: "A.01"
groupCode: "A"
prerequisites: ["0.03"]
prerequisiteReview: mapped
relatedTopics: ["A.02", "A.03", "A.04", "A.07"]
scope: |
  Newton yasaları, başlangıç değer problemi, korunum nicelikleri, kısıtlar, genelleştirilmiş koordinatlar ve d'Alembert ilkesi üzerinden analitik mekaniğe giriş.
outline: ["Okuma rehberi", "Hareketi tarif etmek", "Newton mekaniği", "Kısıtlar ve koordinatlar", "Sanal yer değiştirme", "Sarkaç örneği", "Kaynakça ve doğrulama"]
---

<div data-reading-tools data-record-id="A.01" data-record-type="topic"></div>


<a id="0-okuma-rehberi"></a>
## Okuma rehberi

Bu bölümün sorusu şu: Bir cismin hareketini kuvvetlerle zaten yazabiliyorsak neden Lagrange mekaniğine ihtiyaç duyarız? Yanıtın merkezinde **kısıtlar** vardır. Bir sarkacın ucundaki kütle her yere gidemez; ip uzunluğu sabitse belirli bir çember boyunca hareket eder. Problemi çember üzerindeki tek bir açıyla kurmak, iki Kartezyen koordinat ve ipin gerilmesiyle çalışmaktan daha elverişli olabilir.

Okurdan temel türev, vektör ve trigonometrik fonksiyon bilgisi beklenir. [Notasyon rehberi](/library/0/0-03-notasyon-birimler-ve-matematiksel-okuryazarlik-notation-and-conventions/) yararlı bir başvurudur. Burada sonlu sayıda parçacıklı klasik sistemleri ve eylemsiz bir referans çerçevesini kullanacağız; görelilik ve kuantum mekaniği kapsam dışındadır.

<a id="1-hikaye"></a>
Bir sarkacı düşünelim: Kütle ipin ucunda hareket ederken ip onu belirli bir uzaklıkta tutar. Newton’un yönteminde kuvvetleri yazıp ipin gerilmesini de hesaba katabiliriz. Fakat yalnızca sarkacın açısını seçersek, ipin uzunluğu zaten koordinat seçimimizin içinde saklıdır. Aynı fiziksel hareketi anlatırken hesabın ağırlığı değişir.

Lagrange’ın 1788’de yayımlanan [Mécanique analytique](https://catalogue.bnf.fr/ark:/12148/cb307191158) çalışmasının önemli hedeflerinden biri, pek çok mekanik problemi ortak analitik yöntemlerle ele almaktı. Hamilton, [1834 makalesinin](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Dynamics/GenMeth.pdf) girişinde Lagrange’ın genel yönteminin önemini özellikle anar. Bu tarihsel geçiş “Newton yanlıştı” hikâyesi değildir: Aynı hareketi başka değişkenlerle anlatmak, özellikle kısıtlı sistemlerde yeni soruları çözmeyi kolaylaştırır. Birazdan sarkaç üzerinde bu farkı kendimiz göreceğiz.

## Hareketi tarif etmenin iki dili

Newton'un 1687'de yayımlanan *Principia*'sı hareket yasalarıyla kütleçekimi ortak bir çerçevede ele aldı [1]. Bir yüzyıl sonra Joseph-Louis Lagrange'ın *Mécanique analytique* eseri 1788'de yayımlandı [2]. Aradaki gelişim tek bir kişinin yönteminin bir başkasınınkini geçersiz kılması değildi: d'Alembert, Euler ve başka araştırmacıların katkılarıyla mekanik, kısıtlar ve analiz aracılığıyla yeniden düzenlendi.

Newtoncu yaklaşımda belirli bir cisme etki eden kuvvetlerin toplamından hareket ederiz. Lagrange yaklaşımında ise sistemin durumunu tanımlayan koordinatları seçip uygun koşullarda enerji fonksiyonlarından hareket denklemlerini kurarız. **İdeal holonomik kısıtlı ve aşağıda belirtilen kuvvet türleri için** iki yöntem aynı fiziksel hareketi verir [3]. Birinin avantajı problemin yapısına bağlıdır: gerilmeyi doğrudan bulmak Newton denklemlerinde kolayken, çok sayıda kısıt altında bağımsız hareketleri görmek Lagrange yöntemiyle kolaylaşabilir.

<a id="2-kalem-ve-kagit"></a>
## Newton yasası ve başlangıç değerleri

Sabit $m>0$ kütleli bir parçacık için, eylemsiz bir çerçevede toplam kuvvet

$$
\mathbf F=\frac{d\mathbf p}{dt}=m\ddot{\mathbf r},
\qquad \mathbf p=m\dot{\mathbf r}
$$

şeklindedir. $\mathbf r(t)$ konum, $\mathbf p$ doğrusal momentumdur. Kuvvetin konuma, hıza ve zamana bağımlılığı verilirse denklem başlangıç konumu ve hızıyla birlikte bir başlangıç değer problemi oluşturur. Yeterli düzgünlük koşulları altında bu veriler en azından başlangıç çevresinde tek bir çözüm belirler; her kuvvet yasası için bütün zamanlarda tek çözüm bulunduğu kendiliğinden söylenemez.

Kuvvet, $\mathbf F=-\nabla V$ biçiminde ve $V$ açıkça zamana bağlı değilse

$$
E=\frac12m|\dot{\mathbf r}|^2+V(\mathbf r)
$$

hareket boyunca sabittir. Çünkü $dE/dt=\dot{\mathbf r}\cdot(m\ddot{\mathbf r}+\nabla V)=0$ olur. Benzer biçimde toplam kuvvet sıfırsa momentum korunur. Kuvvet merkezîyse, yani bir merkezden olan konum vektörüyle paralelse, tork $\boldsymbol\tau=\mathbf r\times\mathbf F$ sıfırdır ve o merkeze göre açısal momentum $\mathbf r\times\mathbf p$ korunur. Bu sonuçlar belirtilen koşullar altında geçerlidir; her sistemin her durumda bütün bu nicelikleri koruduğu anlamına gelmez.

## Kısıtlar ve genelleştirilmiş koordinatlar

**Tanım — Kısıt.** Mekanikte kısıt, sistemin izin verilen konumlarını, hızlarını ya da ikisini birlikte sınırlayan koşuldur. Örneğin düzlemde sabit uzunluklu $\ell$ bir ipin ucundaki kütle için

$$
x^2+y^2=\ell^2.
$$

Bu, konumlar arasında eşitlik veren bir **holonomik kısıttır**. İpin her zaman gergin ve kütlesiz olduğunu varsayıyoruz. Bir açı $\theta$ seçerek $x=\ell\sin\theta$, $y=-\ell\cos\theta$ yazabiliriz. Böylece kısıt otomatik sağlanır ve iki Kartezyen koordinat yerine tek bir bağımsız koordinat kullanılır. Açının periyodik olduğunu unutmamak gerekir: $\theta$ ile $\theta+2\pi$ aynı konumu gösterir.

**Tanım — Konfigürasyon uzayı ve genelleştirilmiş koordinatlar.** Sistemin kısıtlarını sağlayan mümkün konumların uzayını $Q$ ile gösteririz. Düzgün bir koordinat bölgesinde $Q$'nun boyutu, yani bağımsız koordinat sayısı, sistemin serbestlik derecesidir. Basit sarkacın konfigürasyon uzayı $Q=S^1$ çemberidir; $\theta$ onun için kullanışlı bir açısal koordinattır. Kısıtlar uygulandıktan sonra konfigürasyonu belirleyen $q^1,\ldots,q^n$ bağımsız yerel koordinatlara **genelleştirilmiş koordinatlar** denir. Bunların her biri uzunluk olmak zorunda değildir, açı da olabilir. Koordinat seçimi fiziksel sistemi değiştirmez, hesabın ifade biçimini değiştirir [3].

Bazı kısıtlar konumlar ve zaman arasında bir eşitliğe indirgenemeyen hız koşullarıyla ifade edilir; bunlara **holonomik olmayan** kısıtlar denir. Kaymadan yuvarlanma koşulları sistemin ayrıntılarına bağlı olarak böyle bir örnek verebilir. Bu tür kısıtlar aşağıdaki basit Euler–Lagrange denklemlerine gelişigüzel yerleştirilemez; uygulanacak yöntem kısıtın niteliğine göre ayrıca belirlenmelidir [3].

## Sanal yer değiştirme ve d'Alembert ilkesi

Bir **sanal yer değiştirme** $\delta\mathbf r_i$, sistemin o andaki kısıtlarıyla uyumlu, zamanı sabit tutarak düşünülen sonsuz küçük konum değişimidir. Bu, sistemin belli bir zaman aralığında gerçekten aldığı yol ile aynı şey değildir. İdeal kısıtlar için kısıt kuvvetlerinin izin verilen sanal yer değiştirmelerde yaptığı toplam sanal iş sıfır kabul edilir.

Newton denklemlerini $\mathbf F_i^{\rm uygulanan}+\mathbf F_i^{\rm kısıt}-m_i\mathbf a_i=0$ biçiminde yazıp $\delta\mathbf r_i$ ile skaler çarpar ve parçacıklar üzerinden toplarsak, ideal kısıt kuvvetleri elenir:

$$
\sum_i\bigl(\mathbf F_i^{\rm uygulanan}-m_i\mathbf a_i\bigr)\cdot\delta\mathbf r_i=0.
$$

Bu ifade **d'Alembert ilkesi**nin kullanılan biçimidir [4]. $-m_i\mathbf a_i$ burada denklemdeki atalet terimidir; eylemsiz çerçevede yeni bir gerçek etkileşim kuvveti varsayılmaz. İdeal kısıt varsayımı önemlidir: sürtünme gibi etkiler genel olarak sıfır sanal iş yapmaz ve uygun biçimde hesaba katılmalıdır.

Sabit sayıda bağımsız $q^j$ koordinatıyla ifade edilebilen ideal holonomik sistemde, uygulanan kuvvetler zamandan bağımsız ve hıza bağlı olmayan bir potansiyelden geliyorsa, $L=T-V$ için hareket denklemleri

$$
\frac{d}{dt}\left(\frac{\partial L}{\partial\dot q^j}\right)
-\frac{\partial L}{\partial q^j}=0
$$

şeklinde yazılır [3]. Burada $T$ kinetik, $V$ potansiyel enerjidir. Daha genel kuvvetler için uygun genelleştirilmiş kuvvet terimleri veya başka bir formülasyon gerekir. Bu denklemlerin varyasyon hesabından sistematik türetimi [Varyasyonlar hesabı ve durağan eylem ilkesi](/library/a/a-02-varyasyonlar-hesabi-ve-duragan-eylem-ilkesi-calculus-of-variations/) sayfasının konusudur.

## Örnek: basit sarkaç

Sabit bir noktaya bağlı, kütlesiz ve gerili bir ipin ucunda $m$ kütlesi olsun; hareket düşey düzlemde gerçekleşsin. $\theta$ açısını **düşey aşağı yönden** ölçelim ve $g$ sabit yerçekimi ivmesi olsun. Hava direncini ihmal edelim. Seçtiğimiz koordinatlar

$$
x=\ell\sin\theta,\qquad y=-\ell\cos\theta
$$

ve hızın karesi $\dot x^2+\dot y^2=\ell^2\dot\theta^2$ olur.

Bu hız ifadesini adım atlamadan bulabiliriz: $\dot x=\ell\cos\theta\,\dot\theta$ ve $\dot y=\ell\sin\theta\,\dot\theta$. Kareleri toplandığında $\sin^2\theta+\cos^2\theta=1$ kullanılır. En alt noktanın yüksekliği $-\ell$, cismin yüksekliği $-\ell\cos\theta$ olduğundan yükseklik farkı $\ell(1-\cos\theta)$'dır. Bu yüzden yerçekimi potansiyelini sıfırı orada seçerek $mg\ell(1-\cos\theta)$ yazıyoruz.

Bu bilgilerle

$$
T=\frac12m\ell^2\dot\theta^2,\qquad
V=mg\ell(1-\cos\theta),\qquad L=T-V.
$$

Böylece

$$
\frac{\partial L}{\partial\dot\theta}=m\ell^2\dot\theta,
\qquad
\frac{\partial L}{\partial\theta}=-mg\ell\sin\theta.
$$

Euler–Lagrange denklemine koyup $m\ell^2$ ile böldüğümüzde

$$
\boxed{\ddot\theta+\frac{g}{\ell}\sin\theta=0}
$$

elde edilir. İpin gerilmesi denkleme açıkça girmemiştir: ideal gerilme teğetsel sanal yer değiştirmeye diktir. Aynı sonuç Newton yasasının teğetsel bileşeninden gelir: $m\ell\ddot\theta=-mg\sin\theta$. Gerilmenin kendisi istenirse radyal Newton denklemi ayrıca kullanılabilir. MIT ders notları da aynı sarkacı genelleştirilmiş koordinatlarla ele alır [3].

Küçük açılarda, $\theta$ **radyan** cinsinden ve $|\theta|\ll1$ iken $\sin\theta\approx\theta$ yaklaşımıyla $\ddot\theta+(g/\ell)\theta\approx0$ bulunur. Bu yaklaşık denklemde açısal frekans $\sqrt{g/\ell}$ ve periyot $2\pi\sqrt{\ell/g}$'dir. Büyük genliklerde bu periyot formülü tam değildir; doğrusal olmayan denklem kullanılmalıdır. Ayrıca hesap boyunca ipin gergin kaldığı varsayılmıştır; her olası başlangıç koşulu bu varsayımı sağlamaz.

<a id="3-konunun-alandaki-yeri"></a>
## Buradan nereye?

Durağan eylemin nasıl tanımlandığını ve hareket denklemlerinin uç koşulları altında nasıl elde edildiğini [varyasyonlar hesabında](/library/a/a-02-varyasyonlar-hesabi-ve-duragan-eylem-ilkesi-calculus-of-variations/) inceleyeceğiz. [Lagrange formalizmi](/library/a/a-03-lagrange-formalizmi/) genelleştirilmiş kuvvetleri ve daha geniş örnekleri ele alacak; [Hamilton formalizmi](/library/a/a-04-hamilton-formalizmi/) ise momentuma ve faz uzayına geçecek. Simetri ile korunum arasındaki genel ilişki [Noether teoremi](/library/a/a-07-noether-teoremi-ve-simetri/) kapsamında kurulacaktır.

<a id="4-guncel-literatur-haritasi"></a>
## İleri okuma

MIT'nin [Lagrange denklemleri ders notları](https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec20/) [3], Kartezyen koordinatlardan genelleştirilmiş koordinatlara geçişi ve sarkaç örneğini sunar. Bu bir giriş kaynağıdır; kısıtlı sistemlerin bütün ileri matematiksel çeşitlerini kapsamaz.

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap kontrolü

Bir mekanik modeli kurarken önce çerçeveyi, serbestlik derecelerini ve kısıtları yazın. Daha sonra potansiyelin işaretini ve sıfır düzeyini belirtin. Son denklemdeki her terimin boyutunu kontrol edin: sarkaçta hem $\ddot\theta$ hem $(g/\ell)\sin\theta$ ters zamanın karesi boyutundadır. Son olarak sınır durumunu deneyin: $\theta=0$, sarkacın aşağıdaki denge konumudur.

<a id="6-kaynakca-ileri-okuma-ve-dogrulama-kaydi"></a>
Bu yeniden yazma sorusu kapanmış değil. Shen ve Sun [2024 ön baskılarında](https://arxiv.org/abs/2411.15846), belirli ikinci mertebe denklemlerin ne zaman bir Lagrange fonksiyonundan geldiğini ve bu yapıdan sayısal yöntem kurulmasını inceliyor.

## Kaynakça ve doğrulama

1. Royal Society, [Newton'un *Principia* eserinin katalog kaydı](https://catalogues.royalsociety.org/CalmView/Record.aspx?id=18577&src=CalmView.CatalogL), 1687.
2. Royal Society, [Joseph-Louis Lagrange biyografik kaydı](https://catalogues.royalsociety.org/CalmView/Record.aspx?id=NA2872&src=CalmView.Persons), *Mécanique analytique* yayın tarihi.
3. MIT OpenCourseWare, [“Energy Methods: Lagrange's Equations”](https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec20/), ders notları; koordinatlar, kısıtlar ve sarkaç örneği.

4. MIT OpenCourseWare, [*Classical Mechanics III* ders notları](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/d9bac33f6c60b304dc0398e99b327102_MIT8_09F14_full.pdf), ideal kısıtlar ve d’Alembert ilkesi.


<a href="/downloads/topic/a-01.md" download="topic-a-01.md">Markdown olarak indir (.md)</a>
