---
title: "Ringdown ve kılsızlık testleri"
description: "Sönümlü titreşim modları, parametre kestirimi ve gözlemsel no-hair testlerinin varsayımları."
contentType: topic
status: ready
topicId: "M.04"
groupCode: "M"
prerequisites: ["J.05", "M.03"]
prerequisiteReview: mapped
relatedTopics: ["J.05", "M.03"]
scope: |
  Sönümlü titreşim modları, parametre kestirimi ve gözlemsel no-hair testlerinin varsayımları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="M.04" data-record-type="topic"></div>

## Birleşmenin ardından neyi dinliyoruz?

İki kara delik birleştiğinde ortaya çıkan cisim başlangıçta son durumda değildir. Çevresindeki geometri dalgalanır; enerji kütleçekim dalgalarıyla uzaklaşırken bu bozulmalar sönümlenir. Bu son evreye **ringdown**, yani sönümlü çınlama denir. Bir çana vurulduğunda farklı seslerin zamanla sönmesine benzer; ancak benzetmenin sınırını unutmayalım: Burada titreşen katı bir yüzey değil, uzayzamanın ve alanların pertürbasyonlarıdır.

Kara deliklerin bu tür titreşimlerini anlamak uzun bir tarihin ürünüdür. Regge ve Wheeler 1957'de Schwarzschild geometrisinin küçük bozulmalarını inceledi; Vishveshwara 1970'te bu geometrinin saçılmaya verdiği sönümlü yanıtı hesapladı [1, 2]. Daha sonra dönmekte olan Kerr kara deliklerinin pertürbasyon denklemleri ve bunların modları araştırıldı. 2015'te GW150914'ün kaydı, bu hesapları bir birleşme sinyalinin son bölümüyle karşılaştırma olanağı sağladı [3].

## Bir modu nasıl tarif ederiz?

Basit bir sönümlü sinüzoidi $t\geq t_0$ için şöyle yazalım:

$$
h(t)=A e^{-(t-t_0)/\tau}\cos\!\left[2\pi f(t-t_0)+\phi\right].
$$

$h$ gerinim katkısı, $A$ başlangıç genliği, $f$ frekans, $\tau$ sönüm süresi ve $\phi$ fazdır. Bir $\tau$ süresi sonra genlik $1/e$ katına iner. Örneğin $f=200\,\mathrm{Hz}$ ve $\tau=0.01\,\mathrm s$ seçersek sönüm süresince yaklaşık iki salınım olur. Bunlar gözlemsel bir kara delik ölçümü değil, hesabın ne anlattığını gösteren örnek sayılardır.

Gerçek sinyal genel olarak birden çok **kuazinormal modun** katkısını içerir. Modlar açısal yapı ve üst ton etiketleriyle ayrılır; her modun kendine özgü frekansı ve sönüm süresi vardır. Bir modun frekansı ile sönümünü belirleyen arka plan, başlangıç genliğini belirleyen birleşme koşullarıyla aynı şey değildir. Dönme, bakış yönü, dedektör yanıtı ve modların birbirine karışması gözlenen sinyali etkiler [1].

## “Kılsızlık” neyi söyler?

Genel göreliliğin uygun varsayımları altında, kararlı, yalıtılmış ve elektrik yükü astrofiziksel olarak ihmal edilen bir kara deliğin dış geometrisi Kerr ailesindeki kütle $M$ ve açısal momentum $J$ ile belirlenir. Boyutsuz spin $\chi=cJ/(GM^2)$ olarak tanımlanır. Bu, kara deliğin çevresinde madde bulunamayacağı veya oluşum geçmişinin gözlenebilir sinyalin genliklerini etkilemeyeceği demek değildir. Teoremlerin durağanlık, uygun madde ve sınır koşulları gibi varsayımları vardır.

Kerr modelinde mod frekans ve sönüm süreleri aynı $M$ ve $\chi$ ile hesaplanır. Yeterli hassasiyette iki veya daha fazla bağımsız modu tanıyabilirsek, her birinin tercih ettiği parametrelerin aynı Kerr çözümüyle uyumlu olup olmadığını sınayabiliriz. Bu fikre **kara delik spektroskopisi** denir. Tek bir sönümlü salınıma uyum bulmak, bütün modların bağımsız olarak ölçüldüğünü veya teoremin tüm olası alternatifler için kanıtlandığını göstermez.

## GW150914: verinin izin verdiği ve tartışılan şey

Dedektörlerin gözlediği veri, birleşmenin tamamını içeren gürültülü bir zaman serisidir. Ringdown analizi için başlangıç zamanı seçilir; verinin ilgili kısmı dedektör yanıtı ve gürültü modeliyle birlikte mod şablonlarıyla karşılaştırılır. 2019'da yapılan bir çalışma GW150914'te temel mod ve ilk üst tona ilişkin kanıt bildirdi ve Kerr ile uyumu değerlendirdi [4].

Daha sonraki bağımsız analizler üst tonun kanıt gücünün başlangıç zamanına, gürültünün tahminine ve analiz seçimlerine duyarlı olduğunu gösterdi [5]. Bu nedenle üst tonu tartışmasız, her yöntemle aynı güven düzeyinde ölçülmüş bir sonuç gibi sunmuyoruz. Güvenilir sonuç, gözlemin genel görelilikle uyumlu olması ve ek modları ayırmanın hâlâ zor bir ölçüm problemidir.

## Hangi sonuç hangi varsayıma bağlı?

| Soru | Gözlemden gelen | Yorum için gereken |
| --- | --- | --- |
| Sinyal var mı? | Kalibre edilmiş iki dedektör verisi | Gürültü ve arka plan değerlendirmesi |
| Frekans ve sönüm nedir? | Sinyalin seçilen zaman aralığı | Mod sayısı, başlangıç zamanı, dedektör yanıtı |
| Kerr ile uyumlu mu? | Parametrelerin belirsizlik dağılımı | Kerr modları, mod kimliği ve karşılaştırma modeli |

Pulsarlar ve interferometreler aynı kütleçekim kuramına bakar; burada odak, birleşme sonrası birkaç salınımın taşıdığı bilgidir. EHT gölgesi ise ışık yayan çevredeki maddeyi ve ışığın izlediği yolları kullanır. Bu iki gözlem aynı fiziksel sonucu doğrudan ölçmez; farklı sistemlerde kütle ve dönmeye ilişkin modelleri tamamlayıcı biçimde sınar.

## Kaynakça

1. E. Berti, V. Cardoso ve A. O. Starinets, [“Quasinormal modes of black holes and black branes”](https://arxiv.org/abs/0905.2975), *Classical and Quantum Gravity* **26** (2009).
2. C. V. Vishveshwara, [“Scattering of Gravitational Radiation by a Schwarzschild Black-hole”](https://doi.org/10.1038/227936a0), *Nature* **227** (1970).
3. LIGO Scientific Collaboration ve Virgo Collaboration, [“Observation of Gravitational Waves from a Binary Black Hole Merger”](https://arxiv.org/abs/1602.03837), *Physical Review Letters* **116** (2016).
4. M. Isi ve diğerleri, [“Testing the no-hair theorem with GW150914”](https://arxiv.org/abs/1905.00869), *Physical Review Letters* **123** (2019).
5. R. Cotesta ve diğerleri, [“Analysis of Ringdown Overtones in GW150914”](https://arxiv.org/abs/2201.00822) (2022).

<a href="/downloads/topic/m-04.md" download="topic-m-04.md">Markdown olarak indir (.md)</a>
