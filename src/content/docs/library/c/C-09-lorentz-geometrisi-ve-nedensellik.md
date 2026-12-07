---
title: "Lorentz geometrisi ve nedensellik"
description: "Işık konileri, nedensel ilişkiler ve küresel hiperboliklik."
contentType: topic
status: ready
topicId: "C.09"
groupCode: "C"
prerequisites: ["C.03", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["C.03", "C.04"]
scope: |
  Lorentz manifoldları, zamansı/uzaysı/ışığımsı vektör ve eğriler, ışık konileri, öz zaman, zaman yönlendirilebilirliği, nedensellik hiyerarşisi, kronolojik ve nedensel gelecek/geçmiş, Cauchy yüzeyleri, global hiperboliklik, konformal kompaktlaştırma, Penrose diyagramı, nedensel sınırlar, kapalı zamansı eğriler ve global yapı.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "İleri bağlantılar", "Kaynakça"]
---

<div data-reading-tools data-record-id="C.09" data-record-type="topic"></div>

## Okuma rehberi

Bir olayın başka bir olayı etkileyebilmesi için aralarında yalnız mesafe değil, yeterli zaman da bulunmalıdır. Güneş'ten çıkan ışığın Dünya'ya ulaşması birkaç dakika sürer; ışık çıkmadan önce Dünya'daki bir olayı bu ışıkla etkilemesi mümkün değildir. Görelilikte ışık konileri bu ilişkiyi uzayzaman geometrisi içinde ifade eder.

Bu bölümde önce tek bir noktadaki yönleri sınıflandıracağız. Sonra “gelecek” kavramının bütün uzayzamanda nasıl kurulduğunu ve bir başlangıç yüzeyinden geleceği belirleme sorusunu ele alacağız. [Metrik](/library/c/c-03-tensorler-ve-metrik-geometrisi/) ve [geodezikler](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/) ön bilgidir [1, 2].

Bir olayın başka bir olaya etki edip edemeyeceğini haritadan okuyabilir miyiz? Özel görelilikte ışık hızının sınırı nedeniyle, bir olayın çevresindeki bütün yönler eşdeğer değildir. Bazı yönler geleceğe giden olası yolları, bazıları ise hiçbir ışık sinyalinin o olaydan erişemeyeceği bölgeleri gösterir.

