---
title: "Temel madde modelleri ve durum denklemleri"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "G.02"
groupCode: "G"
prerequisites: ["G.01"]
prerequisiteReview: mapped
relatedTopics: ["G.01"]
scope: |
  Dust, perfect fluid, imperfect fluid, radyasyon, null dust, skaler ve elektromanyetik alan, kozmolojik sabit ve vakum enerjisi, equation of state, barotropik ve polytropic modeller, tensör sınıflandırması, ses hızı, fiziksel kararlılık, TOV denklemlerinin temeli.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="G.02" data-record-type="topic"></div>

## Okuma rehberi

Kütleçekim denklemi, maddenin uzayzamana nasıl etki ettiğini söyler. Fakat maddenin sıkıştırılınca nasıl cevap vereceğini tek başına söylemez. Bunu açıklamak için bir **madde modeli** ve çoğu zaman bir **durum denklemi** seçeriz. Bir yıldızı toz bulutu, ideal akışkan veya elektromanyetik alanla modellemek farklı fiziksel varsayımlardır [1, 2].

Bu bölümde $c=G=1$, imza $(-,+,+,+)$; $\varepsilon$ yerel enerji yoğunluğu, $p$ basınç ve $u^\mu u_\mu=-1$ kullanılır.

Bir yıldızın merkezindeki maddeyi laboratuvarda doğrudan bir kaba koyamıyoruz. Öyleyse böyle bir yıldızın kütlesini nasıl hesaplayabiliriz? Önce yoğunluk ile basınç arasında bir ilişki, yani bir **durum denklemi** önerir; sonra bu maddeyi dengeleyen kütleçekim denklemleriyle birlikte çözeriz.

