---
title: "Carter 1968: Kerr’de ayrılabilirlik"
description: "Hamilton–Jacobi ayrılması, Carter sabiti ve özgün makaledeki konvansiyonların modern gösterime çevrilmesi."
contentType: topic
status: ready
topicId: "P.05"
groupCode: "P"
prerequisites: ["F.04"]
prerequisiteReview: mapped
relatedTopics: ["F.04"]
scope: |
  Hamilton–Jacobi ayrılması, Carter sabiti ve özgün makaledeki konvansiyonların modern gösterime çevrilmesi.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.05" data-record-type="topic"></div>

## Dönen kara deliğin çevresinde kayıp olan sabit

Bir gezegenin Güneş çevresindeki hareketini çalışırken enerjiyi ve açısal momentumu kullanırız. Küresel simetri sayesinde hareket uygun bir düzleme indirgenir; bu da hesabı kolaylaştırır. Kerr geometrisinde ise cisim döner ve uzayzaman yalnızca dönme ekseni etrafında simetriktir. Parçacık yörüngesinin tek bir düzlemde kalacağını baştan söyleyemeyiz.

Durağanlık enerjiyi, eksenel simetri ise dönme ekseni doğrultusundaki açısal momentumu korur. Bir de parçacığın kütlesine ilişkin koşul vardır. Peki bunlar, genel bir yörüngeyi çözülebilir parçalara ayırmak için yeterli midir? Brandon Carter 1968'de beklenmedik bir özellik buldu: Hamilton–Jacobi denklemi Kerr ailesinde radyal ve açısal parçalara ayrılabiliyordu. Bu ayrılma dördüncü bir hareket sabiti ortaya çıkarıyordu [1].

Bu sabit bugün **Carter sabiti** diye anılır. Ne olduğu, hangi gösterimle tanımlandığı ve nasıl ortaya çıktığı önemlidir; çünkü literatürde aynı isimle birbirinden sabit terimlerle ayrılan farklı nicelikler kullanılabilir. Aşağıda $Q$ ve $K$ ayrımını özellikle yazacağız.

## Başlangıç: Kerr geometrisi ve yörünge verisi

$G=c=1$ ve $(-,+,+,+)$ imzasını kullanalım. Kerr kütle parametresi $M$, dönme parametresi $a=J/M$ olsun. Boyer–Lindquist koordinatlarında

$$
\begin{gathered}
\Sigma=r^2+a^2\cos^2\theta,\\
\Delta=r^2-2Mr+a^2.
\end{gathered}
$$

Serbest ve yüksüz bir parçacığın dört-momentumu $p_\mu$, kütlesi $\mu\geq0$ olsun. Kütle kabuğu koşulu $g^{\mu\nu}p_\mu p_\nu=-\mu^2$'dir. $\mu=0$ ışınsal, $\mu>0$ zamansı durumdur. Aşağıdaki $E=-p_t$ ve $L_z=p_\phi$ toplam enerji ve eksensel açısal momentumdur; bunları kütle başına niceliklerle karıştırmamak için $\mu$'yü açık tutuyoruz.

Hamilton–Jacobi yönteminde momentumları $p_\mu=\partial_\mu S$ türevlerinden elde edeceğimiz bir eylem fonksiyonu $S$ ararız. Uygun afin parametre $\lambda$ için

$$
\begin{aligned}
S={}&\frac{\mu^2}{2}\lambda-Et+L_z\phi\\
&+S_r(r)+S_\theta(\theta)
\end{aligned}
$$

ayrılabilir biçimini deneyelim. Burada $S_r$ sadece $r$'ye, $S_\theta$ sadece $\theta$'ya bağlıdır. Bu bir varsayımdır; işe yarayıp yaramadığını denklem belirler.

## Ters metrikten ayrılma sabitine

Hamilton–Jacobi denklemi kütle kabuğu koşuluna indirgenir. Kerr ters metriğinin $rr$ ve $\theta\theta$ bileşenleri sırasıyla $\Delta/\Sigma$ ve $1/\Sigma$'dır. Zaman–açı bloğu da hesaba katılıp denklem $\Sigma$ ile çarpıldığında [1, 2]

