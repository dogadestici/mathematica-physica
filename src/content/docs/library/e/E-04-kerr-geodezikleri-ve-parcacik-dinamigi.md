---
title: "Kerr geodezikleri ve parçacık dinamiği"
description: "Kerr uzayzamanında geodezik hareket, korunmuş nicelikler ve ayrılmış yörünge denklemleri."
contentType: topic
status: ready
topicId: "E.04"
groupCode: "E"
prerequisites: ["E.03", "D.04", "F.01"]
prerequisiteReview: mapped
relatedTopics: ["D.04", "E.03", "F.01"]
scope: |
  Geodezik Lagrangian ve Hamiltonian, enerji ve açısal momentum, Carter sabiti, radyal/açısal ayrılma, Carter denklemleri, Mino zamanı, ekvatoryal hareket, küresel ve dairesel yörüngeler, kritik yörüngeler, bağlı/bağsız hareket, turning point, etkin radyal potansiyel, yakalama/saçılma, foton bölgesi, frekans analizi, eliptik integraller.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.04" data-record-type="topic"></div>

## Okuma rehberi

Bir kara deliğin geometrisini bilmek, onun çevresine bırakılan her cismin yolunu hemen bilmek demek değildir. Şimdi şu soruyu soracağız: Başlangıç konumu ve hızı verilmiş bir test parçacığı ne yapar? Kerr'de dönme ekseni seçkin olduğu için hareket genel olarak tek bir düzlemde kalmaz. Şaşırtıcı olan, denklemlerin yine de radyal ve kutupsal parçalara ayrılabilmesidir [1, 2].

$G=c=1$, $(-,+,+,+)$ ve [önceki bölümdeki](/library/e/e-03-kerr-uzayzamaninin-geometrisi/) $\Sigma$, $\Delta$ tanımları geçerlidir. Arka plan üzerindeki bir test parçacığını ele alıyoruz: kendi kütleçekimini, spinini ve radyasyonla geri tepkisini ihmal ediyoruz.

Kerr metriği bulunduktan sonra yeni bir güçlük doğdu: Bu uzayzamanda hareket eden bir parçacığın yolunu hesaplayabilecek miyiz? Zaman ötelemesi bir enerji, dönme ekseni çevresindeki simetri de bir açısal momentum bileşeni verir. Fakat genel bir yörünge ekvator düzleminde kalmak zorunda değildir; bu iki sabit hesabı tek başına tamamlamaya yetmez.