J. Robert Oppenheimer ve George Volkoff 1939’da, soğuk nötron maddesinden oluşan idealize yıldızları genel görelilik altında inceleyerek bu soruyu ele aldı ([özgün makale](https://doi.org/10.1103/PhysRev.55.374)). Sonucun sayısal değeri seçtikleri madde modeline bağlıydı; günümüzde nötron yıldızlarının içindeki etkileşimleri daha ayrıntılı ele almak gerekir. Tarihsel ders şu: Kütleçekim denklemi tek başına bir yıldız kurmaz; maddenin nasıl davrandığını da belirtmemiz gerekir.

## Toz ve mükemmel akışkan

Basınç ve yerel enerji akısı ihmal edilen **toz** için $T^{\mu\nu}=\varepsilon u^\mu u^\nu$ olur. Bu, tek tek parçacıkların mutlaka sıfır sıcaklıklı olduğu iddiasından ziyade basınç katkısının seçilen ölçek ve problemde ihmal edildiği bir idealizasyondur. Bir tozun karşılıklı çarpışmalarla basınç ürettiği ya da farklı akımların kesiştiği bölgelerde tek dört-hızlı model yetersiz olabilir.

İzotropik basınç eklenirse mükemmel akışkan için

$$
T^{\mu\nu}=(\varepsilon+p)u^\mu u^\nu+pg^{\mu\nu}.
$$

$p=0$ ile toz modeline döneriz. **Kusurlu akışkan** denildiğinde, uygun gözlemciye göre ısı/enerji akısı veya viskoz ve anizotropik gerilmeler de hesaba katılır. Bunların evrimini belirlemek için yalnız tensör ayrıştırması yetmez; ek kurucu denklemler ve geçerlilik rejimi gerekir.

## Durum denklemi neyi kapatır?

Bir **durum denklemi**, basınç, yoğunluk, sıcaklık ve gerekirse bileşim gibi termodinamik değişkenleri ilişkilendirir. Örneğin **barotropik** modelde $p=p(\varepsilon)$ yazılır. Basit bir örnek $p=w\varepsilon$'dır; $w=0$ basınçsız toz, izotropik termal radyasyon için $w=1/3$ olur. Tek yönde akan ışık demetini aynı izotropik radyasyon modeliyle karıştırmamalıyız.

Bir **politropik** model sıkça $p=K\rho_0^\gamma$ ile verilir: $\rho_0$ durgun kütle yoğunluğu, $K$ ve $\gamma$ model parametreleridir. Burada $\rho_0$ ile toplam enerji yoğunluğu $\varepsilon$ farklı olabileceğinden, $p(\varepsilon)$ gerektiğinde ek termodinamik ilişki gerekir. Aynı simgeyi her iki yoğunluk için kullanmak, ses hızı veya yıldız yapısı hesabında yanlış sonuca götürebilir [2].

## Ses hızı: bir türevin anlamı

Basit bir tek bileşenli akışkanda, uygun adyabatik koşullar altında küçük basınç dalgalarının hızı için

$$
c_s^2=\left(\frac{\partial p}{\partial\varepsilon}\right)_{s/n}
$$

kullanılır; alt indis parçacık başına entropinin sabit tutulduğunu belirtir. $c=1$ olduğundan boyutsuzdur. $p=w\varepsilon$ ve sabit $w$ için $c_s^2=w$ çıkar. Bu basit modelde negatif türev küçük pertürbasyonların kararlılığıyla ilgili sorun işaretidir; $c_s^2>1$ ise bu varsayımlar altında ışık hızını aşan karakteristik hız demektir. Karmaşık, dağılımlı veya çok bileşenli maddelerde tek başına bu türevin bütün kararlılığı belirlemesi beklenmez.

## Işık, alan ve vakum

Tek yönde ilerleyen ideal null toz, $k^\mu k_\mu=0$ ile $T^{\mu\nu}=\mathcal E\,k^\mu k^\nu$ biçimindedir; $k\mapsto ak$ ise, $a\ne0$ için $\mathcal E\mapsto\mathcal E/a^2$ seçilerek aynı tensör korunur. Buna karşılık her yönden eşit gelen radyasyon, kendi ortalama durgun çerçevesinde $p=\varepsilon/3$ veren izotropik bir modeldir.

Gerçek skaler alan için $V(\phi)$ potansiyeliyle

$$
T_{\mu\nu}=\partial_\mu\phi\,\partial_\nu\phi
-g_{\mu\nu}\left[\frac12\partial_\alpha\phi\partial^\alpha\phi+V(\phi)\right].
$$

Alan düzgün zamansı gradyan gibi ek koşullarda akışkan benzeri yazılabilir; her skaler alan otomatik olarak bir mükemmel akışkan değildir. Elektromanyetik alan da enerji ve yönlü gerilme taşır; genel durumda basınçları her yönde eşit değildir [1].

Kozmolojik sabit sağ tarafa alınırsa $T^{(\Lambda)}_{\mu\nu}=-(\Lambda/8\pi)g_{\mu\nu}$ olarak yazılabilir. Bu, $\varepsilon_\Lambda=\Lambda/(8\pi)$ ve $p_\Lambda=-\varepsilon_\Lambda$ biçimindeki etkin vakum denklemine karşılık gelir. $\Lambda$'nın işareti enerji yoğunluğunun işaretini etkiler; bu cebirsel yeniden yazım, vakumun mikroskobik yapısını tek başına açıklamaz.

## Yıldız denklemlerine giriş

Durağan, küresel simetrik ve izotropik bir yıldızda kütle fonksiyonu $m(r)$ için $m'=4\pi r^2\varepsilon$; basınç dengesi

$$
\frac{dp}{dr}=-\frac{(\varepsilon+p)(m+4\pi r^3p)}{r(r-2m)}
$$

olur. Bu Tolman–Oppenheimer–Volkoff (TOV) denklemi, uygun bölgede $r>2m$ ve $\Lambda=0$ varsayımlarıyla verilmiştir. Tek başına çözüm için yetmez: Bir durum denklemi, merkez koşulları ve yüzey/dış geometri eşleştirmesi gerekir. Bir sonraki bölüm yönlü basınçların farklı olduğu durumda denklemin nasıl değiştiğini türetir.

Nötron yıldızlarının içindeki maddenin durum denklemi hâlâ araştırılıyor. Örneğin Zhihao Yang ve Dehua Wen’in [2024 çalışması](https://arxiv.org/abs/2409.02147), belirli anizotropi modellerini PSR J0740+6620 için kullanılan gözlemsel bilgilerle birlikte ele alıyor ve basınç varsayımının çıkarılan merkez yoğunluğunu nasıl değiştirebildiğini inceliyor. Bu sonuçlar kullanılan modellere bağlıdır; maddenin tek bir denklemle kesin olarak belirlendiği anlamına gelmez.

## Kaynakça

1. David Tong, [*General Relativity*, §4](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html): akışkanlar ve alanların enerji-momentumu.
2. David Tong, [*Cosmology*, §1](https://www.damtp.cam.ac.uk/user/tong/cosmo/cosmohtml/S1.html): durum denklemleri, toz ve radyasyon.
3. J. Robert Oppenheimer ve George M. Volkoff, [“On Massive Neutron Cores”](https://doi.org/10.1103/PhysRev.55.374), *Physical Review* 55 (1939), 374–381.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [G.01 — Enerji-momentum tensörü ve relativistik madde](/library/g/g-01-enerji-momentum-tensoru-ve-relativistik-madde/)

<a href="/downloads/topic/g-02.md" download="topic-g-02.md">Markdown olarak indir (.md)</a>
