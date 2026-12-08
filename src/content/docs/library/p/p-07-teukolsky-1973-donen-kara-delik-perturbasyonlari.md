---
title: "Teukolsky 1973: Dönen kara delik pertürbasyonları"
description: "Newman–Penrose değişkenleri, seçilen spin ağırlığı ve ayrılabilir dalga denklemi."
contentType: topic
status: ready
topicId: "P.07"
groupCode: "P"
prerequisites: ["J.03", "J.04"]
prerequisiteReview: mapped
relatedTopics: ["J.03", "J.04"]
scope: |
  Newman–Penrose değişkenleri, seçilen spin ağırlığı ve ayrılabilir dalga denklemi.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.07" data-record-type="topic"></div>

## Dönen bir kara delik sarsıldığında

Bir çana hafifçe vurduğumuzda çan belirli titreşimlerle yanıt verir. Kara delik birleşmesinden sonra kütleçekim alanının dalgalanması da bu benzetmeyi çağrıştırır. Fakat önemli bir fark var: Genel görelilikte titreşen şey, sabit uzayda duran metal bir yüzey değil, uzayzaman geometrisinin kendisidir.

1960'larda Schwarzschild kara deliğinin küçük bozulmaları için önemli denklemler bulunmuştu. Kerr kara deliği dönünce problem zorlaşır: Radyal ve açısal yönler dönme nedeniyle birbirine karışır, metrik pertürbasyonunun çok sayıda bileşeni de koordinat seçiminden etkilenir. Saul Teukolsky 1972'de ayrılabilir dalga denklemlerini duyurdu; 1973'te kütleçekimsel, elektromanyetik ve nötrino alanı pertürbasyonlarını daha ayrıntılı geliştirdi [1, 2].

Çözümün fikri her metrik bileşenini tek tek izlemek yerine, Kerr arka planına uyarlanmış null tetradla kurulan bazı eğrilik veya alan bileşenlerini kullanmaktır. Böylece belirli değişkenler için denklemler ayrıştırılır. Bu sayfada özellikle kütleçekimsel $s=-2$ seçimini yazacağız; skaler alanla ve diğer spinlerle karıştırmayacağız.

## Pertürbasyon ne demek?

Bilinen Kerr metriği $g^{(0)}_{ab}$ üzerine küçük bir değişiklik ekleyelim:

$$
g_{ab}=g^{(0)}_{ab}+\epsilon h_{ab}+O(\epsilon^2),\qquad |\epsilon|\ll1.
$$

$h_{ab}$ birinci mertebe pertürbasyondur. Einstein denklemini $\epsilon$'un birinci derecesine kadar açmak **doğrusallaştırma**dır. Burada $\epsilon$ bir sayma parametresidir; pertürbasyon büyüdükçe ihmal edilen terimler önemli olabilir. Doğrusal yaklaşım, iki benzer kütleli kara deliğin birleşmesinin her aşaması için tek başına yeterli değildir.

Newman–Penrose yaklaşımı, uzayzamanı iki gerçek null vektör $l^a,n^a$ ve bir karmaşık çift $m^a,\bar m^a$ ile betimler. Null, ilgili vektörün normunun sıfır olmasıdır; tetrad seçimi ve normalizasyonu açıkça belirtilmelidir. Weyl eğriliğinin bu tetrad üzerindeki bileşenlerinden $\psi_0$ ve $\psi_4$, uygun Kerr tetradında kütleçekimsel pertürbasyonlar için önemlidir [2, 3]. Bunlar doğrudan her koordinatta aynı sayısal değerleri veren skalerler değildir; tetrada bağlı tanımlanırlar.

## Hangi değişkeni ayırıyoruz?

Burada kaynak içermeyen Kerr bölgesinde, Kinnersley tetradı ve $(-,+,+,+)$ işaret düzeniyle spin ağırlığı $s=-2$ için standart seçimi kullanalım:

$$
\Psi=(r-ia\cos\theta)^4\,\delta\psi_4.
$$

$\delta\psi_4$ ilgili Weyl skalerinin birinci mertebe değişimidir; $i^2=-1$. Bu yeniden ölçeklenmiş değişken için durağanlık ve eksenel simetri sayesinde bir Fourier modu

