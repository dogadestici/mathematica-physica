---
title: "Kütleçekimsel merceklenme"
description: "Zayıf ve kuvvetli merceklenme, mercek denklemi, Einstein halkası ve kozmoloji ile kara delik uygulamaları."
contentType: topic
status: ready
topicId: "M.09"
groupCode: "M"
prerequisites: ["M.01", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["M.01", "C.04"]
scope: |
  Zayıf ve kuvvetli merceklenme, mercek denklemi, Einstein halkası ve kozmoloji ile kara delik uygulamaları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="M.09" data-record-type="topic"></div>

## Göremediğimiz kütleyi ışığın yolundan bulmak

Uzak bir galaksinin ışığı bize gelirken başka bir galaksi kümesinin yanından geçsin. Genel görelilikte kütle ve enerji uzayzamanın geometrisini etkiler; ışık da bu geometride yol alır. Sonuçta arka plandaki kaynak, gökyüzünde tek ve gerçek konumunda görünmek yerine büyümüş, uzamış ya da birden fazla görüntüye ayrılmış olabilir. Buna **kütleçekimsel merceklenme** denir.

Einstein 1915'te ışığın Güneş yakınında bükülmesini hesapladı; 1919 tutulması bu etkiyi sınamanın tarihsel örneği oldu. 1936'da Einstein neredeyse tam hizalanmış bir yıldızın oluşturabileceği halka benzeri görüntüyü ele aldı. Fritz Zwicky ertesi yıl galaksilerin daha güçlü ve gözlenebilir mercekler olabileceğine dikkat çekti. 1979'da Walsh, Carswell ve Weymann aynı kuasarın iki merceklenmiş görüntüsü olarak yorumlanan bir çift keşfetti [1, 2]. Hikâye, neredeyse imkânsız sanılan bir hizalanmadan evreni ölçmek için kullanılan bir araca uzandı.

![Bir kaynaktan gelen ışığın mercek çevresindeki iki yolu](/diagrams/mercekleme-sema.svg)

## İnce mercek denklemi

Kaynağın mercek yokken görüleceği açısal konum $\beta$, gözlenen görüntü konumu $\theta$ olsun. Mercek gözlemciden $D_l$, kaynak $D_s$ uzaklıkta; mercek ile kaynak arasındaki açısal çap uzaklığı $D_{ls}$ olsun. Bunlar genişleyen evrende genel olarak $D_s-D_l$ diye çıkarılmaz. Küçük açılar ve ince mercek yaklaşımında

$$
\beta=\theta-\frac{D_{ls}}{D_s}\hat\alpha(\theta).
$$

$\hat\alpha$ mercekteki fiziksel sapma açısıdır. Noktasal kütle için zayıf alanda $\hat\alpha\simeq4GM/(c^2b)$ ve en yakın geçiş uzaklığı yaklaşık $b=D_l\theta$ olur. İfadeyi yerine koyarsak

$$
\beta=\theta-\frac{\theta_E^2}{\theta},\qquad \theta_E=\sqrt{\frac{4GM}{c^2}\frac{D_{ls}}{D_lD_s}}.
$$

$\theta_E$ **Einstein açısı**dır. Kaynak, mercek ve gözlemci tam hizalanırsa $\beta=0$ için simetri nedeniyle yarıçapı $\theta_E$ olan ideal halka oluşur. Gerçek galaksiler noktasal ve tam simetrik değildir; ışık dağılımı, başka kütleler ve teleskop çözünürlüğü görüntüyü değiştirir.

## Güçlü, zayıf ve mikro merceklenme

**Güçlü merceklenmede** yaylar, birden fazla görüntü veya halka benzeri yapılar ayırt edilebilir. Birden fazla yoldan gelen değişken bir kuasarın ışığı farklı zamanlarda ulaşabilir; bu zaman gecikmeleri, mercek kütle modeliyle birlikte kozmolojik uzaklıklara duyarlıdır. Kaynak değişkenliğinin kendisi ile yollar arasındaki gecikme ayrılmalıdır [1].

**Zayıf merceklenmede** tek bir galaksinin doğal biçimini bilmeyiz. Çok sayıda arka plan galaksisinin şekilleri istatistiksel olarak karşılaştırılarak küçük ortak deformasyon çıkarılır. Galaksilerin kendi yönelim korelasyonları, atmosfer ve teleskopun görüntüyü bozması, kırmızıya kayma belirsizlikleri mutlaka modellenir. Bir galaksinin uzamış görünmesi tek başına zayıf mercek ölçümü değildir.

**Mikromerceklemede** görüntüler çoğu zaman ayrı çözülemez; kaynak parlaklığının zamanla değişimi ölçülür. Bir yıldızın veya gezegenli sistemin yakın hizalanması bu geçici parlamayı oluşturabilir. Parlaklık eğrisinden mercek özellikleri çıkarılırken kütle, hız ve uzaklık arasında dejenerasyonlar bulunabilir.

## Karanlık madde ve diğer kara delik gözlemleri

Çarpışan galaksi kümelerinde sıcak gaz X-ışınlarında, toplam kütlenin merceklenmeyle çıkarılan dağılımı ise arka plan kaynaklarının bozulmasıyla araştırılır. Bu haritalar aynı ölçüm değildir ve her birinin kendi belirsizliği vardır. EHT'deki kara delik gölgesi de ışık bükülmesine dayanır; fakat ufuk yakınındaki güçlü alan ve plazma yayılımı, burada türettiğimiz ince ve zayıf alan merceği denkleminden daha kapsamlı bir hesap gerektirir.

## Kaynakça

1. C. S. Kochanek, [“The Saas Fee Lectures on Strong Gravitational Lensing”](https://arxiv.org/abs/astro-ph/0407232), ders notları (2004).
2. D. Walsh, R. F. Carswell ve R. J. Weymann, [“0957 + 561 A, B: twin quasistellar objects or gravitational lens?”](https://doi.org/10.1038/279381a0), *Nature* **279** (1979).
3. R. Narayan ve M. Bartelmann, [“Lectures on Gravitational Lensing”](https://arxiv.org/abs/astro-ph/9606001) (1996).

<a href="/downloads/topic/m-09.md" download="topic-m-09.md">Markdown olarak indir (.md)</a>