Hermann Minkowski’nin [1908’de sunduğu uzay-zaman yaklaşımı](https://en.wikisource.org/wiki/Space_and_Time), özel göreliliğin uzay ve zaman ölçümlerini ortak geometrik bir dilde anlamayı sağladı. Bugün kullanacağımız Penrose diyagramları daha sonraki bir gelişmedir: Bunlar yalnızca yerel ışık konilerini değil, uygun koşullarda bütün uzayzamanın nedensel yapısını da göstermeyi amaçlar. Önce bir olayın ışık konisini kuralım; sonra bu yerel yapının küresel sorulara nasıl açıldığını görelim.

## Işık konisi

**Tanım — Lorentz manifoldu.** Her noktadaki metriği bir zaman ve diğer yönleri uzay işaretinde olan düzgün pseudo-Riemann manifoldudur. Bu bölümde $(-,+,+,+)$ imzasını ve yerel Minkowski ifadesinde

$$
ds^2=-c^2dt^2+dx^2+dy^2+dz^2
$$

biçimini kullanıyoruz. Sıfırdan farklı $v$ teğet vektörü için $g(v,v)<0$ ise **zamansı**, $g(v,v)=0$ ise **ışıksı**, $g(v,v)>0$ ise **uzaysı** denir. Sıfır vektör bu sınıflandırmaya dahil edilmez. Zamansı ve ışıksı yönler birlikte **nedensel** yönlerdir.

Bir olaydan çıkan ışıksı yönler ışık konisinin yüzeyini, zamansı yönler içini oluşturur. Koninin iki yarısından birini gelecek, diğerini geçmiş diye tutarlı seçmek isteriz. Her noktada bunu düzgün biçimde yapabilen uzayzamana **zaman yönlendirilebilir** denir; bu, her Lorentz manifoldu için otomatik kabul edilmez [2].

![Bir olayın ışık konisi: dikey eksen zaman, yatay eksen uzay; köşegenler ışık yollarıdır.](/illustrations/isik-konisi.svg)

Şekilde yatay eksen yalnızca bir uzay yönünü ($x$), dikey eksen ise $ct$'yi gösterir. Zamanı $c$ ile çarpmamızın sebebi iki eksenin de uzunluk biriminde olmasıdır. Böylece ışığın $x=\pm ct$ yolları 45 dereceyle çizilir. $O$ olayından yukarıya doğru koninin içinde kalan bir noktaya ışıktan yavaş hareket eden bir gözlemci ulaşabilir; sınırdaki noktaya ışık ulaşabilir. Koninin dışındaki bir nokta için aynı sürede alınması gereken yol $c$ hızının izin verdiğinden büyüktür. Şekil diğer iki uzay yönünü göstermediği için koni bir çift üçgen gibi görünür [4].

Örneğin bir ışık sinyalinin $O$'dan çıktıktan bir saniye sonra alabileceği mesafe yaklaşık $300\,000$ kilometredir. Aynı anda $150\,000$ kilometre uzaklıktaki bir olay gelecekteki koninin içinde, $300\,000$ kilometredeki olay sınırında, $450\,000$ kilometredeki olay dışında yer alır. Bu karşılaştırma düz Minkowski uzayında ve aynı eylemsiz koordinat sisteminde yapılmıştır.

Minkowski uzayında geleceğe yönelmiş bir ışık sinyali için $c\Delta t=|\Delta\mathbf x|$; daha yavaş hareket için $c\Delta t>|\Delta\mathbf x|$ olur. Bir gözlemcinin zamansı dünya çizgisi boyunca **öz zaman**

$$
\Delta\tau=\int\frac{1}{c}\sqrt{-g(\dot\gamma,\dot\gamma)}\,d\lambda
$$

ile ölçülür. Yerel Minkowski koordinatlarında bu, $d\tau=dt\sqrt{1-v^2/c^2}$ olur. Işıksı eğrinin öz zamanı sıfırdır; ışık yolunu öz zamanla parametreleyemeyiz.

## Olayların geleceği ve geçmişi

Zaman yönlendirilmiş bir uzayzamanda $q$'ya $p$'den geleceğe yönelmiş zamansı bir eğriyle gidilebiliyorsa $q\in I^+(p)$ deriz. Buna $p$'nin **kronolojik geleceği** denir. Zamansı veya ışıksı parçaları olabilen geleceğe yönelmiş nedensel eğrilerle ulaşılabilen noktalar $J^+(p)$ kümesini oluşturur. Geçmiş kümeleri $I^-(p)$ ve $J^-(p)$ benzer biçimde tanımlanır [2].

Yerel ışık konisi bize bir noktadaki izin verilen yönleri söyler; $I^+$ ve $J^+$ ise bütün uzayzamanda bu yönleri izleyen eğrilerin ulaştığı yerlerdir. Küresel topoloji veya çıkarılmış bölgeler bu kümelerin yapısını etkileyebilir. Örneğin düz Minkowski uzayından bir nokta çıkarırsak metrik çevrede hâlâ düzdür, ancak bazı küresel eğriler ve başlangıç verisi sorunları değişir.

**Kapalı zamansı eğri**, her yerde zamansı olup başlangıç olayına geri dönen eğridir. Böyle eğrilere izin veren uzayzamanlarda küresel bir “önce–sonra” düzeni sorunlu hâle gelir. **Kronoloji koşulu** kapalı zamansı eğrileri; daha güçlü **nedensellik koşulu** kapalı nedensel eğrileri yasaklar. Güçlü nedensellik ve küresel hiperboliklik hiyerarşide daha güçlü koşullardır [2, 3].

## Cauchy yüzeyi ve öngörülebilirlik

Bir gölün tüm yüzeyindeki başlangıç durumunu bilirsek dalgaların sonraki davranışını hesaplamayı umarız. Görelilikte benzer soru şudur: Bir uzaysal kesitte verilen uygun başlangıç verileri uzayzamanın hangi bölümünü belirler?

**Cauchy yüzeyi**, her iki yönde uzatılamayan her nedensel eğrinin tam bir kez kestiği uygun bir kümedir. Minkowski uzayında $t=0$ düzlemi örnektir. Bir yüzeyin **bağımlılık bölgesi**, ilgili yönde uzatılamayan bütün nedensel eğrileri bu yüzeyi kesen olaylardan oluşur. Bu tanım, bilgi taşıyan olası yolların başlangıç verisini atlayıp atlamadığını kaydeder.

**Küresel hiperboliklik**, uzayzamanın iyi bir nedensel başlangıç değeri yapısına sahip olmasını sağlayan güçlü bir koşuldur. Standart varsayımlar altında bir Cauchy yüzeyinin bulunmasıyla eşdeğerdir; başka bir eşdeğer ifade nedensellik koşulu ve her $J^+(p)\cap J^-(q)$ kümesinin kompakt olmasıdır [3]. Bu, uygun hiperbolik alan denklemleri için başlangıç değer problemlerini incelemenin temelidir; yine de verilen her fiziksel denklemin iyi kurulmuşluğu ayrıca gösterilmelidir.

## Sonsuzluğu çizmek: Penrose diyagramı

Bir uzayzaman sonsuza kadar uzansa da sonsuzluğu sonlu bir diyagrama taşımak isteyebiliriz. **Konformal dönüşüm** metriği pozitif bir $\Omega^2$ çarpanıyla değiştirir; $\Omega>0$ olan iç bölgede ışıksı yönler ve nedensel koniler korunur. Uygun uzayzamanlarda $\Omega$'nın sınırda sıfıra gitmesine izin vererek sonsuzluğu sonlu bir sınır olarak göstermek **konformal kompaktlaştırma**dır.

Penrose diyagramı bu yapının, çoğunlukla simetri yönleri bastırılarak çizilen bir gösterimidir. Çizgideki her nokta bazı diyagramlarda bir küreyi temsil edebilir; bu nedenle diyagramdaki mesafeler fiziksel uzaklık ölçeği gibi okunmamalıdır. Ayrıca her uzayzaman için aynı biçimde düzgün bir konformal sınırın bulunduğu varsayılmaz [1, 2].

### Minkowski uzayının basit bir diyagramı

İlk örnekte yalnız bir zaman ve bir uzay boyutunu koruyalım. Işık boyunca sabit kalan iki koordinatı $u=ct-x$ ve $v=ct+x$ olarak seçelim. Her biri sonsuza gidebildiği için, keyfî bir pozitif uzunluk ölçeği $L$ seçip boyutsuz $U=\arctan(u/L)$, $V=\arctan(v/L)$ ifadeleriyle sonlu aralıklara taşırız. Sonra $T=U+V$ ve $X=V-U$ tanımlayalım. Böylece bütün Minkowski düzlemi $|T+X|<\pi$ ve $|T-X|<\pi$ koşullarını sağlayan elmasın içine yerleşir. $u$ veya $v$ sabitken ışık yolu hâlâ $45^\circ$ yönündedir [1, 5].

![Bir zaman ve bir uzay boyutlu Minkowski uzayının Penrose diyagramı: iç bölge elmas, ışık yolları 45 derece eğimlidir.](/illustrations/minkowski-penrose.svg)

Şeklin içindeki her nokta sonlu bir $(t,x)$ olayını temsil eder; sınır ise uzayzamanın sıradan bir iç noktası değildir. Üst köşe $i^+$ gelecekteki zamansı sonsuzluğu, alt köşe $i^-$ geçmişteki zamansı sonsuzluğu gösterir. Sağ ve sol köşeler $i^0$, iki uzaysal yöndeki sonsuzluklardır. Üst eğik kenarlar $\mathscr I^+$ gelecekteki ışık sonsuzluğu; alt kenarlar $\mathscr I^-$ geçmişteki ışık sonsuzluğudur. Gösterilen ok, sağa giden bir ışık yolunu temsil eder. Kesikli yatay çizgi $t=0$, düşey çizgi $x=0$'dır.

Bu diyagram bir zaman ve **bir** uzay boyutlu Minkowski uzayı içindir. Dört boyutlu uzayzamanın küresel simetrisi kullanılarak çizilen radyal diyagramda $r\geq0$ olduğundan sol ve sağ yarılar aynı şekilde yorumlanmaz. Ayrıca burada çizilen şekil bir kara deliğin diyagramı değildir: örneğin Schwarzschild çözümünde olay ufku ve tekillik ayrıca gösterilir. Önemli olan önce hangi uzayın ve hangi boyutların çizildiğini okumaktır.

Brook ve Stevens’ın [2025 ön baskısı](https://arxiv.org/abs/2504.04674), Kerr’in farklı uzantılarında küresel hiperboliklik varsayımının hangi bölgelerde sağlandığını tartışıyor. Işık konilerinin yerel şeklinin yanında bütün uzayzamanın nedensel düzeninin neden önemli olduğunu burada görebiliriz.

## Kaynakça

1. Sean M. Carroll, *Lecture Notes on General Relativity*, özellikle nedensel yapı ve konformal diyagramlar. [Açık ders notu](https://arxiv.org/abs/gr-qc/9712019).
2. E. Minguzzi ve M. Sánchez, “The causal hierarchy of spacetimes,” *Recent Developments in Pseudo-Riemannian Geometry* (2008). [Açık makale](https://arxiv.org/abs/gr-qc/0609119).
3. A. Bernal ve M. Sánchez, “Globally hyperbolic spacetimes can be defined as ‘causal’ instead of ‘strongly causal’,” *Classical and Quantum Gravity* 24 (2007), 745–749. [Açık makale](https://arxiv.org/abs/gr-qc/0611138).
4. Max Planck Institute, Einstein Online, [Spacetime: light cones and causality](https://www.einstein-online.info/en/spacetime/). Işık konisi ve uzayzaman diyagramı için giriş.
5. David Tong, *General Relativity*, Bölüm 4. [Konformal kompaktlaştırma üzerine açık ders notu](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html).


<a href="/downloads/topic/c-09.md" download="topic-c-09.md">Markdown olarak indir (.md)</a>
