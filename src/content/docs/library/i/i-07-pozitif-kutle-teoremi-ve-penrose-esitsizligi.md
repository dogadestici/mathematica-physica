---
title: "Pozitif kütle teoremi ve Penrose eşitsizliği"
description: "ADM enerjisi, uygun enerji ve asimptotik koşullar; Schoen–Yau ve Witten ispat fikirleri; Riemannsal ve genel Penrose eşitsizliği arasındaki ayrım."
contentType: topic
status: ready
topicId: "I.07"
groupCode: "I"
prerequisites: ["I.03", "G.04", "D.08"]
prerequisiteReview: mapped
relatedTopics: ["I.03", "G.04", "D.08"]
scope: |
  ADM enerjisi, uygun enerji ve asimptotik koşullar; Schoen–Yau ve Witten ispat fikirleri; Riemannsal ve genel Penrose eşitsizliği arasındaki ayrım.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="I.07" data-record-type="topic"></div>

## Kütleçekim enerjisi negatifse toplam enerji ne olur?

Bir taşı yerden kaldırmak için iş yaparız; taşı serbest bıraktığımızda bu enerji geri gelir. Newton kuramında, iki kütleyi sonsuzdan bir araya getirmekle ilişkili potansiyel enerji negatiftir. Öyleyse kütleçekim yeterince kuvvetli olduğunda yalıtılmış bir sistemin **toplam enerjisi** de negatif olabilir mi?

Genel görelilikte soru beklenenden zordur. Maddenin enerjisini yerel olarak enerji-momentum tensörüyle tarif ederiz; fakat kütleçekimin toplam enerjisi için her koordinat sisteminde aynı anlamı taşıyan basit bir yerel yoğunluk yoktur. 1960'larda Arnowitt, Deser ve Misner, uygun biçimde düz uzayzamana yaklaşan yalıtılmış sistemler için sonsuzdaki davranıştan toplam enerji ve momentumu tanımladılar. Buna **ADM enerji-momentumu** diyoruz. Ardından gelen soru, bu niceliğin hangi fiziksel varsayımlar altında negatif olamayacağıydı [1].

Richard Schoen ve Shing-Tung Yau, 1979 ve 1981'de geometrik yöntemlerle pozitif kütle sonucunu ispatladılar. Edward Witten 1981'de spinörler üzerinden farklı bir ispat sundu [1–3]. Hikâye burada bitmedi. Roger Penrose, kara deliklerin oluşumunu düşünerek daha güçlü bir ilişki önerdi: Toplam kütle, ufukla ilişkili alanı barındırmaya yetecek kadar büyük olmalıydı. Bu önerinin zaman simetrik biçimi, 2000'lerde Huisken–Ilmanen ve Bray'in farklı geometrik yöntemleriyle ispatlandı [4, 5].

## Hangi uzay üzerinde konuşuyoruz?

Einstein denklemleri için bir başlangıç anı seçtiğimizi düşünelim. Bu kesitin uzaysal metriğine $h_{ij}$, uzayzamana nasıl gömüldüğünü anlatan **dış eğriliğine** $K_{ij}$ diyelim. Birlikte $(\Sigma,h,K)$ başlangıç verisini oluştururlar; bunlar keyfî seçilmez, Einstein kısıt denklemlerini sağlamaları gerekir.

**Asimptotik düzlük**, uygun bir sonsuz bölgede bu verilerin yeterli hızda düz uzay verilerine yaklaşmasıdır. Tam hız ve türev koşulları kullanılan teoremin parçasıdır. Böyle bir uçta ADM enerjisi $E_{\rm ADM}$ ve momentumu $P_i$ tanımlanabilir. Yerel enerji yoğunluğu $\rho$ ile momentum yoğunluğu $J_i$ için **baskın enerji koşulu**, uygun geometrik birimlerde $\rho\geq |J|$ koşulunu içerir. Bu yalnızca “yoğunluk pozitif” demek değildir: enerji akısının da uygun nedensellik sınırını sağlamasını ister.

$G=c=1$ birimlerinde, uygun düzgünlük, tamlık, asimptotik davranış ve enerji koşulları altında pozitif enerji teoremi

$$
E_{\rm ADM}\geq |\mathbf P_{\rm ADM}|
$$

sonucunu verir. Burada $|\mathbf P|$ asimptotik uzaysal momentumun büyüklüğüdür. Özellikle $E_{\rm ADM}\geq0$ olur. Enerji-momentumun değişmez kütlesi $m_{\rm ADM}=\sqrt{E_{\rm ADM}^2-|\mathbf P_{\rm ADM}|^2}$ olarak yazılabilir. Uygun katılık koşullarında sıfır enerji-momentum durumu Minkowski uzayzamanının başlangıç verisine karşılık gelir [2, 3].

Bu teorem, yerel kütleçekimsel bağlanma enerjisinin negatif olamayacağını söylemez; uygun varsayımlar altında **toplam** enerjinin sınırını söyler. Asimptotik düz olmayan kozmolojiler veya farklı sınır koşulları için aynı ifadeyi kontrol etmeden kullanamayız.

## İspat fikirleri: iki farklı yol

**Schoen–Yau yaklaşımı** geometrik analiz ve minimal yüzeyleri kullanır. Minimal yüzey, ortalama eğriliği sıfır olan yüzeydir; sabun filminin denge biçimi sezgisel bir örnektir. İspatın ayrıntısı bundan çok daha inceliklidir: uygun yüzeylerin varlığı, kararlılığı, eğrilik ve sınır koşulları birlikte kullanılır. Genel başlangıç verilerinin ele alınması da yalnızca düz bir üç uzayda yüzey çizmekten ibaret değildir [1, 2].

