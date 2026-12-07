---
title: "Raychaudhuri denklemi ve geodezik kongrüanslar"
description: "Açıklamalar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "D.07"
groupCode: "D"
prerequisites: ["D.04", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["C.04", "D.04"]
scope: |
  Kongrüans, genişleme, shear, vorticity, izdüşüm tensörü, timelike ve null ayrıştırma, Raychaudhuri denkleminin türetimi, Riccati benzeri yapı, odaklanma, enerji koşulları, ufuklar, tuzaklanmış yüzeyler, tekillik teoremlerinin temeli, solucan deliği boğazları.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="D.07" data-record-type="topic"></div>

## Okuma rehberi

Bir yolcunun tek başına hangi yolu izlediğini geodezik denklemi söyler. Yan yana yola çıkan yolcuların birbirine yaklaşıp yaklaşmadığını anlamak içinse bütün bir yol demetine bakmamız gerekir. **Kongrüans**, uzayzamanın bir bölgesini, her noktadan yerel olarak bir eğri geçecek biçimde dolduran böyle bir eğri ailesidir. Raychaudhuri denklemi bu ailenin genişleme hızını eğrilik ve şekil değişimiyle ilişkilendirir [1, 2].

1950’lerde kozmologların önünde zor bir soru vardı: Genel görelilik evrenin geçmişinde bir tekilliğe mi işaret ediyordu, yoksa bu sonuç yalnızca çok simetrik modellerin bir ürünü müydü? Amalkumar Raychaudhuri, birbirine yakın serbest düşen gözlemcilerin dünya çizgilerine bakarak daha genel bir yol aradı. Tek tek çözüm bulmak yerine bu çizgilerin oluşturduğu demetin genişleme, kayma ve dönmesini inceledi; [1955 makalesindeki](https://doi.org/10.1103/PhysRev.98.1123) denklem bu hareketleri eğrilikle ilişkilendirdi.

Bu denklem tek başına “evrende kesinlikle tekillik vardır” demez. Ancak uygun enerji koşulları ve başka geometrik varsayımlarla çizgilerin odaklanabileceğini gösterir. Penrose ve Hawking’in daha sonraki tekillik teoremleri açısından önemli olan da bu tür genel çıkarımlardı. Şimdi birkaç dünya çizgisinin neden birbirine yaklaşabildiğini denklemde göreceğiz.

## Birbirine yakın yolcular

Düz bir yolda yan yana yürüyen iki kişi düşünelim. Yönlerini ve aralarındaki uzaklığı değiştirmiyorlarsa oluşturdukları küçük demet ne genişler ne de daralır. Şimdi bu kişileri bir kürenin ekvatoruna yerleştirip her birine kuzeye doğru aynı şekilde yürümesini söyleyelim. Her biri kendi açısından en düz yolu izler; yine de meridyenler kutba yaklaştıkça aralarındaki mesafe küçülür. Tek tek düzgün hareket eden yolların birbirine yaklaşabilmesi konunun özüdür.

Buradaki küre örneği sezgi içindir; aşağıdaki denklemler üç uzay ve bir zaman boyutlu Lorentz geometrisinde kurulacak. Bir demetin bütün üyelerini aynı “an”da nasıl karşılaştırdığımız da önemlidir. Zamansı durumda $u$'ya dik yönler, her yolcunun o andaki yerel uzayını verir [1].

## Bir yol demetinin biçimi

Geleceğe yönelmiş birim zamansı teğet alanı $u^\mu$ olsun; $u^\mu u_\mu=-1$ ve bu bölümde $c=1$, işaret $(-,+,+,+)$ kullanıyoruz. $h_{\mu\nu}=g_{\mu\nu}+u_\mu u_\nu$, gözlemcinin anlık uzayına izdüşürür. $B_{\mu\nu}=h_\mu{}^\alpha h_\nu{}^\beta\nabla_\beta u_\alpha$ tensörünü üç parçaya ayırırız:

$$
B_{\mu\nu}=\frac13\theta h_{\mu\nu}+\sigma_{\mu\nu}+\omega_{\mu\nu}.
$$

**Genişleme** $\theta=B^\mu{}_{\mu}$ yakın gözlemcilerden oluşan küçük hacmin büyüme hızıdır: $\theta=(1/V)dV/d\tau$. $\theta<0$ ise hacim küçülür. **Kayma** $\sigma$, hacmi değiştirmeden şekli bozan simetrik izsiz parçadır; **dönme** $\omega$ ise antisimetrik parçadır. Örneğin bir dairenin elipse dönüşmesi kaymayı sezdirir; örnek tek başına tam tensör tanımı değildir.

![Daralan, genişleyen ve şekli değişen demetlerin şeması.](/illustrations/kongruans-demetleri.svg)

### Genişleme sayısını elle bulalım

Bir yolcunun çevresindeki çok küçük bir parçacık kümesinin hacmi $V(\tau)$ olsun. Hacim $V(\tau)=V_0e^{3H\tau}$ gibi değişseydi, $H$ sabitken

$$
\theta=\frac{1}{V}\frac{dV}{d\tau}=3H
$$

bulunurdu. $H>0$ ise hacim büyür; $H<0$ ise küçülür. Üç sayısı, hacmin üç uzaysal yöndeki değişimlerinin toplamından gelir. Daha genel bir durumda her yönün büyüme hızı farklı olabilir; bunların ortalamadan sapmaları kayma tensöründe bulunur. Bu örnekte yalnızca $V$'yi verdik: o nedenle tek başına demetin geodezik olup olmadığını veya hangi eğriliğe sahip olduğunu söyleyemeyiz.

## Zamansı Raychaudhuri denklemi

Torsiyonsuz Levi-Civita bağlantısında, öz zamanla parametrelenmiş geodezik bir kongrüans için $a^\mu=u^\nu\nabla_\nu u^\mu=0$ olsun. Eğrilik konvansiyonumuz $[\nabla_\mu,\nabla_\nu]v^\rho=R^\rho{}_{\sigma\mu\nu}v^\sigma$ olmak üzere

$$
\frac{d\theta}{d\tau}=-\frac13\theta^2-\sigma_{\mu\nu}\sigma^{\mu\nu}+\omega_{\mu\nu}\omega^{\mu\nu}-R_{\mu\nu}u^\mu u^\nu.
$$

Türetimin fikri şudur: $\nabla_\nu u_\mu$'nun $u$ boyunca türevi alınır, iki kovaryant türev yer değiştirilirken eğrilik terimi doğar; ardından yukarıdaki iz, simetrik izsiz ve antisimetrik parçaların izleri hesaplanır. $\sigma^2$ ve $\omega^2$ burada doğrudan tam büzülmelerdir; bazı kaynaklar bunların yarısını tanım olarak seçtiği için katsayılar farklı görünür. Geodezik olmayan kongrüansta ek olarak $\nabla_\mu a^\mu$ bulunur [1].

Dönme sıfır ve $R_{\mu\nu}u^\mu u^\nu\geq0$ olsun. Kayma karesi de negatif olmadığından $d\theta/d\tau\leq-\theta^2/3$. Başlangıçta $\theta_0<0$ ise

$$
\frac{1}{\theta(\tau)}\geq\frac{1}{\theta_0}+\frac{\tau}{3}.
$$

Bu eşitsizlik, demet düzgün kaldığı sürece geçerlidir; geodezikler yeterince uzatılabiliyorsa en geç $3/|\theta_0|$ öz zamanında odaklanma veya kongrüansın düzgün tanımının bozulması gerçekleşir. Tek başına bu yerel sonuç, uzayzamanın tekil olduğunu kanıtlamaz.

### Odaklanma hesabını adım adım okuyalım

$\theta$ negatif olduğu sürece $d(1/\theta)/d\tau=-\dot\theta/\theta^2$ olduğundan yukarıdaki eşitsizlik $d(1/\theta)/d\tau\geq1/3$ verir. Başlangıçtan $\tau$'ya kadar integral alırsak yazdığımız sonuca ulaşırız. Örneğin $\theta_0=-3$ ise, seçilen öz zaman biriminde üst sınır $3/3=1$'dir.

Bu “parçacıklar tam bir zaman biriminde mutlaka fiziksel olarak çarpışır” demek değildir. Demetin teğet alanı bir odak noktasında çok değerli hâle gelebilir; kullandığımız düzgün kongrüans betimlemesi orada sona erer. Yolcuların tek tek geodezikleri ise daha ileri devam edebilir. Bu ayrım, odaklanma ile uzayzaman tekilliğini birbirine karıştırmamamızı sağlar.

## Işığın demeti

Işıksı geodeziklerin afin teğeti $k^\mu$ ve iki boyutlu enine ekran üzerindeki büyüklükler için

$$
\frac{d\theta}{d\lambda}=-\frac12\theta^2-\sigma_{AB}\sigma^{AB}+\omega_{AB}\omega^{AB}-R_{\mu\nu}k^\mu k^\nu.
$$

Burada $\lambda$ afin parametredir; $A,B$ iki ekran yönünü gösterir. Zamansı denklemdeki $1/3$ yerine $1/2$ gelmesinin nedeni ekranın iki boyutlu olmasıdır. Bu ifade düzgün, afin parametrelenmiş null geodezik demetleri ve belirtilen optik tensör tanımları içindir.

Einstein denkleminde $k^\mu k_\mu=0$ olduğu için $R_{\mu\nu}k^\mu k^\nu=8\pi G T_{\mu\nu}k^\mu k^\nu$ ($c=1$). **Null enerji koşulu**, her null $k$ için sağdaki madde büzülmesinin negatif olmamasıdır. Dönmesiz bir ışık demetinde bu, odaklanmaya katkı verir; enerji koşulları tüm kuantum durumlarında otomatik geçerli değildir [2].

## Tuzaklanmış yüzey ve sınırlar

Kapalı uzaysı iki yüzeyden geleceğe doğru iki bağımsız dik ışık ailesi çıkar. Her ikisinin genişlemesi negatifse yüzey **geleceğe tuzaklanmıştır**. Dışarı yönelmiş diye adlandırılan ışığın bile alanı küçülüyorsa bu bir sürprizdir. Böyle yüzeyler, ek küresel varsayımlarla tekillik teoremlerinde kullanılır; yalnız yerel bir odaklanma hesabı bir olay ufkunun varlığını veya tekilliğin gözlenebilirliğini tek başına göstermez. Solucan deliği boğazlarında ışınların yeniden genişleyebilmesi için hangi enerji koşullarının ihlal edilmesi gerektiği ayrıca model ve varsayımlara bağlıdır.

Raychaudhuri denklemi kozmolojik modellerde de araştırılıyor. Madhukrishna ve Subenoy Chakraborty’nin [2024 ön baskısı](https://arxiv.org/abs/2402.17800), farklı kütleçekim kuramlarında genişleme ve kozmik evrimle ilgili soruları ele alıyor. Kullanılan enerji koşulları değiştirildiğinde odaklanma sonucunun da ayrıca değerlendirilmesi gerekir.

## Kaynakça

1. Sean Carroll, [*Lecture Notes on General Relativity*, geodezik kongrüanslar](https://arxiv.org/abs/gr-qc/9712019): eğrilik ve Raychaudhuri denklemi.
2. José M. M. Senovilla ve David Garfinkle, [“The 1965 Penrose singularity theorem”](https://arxiv.org/abs/1410.5226): odaklanma, tuzaklanmış yüzeyler ve teoremin kapsamı.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.04 — Genel görelilikte hareket ve gözlemciler](/library/d/d-04-genel-gorelilikte-hareket-ve-gozlemciler/)
- [C.04 — Bağlantılar, paralel taşıma ve geodezikler](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/)

<a href="/downloads/topic/d-07.md" download="topic-d-07.md">Markdown olarak indir (.md)</a>
