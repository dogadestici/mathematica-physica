---
title: "Kozmolojik pertürbasyon teorisi ve ayar-bağımsız değişkenler"
description: "Kozmolojik pertürbasyon teorisi ve ayar-bağımsız değişkenler"
contentType: topic
status: ready
topicId: "Z.29"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kozmolojik pertürbasyon teorisi ve ayar-bağımsız değişkenler konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.29" data-record-type="topic"></div>

## Homojen bir evrende galaksiler nasıl oluşur?

Kozmolojinin en basit modellerinde evren büyük ölçeklerde homojen ve izotropiktir. Fakat çevremize bakınca galaksiler, boşluklar ve kümeler görürüz. Bu iki resmi uzlaştırmanın ilk adımı, düzgün bir arka planın üzerine küçük farklılıklar eklemektir. **Kozmolojik pertürbasyon teorisi** bu küçük farklılıkların nasıl evrildiğini inceler.

Burada bir sorunla karşılaşırız: Arka planla gerçek evrende “aynı nokta” ve “aynı zaman” ne demektir? 1980'de James Bardeen, koordinat seçimine bağlı görünen değişimleri fiziksel pertürbasyonlardan ayırmak için sistematik ayar-bağımsız değişkenler geliştirdi [1]. Bu, küçük bir yoğunluk farkının gerçekten fiziksel olup olmadığını anlamak için önemlidir.

## Arka plan ve küçük sapma

Düz uzaysal kesitli FLRW metriğini konformal zaman $\eta$ ile

$$
d\bar s^2=a(\eta)^2[-d\eta^2+\delta_{ij}dx^i dx^j]
$$

şeklinde yazalım. $a$ ölçek faktörü ve $d\eta=dt/a$'dır. Bir büyüklük $X=\bar X(\eta)+\delta X(\eta,\mathbf x)$ olarak ayrılır; çizgi üzerindeki $\bar X$ homojen arka planı gösterir. Birinci mertebe teoride pertürbasyonların çarpımları ihmal edilir.

Metrik pertürbasyonları, uzaysal dönmelere göre **skaler**, **vektör** ve **tensör** parçalara ayrılır. Doğrusal mertebede ve izotropik arka planda bu sektörler bağımsız evrimleşir. İkinci mertebede birbirlerini kaynaklayabilirler; bu ayrımı tam doğrusal olmayan çözümün özelliği gibi okumamalıyız.

## Ayar problemi: aynı olay, farklı etiket

Yoğunluğun arka planı zamanla değişiyorsa, zamanı küçük miktar farklı etiketlemek “arka plan” ile “pertürbasyon” arasındaki ayrımı değiştirir. $\widetilde\eta=\eta+T$ konvansiyonuyla bir skaler yoğunluğun birinci mertebe değişimi

$$
\widetilde{\delta\rho}=\delta\rho-\bar\rho' T
$$

olur. Üs değil, kesme işareti $\eta$'ya göre türevdir. Örneğin $\delta\rho=\bar\rho'T$ görünen bir değişim, bu koşullar altında farklı zaman kesitleriyle ilişkilendirilebilir. Bu, bütün yoğunluk pertürbasyonlarının sahte olduğu anlamına gelmez: Fiziksel farkı tanımlamak için metrik ve madde değişkenlerini birlikte ele alırız [1, 2].

## Newton ayarında potansiyeller

Skaler pertürbasyonlarda, uygun Newton ayarı seçilirse

$$
ds^2=a^2\left[-(1+2\Psi)d\eta^2+(1-2\Phi)\delta_{ij}dx^idx^j\right].
$$

$\Psi$ ve $\Phi$ bu ayarda Bardeen potansiyellerine karşılık gelir. Doğrusal Einstein denklemlerinde skaler anizotropik gerilme ihmal edilebilir ve genel görelilik geçerliyse $\Phi=\Psi$ elde edilir. Bu eşitlik her madde modeli, her modifiye kütleçekim kuramı veya her mertebe için otomatik değildir.

Başka bir yararlı değişken, belirli bir işaret konvansiyonunda, düzgün yoğunluk kesitlerindeki eğrilik pertürbasyonu

$$
\zeta=-\Phi-\mathcal H\frac{\delta\rho}{\bar\rho'},\qquad \mathcal H=\frac{a'}a
$$

olarak tanımlanabilir. Buradaki $\Phi$ Newton ayarındaki uzaysal potansiyeldir. Yoğunluk tanımında ve metrik işaretlerinde farklı konvansiyonlar formülün görünümünü değiştirebilir. Adyabatik pertürbasyonlarda, yeterince büyük ölçeklerde ve uygun varsayımlar altında $\zeta$ yaklaşık korunur; entropi pertürbasyonu veya büyük gradyanlar varsa sonuç değişebilir [2].

## Ayar dönüşümünü bir yoğunlukla sınayalım

Bir skaler miktarın arka planı $\bar\rho(\eta)$ ve pertürbasyonu $\delta\rho$ olsun. $\eta$ konformal zamandır. $\tilde\eta=\eta+T$ kuralıyla aynı olayı yeniden etiketleyince, birinci mertebede $\widetilde{\delta\rho}=\delta\rho-\bar\rho'T$ çıkar. Benzer biçimde $\widetilde{\delta p}=\delta p-\bar p'T$. $\bar\rho'\ne0$ ise $\delta p-(\bar p'/\bar\rho')\delta\rho$ birleşiminde iki $T$ terimi birbirini götürür. Böylece adyabatik olmayan basınç pertürbasyonunun ayardan bağımsızlığını doğrudan görürüz. Ma ve Bertschinger 1995'te farklı ayarlardaki evrim denklemlerini aynı kozmolojik model için ayrıntılı karşılaştırdı [3].

## Kaynakça

1. J. M. Bardeen, [“Gauge-invariant cosmological perturbations”](https://doi.org/10.1103/PhysRevD.22.1882), *Physical Review D* **22** (1980).
2. K. A. Malik ve D. Wands, [“Cosmological perturbations”](https://arxiv.org/abs/0809.4944), *Physics Reports* **475** (2009).
3. Ma ve Bertschinger, [Cosmological Perturbation Theory in the Synchronous and Conformal Newtonian Gauges](https://arxiv.org/abs/astro-ph/9401007) (1995).

<a href="/downloads/topic/z-29.md" download="topic-z-29.md">Markdown olarak indir (.md)</a>