**Witten yaklaşımında** ise uygun sınır koşullarını sağlayan bir spinör alanı için eliptik bir denklem çözülür. Eğrilik özdeşliği ve enerji koşulu, sonsuzdaki enerji-momentumla ilişkili sınır integralini iç bölgedeki negatif olmayan terimlerle bağlar [3]. Spinörün varlığı, denklemin çözülebilirliği ve sınır davranışı ispatın teknik varsayımlarıdır. Bu iki paragraf ispatın kendisi değil, iki yöntemin neden farklı göründüğüne dair bir haritadır.

## Penrose'un alan sorusu

Bir kara deliğin ufuk kesitinin alanı $A$ ise $\sqrt{A/(16\pi)}$ uzunluk boyutundadır. Penrose'un fiziksel düşüncesi kabaca şöyleydi: Uygun enerji koşulları altında bir kara delik oluştuğunda ufuk alanı klasik evrimde azalmamalı, uzak gelecekteki enerji de başlangıçtaki toplam enerjiyi aşmamalıdır. Son durumda Schwarzschild gibi bir kara delikle karşılaştırma, kütle ile alan arasında bir alt sınır düşündürür. Bu, **kozmik sansür** ve son durumla ilgili varsayımlar içeren sezgisel bir argümandır; kendi başına genel bir ispat değildir.

Zaman simetrik veride $K_{ij}=0$ olur. Hamilton kısıtı, konvansiyonumuzla $R(h)=16\pi\rho$ verdiğinden $\rho\geq0$ ise uzaysal skaler eğrilik $R(h)\geq0$'dır. Bu durumda uygun marjinal ufuk kesiti bir **minimal yüzey**le ilişkilidir. Uygun üç boyutlu, asimptotik düz ve negatif olmayan skaler eğrilikli geometride, teoremin belirlediği **en dış minimal sınırın toplam alanı** $A$ için Riemannsal Penrose eşitsizliği

$$
m_{\rm ADM}\geq\sqrt{\frac{A}{16\pi}}
$$

şeklindedir [4, 5]. En dış olma ve diğer geometrik varsayımlar önemlidir; herhangi bir iç yüzeyin alanını seçip bu ifadeye yerleştirmek aynı teoremi uygulamak değildir. Huisken–Ilmanen'in ters ortalama eğrilik akışı yaklaşımı bağlı ufuk durumunda, Bray'in konformal akış yaklaşımı ise uygun genel durumda birden çok bileşenin toplam alanı için sonuç verir [4, 5].

![Penrose eşitsizliğinde kütle ve alan ilişkisi](/diagrams/kutle-alan.svg)

Şemada eğri eşitlik sınırını gösterir; teoremdeki koşulları sağlayan veriler bu sınırın altında olamaz. Eksenler yalnızca fikri göstermek içindir.

## Schwarzschild'de eşitliği görelim

Dönmeyen ve yüksüz Schwarzschild kara deliğinde $G=c=1$ iken ufuk yarıçapı $r_H=2M$'dir. Kürenin alanı

$$
A=4\pi r_H^2=4\pi(2M)^2=16\pi M^2.
$$

Dolayısıyla $M=\sqrt{A/(16\pi)}$ buluruz: eşitsizlik tam eşitliğe dönüşür. Uygun katılık ifadesi, eşitlik halinde **ufkun dışındaki** başlangıç geometrisinin Schwarzschild dış bölgesine karşılık geldiğini söyler; bunu iç bölgenin her ayrıntısı hakkında koşulsuz bir iddia gibi okumayalım [5].

Birimleri geri koymak istersek, fiziksel kütle $M_{\rm phys}$ için

$$
M_{\rm phys}\geq\frac{c^2}{G}\sqrt{\frac{A}{16\pi}}.
$$

Burada alan metre kare, $G$ Newton sabiti, $c$ ışık hızıdır. Sağ taraf kütle birimine sahiptir. Birim kontrolü, formülün fiziksel anlamını anlamanın yanında hesap hatalarını yakalamaya da yarar.

## Neyi henüz ispatlamadık?

Yukarıda verilen teorem **Riemannsal**, yani zaman simetrik durum içindir. $K_{ij}\ne0$ olan genel dinamik başlangıç verileri için karşılık gelen Penrose eşitsizliği çok daha zor bir problemdir; özel durumlarda önemli sonuçlar olmakla birlikte genel durumda çözüldüğünü söyleyemeyiz. Ayrıca yük, açısal momentum, birden çok uç veya farklı asimptotik koşullar içeren ifadelerin her biri kendi varsayımlarını gerektirir.

## Kaynakça

1. R. Schoen ve S.-T. Yau, [“On the Proof of the Positive Mass Conjecture in General Relativity”](https://doi.org/10.1007/BF01940959), *Communications in Mathematical Physics* **65** (1979), 45–76.
2. R. Schoen ve S.-T. Yau, [“Proof of the Positive Mass Theorem. II”](https://doi.org/10.1007/BF01942062), *Communications in Mathematical Physics* **79** (1981), 231–260.
3. E. Witten, [“A New Proof of the Positive Energy Theorem”](https://doi.org/10.1007/BF01208277), *Communications in Mathematical Physics* **80** (1981), 381–402.
4. G. Huisken ve T. Ilmanen, [“The Inverse Mean Curvature Flow and the Riemannian Penrose Inequality”](https://doi.org/10.4310/jdg/1090349447), *Journal of Differential Geometry* **59** (2001), 353–437.
5. H. L. Bray, [“Proof of the Riemannian Penrose Inequality Using the Positive Mass Theorem”](https://arxiv.org/abs/math/9911173), *Journal of Differential Geometry* **59** (2001), 177–267.

<a href="/downloads/topic/i-07.md" download="topic-i-07.md">Markdown olarak indir (.md)</a>
