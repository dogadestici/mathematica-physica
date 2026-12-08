---
title: "2020 Nobel: Penrose ve tekillik teoremleri"
description: "Penrose’un genel görelilikte kara delik oluşumuna ilişkin matematiksel sonuçları."
contentType: topic
status: ready
topicId: "O.04"
groupCode: "O"
prerequisites: ["D.07", "D.08"]
prerequisiteReview: mapped
relatedTopics: ["D.07", "D.08"]
scope: |
  Penrose’un genel görelilikte kara delik oluşumuna ilişkin matematiksel sonuçları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="O.04" data-record-type="topic"></div>

## Tekillik yalnızca kusursuz simetrinin sonucu mu?

Schwarzschild çözümünde ortaya çıkan tekillik, küresel simetri gibi son derece düzenli varsayımlara dayanıyordu. Gerçek bir yıldız tam küresel değildir; dönme ve küçük düzensizlikler çökmeyi başka yöne çevirebilir mi? 1960'larda kütleçekimsel çöküşün kaçınılmaz sonuçları tartışılırken bu soru merkeziydi.

Roger Penrose 1965'te küresel simetri gerektirmeyen bir tekillik teoremi yayımladı [1]. Anahtar fikir **yakalanmış yüzey**di. Bu çalışma, uygun geometrik ve enerji koşulları altında çöküşün yol açtığı ciddi bir sınırın yalnızca kusursuz simetriye bağlı olmadığını gösterdi. 2020 Fizik Nobel Ödülü'nün yarısı Penrose'a kara delik oluşumunun genel göreliliğin sağlam bir öngörüsü olduğunu göstermeye ilişkin katkısı için verildi [2]. Ödülün diğer yarısı galaksi merkezi gözlemleri nedeniyle Reinhard Genzel ve Andrea Ghez arasında paylaştırıldı.

## Işık demetleri neden önemli?

Kapalı, uzaysal iki boyutlu bir yüzeyden geleceğe yönelmiş iki ışık demeti düşünelim: biri “dışarı”, diğeri “içeri” yönlüdür. Olağan zayıf alan sezgisinde dışa giden demetin kesiti büyür. Bir **geleceğe yakalanmış yüzeyde**, uygun tanımla her iki demetin de başlangıçtaki genişlemesi negatiftir. Genişleme $\theta$, komşu ışık ışınlarından oluşan küçük kesitin nasıl değiştiğini ölçer; bu, tek bir ışının yönünü anlatan bir açı değildir.

Burulmasız null geodezik demet için, uygun afin parametre $\lambda$ ile Raychaudhuri denklemi

$$
\frac{d\theta}{d\lambda}=-\frac12\theta^2-\sigma_{ab}\sigma^{ab}-R_{ab}k^ak^b
$$

biçimindedir. $k^a$ null teğet, $\sigma_{ab}$ kayma ve $R_{ab}$ Ricci tensörüdür. Null yakınsama koşulu $R_{ab}k^ak^b\geq0$ ve kayma karesinin negatif olmaması altında $d\theta/d\lambda\leq-\theta^2/2$ elde edilir. Başlangıçta $\theta<0$ ise denklem, uygun koşullarda demetin sonlu afin parametrede odaklanacağını gösterir. Odaklanma hesabı tek başına teoremin bütün küresel ispatı değildir; küresel nedensellik ve topoloji de gerekir.

## Teorem neyi, hangi koşullarla söyler?

Yaygın formülasyonda kapalı geleceğe yakalanmış yüzey, null yakınsama koşulu ve uygun küresel nedensellik yapısı ile kompakt olmayan Cauchy yüzeyi varsayılır. Bu koşullar altında sonuç **geleceğe null geodezik eksikliktir**: En az bir geleceğe yönelen null geodezik, afin parametresi sonlu bir değerde daha fazla uzatılamaz [1, 3]. Ayrıntılı ifadelerde düzgünlük ve tamlık varsayımları da önemlidir.

Geodezik eksikliği otomatik olarak “eğrilik her durumda sonsuza gider” veya “olay ufku kesin bulunur” demek değildir. Bir uzayzamanın uzatılabilirliği ve olay ufkunun küresel tanımı ayrı incelenir. Kozmik sansür varsayımları da teoremin kendisiyle aynı şey değildir [3]. Teorem kuantum kütleçekiminin tekillikte ne yapacağını söylemez; klasik genel görelilik modelinin belirtilen koşullardaki sınırını gösterir.

## Gözlemle ilişki

Penrose'un sonucu matematiksel ve kuramsaldır; Genzel ve Ghez'in ekipleri ise Samanyolu merkezindeki yıldız konumlarını ve hızlarını ölçtü. Bu gözlemler çok yoğun merkezi bir cisim için güçlü kanıt sağlar. Teoremle gözlem birbirini destekleyen farklı bilgi türleridir: Yörünge verisi tek başına uzayzamanın her geodeziğinin tamamlanabilirliğini ölçmez; teorem de belirli bir gökadada ölçülen kütleyi vermez.

## Kaynakça

1. R. Penrose, [“Gravitational Collapse and Space-Time Singularities”](https://doi.org/10.1103/PhysRevLett.14.57), *Physical Review Letters* **14** (1965).
2. Nobel Prize, [2020 Fizik Ödülü](https://www.nobelprize.org/prizes/physics/2020/summary/).
3. J. M. M. Senovilla ve D. Garfinkle, [“The 1965 Penrose singularity theorem”](https://arxiv.org/abs/1410.5226), *Classical and Quantum Gravity* **32** (2015).
4. K. Landsman, [“Singularities, black holes, and cosmic censorship: A tribute to Roger Penrose”](https://arxiv.org/abs/2101.02687), *Foundations of Physics* **51** (2021).

<a href="/downloads/topic/o-04.md" download="topic-o-04.md">Markdown olarak indir (.md)</a>
