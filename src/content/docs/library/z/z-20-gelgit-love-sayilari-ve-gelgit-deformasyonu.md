---
title: "Gelgit Love sayıları ve gelgit deformasyonu"
description: "Gelgit Love sayıları ve gelgit deformasyonu"
contentType: topic
status: ready
topicId: "Z.20"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Gelgit Love sayıları ve gelgit deformasyonu konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.20" data-record-type="topic"></div>

## Bir yıldız komşusunu nasıl hisseder?

Ay'ın Dünya üzerindeki kütleçekimi her noktada tam olarak aynı değildir. Dünya'nın Ay'a yakın ve uzak tarafları arasındaki bu fark gelgit oluşturur. Benzer biçimde ikili bir sistemde her yıldız, yoldaşının değişen alanı içinde şekil değiştirir. Bu deformasyon, yıldızın iç yapısına ve maddenin durum denklemine bağlıdır.

Augustus Edward Hough Love 20. yüzyıl başında elastik cisimlerin gelgit yanıtını sayılarla ifade etti. Bu fikir sonradan gezegenlere ve görece yoğun yıldızlara taşındı. 2000'lerde nötron yıldızlarının göreli gelgit yanıtının kütleçekim dalgası sinyalinde ölçülebileceği gösterildi; Binnington ve Poisson kara delikler ve yıldızlar için göreli tanımları geliştirdiler [1, 2].

![Bir yoldaşın gelgit etkisiyle cismin şeklinin değişmesi](/diagrams/gelgit-deformasyon.svg)

## Alan ile yanıt arasındaki ilişki

Dış Newton potansiyeli $\Phi_{\rm ext}$ için cismin merkezinde izsiz gelgit tensörünü $\mathcal E_{ij}=(\partial_i\partial_j\Phi_{\rm ext})^{\rm STF}$ olarak tanımlayalım. **STF**, simetrik ve izsiz kısmın alınmasıdır. Yavaş değişen, zayıf bir dış alanda indüklenen kütle dörtkutup momentini

$$
Q_{ij}=-\lambda\,\mathcal E_{ij}
$$

şeklinde yazarız. $\lambda$ boyutlu **gelgit deformabilitesi**dir; işaret, burada seçtiğimiz potansiyel ve dörtkutup konvansiyonuna bağlıdır. Bu denklem doğrusal ve adyabatik yanıt varsayar; ani veya kuvvetli bir gelgitte frekans bağımlılığı ve doğrusal olmayan terimler gerekebilir.

Dört kutuplu boyutsuz Love sayısı $k_2$, yıldızın yarıçapı $R$ ile

$$
\lambda=\frac{2}{3}\frac{k_2R^5}{G}
$$

bağıntısıyla ilişkilidir. Dolayısıyla yarıçap değişimi yanıtta beşinci kuvvetle görünür. Bu, $k_2$'nin sabit kaldığı varsayımsal karşılaştırmada önemlidir; gerçek yıldız modellerinde $k_2$ de iç yapıyla değişir.

## Boyutsuz deformabilite

Kütle $M$ ve kompaktlık $C=GM/(Rc^2)$ olsun. Boyutsuz deformabilite

$$
\Lambda=\frac{\lambda c^{10}}{G^4M^5}=\frac23k_2C^{-5}
$$

olur. Son eşitlik doğrudan $\lambda$ tanımı ve kompaktlığın yerine konmasıyla çıkar. Örnek olarak yalnızca hesabı görmek için $k_2=0.1$, $C=0.2$ seçersek $\Lambda=(2/3)(0.1)(0.2)^{-5}\simeq208$ bulunur. Bunlar bir gözlemsel ölçüm değil, boyutsuz sayıların nasıl kullanıldığını gösteren örnektir.

## Nötron yıldızı ve kara delik farkı

Nötron yıldızında $k_2$ ve $\Lambda$, kütle ve madde durum denklemine bağlıdır. İkili sistemde gelgitler yörünge enerjisini ve yayılan dalganın fazını değiştirir; bu yüzden dalga biçiminden iç yapıya ilişkin bilgi çıkarılabilir. Ancak bu çıkarım diğer parametrelerle, gürültü ve dalga biçimi modeliyle birlikte değerlendirilir.

Dört boyutlu genel görelilikte, uygun sınır koşullarıyla tanımlanan **statik dış gravitoelektrik ve gravitomanyetik Love sayıları** dönmeyen Schwarzschild kara deliği için sıfırdır [2]. Bu, ufkun hiçbir şekilde biçim değiştirmediği, hiçbir dalga soğurmadığı veya dinamik yanıt vermediği anlamına gelmez. Statik konservatif çokkutup yanıtı ile zamana bağlı ve sönümlü tepkiler farklı niceliklerdir.

## Kaynakça

1. É. É. Flanagan ve T. Hinderer, [“Constraining Neutron-Star Tidal Love Numbers with Gravitational-Wave Detectors”](https://doi.org/10.1103/PhysRevD.77.021502), *Physical Review D* **77** (2008).
2. T. Binnington ve E. Poisson, [“Relativistic theory of tidal Love numbers”](https://arxiv.org/abs/0906.1366), *Physical Review D* **80** (2009).
3. T. Hinderer, [“Tidal Love Numbers of Neutron Stars”](https://arxiv.org/abs/0711.2420), *Astrophysical Journal* **677** (2008).

<a href="/downloads/topic/z-20.md" download="topic-z-20.md">Markdown olarak indir (.md)</a>
