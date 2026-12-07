---
title: "İntegrallenemezlik, kaos ve KAM teorisi"
description: "Duyarlı hareket, Poincaré kesitleri ve KAM teoreminin koşulları."
contentType: topic
status: ready
topicId: "B.08"
groupCode: "B"
prerequisites: ["B.02", "A.04"]
prerequisiteReview: mapped
relatedTopics: ["A.04", "B.02"]
scope: |
  Üç cisim problemi, Poincaré, sabit noktalar, kararlılık, faz portreleri, Poincaré kesitleri, Lyapunov üsleri, separatrix, homoklinik/heteroklinik yörüngeler, Hamiltonyen kaos, KAM teoreminin varsayımları, rezonanslar, torusların bozulması, Melnikov yöntemi, kaotik geodezik hareket, pertürbe sistemler. Sayısal kaos göstergesinin tek başına matematiksel integrallenemezlik ispatı olmadığını açıkla.
outline: ["Okuma rehberi", "Denge ve kararlılık", "Kesitler ve kaos", "KAM teorisi", "Kanıt ve göstergeler", "Kaynakça"]
---

<div data-reading-tools data-record-id="B.08" data-record-type="topic"></div>

## Okuma rehberi

Bir sarkacı biraz çekip bıraktığımızda hareketini oldukça kolay tahmin edebiliriz. Şimdi ona ikinci bir sarkaç bağlayalım ve ilk koşulları çok az değiştirelim. Bir süre sonra iki hareket birbirinden çok farklı görünebilir. Başlangıçta çok küçük olan farkın büyümesi, kaos konusuna giriş için iyi bir sorudur.

Burada “kaos”u kuralsızlık anlamında kullanmayacağız: hareket yine belirlenmiş diferansiyel denklemlere uyar. Sorun, başlangıç durumunu sınırlı doğrulukla bildiğimizde uzun süreli tahminin zorlaşmasıdır. [Hamilton formalizmi](/library/a/a-04-hamilton-formalizmi/) ve [integrallenebilirlik](/library/b/b-02-integrallenebilirlik-nedir/) yararlı ön bilgilerdir.

1880’lerin sonunda Henri Poincaré üç cisim problemini araştıran ödüllü bir çalışma hazırladı. Ancak yayın sürecinde çalışmasında bir hata fark edildi; metin geri çekildi ve düzeltilmiş biçimi 1890’da yayımlandı. Düzeltme yalnızca bir hesabı onarmaktan ibaret değildi: Asimptotik eğrilerin beklenmedik biçimde kesişebileceği karmaşık bir geometrik yapı görünür hâle geldi.