$$
\Psi=e^{-i\omega t}e^{im\phi}\,{}_{{-2}}S_{\ell m}(\theta;a\omega)\,{}_{{-2}}R_{\ell m\omega}(r)
$$

biçiminde ayrılır. $m$ tam sayılı eksensel mod numarası, $\ell\geq\max(|m|,2)$ açısal mod etiketi, $\omega$ açısal frekanstır. Genel bir alan tek bir mod değil, uygun modların toplamı ve frekans integralidir. Buradaki spin ağırlığı $s=-2$, parçacığın klasik bir yörüngesindeki spin yönü değildir; tetradın açısal dönmeleri altında alan bileşeninin dönüşüm özelliğidir.

## Açısal denklem: Dönme küresel harmonikleri değiştirir

Gösterimi sadeleştirmek için $S={}_{-2}S_{\ell m}$ ve $u=\cos\theta$ diyelim. Ayrılan açısal denklem

$$
\frac{d}{du}\left[(1-u^2)\frac{dS}{du}\right]+V_\theta S=0,
$$

$$
\begin{aligned}
V_\theta={}&(a\omega u)^2+4a\omega u\\
&-\frac{(m-2u)^2}{1-u^2}-2+A_{\ell m}.
\end{aligned}
$$

şeklindedir. $A_{\ell m}=A_{-2,\ell m}(a\omega)$, kutuplarda uygun düzgünlük koşullarıyla belirlenen açısal özdeğerdir. $a\omega=0$ limitinde çözümler spin ağırlıklı küresel harmoniklerdir ve bu konvansiyonda $A_{\ell m}=\ell(\ell+1)-2$ olur. $a\omega\ne0$ olduğunda bunların yerini spin ağırlıklı sferoidal harmonikler alır [2, 4].

Bu özdeğer sıradan $\ell(\ell+1)$ ile aynı olmak zorunda değildir. Başka kaynaklar sabit terimleri farklı yere taşıyarak farklı bir ayrılma sabiti tanımlar; denklemleri karşılaştırmadan önce tanımı kontrol etmeliyiz.

## Radyal denklem: Birleştirilen parçalar

$\Delta=r^2-2Mr+a^2$ ve

$$
\begin{gathered}
K(r)=(r^2+a^2)\omega-am,\\
\Lambda=A_{\ell m}+a^2\omega^2-2am\omega
\end{gathered}
$$

tanımlarıyla, kaynak içermeyen bölgede $s=-2$ radyal denklemi

$$
\Delta^2\frac{d}{dr}\left(\Delta^{-1}\frac{dR}{dr}\right)+V_rR=0,
$$

$$
V_r=\frac{K^2+4i(r-M)K}{\Delta}-8i\omega r-\Lambda.
$$

olur [2, 4]. Buradaki $K(r)$ bir radyal kısaltmadır; Carter sayfasındaki ayrılma sabiti $K$ ile aynı nesne değildir. Denklemdeki $i$ terimleri, seçilen karmaşık dalga değişkeni ve zaman konvansiyonuyla ilgilidir; tek başlarına ölçülen genliğin “hayali” olduğu anlamına gelmez.

Bu denklemin nasıl elde edildiğini anlamak için mantık zincirini açık tutalım: Doğrusallaştırılmış alan denklemleri ve Newman–Penrose özdeşlikleri uygun tetradda birleştirilerek $\Psi$ için ayrışmış kısmi diferansiyel denklem elde edilir. Yukarıdaki $e^{-i\omega t+im\phi}S(\theta)R(r)$ yerleştirildiğinde, $r$ ve $\theta$ bağımlılıkları ayrılır; ortak ayrılma sabiti açısal ve radyal denklemleri birbirine bağlar. Bu bir türetim haritasıdır; tetrad özdeşliklerinin uzun cebirini burada yeniden üretmiyoruz.

## Ufuk ve sonsuzda ne seçilir?

