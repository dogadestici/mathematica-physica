---
title: "Carter sabiti ve Kerr'deki gizli simetri"
description: "Kerr geometrisinde Hamilton–Jacobi ayrılması, Carter sabiti ve Killing tensörü."
contentType: topic
status: ready
topicId: "F.04"
groupCode: "F"
prerequisites: ["E.03", "E.04", "F.03"]
prerequisiteReview: mapped
relatedTopics: ["E.03", "E.04", "F.03"]
scope: |
  Brandon Carter'ın çalışmaları, Kerr Hamilton–Jacobi ayrımı, dördüncü bağımsız integral, Carter sabiti konvansiyonları, Killing tensöründen ilk integral, radyal ve açısal hareket, 4 boyutlu kotanjant faz uzayının doğru serbestlik derecesi sayımı (8 boyut, kısıtlar ayrıca ele alınır), Liouville integrallenebilirliği, genel ve ekvatoryal hareket farkı, pertürbe metriklerde Carter benzeri integraller.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.04" data-record-type="topic"></div>

## Okuma rehberi

Bu bölümde Kerr yörüngelerindeki Carter sabitinin nereden geldiğini ve kutupsal hareketi nasıl belirlediğini göreceğiz. $G=c=1$ ve $(-,+,+,+)$ imzasını kullanıyoruz; $M$ kütle, $a=J/M$ dönme parametresi, $\Delta=r^2-2Mr+a^2$ ve $\Sigma=r^2+a^2\cos^2\theta$’dır. Buradaki $\mathcal Q$ elektrik yükü değildir.

Kerr çözümü 1963’te ortaya konduğunda, dönmenin uzayzamanı nasıl değiştirdiğini biliyorduk; fakat bu geometride genel bir yörüngeyi çözmek başka bir işti. Zaman ötelemesi enerjiyi, dönme ekseni çevresindeki simetri de açısal momentumun bir bileşenini korur. Ekvator düzleminden ayrılan bir parçacık için bunlara bir bilgi daha gerekir.

Brandon Carter 1968’de Hamilton–Jacobi denklemini ayrıştırarak bu eksik bilgiyi buldu [1]. İki yıl sonra Walker ve Penrose, Kerr’i de içeren bir uzayzaman sınıfında ikinci dereceden ilk integrallerin geometrik kökenini inceledi [2]. Hesabın ilginç yanı, yeni sabitin görünür bir öteleme ya da dönmeden gelmemesidir. Şimdi ayrılmanın nasıl çalıştığını satır satır görelim.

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

Hamilton–Jacobi fonksiyonunu $S=-Et+L_z\varphi+S_r(r)+S_\theta(\theta)+\mu^2s/2$ olarak seçelim. $p_\mu=\partial_\mu S$ ve $g^{\mu\nu}p_\mu p_\nu=-\mu^2$ kullanacağız. Boyer–Lindquist koordinatlarında, işimize yarayan ters metrik bileşenleri [1, 3]

$$
\begin{aligned}
\Sigma g^{rr}&=\Delta,&\quad \Sigma g^{\theta\theta}&=1,\\
\Sigma g^{tt}&=-\frac{(r^2+a^2)^2}{\Delta}+a^2\sin^2\theta,\\
\Sigma g^{t\varphi}&=-\frac{a(r^2+a^2)}{\Delta}+a,\\
\Sigma g^{\varphi\varphi}&=\frac1{\sin^2\theta}-\frac{a^2}{\Delta}.
\end{aligned}
$$

$\Delta\ne0$ ve $\sin\theta\ne0$ olan bu koordinat bölgesinde yerine koyup her tarafı $\Sigma$ ile çarpalım. Çapraz terimde $2g^{t\varphi}p_tp_\varphi=-2E L_zg^{t\varphi}$ kullanıldığını unutmayalım:

$$
0=\underbrace{\Delta p_r^2-\frac{[(r^2+a^2)E-aL_z]^2}{\Delta}+\mu^2r^2}_{\text{yalnız }r}
+\underbrace{p_\theta^2+\left(\frac{L_z}{\sin\theta}-aE\sin\theta\right)^2+\mu^2a^2\cos^2\theta}_{\text{yalnız }\theta}.
$$

Birbirinden bağımsız $r$ ve $\theta$ değişkenlerine bağlı bu iki ifade aynı toplamı verdiğine göre her biri bir sabite eşit olmalıdır. Açısal ifadeye $K$ diyelim. Kareyi açıp sabit $(L_z-aE)^2$ terimini çıkarırsak $\mathcal Q=K-(L_z-aE)^2$ ve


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

Bu konvansiyonda kovaryant momentumlarla kullanabileceğimiz açık bir seçim

$$
K^{\mu\nu}=\delta^\mu_\theta\delta^\nu_\theta+
\frac{\delta^\mu_\varphi\delta^\nu_\varphi}{\sin^2\theta}
+a^2\sin^2\theta\,\delta^\mu_t\delta^\nu_t
+2a\,\delta^{(\mu}_t\delta^{\nu)}_\varphi
-a^2\cos^2\theta\,g^{\mu\nu}
$$

