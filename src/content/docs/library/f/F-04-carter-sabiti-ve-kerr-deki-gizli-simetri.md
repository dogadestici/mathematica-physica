---
title: "Carter sabiti ve Kerr'deki gizli simetri"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "F.04"
groupCode: "F"
prerequisites: ["E.03", "E.04", "F.03"]
prerequisiteReview: mapped
relatedTopics: ["E.03", "E.04", "F.03"]
conceptIds: ["kerr-metric"]
personIds: ["roy-kerr"]
referenceIds: ["kerr-1963", "kerr-biography"]
scope: |
  Brandon Carter'ın çalışmaları, Kerr Hamilton–Jacobi ayrımı, dördüncü bağımsız integral, Carter sabiti konvansiyonları, Killing tensöründen ilk integral, radyal ve açısal hareket, 4 boyutlu kotanjant faz uzayının doğru serbestlik derecesi sayımı (8 boyut, kısıtlar ayrıca ele alınır), Liouville integrallenebilirliği, genel ve ekvatoryal hareket farkı, pertürbe metriklerde Carter benzeri integraller.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.04" data-record-type="topic"></div>

## Okuma rehberi

Kerr kara deliği çevresinde bir parçacığın enerjisini ve dönme ekseni etrafındaki açısal momentumunu biliyoruz. Yine de parçacık ekvator düzleminden çıkıyorsa, yalnızca bu iki sayı hareketin bütün yönlerini anlatmaz. Brandon Carter'ın bulduğu ek sabit, kutupsal hareketin de düzenli biçimde incelenmesini sağlar [1, 2]. Bu bölümde daha önce [Kerr yörüngelerinde](/library/e/e-04-kerr-geodezikleri-ve-parcacik-dinamigi/) kullandığımız $\mathcal Q$'nun nereden geldiğini ve ne anlama geldiğini göreceğiz.

$G=c=1$, $(-,+,+,+)$ kullanıyoruz. $M$ kara deliğin kütlesi, $a=J/M$ dönme parametresi ve $\Delta=r^2-2Mr+a^2$, $\Sigma=r^2+a^2\cos^2\theta$ olsun. $\mathcal Q$ **elektrik yükü değildir**.