$$
\begin{aligned}
0={}&\Delta(S_r')^2+\mu^2r^2\\
&-\frac{[(r^2+a^2)E-aL_z]^2}{\Delta}\\
&+(S_\theta')^2+\mu^2a^2\cos^2\theta\\
&+\left(aE\sin\theta-\frac{L_z}{\sin\theta}\right)^2.
\end{aligned}
$$

elde edilir. Kesme işareti ilgili fonksiyonun kendi değişkenine göre türevidir. İlk iki satır yalnızca $r$'ye, son iki satır yalnızca $\theta$'ya bağlıdır. Toplamın her noktada sıfır olması için bu iki grubun zıt işaretli sabitler olması gerekir. Açısal grubun toplamına $K$ diyelim.

$$
\begin{aligned}
K={}&p_\theta^2+\mu^2a^2\cos^2\theta\\
&+\left(aE\sin\theta-\frac{L_z}{\sin\theta}\right)^2.
\end{aligned}
$$

Yaygın başka bir tanım $Q=K-(L_z-aE)^2$'dir. Kareyi açıp sadeleştirince

$$
\begin{aligned}
Q={}&p_\theta^2+a^2(\mu^2-E^2)\cos^2\theta\\
&+L_z^2\cot^2\theta
\end{aligned}
$$

bulunur. $Q$ ile $K$ aynı formül değildir; fakat $E$ ve $L_z$ de korunduğundan ikisi de sabittir. Eksen üzerindeki $\sin\theta=0$ ifadelerinde koordinat tekilliğine dikkat etmek gerekir; eksensel geçiş ayrı bir limit olarak değerlendirilir.

## Yörüngeyi iki tek değişkenli probleme ayırmak

$P(r)=E(r^2+a^2)-aL_z$ diyelim. Önceki eşitlik, $p_r=S_r'$ ve $p_\theta=S_\theta'$ kullanılarak

$$
\begin{aligned}
\Sigma^2\left(\frac{dr}{d\lambda}\right)^2&=R(r),\\
\Sigma^2\left(\frac{d\theta}{d\lambda}\right)^2&=\Theta(\theta),
\end{aligned}
$$

$$
\begin{aligned}
R(r)&=P(r)^2-\Delta(\mu^2r^2+K),\\
\Theta(\theta)&=Q-a^2(\mu^2-E^2)\cos^2\theta\\
&\quad-L_z^2\cot^2\theta
\end{aligned}
$$

şekline gelir. Buradaki $R$ ve $\Theta$ sırasıyla radyal ve kutupsal hareket fonksiyonlarıdır; gerçek hareket için ilgili fonksiyon negatif olamaz. $R=0$ veya $\Theta=0$ uygun koşullarda dönüm noktasını verir. Birinci mertebeden denklemleri karekök alarak çözerken hareket yönüne göre işaret seçmek ve dönüm noktalarında onu değiştirmek gerekir.

**Kontrol:** Ekvator düzleminde $\theta=\pi/2$ ve $p_\theta=0$ ise $Q=0$ çıkar. Uygun başlangıç koşullarıyla ekvator düzlemi korunur. Tersine, $Q=0$ ifadesinden bütün bağlamlarda otomatik olarak yalnızca ekvator hareketi olduğu sonucu çıkarılmamalıdır; başlangıç koşulları ve parametreler ayrıca incelenir.

![Kerr geometrisinde radyal hareketin şematik gösterimi.](/illustrations/kerr-radyal.svg)

*Şema radyal hareket fikrine yardımcıdır; genel bir Kerr yörüngesinde kutupsal hareket de yukarıdaki $\Theta$ denklemiyle ayrıca belirlenir.*

## Gizli simetri ne demek?

Enerji ve $L_z$'nin korunumu, zaman ötelemesi ve eksen çevresinde dönme gibi açık geometrik simetrilerle ilişkilidir. Carter sabiti ise momentumda ikinci dereceden bir ifadeyle, $K^{ab}p_ap_b$ biçiminde yazılabilir. Burada $K^{ab}$ uygun bir **Killing tensörüdür**: Jeodezik boyunca bu karesel niceliğin korunmasını sağlayan geometrik bir tensör. Bu yüzden “gizli simetri” denir [2, 3]. Görünmez bir kuvvet ya da enerji türü eklenmiş değildir.

$\mu$, $E$, $L_z$ ve $Q$ ile elde edilen ayrılma, test parçacığının Kerr arka planında jeodezik hareketi içindir. Parçacığın özkütleçekimi, spini veya elektromanyetik kuvveti hesaba katıldığında bu sabitlerin korunumu ayrıca incelenmelidir. Carter'ın özgün makalesi daha genel yüklü aileyi de ele alır; burada seçilen hesap yüksüz Kerr örneğidir.

## Kuramdan gözleme

Ayrılabilir yörüngeler disk modelleri, ışık ışınlarının izlenmesi ve küçük bir cismin büyük kara deliğe yaklaşımına ilişkin yaklaşık modeller için başlangıç noktası sağlar. Gerçek bir gözlem doğrudan $Q$ etiketini görmez; teleskop ya da dedektör sinyali, bir modelin ve parametre çıkarımının yardımıyla bu hareketle ilişkilendirilir. Özellikle öz-kuvvetli uzun süreli hareket tam olarak tek bir sabit Kerr jeodeziği değildir.

Daha fazla geometrik bağlam için [Carter sabiti ve Kerr'deki gizli simetri](/library/f/f-04-carter-sabiti-ve-kerr-deki-gizli-simetri/) ve [Kerr’in özgün çözümü](/library/p/p-03-kerr-1963-donen-kutlenin-geometrisi/) sayfalarına dönebilirsiniz.

## Kendiniz deneyin

1. $K-(L_z-aE)^2$ farkını açıp $Q$ ifadesini elde edin.
2. $a=0$ iken $Q=p_\theta^2+L_z^2\cot^2\theta$ olduğunu gösterin. Küresel simetri altında bunun toplam açısal momentumla ilişkisini araştırın.
3. $R<0$ olan bir $r$ aralığının neden bu sabitlerle tanımlanan gerçek jeodezik için erişilemez olduğunu açıklayın.

## Kaynakça

1. Carter, “Global Structure of the Kerr Family of Gravitational Fields”, *Physical Review* **174**, 1559–1571 (1968), [özgün makale](https://people-lux.obspm.fr/carter/trav/Carter68.pdf), [DOI](https://doi.org/10.1103/PhysRev.174.1559).
2. Frolov, Krtouš ve Kubizňák, “Black holes, hidden symmetries, and complete integrability” (2017), [arXiv:1705.05482](https://arxiv.org/abs/1705.05482).
3. Walker ve Penrose, “On quadratic first integrals of the geodesic equations for type {22} spacetimes” (1970), [DOI](https://doi.org/10.1007/BF01649445).
4. Schmidt, “Celestial mechanics in Kerr spacetime” (2002), [DOI](https://doi.org/10.1088/0264-9381/19/10/314).

<a href="/downloads/topic/p-05.md" download="topic-p-05.md">Markdown olarak indir (.md)</a>
