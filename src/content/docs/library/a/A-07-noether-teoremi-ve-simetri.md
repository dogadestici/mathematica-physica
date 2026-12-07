---
title: "Noether teoremi ve simetri"
description: "Eylemin sürekli simetrileri, Noether yükleri ve korunum yasalarının koşulları."
contentType: topic
status: ready
topicId: "A.07"
groupCode: "A"
prerequisites: ["A.02", "A.03"]
prerequisiteReview: mapped
relatedTopics: ["A.05", "A.06", "D.02", "I.01"]
conceptIds: ["noether-theorem"]
personIds: ["emmy-noether"]
referenceIds: ["noether-1918", "noether-biography"]
scope: |
  Sürekli varyasyonel simetriler, sınır terimleri, birinci Noether teoremi, korunum örnekleri, alan akımları ve ikinci teoreme giriş.
outline: ["Okuma rehberi", "Simetri ve eylem", "Noether yükünün türetimi", "Öteleme ve dönme", "Zaman ve enerji", "Alan teorisi ve yerel simetriler", "Kaynakça ve doğrulama"]
---

<div data-reading-tools data-record-id="A.07" data-record-type="topic"></div>


<a id="0-okuma-rehberi"></a>
## Okuma rehberi

Noether teoremi, uygun bir eylemin **sürekli simetrilerini** hareket boyunca korunan niceliklerle ilişkilendirir. Uzayda öteleme doğrusal momentumla, dönme açısal momentumla ve zaman ötelemesi uygun enerjiyle bağlantılıdır. Bu ilişkiler yalnızca “şekil aynı görünüyor” gözleminden çıkmaz: dönüşümün eylemi hangi koşullarda koruduğunu incelemek gerekir.

[Varyasyonlar hesabı](/library/a/a-02-varyasyonlar-hesabi-ve-duragan-eylem-ilkesi-calculus-of-variations/) ve [Lagrange formalizmi](/library/a/a-03-lagrange-formalizmi/) ön bilgidir. Önce zamanı değiştirmeyen, tek parametreli dönüşümleri türeteceğiz; zaman ötelemesi ve alan teorisini ayrıca ele alacağız.

