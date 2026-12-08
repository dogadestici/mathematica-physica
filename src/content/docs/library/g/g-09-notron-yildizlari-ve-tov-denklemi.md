---
title: "Nötron yıldızları ve TOV denklemi"
description: "Mükemmel akışkan, statik küresel simetri, Tolman–Oppenheimer–Volkoff denklemi, durum denklemi ve kütle-yarıçap ilişkisi."
contentType: topic
status: ready
topicId: "G.09"
groupCode: "G"
prerequisites: ["G.01", "G.02", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["G.01", "G.02", "D.03"]
scope: |
  Mükemmel akışkan, statik küresel simetri, Tolman–Oppenheimer–Volkoff denklemi, durum denklemi ve kütle-yarıçap ilişkisi.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="G.09" data-record-type="topic"></div>

## Bir yıldızın ağırlığını kim taşır?

Bir yıldızın dış katmanları iç katmanlara yük uygular; içerideki basınç bu yükü dengeleyebilirse yıldız statik kalabilir. Newton mekaniğinde bu denge basınç gradyanıyla kütleçekim arasındadır. Nötron yıldızlarında ise basıncın kendisi de enerji-momentumun bir parçasıdır ve geometriye katkıda bulunur.

1939'da Tolman statik küresel çözümleri inceledi. Aynı yıl Oppenheimer ve Volkoff, soğuk ideal nötron gazı varsayımıyla yoğun yıldızların dengesini hesapladı [1]. O dönemdeki ideal gaz modeli, bugün nükleer etkileşimlerin de önemli olduğunu bildiğimiz gerçek nötron yıldızı maddesiyle özdeş değildir; çıkan kütle sınırı seçilen durum denklemine bağlıdır.

## Varsayımlar ve kütle fonksiyonu

$G=c=1$ kullanalım. Yıldız statik, küresel simetrili ve basıncı izotropik ideal akışkandan oluşsun. $r$ alan yarıçapı, $\epsilon(r)$ toplam enerji yoğunluğu, $p(r)$ basınç ve $m(r)$ içte kalan geometrik kütle fonksiyonu olsun. Metrik

$$ds^2=-e^{2\Phi(r)}dt^2+\left(1-\frac{2m(r)}r\right)^{-1}dr^2+r^2d\Omega^2.$$

Einstein denklemlerinden $m'(r)=4\pi r^2\epsilon(r)$ ve

$$\Phi'(r)=\frac{m(r)+4\pi r^3p(r)}{r[r-2m(r)]}$$

çıkar. Enerji-momentum korunumu $\nabla_aT^{ab}=0$ ise $p'=-(\epsilon+p)\Phi'$ verir. İkisini birleştirince **Tolman–Oppenheimer–Volkoff denklemi** bulunur:

$$\frac{dp}{dr}=-\frac{[\epsilon(r)+p(r)][m(r)+4\pi r^3p(r)]}{r[r-2m(r)]}.$$

Terimlerdeki basınç katkıları göreli düzeltmelerdir; tek başlarına “basınç yalnızca içeri çeker” gibi yorumlanmamalıdır. Basınç gradyanı dengeyi sağlar ve aynı basınç enerji-momentumun parçasıdır.

![Yıldızdaki basınç gradyanı ve kütleçekimin şematik dengesi](/diagrams/tov-denge.svg)

## Newton limitini kontrol edelim

$p\ll\epsilon$ ve $2m/r\ll1$ iken, ayrıca $4\pi r^3p\ll m$ olduğu bölgede denklem yaklaşık $p'\simeq-\epsilon m/r^2$ olur. Kütle yoğunluğu $\rho=\epsilon/c^2$ cinsinden sıradan birimlere döndüğümüzde $dp/dr\simeq-Gm\rho/r^2$ elde edilir. Merkezde $m(0)=0$ alınır; düzgün yoğunluk için $m(r)\sim4\pi\epsilon_c r^3/3$ ve görünürdeki $r=0$ tekilliği düzenli limitte gider.

## Bir yıldız modeli nasıl hesaplanır?

Önce bir **durum denklemi**, örneğin $p=p(\epsilon)$ seçilir. Merkez basıncı $p_c$ verilerek iki denklem dışarı doğru çözülür. Basıncın ilk kez sıfırlandığı yer yüzey yarıçapı $R$, $m(R)$ ise uygun Schwarzschild dış bölgesindeki kütle parametresidir. Farklı $p_c$ değerleri bir kütle–yarıçap eğrisi oluşturur. Maksimum kütle ve kararlılık, durum denklemi ve pertürbasyon varsayımlarıyla incelenir; salt denklem yazmak bunları belirlemez.

## Kaynakça

1. J. R. Oppenheimer ve G. M. Volkoff, [“On Massive Neutron Cores”](https://doi.org/10.1103/PhysRev.55.374), *Physical Review* **55** (1939).
2. J. M. Lattimer ve M. Prakash, [“The Physics of Neutron Stars”](https://arxiv.org/abs/astro-ph/0405262), *Science* **304** (2004).

<a href="/downloads/topic/g-09.md" download="topic-g-09.md">Markdown olarak indir (.md)</a>