Carter [1968’de](https://doi.org/10.1103/PhysRev.174.1559), Kerr ailesinde Hamilton–Jacobi denkleminin ayrıldığını gösterdiğinde, enerjiden ve eksenel açısal momentumdan farklı bir sabit ortaya çıktı. Soru, bu sabitin nereden geldiği ve genel eğimli yörüngelerin hangi enlemlere ulaşabileceğiydi.

Kerr çözümü yayımlandığında dönme geometrisinin bulunmuş olması, bu geometrideki yörüngelerin kolayca hesaplanacağı anlamına gelmiyordu. Zaman ötelemesi ve eksen çevresindeki dönme iki açık simetri veriyordu. Ama genel bir parçacık yörüngesi ekvator düzleminde kalmadığından bu iki bilgi hesabı tamamlamıyordu.

Brandon Carter 1968’de başka bir kapı buldu: Hamilton–Jacobi denklemi uygun koordinatlarda radyal ve açısal değişkenlere ayrılıyordu ([özgün çalışma](https://doi.org/10.1103/PhysRev.174.1559)). Bu ayrılmadan yeni bir sabit çıktı. Daha sonra onun ikinci dereceden bir Killing tensörüyle ilişkisi anlaşıldı: Demek ki korunmuş bir niceliğin arkasında her zaman açıkça görülen bir dönme veya öteleme olması gerekmiyordu. Aşağıda önce bu sabitin neyi saydığını, sonra geometrik kökenini inceleyeceğiz.

## İki görünür simetri, bir ek sabit

Kerr metriği uygun koordinatlarda $t$ ve $\varphi$'ye açıkça bağlı değildir. Bu iki simetri için kanonik momentumlardan

$$
E=-p_t,\qquad L_z=p_\varphi
$$

korunur. $E$ ve $L_z$'yi zamansı birim kütleli parçacık için birim kütle başına, null parçacık için seçilen afin ölçeğe göre alıyoruz. Hamiltonyen

$$
H=\frac12g^{\mu\nu}p_\mu p_\nu=-\frac{\mu^2}{2}
$$

olup $\mu=1$ birim kütleli zamansı, $\mu=0$ null hareketi gösterir. $H$'nin sabitliği norm koşuludur. Ama genel bir Kerr geodeziğinde bunlara ek ikinci dereceden bir korunum daha vardır.

## Ayrılma sabitini okuyalım

Hamilton–Jacobi fonksiyonunu $S=-Et+L_z\varphi+S_r(r)+S_\theta(\theta)+\mu^2s/2$ diye ayırıp $g^{\mu\nu}\partial_\mu S\partial_\nu S=-\mu^2$ denklemine yerleştirelim. $s$ uygun afin parametredir. $\Sigma$ ile çarpılınca, radyal terimler ile yalnızca $\theta$'ya bağlı terimler ayrılır. Ayrılan açısal bölümden

$$
\mathcal Q=p_\theta^2+\cos^2\theta
\left[a^2(\mu^2-E^2)+\frac{L_z^2}{\sin^2\theta}\right]
$$

elde edilir. Bu eşitlik, seçilen konvansiyonda Carter sabitini tanımlar. İfadenin eksende $\sin\theta=0$ görünmesi, kutupsal koordinatların orada kötü davranmasıyla ilgilidir; ekseni incelemek için düzenli bir yama kullanılmalıdır.

Sıklıkla kullanılan bir başka sabit

$$
K=\mathcal Q+(L_z-aE)^2
$$

olarak tanımlanır. Bir kitap “Carter sabiti” diye $K$'yı, diğeri $\mathcal Q$'yu kullanabilir. Hangisi kullanıldığını denkleme bakarak anlamak gerekir. Bu iki nicelik de $E,L_z$ sabit olduğu için geodezik boyunca sabittir [2].

## Kutupsal hareket bize ne söyler?

$\Sigma^2(d\theta/ds)^2=\Theta(\theta)$ ve

$$
\Theta(\theta)=\mathcal Q-\cos^2\theta
\left[a^2(\mu^2-E^2)+\frac{L_z^2}{\sin^2\theta}\right].
$$

Gerçek hareket ancak $\Theta\ge0$ olan açılarda mümkündür. Örneğin ekvatorda $\theta=\pi/2$ alırsak $\mathcal Q=p_\theta^2$. Eğer parçacık orada $p_\theta=0$ ile başlıyorsa $\mathcal Q=0$ olur ve ekvator simetrisi nedeniyle bu düzlemde kalan geodezik elde edilir. Buna karşılık $p_\theta\ne0$ olan bir geçişte parçacık ekvatordan ayrılabilir. Düzlemde kalma sonucunu yalnız $\mathcal Q=0$ ifadesini bağlamından koparıp bütün başlangıçlar için yorumlamamalıyız.

Dönme $a=0$ olunca küresel simetri geri gelir. Bu limitte toplam açısal momentum karesi $L^2=p_\theta^2+L_z^2/\sin^2\theta$ olduğundan

$$
\mathcal Q=L^2-L_z^2.
$$

Hesabı kontrol edelim: $L^2-L_z^2=p_\theta^2+L_z^2(1/\sin^2\theta-1)=p_\theta^2+L_z^2\cot^2\theta$. Bu tam olarak yukarıdaki $a=0$ ifadesidir. Kerr'de $\mathcal Q$ genel olarak ayrı korunan bir “toplam açısal momentumun karesi” diye adlandırılmamalıdır; dönme yalnız eksenel simetriyi açık bırakır.

![Kerr yörüngesinde ekvator düzlemi ve kutupsal hareketin şeması.](/illustrations/carter-kutupsal.svg)

Şekil, bir yörüngenin ekvatoru kesip farklı kutup açılarına ulaşabileceğini anlatan şemadır; belirli başlangıç verileri için çözülmüş bir Kerr yörüngesi değildir.

## Killing tensörü ve dört serbestlik derecesi

Carter'ın ayrılma sabiti, uygun bir ikinci mertebe Killing tensörünün momentumla çarpımından $K=K^{\mu\nu}p_\mu p_\nu$ olarak elde edilebilir. Bu tensör, metriğin ve Killing vektörlerinin basit simetrik çarpımlarına indirgenemeyen bir yapıyı kodlar [2].

Dört boyutlu uzayzamanın kotanjant faz uzayı $T^*M$ **sekiz boyutludur**: dört konum ve dört momentum bileşeni vardır. Geodezik Hamiltonyen sistem için $H,E,L_z,K$, genel düzenli bölgelerde fonksiyonel olarak bağımsız ve çiftler hâlinde Poisson parantezleri sıfır olan dört integraldir. Bu, dört serbestlik dereceli sistem için Liouville integrallenebilirliği sağlar. Belirli bir kütle kabuğunu seçmek ve yeniden parametreleme serbestliğini ele almak ayrı adımlardır; bunları baştan yapıp faz uzayının boyutunu açıklamasız değiştirmiyoruz [3]. Özel yörüngelerde bağımsızlık kaybolabileceğinden “her noktada” demiyoruz.

Tam integrallenebilirlik bir yörüngenin mutlaka kapalı olduğu veya bütün integrallerin başlangıçtan beri bilindiği anlamına gelmez. Kerr'den farklı bir pertürbe metrikte de Carter benzeri bir sabidin sürüp sürmediği ayrıca denetlenmelidir; yalnızca metriğin Kerr'e yakın olması exact bir Killing tensörünü garanti etmez.

He ve Li’nin [2024 ön baskısı](https://arxiv.org/abs/2407.11178), belirli başka metriklerde gizli simetriler, null yörüngeler ve foton bölgelerini inceliyor. Bu, Carter’ın sorusunun genelleştirilmesidir; her alternatif geometride Kerr’deki aynı sabitin bulunduğu iddiası değildir.

## Kaynakça

1. Brandon Carter, [“Global Structure of the Kerr Family of Gravitational Fields”](https://doi.org/10.1103/PhysRev.174.1559), *Physical Review* 174 (1968), 1559–1571.
2. Martin Walker ve Roger Penrose, [“On quadratic first integrals of the geodesic equations for type [22] spacetimes”](https://doi.org/10.1007/BF01649445), *Communications in Mathematical Physics* 18 (1970), 265–274.
3. Valeri P. Frolov, Pavel Krtouš ve David Kubizňák, [“Black holes, hidden symmetries, and complete integrability”](https://arxiv.org/abs/1705.05482).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [E.03 — Kerr uzayzamanının geometrisi](/library/e/e-03-kerr-uzayzamaninin-geometrisi/)
- [E.04 — Kerr geodezikleri ve parçacık dinamiği](/library/e/e-04-kerr-geodezikleri-ve-parcacik-dinamigi/)
- [F.03 — Killing tensörleri ve gizli simetriler](/library/f/f-03-killing-tensorleri-ve-gizli-simetriler/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kaynaklar
- [Gravitational Field of a Spinning Mass as an Example of Algebraically Special Metrics](/sources/#kerr-1963)
- [Roy Patrick Kerr — Biography](/sources/#kerr-biography)

### Araştırmacılar
- [Roy P. Kerr](/people/#roy-kerr)

### Kavramlar
- [Kerr metriği / Kerr metric](/catalogs/glossary/#kerr-metric)

<a href="/downloads/topic/f-04.md" download="topic-f-04.md">Markdown olarak indir (.md)</a>