<a id="1-hikaye"></a>
1915 sonrasında genel görelilik üzerinde çalışan matematikçiler zor bir soruyla karşı karşıyaydı: Koordinatları çok geniş biçimde değiştirmemize izin veren bir kuramda enerjinin korunumu nasıl anlaşılmalıydı? Göttingen’de Emmy Noether bu tür soruları, tek bir kütleçekim denklemiyle sınırlamak yerine eylem ve dönüşüm grupları açısından ele aldı. [1918 makalesinde](https://arxiv.org/abs/physics/0503066) aslında birbirinden farklı iki teorem ortaya koydu.

Birinci teorem, uygun sürekli dönüşümleri korunum bağıntılarına bağlar. İkinci teorem ise dönüşümün keyfî fonksiyonlara bağlı olduğu durumda, alan denklemleri arasındaki diferansiyel özdeşlikleri inceler. Bu ayrım genel görelilik gibi yerel simetrileri olan kuramlarda önemlidir. Bugün “simetri varsa korunum vardır” diye özetlediğimiz cümlenin arkasında, eylemin ne kadar değiştiği ve hangi denklemlerin sağlandığı gibi koşullar bulunur. Önce birinci teoremi basit bir mekanik sistemde birlikte çıkaralım; sonra alan teorisine döneceğiz. [Noether’in çalışmasının tarihsel bağlamı](https://arxiv.org/abs/2004.09254).

## Emmy Noether ve simetri

Emmy Noether'in 1918 tarihli *Invariante Variationsprobleme* çalışması, varyasyon problemlerinin sürekli dönüşüm grupları ile diferansiyel denklemleri arasındaki ilişkileri sistematik olarak ortaya koydu [1]. Kaynakçada verilen arXiv metni, özgün makalenin M. A. Tavel tarafından yapılmış İngilizce çevirisidir; arşive yüklenme tarihi 1918'deki özgün yayın tarihi değildir.

**Tanım — Sürekli varyasyonel simetri.** Bu sayfada, sıfır çevresindeki bir parametreyle düzgün değişen ve Lagrange fonksiyonunu en fazla bir tam zaman türevi kadar değiştiren dönüşüm ailesine sürekli varyasyonel simetri diyeceğiz. Böyle bir sınır terimi eylemi uç katkısı dışında korur ve Noether yükünün türetimini sağlar [1, 2]. Örneğin dönme açısı sürekli değişebilir. Ayna yansıması gibi kesikli simetriler de önemlidir; ancak bu sayfadaki teorem onlara doğrudan uygulanmaz.

<a id="2-kalem-ve-kagit"></a>
## Sabit zamanda Noether yükü

$L(q^i,\dot q^i,t)$ yeterince düzgün olsun. Zamanı değiştirmeyen sonsuz küçük bir dönüşümü, sabit $\varepsilon$ parametresi için

$$
\delta q^i=\varepsilon\xi^i(q,t),\qquad
\delta\dot q^i=\varepsilon\frac{d\xi^i}{dt}
$$

ile yazalım. Dönüşümün birinci mertebede Lagrange fonksiyonunu tam zaman türevi kadar değiştirdiğini varsayalım:

$$
\delta L=\varepsilon\frac{dB(q,t)}{dt}.
$$

Buradaki $\varepsilon$, dönüşümün ne kadar küçük uygulandığını gösterir; $\xi^i$ ise dönüşümün koordinatı hangi yönde değiştirdiğini belirler. $B(q,t)$, değişimin bir zaman türevi olarak yazılmasını sağlayan fonksiyondur. Bir örnek: $\delta x=\varepsilon$ için $\xi=1$ ve her noktayı aynı miktarda ötelemiş oluruz. Eylem değişimini zamana göre integre ettiğimizde $\int_{t_1}^{t_2}dB/dt\,dt=B(t_2)-B(t_1)$ çıkar; “sınır terimi” adı buradan gelir.

Bu, eylemin sınır terimi dışında değişmediği anlamına gelir. $p_i=\partial L/\partial\dot q^i$ ile zincir kuralından ve kısmi integrasyondan

$$
\frac{\delta L}{\varepsilon}=
\sum_i\left(\frac{\partial L}{\partial q^i}-\dot p_i\right)\xi^i
+\frac{d}{dt}\left(\sum_i p_i\xi^i\right)
$$

bulunur. Hareket denklemleri üzerindeki bir yörüngede parantez içi sıfırdır. Dolayısıyla

$$
\frac{d}{dt}\left(\sum_i p_i\xi^i-B\right)=0,\qquad
\boxed{Q=\sum_i p_i\xi^i-B.}
$$

Bu $Q$, **Noether yükü** denilen ve hareket denklemlerini sağlayan yörüngelerde sabit kalan niceliktir [1, 2]. Sonuç yalnızca bu yörüngelerde geçerlidir; türetimde $B=0$ varsayılmamıştır. Buradaki biçim zamanı değiştirmeyen dönüşümler içindir; daha genel zaman dönüşümlerinde ek terimler bulunur.

## Öteleme ve momentum

Bir boyutta $L=\frac12m\dot x^2-V(x)$ olsun. $x\mapsto x+\varepsilon$ için $\xi=1$. Eğer $V'(x)=0$ ise $\delta L=0$, yani $B=0$'dır; $Q=p=m\dot x$ korunur. Potansiyel konuma bağlıysa öteleme genellikle simetri değildir ve $\dot p=-V'(x)$ sonucu momentumun neden değişebileceğini gösterir.

Birden çok parçacıkta ötelemenin bütün konumlara birlikte uygulanması gerekir. Etkileşim yalnızca parçacıklar arası uzaklıklara bağlıysa ve ötelemeyi bozan dış etki yoksa, bireysel momentumlar değişse de toplam momentum korunabilir.

## Dönme ve açısal momentum

Düzlemde $L=\frac12m(\dot x^2+\dot y^2)-V(r)$, $r=\sqrt{x^2+y^2}$ olsun. Sonsuz küçük dönme için $\xi^x=-y$, $\xi^y=x$ seçelim. Hem hızın karesi hem $r$ dönme altında değişmediğinden $B=0$ ve

$$
Q=p_x(-y)+p_yx=xp_y-yp_x=L_z
$$

bulunur. Bu, düzleme dik eksene göre açısal momentumdur. Örnekte simetri dönüşümünün koordinatlar ve hızlar üzerindeki etkisi birlikte kullanılmıştır; genel bir dış potansiyelde dönme simetrisi bulunmayabilir.

## Zaman ötelemesi ve enerji

Zamandan bağımsız bir $L(q,\dot q)$ için Euler–Lagrange denklemleri

$$
E_L=\sum_i\dot q^i p_i-L,\qquad
\frac{dE_L}{dt}=-\frac{\partial L}{\partial t}=0
$$

sonucunu verir. Bu, zaman ötelemesi simetrisine karşılık gelen enerji korunumunun mekanikteki biçimidir. Zamanın kendisi dönüştüğünden bu örnek yukarıdaki **sabit zamanda** verilmiş $Q=\sum p_i\xi^i-B$ formülüne ek açıklama olmadan yerleştirilmemelidir. $E_L$ bazı basit sistemlerde $T+V$'dir; zamana bağlı koordinatlarda veya daha genel Lagrange fonksiyonlarında fiziksel enerjiyle ilişkisi ayrıca incelenir.

### Sınır teriminin önemi: Galile hız dönüşümü

Serbest parçacıkta $L=\frac12m\dot x^2$ ve $\delta x=\varepsilon t$ olsun. Burada $\xi=t$ ve $\delta\dot x=\varepsilon$ olduğundan

$$
\delta L=\varepsilon m\dot x=\varepsilon\frac{d}{dt}(mx).
$$

Yani $B=mx$ ve korunmuş nicelik $Q=pt-mx$'tir. Doğrudan kontrol: $\dot p=0$ ve $p=m\dot x$ olduğundan $\dot Q=t\dot p+p-m\dot x=0$. Sınır terimi atılsaydı $pt$ yanlışlıkla korunmuş sanılırdı.

<a id="3-konunun-alandaki-yeri"></a>
## Alan teorisi ve ikinci teorem

Alan teorisinde sonlu sayıda koordinat yerine $\phi_a(x)$ alanları, Lagrange fonksiyonu yerine yoğunluk $\mathcal L$ kullanılır. Uygun sürekli bir simetri için bir **Noether akımı** $j^\mu$ elde edilir ve alan denklemleri üzerinde

$$
\partial_\mu j^\mu=0
$$

sağlanır [2]. Bir uzaysal bölgede bu denklem, yük değişiminin sınırdan geçen akıyla ilişkili olduğunu söyler. Uzayın tamamı üzerindeki toplam yükün zamandan bağımsızlığı için sınırdaki akının uygun biçimde sıfırlanması veya ayrıca hesaba katılması gerekir; yerel süreklilik denklemi bunu tek başına garanti etmez.

Noether'in **ikinci teoremi**, keyfî fonksiyonlarla parametrelenen yerel simetriler olduğunda alan denklemleri arasında diferansiyel özdeşlikler bulunmasıyla ilgilidir [1]. Bu, birinci teoremdeki sabit-parametreli simetrilerle korunum yükü ilişkisinden farklı bir sonuçtur. Ayar kuramları ve genel görelilikte sınırlar, kısıtlar ve yerel korunum kavramları daha dikkatli ele alınır; bu kısa not onların tam türetimi değildir.

<a id="4-guncel-literatur-haritasi"></a>
## İleri okuma

[Poisson parantezleri ve kanonik dönüşümler](/library/a/a-05-poisson-parantezleri-ve-kanonik-donusumler/) korunmuş niceliklerin faz uzayındaki rolünü açıklar. [Klasik alan teorisi](/library/d/d-02-klasik-alan-teorisi/) akımların alan denklemleriyle ilişkisini geliştirecek; [kütleçekimde enerji](/library/i/i-01-kutlecekimde-enerjinin-tanimlanmasi-problemi/) ise genel görelilikteki güçlükleri ele alacaktır.

<a id="5-arastirmacinin-not-defteri"></a>
## Hesap kontrolü

Önce dönüşümün sürekli olup olmadığını, zamanı değiştirip değiştirmediğini ve hangi sistemin simetrisi olduğunu belirtin. $\delta L$'yi hesaplayıp sıfır mı yoksa $dB/dt$ mi olduğunu kontrol edin. Yükü bulduktan sonra türevini hareket denklemleriyle sıfıra indirgeyin. Alan teorisinde yerel akım denklemiyle sınır koşullarına bağlı toplam yük korunumunu ayırın.

<a id="6-kaynakca-ileri-okuma-ve-dogrulama-kaydi"></a>
Bir hesap bilgisayarda adım adım yürütüldüğünde simetri korunacak mı? Gay-Balmaz ve Wu [2024 ön baskılarında](https://arxiv.org/abs/2412.19368) belirli stokastik/geometrik integratörler için ayrık bir Noether bağıntısını inceliyor. Korunma, kullanılan yöntemin yapısına bağlıdır.

## Kaynakça ve doğrulama

1. Emmy Noether, “Invariant Variation Problems”, özgün yayın 1918; İngilizce çeviri M. A. Tavel, 1971, [arXiv:physics/0503066](https://arxiv.org/abs/physics/0503066). Birinci ve ikinci teoremlerin özgün bağlamı.
2. MIT OpenCourseWare, [Alan Guth, Noether teoremi ve akımlar ders notu](https://ocw.mit.edu/courses/8-251-string-theory-for-undergraduates-spring-2007/8bcc5630863d39204a0dcc8e3c6a1eba_8251test2review.pdf). Toplam türev ve korunmuş akımlar.
3. MIT OpenCourseWare, [*Advanced Classical Mechanics*](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/d9bac33f6c60b304dc0398e99b327102_MIT8_09F14_full.pdf). Mekanikte simetri ve korunum örnekleri.


<a href="/downloads/topic/a-07.md" download="topic-a-07.md">Markdown olarak indir (.md)</a>
