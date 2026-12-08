---
title: "Konformal ve Weyl kütleçekimi"
description: "Konformal ve Weyl kütleçekimi"
contentType: topic
status: ready
topicId: "Z.15"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Konformal ve Weyl kütleçekimi konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.15" data-record-type="topic"></div>

## Ölçeği değiştirmek ve geometriyi değiştirmek

Bir haritayı büyütürsek açıların değişmemesini bekleriz. Uzayzamanda bunun yerel karşılığı, metriğin pozitif bir fonksiyonla yeniden ölçeklenmesidir:

$$
g_{\mu\nu}\longmapsto \widetilde g_{\mu\nu}=\Omega(x)^2g_{\mu\nu},\qquad \Omega(x)>0.
$$

Buna **konformal** veya bağlama göre Weyl ölçeklemesi denir. Işık yönleri korunur; fakat uzunluklar ve eğrilik genel olarak değişir. Hermann Weyl 1918'de yerel ölçek düşüncesini kütleçekim ve elektromanyetizmayı birleştirme girişiminde kullandı. Tarihteki Weyl geometrisi ile bugün kullanılan Weyl-tensörünün karesine dayalı her konformal kütleçekim modeli aynı kuram değildir.

## Weyl tensörü ve eylem

Dört boyutta Weyl tensörü $C^\mu{}_{\nu\rho\sigma}$, Riemann eğriliğinin izlerden arındırılmış kısmıdır. Bir gösterimde saf konformal kütleçekim eylemi

$$
S_W=\alpha\int d^4x\sqrt{-g}\,C_{\mu\nu\rho\sigma}C^{\mu\nu\rho\sigma}
$$

şeklindedir. $\alpha$ bağlaşım katsayısıdır. $\sqrt{-g}$ dört boyutta $\Omega^4$ ile, $C_{\mu\nu\rho\sigma}C^{\mu\nu\rho\sigma}$ ise $\Omega^{-4}$ ile ölçeklenir. Dolayısıyla bütünleşim yoğunluğu değişmez. Bu kontrol özellikle dört boyuta aittir.

Einstein–Hilbert terimi $\sqrt{-g}R$ ise genel yerel ölçeklemede tek başına aynı şekilde değişmez. Onu eklemek saf Weyl-kare modelinin yerel konformal değişmezliğini genel olarak bozar; uygun dönüşen ek alanlar içeren farklı kuramlar ayrıca kurulabilir.

## Alan denklemi ve örnek

Metrik varyasyonu, vakumda konvansiyona bağlı sabit çarpana kadar **Bach tensörü** $B_{\mu\nu}=0$ denklemini verir. Bir yaygın gösterim

$$
B_{\mu\nu}=\left(\nabla^\rho\nabla^\sigma+\frac12R^{\rho\sigma}\right)C_{\mu\rho\nu\sigma}
$$

şeklindedir. Weyl tensörü metriğin ikinci türevlerini içerdiğinden bu alan denklemleri genel olarak dördüncü mertebedendir [1]. Bu, çözüm uzayının ve başlangıç verisinin Einstein kuramından farklı ele alınmasını gerektirir.

Bir kontrol: Dört boyutlu konformal düz bir metrikte $C_{\mu\nu\rho\sigma}=0$ ise Bach tensörü de sıfırdır. Bu sonuç saf kuramın vakum denklemi içindir; madde kaynakları varsa onların alan denklemi ve dönüşüm özellikleri ayrıca incelenir.

## Fiziksel yorumun sınırları

Konformal simetri tek başına galaksi gözlemlerinin, kozmolojinin veya kuantum kuramının bütün problemlerini çözmez. Yüksek türevli modellerde serbestlik dereceleri ve olası kararsızlıklar; sınır koşulları ve kuantum yorumu seçilen kurama bağlıdır. İddialar yalnızca uygun madde modeliyle ve bağımsız gözlemlerle karşılaştırılarak değerlendirilebilir.

## Eylemin ölçek değişimini sayalım

Dört boyutta $g_{ab}\to\Omega^2g_{ab}$ dönüşümünde hacim çarpanı $\sqrt{-g}\to\Omega^4\sqrt{-g}$ olur. Karışık indisli Weyl tensörü $C^a{}_{bcd}$ değişmez. Bir indisi aşağı indirip sonra tam daralmayı hesaplarsak $C_{abcd}C^{abcd}\to\Omega^{-4}C_{abcd}C^{abcd}$ çıkar. Çarpanlar birbirini götürür. Boyut $d$ olsaydı hacimden $\Omega^d$ gelecek ve net ağırlık $d-4$ olacaktı. Mannheim ve Kazanas 1989'da bu dört boyutlu kuramda statik ve küresel simetrili bir vakum çözümü verdi [3]. Böyle bir metriğin gözlenebilirlerini hesaplarken saatlerin ve ölçüm çubuklarının hangi madde modeliyle tarif edildiği de belirtilir.

## Kaynakça

1. H.-S. Liu, H. Lü, C. N. Pope ve J. F. Vázquez-Poritz, [“Not Conformally-Einstein Metrics in Conformal Gravity”](https://arxiv.org/abs/1303.5781), *Classical and Quantum Gravity* (2013).
2. H. Weyl, [“Gravitation und Elektrizität”](https://doi.org/10.1007/978-3-663-19510-8_11), *Sitzungsberichte der Königlich Preußischen Akademie der Wissenschaften* (1918): tarihsel bağlam için özgün çalışma.
3. Mannheim ve Kazanas, [Exact Vacuum Solution to Conformal Weyl Gravity and Galactic Rotation Curves](https://doi.org/10.1086/167623) (1989).

<a href="/downloads/topic/z-15.md" download="topic-z-15.md">Markdown olarak indir (.md)</a>