biçimindedir. Parantez simetrizasyonu yarım katsayılıdır. $p_t=-E$ ve $g^{\mu\nu}p_\mu p_\nu=-\mu^2$ koyduğumuzda sırasıyla $p_\theta^2$, $L_z^2/\sin^2\theta$, $a^2E^2\sin^2\theta$, $-2aEL_z$ ve $a^2\mu^2\cos^2\theta$ elde ederiz. Toplam, az önceki açısal $K$ ifadesinin tam kendisidir. Killing–Yano iki formundan kurulan tensör için kaynaklardaki farklı metrik ve Killing vektörü çarpımları, bu $K$ seçimine başka korunmuş niceliklerin eklenmesine karşılık gelebilir; ayrıntılı geometrik yapı [Killing–Yano bölümünde](/library/f/f-05-killingyano-tensorleri/) incelenir [3].

Dört boyutlu uzayzamanın kotanjant faz uzayı $T^*M$ **sekiz boyutludur**: dört konum ve dört momentum bileşeni vardır. Geodezik Hamiltonyen sistem için $H,E,L_z,K$, genel düzenli bölgelerde fonksiyonel olarak bağımsız ve çiftler hâlinde Poisson parantezleri sıfır olan dört integraldir. Bu, dört serbestlik dereceli sistem için Liouville integrallenebilirliği sağlar. Belirli bir kütle kabuğunu seçmek ve yeniden parametreleme serbestliğini ele almak ayrı adımlardır; bunları baştan yapıp faz uzayının boyutunu açıklamasız değiştirmiyoruz [3]. Özel yörüngelerde bağımsızlık kaybolabileceğinden “her noktada” demiyoruz.

Tam integrallenebilirlik bir yörüngenin mutlaka kapalı olduğu veya bütün integrallerin başlangıçtan beri bilindiği anlamına gelmez. Kerr'den farklı bir pertürbe metrikte de Carter benzeri bir sabitin sürüp sürmediği ayrıca denetlenmelidir; yalnızca metriğin Kerr'e yakın olması exact bir Killing tensörünü garanti etmez.

## Araştırmanın devamı

Carter sabiti yalnız parçacık yörüngelerinin hesabında değil, dalga denklemlerinin ayrılmasında da önem taşır. Kerr’de skaler alan ve belirli spinli alanlar için ayrılma, kara deliğin saçılma ve titreşim problemlerini daha küçük denklemlere indirger [3]. Birinci araştırma çizgisi, bu yöntemin Kerr–NUT–(A)dS gibi daha geniş çözüm ailelerine hangi geometrik yapı sayesinde taşındığıdır.

İkinci çizgide, bilinen metrikten simetri bulmak yerine bir Killing tensörü verilip bu tensörle uyumlu metrikler aranır. He ve Li 2024’te böyle bir başlangıçla ters metrik üzerindeki denklemleri ve bazı null yörünge problemlerini inceledi [4]. Üçüncü çizgi, Kerr’den sapmaların veya dış alanların ek integrali hangi mertebede koruduğunu araştırır. Burada yaklaşık korunumla tam Killing tensörü birbirinden ayrılır: yaklaşımın hata mertebesi ve hareketin ne kadar süre incelendiği sonucun parçasıdır.

## Varsayımlar ve geçerlilik sınırları

Hesap dört boyutlu Kerr vakumunda, seçilen Boyer–Lindquist koordinat bölgesinde ve afin parametreli geodezikler içindir. Bağımsızlık ifadesi düzenli genel faz uzayı noktalarında geçerlidir; koordinat ekseni, ufuk ve özel yörüngeler uygun sınırlarla ayrıca ele alınır.

## Kaynakça

1. Brandon Carter, [“Global Structure of the Kerr Family of Gravitational Fields”](https://doi.org/10.1103/PhysRev.174.1559), *Physical Review* 174 (1968), 1559–1571.
2. Martin Walker ve Roger Penrose, [“On quadratic first integrals of the geodesic equations for type [22] spacetimes”](https://doi.org/10.1007/BF01649445), *Communications in Mathematical Physics* 18 (1970), 265–274.
3. Valeri P. Frolov, Pavel Krtouš ve David Kubizňák, [“Black holes, hidden symmetries, and complete integrability”](https://arxiv.org/abs/1705.05482).
4. Song He ve Yi Li (2024), [Spacetime with prescribed hidden symmetry](https://arxiv.org/abs/2407.11178).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [E.03 — Kerr uzayzamanının geometrisi](/library/e/e-03-kerr-uzayzamaninin-geometrisi/)
- [E.04 — Kerr geodezikleri ve parçacık dinamiği](/library/e/e-04-kerr-geodezikleri-ve-parcacik-dinamigi/)
- [F.03 — Killing tensörleri ve gizli simetriler](/library/f/f-03-killing-tensorleri-ve-gizli-simetriler/)

<a href="/downloads/topic/f-04.md" download="topic-f-04.md">Markdown olarak indir (.md)</a>