Brandon Carter 1968’de Hamilton–Jacobi denklemini incelerken bir sürprizle karşılaştı: Uygun değişkenlerde denklem radyal ve açısal parçalara ayrılabiliyordu ([Carter, 1968](https://doi.org/10.1103/PhysRev.174.1559)). Ayrılma yeni bir sabit ortaya çıkardı. Bu nicelik sonradan Carter sabiti olarak anıldı; önemi yalnızca yeni bir harf eklemek değildi, ekvator dışındaki hareketin de sistemli biçimde hesaplanabilmesiydi. Şimdi önce görünen iki simetriyi, sonra bu üçüncü sabiti yazalım.

## Önce korunan nicelikler

Bir geodeziğin teğet momentumu $p_\mu$ olsun. Durağanlık ve eksenel simetri sayesinde

$$
E=-p_t,\qquad L_z=p_\varphi
$$

yol boyunca sabittir. $E$ simetriyle ilişkili enerji, $L_z$ dönme ekseni etrafındaki açısal momentumdur. Zamansı birim kütleli parçacık için bunlar birim kütle başına niceliklerdir; null durumda afin parametreyle bağlantılı bir ölçek seçilir. $E$ her gözlemcinin yerel enerji ölçümü değildir: bir gözlemcinin ölçtüğü enerji $-p_\mu u^\mu$ ile bulunur.

Bunların yanında **Carter sabiti** $\mathcal Q$ vardır. Bu sembol burada elektrik yükü değildir. Daha genel bir Killing tensöründen elde edilen, momentuma göre ikinci dereceden korunmuş bir niceliğin uygun düzenlenmiş hâlidir. $\mathcal Q$'yu aşağıdaki açısal denklemde tanımlayacağız. Farklı kaynakların $K$ veya $Q$ için $(L_z-aE)^2$ terimini ekleyip eklememesi farklı olabilir [1].

## Hareket denklemlerinin ayrılması

$\mu=1$ birim kütleli zamansı, $\mu=0$ null geodezik olsun. Zamansı durumda $s=\tau$ öz zamandır; null durumda $s$ uygun afin parametredir. Şu fonksiyonları tanımlayalım:

$$
P(r)=E(r^2+a^2)-aL_z,
$$

$$
R(r)=P(r)^2-\Delta\left[\mu^2r^2+(L_z-aE)^2+\mathcal Q\right],
$$

$$
\Theta(\theta)=\mathcal Q-\cos^2\theta\left[a^2(\mu^2-E^2)+\frac{L_z^2}{\sin^2\theta}\right].
$$

$R$ radyal, $\Theta$ kutupsal harekete ayrılan fonksiyonlardır; denklemler

$$
\Sigma\frac{dr}{ds}=\pm\sqrt{R(r)},\qquad
\Sigma\frac{d\theta}{ds}=\pm\sqrt{\Theta(\theta)}
$$

şeklindedir. Karekök altları hareket boyunca negatif olamaz. İşaret, parçacığın o sırada hangi yönde gittiğini belirtir ve bir dönüş noktasında değişebilir. $\sin\theta=0$ için açısal koordinat tekildir; eksen geçişi bu ifadeden doğrudan bölme yapılarak değerlendirilmez [1, 2].

Diğer iki denklem de $P$ ve aynı sabitlerle yazılır:

$$
\Sigma\frac{d\varphi}{ds}=\frac{L_z}{\sin^2\theta}-aE+\frac{aP}{\Delta},\qquad
\Sigma\frac{dt}{ds}=a(L_z-aE\sin^2\theta)+\frac{(r^2+a^2)P}{\Delta}.
$$

$\Delta$ paydasının ufuktaki davranışı, kullanılan koordinatların sınırıyla birlikte değerlendirilmelidir; buradan tek başına fiziksel bir ıraksama çıkarılmaz.

## Bir formül nereden geliyor?

Hamiltonyen $H=\tfrac12g^{\mu\nu}p_\mu p_\nu=-\mu^2/2$ ve Hamilton–Jacobi eylem fonksiyonu

$$
S=-Et+L_z\varphi+S_r(r)+S_\theta(\theta)+\frac12\mu^2s
$$

olsun. $p_\mu=\partial_\mu S$ ile $g^{\mu\nu}\partial_\mu S\partial_\nu S=-\mu^2$ denklemine koyduğumuzda, $\Sigma$ ile çarpılmış ifade yalnız $r$'ye ve yalnız $\theta$'ya bağlı iki parçaya ayrılır. Birinin değişmesi diğerine bağlı olamayacağından her parça bir sabite eşitlenir. Bu ayrılma sabiti uygun terimler düzenlenince $\mathcal Q$ biçiminde yazılır. Böylece yukarıdaki $R$ ve $\Theta$ ortaya çıkar; sabit gökten düşmüş yeni bir kuvvet değildir.

## Dönüş noktası ve örnek

$R(r_*)=0$ olan uygun bir $r_*$ radyal hızın sıfırlandığı olası dönüş noktasıdır. Fakat her kök fiziksel yörünge değildir: $R\geq0$, $\Theta\geq0$, geleceğe yönelme ve seçilen bölgenin koşulları birlikte incelenir. Basit kökte parçacık yön değiştirebilir; çift kök kritik bir yörüngeye işaret edebilir. Sabit yarıçaplı **küresel yörünge** için $R(r_0)=R'(r_0)=0$ aranır; açısal hareket yine devam edebilir. Dairesel ekvatoryal yörüngede ayrıca $\theta=\pi/2$ sabittir [1].

Örneğin başlangıçta $\theta=\pi/2$, $p_\theta=0$ ve $\mathcal Q=0$ ise denklem bu simetri düzleminde kalmaya uygundur. $a=0$ alındığında Kerr Schwarzschild'e döner. Bu limitte ve ekvator düzleminde $R/r^4=E^2-(1-2M/r)(\mu^2+L_z^2/r^2)$ elde edilir; bu, önceki bölümdeki radyal denkleme geri dönüşümüzdür.

## Mino zamanı ne işe yarar?

$ds=\Sigma\,d\lambda$ ile yeni bir parametre tanımlayalım. $\lambda$ **Mino zamanı** diye anılır; bir saatin ölçtüğü öz zaman olması gerekmez. Artık $(dr/d\lambda)^2=R$ ve $(d\theta/d\lambda)^2=\Theta$ olur: iki hareket denklemi birbirinden açıkça ayrılır. Bağlı hareketlerde radyal ve kutupsal salınımlar bu parametrede ayrı periyotlarla incelenebilir. Bu periyotlar, koordinat zamanı $t$ ile ölçülen frekanslara dönüştürülürken $dt/d\lambda$ da hesaba katılmalıdır [2].

![Olası bir radyal fonksiyonun pozitif bölgesi ve dönüş noktaları.](/illustrations/kerr-radyal.svg)

Şekilde $M=1$, $a=0{,}5$, $E=0{,}96$, $L_z=3{,}5$, $\mathcal Q=2$ ve $\mu=1$ için $R(r)/r^4$ çizilmiştir. $r>0$ olduğundan $r^4$ ile bölmek kökleri ve işareti değiştirmez; yatay eksenle kesişimlerin hangi bölgede ve hangi parçacık için fiziksel olduğunu belirlemek yine ayrı koşullar gerektirir. Bazı integraller uygun değişkenlerle eliptik integrallere indirgenebilir; frekanslar ve rezonanslar, örneğin kara delik çevresindeki bağlı yörüngelerin uzun süreli evriminde kullanılır [2].

He ve Li’nin [2024 ön baskısında](https://arxiv.org/abs/2407.11178), belirli gizli simetrilere sahip geometriler için null geodezikler ve foton bölgeleri araştırılıyor. Bu, Kerr’deki sorunun başka metriklerde yeniden nasıl sorulabildiğine bir örnek; her metrikte aynı sabitin bulunduğunu söylemez.

## Kaynakça

1. S. Chandrasekhar, *The Mathematical Theory of Black Holes*, Oxford University Press (1983), Kerr geodezikleri; açık başlangıç için Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019).
2. Steve Drasco ve Scott A. Hughes, [“Rotating black hole orbit functionals in the frequency domain”](https://arxiv.org/abs/astro-ph/0308479): Mino parametresi ve bağlı yörünge frekansları.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [E.03 — Kerr uzayzamanının geometrisi](/library/e/e-03-kerr-uzayzamaninin-geometrisi/)
- [D.04 — Genel görelilikte hareket ve gözlemciler](/library/d/d-04-genel-gorelilikte-hareket-ve-gozlemciler/)
- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)

<a href="/downloads/topic/e-04.md" download="topic-e-04.md">Markdown olarak indir (.md)</a>