Bu olay, “üç cismin her hareketi kaotiktir” demek değildir. Daha ilginç olan, basit görünen ve kesin denklemlerle belirlenen bir problemin yörünge yapısının beklenenden çok daha karmaşık olabilmesidir. Poincaré’nin geliştirdiği geometrik bakış, birazdan kullanacağımız kesitleri anlamak için iyi bir başlangıçtır. 20. yüzyılda Kolmogorov, Arnold ve Moser farklı bir soru sordular: Küçük bir etkileşim eklendiğinde düzenli hareketlerin hangileri yaşamaya devam eder? [Ödüllü çalışmanın düzeltme süreci](https://www.ams.org/notices/200509/comm-mawhin.pdf).

## Denge, kararlılık ve ayrılan yörüngeler

Basit sarkaç için $H=p^2/(2m\ell^2)+mg\ell(1-\cos\theta)$ alalım. $\theta$ düşey aşağı yönden ölçülen açı, $p$ açısal momentumdur. Hamilton denklemleri

$$
\dot\theta=\frac{p}{m\ell^2},\qquad \dot p=-mg\ell\sin\theta
$$

olur. **Denge noktası**, iki türevin de sıfır olduğu noktadır. Sarkacın aşağıda durduğu $(\theta,p)=(0,0)$ bir dengedir. Küçük açılarda $\sin\theta\simeq\theta$ ve $\ddot\theta\simeq-(g/\ell)\theta$ olur: yakın hareketler salınır. Yukarıdaki dengede ise küçük sapma yaklaşık $\ddot\eta=(g/\ell)\eta$ denklemini sağlar; büyüyen çözüm bulunduğu için bu denge kararsızdır.

Faz portresinde, salınım yapan hareketlerle tam tur atan hareketleri ayıran özel enerji eğrisine **ayırıcı** ya da *separatrix* denir. Sarkacın yukarıdaki kararsız denge enerjisi $E=2mg\ell$'dir. Açıyı çember üzerinde düşündüğümüzde bu düzeyde dengeye hem geçmişte hem gelecekte yaklaşan yörüngeler **homoklinik** yörüngelerdir. Farklı dengeleri birbirine bağlayanlara **heteroklinik** yörünge denir. Tam denge noktasından başlayan bir cisim ideal modelde orada kalır; çok küçük sapmaların büyümesi bununla çelişmez.

## Hareketi kesitlerle görmek

İki serbestlik dereceli otonom bir sistemde faz uzayı dört boyutludur. Enerjiyi sabitlemek genellikle üç boyutlu bir enerji yüzeyi verir; bunu doğrudan çizmek zordur. O hâlde bir yüzey seçip yörüngenin onu her geçişinde bir nokta kaydedelim. Bu iki boyutlu resme **Poincaré kesiti** denir. Örneğin $q_2=0$ ve $\dot q_2>0$ geçişlerinde $(q_1,p_1)$ kaydedilebilir. Yalnız aynı yöndeki geçişleri seçmek, dönüşleri tutarlı biçimde karşılaştırmamıza yardım eder [1].

Düzenli hareketlerde kesitte sıklıkla kapalı eğriler görülür; kaotik bölgelerde noktalar daha karmaşık bir bölgeye yayılabilir. Bu bir sezgidir, tek başına bütün sistemin ispatı değildir. Sonlu sayıda nokta, kesit seçimi ve sayısal hata görüntüyü etkileyebilir.

**Tanım — Lyapunov üssü.** Bir yörüngeye başlangıçta çok yakın olan bir sapmanın zamanla ortalama üstel büyüme hızını ölçer. Uygun sınır mevcutsa en büyük üs kabaca

$$
\lambda=\lim_{t\to\infty}\frac1t\log\frac{\|\delta z(t)\|}{\|\delta z(0)\|}
$$

ile ifade edilir; $\delta z$ doğrusal varyasyon denklemiyle izlenen küçük sapmadır. Pozitif bir değer yakın doğrultulardan en az birinde üstel ayrılmaya işaret eder. Sonlu zamanda hesaplanan değer yalnız bir tahmindir; seçilen yörünge ve yeniden ölçeklendirme yöntemi belirtilmelidir [2].

Formüldeki $\|\delta z(t)\|$, başlangıçtaki küçük sapmanın $t$ anındaki büyüklüğüdür; logaritma, üstel büyümeyi zamana göre doğrusal bir ölçeğe çevirir. Örneğin doğrusal denklem $\dot\eta=a\eta$ ve $a>0$ için $\eta(t)=\eta(0)e^{at}$ olduğundan bu limit $a$ verir. Bu basit örnek bir üssün nasıl hesaplandığını gösterir; tek başına bağlı bir sistemde kaotik hareketin bütün özelliklerini göstermez. Pratikte en büyük üssü hesaplamak için genel bir başlangıç sapmasının baskın doğrultuya yönelmesi ve ilgili limitin varlığı gibi koşullar ayrıca değerlendirilir.

## Küçük bir değişiklik bütün torusları yok eder mi?

Önce integrallenebilir bir sistem düşünelim. Eylem-açı değişkenlerinde $H_0(I)$, hareket ise $\dot I=0$, $\dot\theta=\omega(I)=\partial H_0/\partial I$ biçimindedir. Şimdi küçük bir etkileşim ekleyelim:

$$
H(I,\theta)=H_0(I)+\varepsilon H_1(I,\theta).
$$

$\varepsilon$ değişikliğin büyüklüğünü gösterir. **Rezonans**, sıfırdan farklı bir tam sayı vektörü $k$ için $k\cdot\omega=0$ olmasıdır; frekanslar tam sayı katsayılı bir ilişki içindedir. İki frekansın oranının $2:3$ olması bir örnektir.

KAM teorisinin klasik bir biçimi şu resmi açıklar: $H_0$ ve $H_1$ yeterince düzgün veya analitikse, başlangıç sistemi uygun bir **dejenere olmama** koşulunu sağlıyorsa ve pertürbasyon yeterince küçükse, uygun Diophantine frekanslı birçok değişmez torus hafifçe biçim değiştirerek varlığını sürdürür [3, 4]. Yaygın bir dejenere olmama koşulu $\det(\partial^2H_0/\partial I_i\partial I_j)\ne0$ olmasıdır. Diophantine koşul ise bazı $\gamma>0$ ve uygun $\tau$ için

$$
|k\cdot\omega|\geq \frac{\gamma}{|k|^\tau}\quad(k\in\mathbb Z^n\setminus\{0\})
$$

şeklinde yazılır. Bu, frekansların yalnız tam rezonans dışında olmasını değil, rezonanslara belli bir hızdan daha fazla yaklaşmamasını da ister. Yeterince küçük pertürbasyonun ne olduğu modele ve bu sabitlere bağlıdır.

KAM, bütün torusların korunduğunu söylemez. Rezonans yakınlarında düzenli adalar ve karmaşık hareketler bir arada görülebilir. Tersine, bir torusun bozulması da bütün faz uzayının kaotik olduğunu göstermez. Özellikle $H_0$'ın Hessianı tekilse yukarıdaki teoremi doğrudan uygulayamayız; başka KAM sürümleri ayrı incelenir [3, 4].

## Gösterge ile matematiksel sonuç arasındaki fark

Poincaré kesiti ve sonlu zaman Lyapunov üssü bir modeli araştırmak için yararlıdır. Ancak bir hesapta pozitif görünen üs, tek başına sistemin seçilen fonksiyon sınıfında matematiksel olarak integrallenemez olduğunu kanıtlamaz. Süre, sayısal yöntem, enerji korunumu ve başlangıç koşulları kontrol edilmelidir.

**Melnikov yöntemi**, uygun zayıf pertürbasyonlarda bir homoklinik bağlantının kararlı ve kararsız manifoldlarının ilk mertebede nasıl ayrıldığını ölçer. Uygun basit sıfır ve diğer varsayımlar varsa enine kesişim sonucu elde edilir; yöntem her sistemde otomatik uygulanmaz [1]. Üç cisim problemi veya pertürbe geodezik hareket gibi modellerde, hangi enerji ve parametre bölgesinin incelendiği bu nedenle önemlidir.

Fernández-Mora, Haro ve Mondelo [2024/2025 çalışmalarında](https://arxiv.org/abs/2411.11772), belirli analitik Hamiltonyen sistemlerde yaklaşık toruslardan tam torusların varlığına ilişkin koşulları inceliyor. Hipotezler sağlanmadan bu sonucu rastgele pertürbasyonlara genelleyemeyiz.

## Kaynakça

1. MIT OpenCourseWare, *Nonlinear Dynamics: Chaos*, ders materyalleri. [Açık ders](https://ocw.mit.edu/courses/12-006j-nonlinear-dynamics-chaos-fall-2022/).
2. G. Benettin vd., “Lyapunov characteristic exponents for smooth dynamical systems,” *Meccanica* 15 (1980), 9–20. [DOI](https://doi.org/10.1007/BF02128236).
3. M. Cross, *Hamiltonian Chaos: Theory*, Caltech, ders 28. [Açık PDF](https://crossgroup.caltech.edu/~mcc/Chaos_Course/Lesson28/KAM.pdf).
4. G. Teschl, *Ordinary Differential Equations and Dynamical Systems*, KAM teoremi bölümü. [Yazarın açık kitabı](https://www.mat.univie.ac.at/~gerald/ftp/book-ode/ode.pdf).


<a href="/downloads/topic/b-08.md" download="topic-b-08.md">Markdown olarak indir (.md)</a>
