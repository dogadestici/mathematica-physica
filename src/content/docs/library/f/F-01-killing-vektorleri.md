---
title: "Killing vektörleri"
description: "Kavramlar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "F.01"
groupCode: "F"
prerequisites: ["C.01", "C.02", "C.03", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["C.01", "C.02", "C.03", "C.04"]
conceptIds: ["killing-vector"]
scope: |
  Simetrinin geometrik motivasyonu, izometriler, izometri grupları, bir parametreli akış, Lie türevi, metriğin korunumu, Killing denkleminin adım adım türetilmesi, Killing cebiri, maksimal simetrik uzaylar, eğrilik kaynaklı integrallenebilirlik koşulları, geodezik ilk integraller ve Noether, düzlem/küre/hiperbolik uzay/Minkowski/Schwarzschild/Kerr örnekleri, bir metrikten Killing vektörü bulmak. Ana hat: Lie_xi g = 0 → nabla_(mu) xi_(nu) + nabla_(nu) xi_(mu) = 0 → afin geodezikte xi_mu u^mu sabit. Burada tanıma atlama, akış fikrinden başlayarak anlat.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.01" data-record-type="topic"></div>

## Okuma rehberi

Bir düzlemin üzerindeki bütün noktaları aynı yönde bir metre kaydıralım. İki nokta arasındaki uzaklık değişmez. Düzlemi bir açı kadar döndürsek de değişmez. Bu işlemlerin her biri geometrinin simetrisidir. Şimdi bu gündelik fikri eğri uzaylara taşıyacağız: Önce noktaları hareket ettireceğiz, sonra hareketin metriği koruyup korumadığını soracağız [1, 2].

Bir yüzeyi kendisi üzerinde döndürdüğümüzde uzaklıklar değişmiyorsa, o dönüşüm yüzeyin bir simetrisidir. Peki bir parçacık böyle bir geometride hareket ederken bu simetri hesaplarda ne işe yarar? Wilhelm Killing’in sürekli izometriler üzerine çalışmaları ve Emmy Noether’in 1918’deki simetri–korunum ilişkisi, bu soruyu anlamak için iki ayrı tarihsel basamak oluşturur.

Kerr geometrisi somut bir örnektir: Zamanda öteleme ve eksen çevresinde dönme simetrileri sırasıyla enerji ve eksenel açısal momentumla ilişkili sabitler verir. Fakat Carter 1968’de bunların ötesinde başka bir hareket sabiti buldu ([özgün makale](https://doi.org/10.1103/PhysRev.174.1559)). Demek ki görünen simetriler önemlidir ama Kerr’deki bütün öyküyü tek başlarına anlatmazlar. Önce görünür simetrinin vektör alanıyla nasıl yazıldığını görelim.

## Simetri ve akış

Bir $M$ manifoldu üzerinde $\Phi_s:M\to M$ düzgün dönüşüm ailesi düşünelim; $s$ gerçek bir parametredir, $\Phi_0$ özdeşliktir ve uygun yerlerde $\Phi_{s+t}=\Phi_s\circ\Phi_t$ sağlanır. Bu aile bir **akış**tır. Her noktanın $s$ değişirken izlediği yolun başlangıç hızı

$$
\xi(p)=\left.\frac{d}{ds}\Phi_s(p)\right|_{s=0}
$$

ile tanımlanır. $\xi$ vektör alanına akışın üreteci denir. Düzlemde $\xi=\partial_x$ sağa ötelemenin; $\xi=-y\partial_x+x\partial_y$ orijin etrafında dönmenin üretecidir.

Bir dönüşümün **izometri** olması, iki teğet vektörün metrik iç çarpımını dönüşümle taşıdıktan sonra da korumasıdır. Başka bir deyişle $\Phi_s^*g=g$. Burada $\Phi_s^*g$ metriğin dönüşümle geri çekilmesidir: dönüşümden sonra uzunluk ölçümünün başlangıç noktalarına taşınmış biçimini anlatır. Bu eşitlik bütün uygun $s$ için sağlanıyorsa akışın üretecine **Killing vektör alanı** denir.

![Düzlemde dönme akışının çemberler boyunca noktaları taşıması.](/illustrations/killing-donus.svg)

Oklar bir vektör alanını, noktalı çemberler onun akış yollarını gösterir. Orijin dönmeden etkilenmez; dönme üreteci orada sıfırdır. Bir Killing alanının bazı noktalarda sıfırlanması simetriyi geçersiz kılmaz.

## Akıştan Killing denklemine

Akışın metriği ne kadar değiştirdiğini $s=0$'da türevleyelim. Bu türeve **Lie türevi** denir:

$$
\mathcal L_\xi g=\left.\frac{d}{ds}\Phi_s^*g\right|_{s=0}.
$$

Akış izometriyse bu türev sıfırdır. Tersine, uygun yerel akış için Lie türevi sıfırsa metrik akış boyunca korunur. Levi-Civita bağlantısıyla $\nabla_\rho g_{\mu\nu}=0$ olduğundan bileşenleri

$$
(\mathcal L_\xi g)_{\mu\nu}
=\xi^\rho\nabla_\rho g_{\mu\nu}
+g_{\rho\nu}\nabla_\mu\xi^\rho
+g_{\mu\rho}\nabla_\nu\xi^\rho
=\nabla_\mu\xi_\nu+\nabla_\nu\xi_\mu
$$

olur. Böylece Killing denklemi

$$
\nabla_\mu\xi_\nu+\nabla_\nu\xi_\mu=0
$$

şeklindedir. İlk terim sıfırlanırken metrik uyumluluğunu kullandık. Bu bir vektör alanının bileşenleri için kısmi diferansiyel denklemdir; her vektör alanı Killing alanı değildir.

## Bir hesap: dönme gerçekten simetri mi?

Öklid düzleminde $g=dx^2+dy^2$ ve $\xi^x=-y$, $\xi^y=x$ olsun. Kartezyen koordinatlarda bağlantı bileşenleri sıfırdır. Metrikle indis indirdiğimizde $\xi_x=-y$, $\xi_y=x$. Böylece

$$
\partial_x\xi_x=0,\quad \partial_y\xi_y=0,\quad
\partial_x\xi_y+\partial_y\xi_x=1-1=0.
$$

Killing denkleminin bütün bağımsız bileşenleri sağlandı. Aynı alan kutupsal koordinatlarda $\partial_\varphi$ olarak yazılır; fakat $\varphi$ orijinde koordinat olmadığından oradaki düzgünlüğü Kartezyen ifadeden görmek daha güvenlidir.

## Geodezikte neden korunum var?

Afin parametreli bir geodeziğin teğeti $u^\mu=dx^\mu/ds$ olsun; geodezik denklemi $u^\nu\nabla_\nu u^\mu=0$ der. $C=\xi_\mu u^\mu$ niceliğinin yol boyunca türevi

$$
\frac{dC}{ds}=u^\nu\nabla_\nu(\xi_\mu u^\mu)
=u^\nu u^\mu\nabla_\nu\xi_\mu
=\frac12u^\nu u^\mu(\nabla_\nu\xi_\mu+\nabla_\mu\xi_\nu)=0
$$

olur. İkinci adımda geodezik denklemini, üçüncüde $u^\nu u^\mu$ çarpımının simetrisini kullandık. Zamansal Killing alanı için bu sonuç enerjiyle, dönme alanı için açısal momentumla ilgilidir. Bunların her gözlemcinin ölçtüğü yerel değerle aynı olduğunu varsaymamalıyız [2].

## Başka örnekler ve sınırlar

Minkowski uzayındaki zaman ve uzay ötelemeleri, dönmeler ve Lorentz boost'ları Killing alanlarına karşılık gelir. Kürede üç bağımsız dönme üreteci vardır; tek bir $\partial_\varphi$ bunlardan yalnızca biridir. Schwarzschild'de zaman ötelemesi ve üç dönme; Kerr'de belirgin olarak zaman ötelemesi ve eksen çevresi dönme simetrisi vardır. Bir koordinatın metrik bileşenlerinde görünmemesi, o koordinatın $\partial$ alanının o yamada Killing olduğuna pratik bir işarettir; olası bütün Killing alanlarını listelemek için genel denklem çözülmelidir.

Killing alanlarının Lie parantezi yine Killing alanıdır; böylece alanlar bir **Lie cebiri** oluşturur. $n$ boyutlu bağlantılı pseudo-Riemann manifoldunun yerel Killing alanları için üst sınır $n(n+1)/2$'dir; bu üst sınıra ulaşan maksimal simetrik uzayların eğriliği sabittir. Küresel topoloji veya seçilen bölge, yerel alanların tüm uzaya uzanmasını engelleyebilir [1].

Killing denklemini bir kez daha türevleyip kovaryant türevleri yer değiştirince ikinci türevler eğrilik ve $\xi$ ile ilişkilendirilir. Böyle **integrallenebilirlik koşulları**, bir noktada seçilen aday başlangıç verilerinin geometriyle uyuşup uyuşmadığını sınar; yalnızca bir noktada denklem sağlamak bütün bölgede çözüm bulmak için yeterli değildir.

He ve Li’nin [2024 ön baskısı](https://arxiv.org/abs/2407.11178), bir Killing tensöründen hareketle uyumlu metrikleri araştırıyor. Bu çalışma, burada incelenen vektörle üretilen açık simetrilerden daha genel faz uzayı korunumlarına geçişi örnekler.

## Kaynakça

1. David Tong, [*General Relativity*, §4](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html): izometriler, Killing vektörleri ve korunmuş nicelikler.
2. Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019): Lie türevi, simetriler ve geodezikler.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [C.01 — Manifoldlar ve diferansiyellenebilir yapılar](/library/c/c-01-manifoldlar-ve-diferansiyellenebilir-yapilar/)
- [C.02 — Vektör alanları, akışlar ve Lie türevi](/library/c/c-02-vektor-alanlari-akislar-ve-lie-turevi/)
- [C.03 — Tensörler ve metrik geometrisi](/library/c/c-03-tensorler-ve-metrik-geometrisi/)
- [C.04 — Bağlantılar, paralel taşıma ve geodezikler](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kavramlar
- [Killing vektörü / Killing vector](/catalogs/glossary/#killing-vector)

<a href="/downloads/topic/f-01.md" download="topic-f-01.md">Markdown olarak indir (.md)</a>