Denklemi yazmak tek başına fiziksel çözümü belirlemez. Dış ufukta $r_+=M+\sqrt{M^2-a^2}$ ve dönme hızı $\Omega_H=a/(r_+^2+a^2)$ olsun. Dış bölge için bir tortoise koordinatı $dr_*/dr=(r^2+a^2)/\Delta$ ile tanımlanabilir. Ufuk yakınındaki dalga fazında $\omega-m\Omega_H$ kombinasyonu ortaya çıkar. Fiziksel saçılma probleminde ufukta uygun **içe giden** koşul; sonsuzda ise kurulmak istenen probleme göre gelen ve çıkan dalga koşulları seçilir.

**Kuazinormal kip** hesabı farklı bir sınır değer problemidir: Ufukta içe, sonsuzda dışa giden koşullar uygulanır ve izin verilen karmaşık frekanslar aranır. $e^{-i\omega t}$ konvansiyonunda $\operatorname{Im}\omega<0$ sönüme karşılık gelir. Bir modun matematiksel frekansı, gözlemde gürültü içindeki bir sinyalden çıkarılan parametreyle özdeş değildir.

![Kerr geometrisinde radyal bölgenin şematik gösterimi.](/illustrations/kerr-radyal.svg)

*Radyal sınır koşulları ufuk yakınında ve uzak bölgede ayrı ayrı belirtilir; görsel dalganın gerçek ölçekte resmi değildir.*

## Gözleme bağ ve yaklaşımın sınırı

Teukolsky formalizmi, büyük bir Kerr kara deliği çevresindeki küçük bozulmaları ve uygun kaynakların ürettiği dalgaları hesaplamada temel araçtır. Kütle oranının çok küçük olduğu ikililer ve birleşme sonrası uygun doğrusal rejim bunun örnekleridir. Gözlenen kütleçekim dalgalarını yorumlamak için ayrıca dedektör yanıtı, gürültü, kaynak parametreleri ve geçerli model aralığı gerekir. Dairesel yörünge, sıfır kütle oranı veya doğrusal rejim gibi kabuller ölçümün kendisi değildir.

Devam etmek için [Newman–Penrose formalizmi](/library/j/j-03-newmanpenrose-formalizmi-ve-spinorler/) ve [Schwarzschild ve Kerr pertürbasyonları](/library/j/j-04-schwarzschild-ve-kerr-perturbasyonlari/) sayfalarına bakın.

## Kendiniz kontrol edin

1. $a\omega=0$ ve $\ell=2$ için bu gösterimde $A_{\ell m}$ kaçtır?
2. $s=-2$ için genel Teukolsky radyal denklemindeki $-2is(r-M)K$ ve $4is\omega r$ terimlerinin yukarıdaki işaretlerini kontrol edin [2].
3. Tek bir Fourier moduyla başlangıç verisinden elde edilen genel dalga alanı arasındaki farkı açıklayın.

## Kaynakça

1. Teukolsky, “Rotating Black Holes: Separable Wave Equations for Gravitational and Electromagnetic Perturbations” (1972), [DOI](https://doi.org/10.1103/PhysRevLett.29.1114).
2. Teukolsky, “Perturbations of a Rotating Black Hole. I. Fundamental Equations for Gravitational, Electromagnetic, and Neutrino-Field Perturbations”, *Astrophysical Journal* **185**, 635–647 (1973), [özgün makale](https://blackholes.tecnico.ulisboa.pt/gritting/pdf/black_holes/Teukolsky_Perturbations-of-a-Rotating-Black-Hole-I.pdf), [DOI](https://doi.org/10.1086/152444).
3. Newman ve Penrose, “An Approach to Gravitational Radiation by a Method of Spin Coefficients” (1962), [DOI](https://doi.org/10.1063/1.1724257).
4. Berti, Cardoso ve Starinets, “Quasinormal modes of black holes and black branes” (2009), [arXiv:0905.2975](https://arxiv.org/abs/0905.2975).
5. Press ve Teukolsky, “Perturbations of a Rotating Black Hole. II. Dynamical Stability of the Kerr Metric” (1973), [DOI](https://doi.org/10.1086/152445).

<a href="/downloads/topic/p-07.md" download="topic-p-07.md">Markdown olarak indir (.md)</a>
