---
title: "Quasinormal modlar ve Leaver sürekli kesir yöntemi"
description: "Kompleks frekans, Frobenius açılımı, rekürans ve sınır koşulları."
contentType: topic
status: ready
topicId: "Q.03"
groupCode: "Q"
prerequisites: ["J.05"]
prerequisiteReview: mapped
relatedTopics: ["J.05"]
scope: |
  Kompleks frekans, Frobenius açılımı, rekürans ve sınır koşulları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Q.03" data-record-type="topic"></div>

## Çanın sesi neden sonsuza kadar aynı kalmaz?

Bir çana vurduğunuzda duyduğunuz titreşim giderek söner: enerji çevreye yayılır. Kara delik pertürbasyonlarında da olay ufkuna ve uzaklara enerji taşıyan benzer sönümlü davranışlar vardır. Ancak bu, kara deliğin bir yüzeyinin çan gibi titreştiği anlamına gelmez; titreşen şey uzayzaman ve alan pertürbasyonlarıdır.

Kara deliklerin sönümlü modları 1970'lerde yoğun biçimde incelendi. Edward Leaver 1985'te Kerr problemi için, seri açılımı ve sürekli kesirleri kullanarak frekansları hesaplayan etkili bir yöntem sundu [1]. Bugün bu modlar birleşme sonrası sinyalin **ringdown** denen bölümünü anlamada kullanılır.

## Kompleks frekansı okumak

Zaman bağımlılığını $e^{-i\omega t}$ seçelim ve $\omega=\omega_R+i\omega_I$ yazalım. O zaman

$$
e^{-i\omega t}=e^{-i\omega_Rt}e^{\omega_It}.
$$

Dolayısıyla bu konvansiyonda $\omega_I<0$ sönümü, $\tau=-1/\omega_I$ ise genlik için sönüm zamanını gösterir. Örneğin $\omega=2-0.1i$ ise genlik $e^{-0.1t}$ ile azalır ve $\tau=10$ olur; bunların birimi seçilen zaman birimine bağlıdır. Ters zaman işaretiyle çalışan kaynaklarda işaret koşulu da tersine döner.

Radyal denklem, uygun $r_*$ tortoise koordinatıyla çoğu basit örnekte

$$
\frac{d^2\psi}{dr_*^2}+[\omega^2-V(r)]\psi=0
$$

şeklindedir. Ufukta içeri düşen, sonsuzda dışarı giden sınır koşullarını isteriz. $e^{-i\omega t}$ seçimiyle uygun asimptotik bölgelerde bunlar sırasıyla $e^{-i\omega r_*}$ ve $e^{+i\omega r_*}$ biçimindedir. Genel spinli ve dönen problemlerde koordinat ve frekans kaymaları ayrıca dikkate alınır. Bu açık sistemin modları, kapalı bir telin gerçek özfrekanslarıyla aynı sınır probleminden gelmez.

## Seriden sürekli kesre

Sınır davranışlarını baştan taşıyan bir çarpan seçip kalan çözümü $\sum_{n=0}^\infty a_n z^n$ serisiyle yazdığımızı düşünelim. Yerine koyma, uygun problemlerde

$$
\alpha_n a_{n+1}+\beta_n a_n+\gamma_n a_{n-1}=0\quad(n\geq1),\qquad \alpha_0a_1+\beta_0a_0=0
$$

reküransını verir. Katsayılar genellikle $\omega$'ya bağlıdır. $R_n=a_{n+1}/a_n$ tanımlarsak sonraki reküranstan

$$
R_n=-\frac{\gamma_{n+1}}{\beta_{n+1}+\alpha_{n+1}R_{n+1}}
$$

elde edilir. Bu ifadeyi yine kendisinin içine yerleştirirsek

$$
R_0=-\frac{\gamma_1}{\beta_1-\dfrac{\alpha_1\gamma_2}{\beta_2-\dfrac{\alpha_2\gamma_3}{\beta_3-\cdots}}}.
$$

Başlangıç denklemi $\beta_0+\alpha_0R_0=0$ ister. Dolayısıyla sürekli kesrin bu denklemi sağladığı kompleks $\omega$ değerlerini ararız. Gerçekte katsayıların biçimi, seçilen açılım ve sınır koşullarına özgüdür; her üç terimli rekürans fiziksel bir kara delik modu değildir [1, 2].

## Sayısal sonuç nasıl sınanır?

Kesri sonlu bir derinlikte kesmek yaklaşık sonuç verir. Derinlik arttıkça kökün yakınsadığını, sonuçların doğru sınır koşullarına karşılık geldiğini ve bilinen limitlerle uyuştuğunu kontrol etmeliyiz. Ayrıca serinin uygun **minimal çözümünü** seçmek gerekir; aksi halde aynı reküransın yanlış asimptotik dalına yaklaşabiliriz. Kerr'de açısal ayrılma sabiti de frekansa bağlıdır, dolayısıyla açısal ve radyal koşullar birlikte çözülür [1].

Tek bir sönümlü mod bulmak tam bir kararlılık ispatı değildir. Tüm izinli pertürbasyonların ve olası diğer katkıların ayrı incelenmesi gerekir.

## Sınır koşulu bir frekansı nasıl seçer?

Zaman bağımlılığını $e^{-i\omega t}$ seçelim. Tortoise koordinatı $r_*$ ufukta $-\infty$'ye, uzak bölgede $+\infty$'ye gider. Schwarzschild örneğinde ufka giren dalganın fazı $e^{-i\omega(t+r_*)}$, sonsuza çıkanınki $e^{-i\omega(t-r_*)}$ olur. İkisini aynı anda sağlayan homojen çözüm yalnızca özel $\omega$ değerlerinde çıkar. Neden sıradan reel frekanslar beklemiyoruz? Açık sistemden akı kaçtığı için zaman genliği de değişir. $\omega=\omega_R-i\gamma$, $\gamma>0$ ise genlik $e^{-\gamma t}$ ile söner. Bir salınım süresi $2\pi/|\omega_R|$, genliğin $e$ kat azalması için geçen süre $1/\gamma$'dır.

Leaver, Kerr için 1985'te bu sınır koşullarını seri çözümünün yapısına yerleştirdi. 1986'da Schwarzschild için Green fonksiyonunun spektral ayrışımını ayrıca inceledi [3]. Bu hesapta kutuplar sönümlü kipleri verir. Zamana bağlı genel yanıtın geç zaman kuyruğu gibi başka katkıları da vardır. Birkaç sönümlü sinüsle iyi uyum, analitik sinyalin tüm zamanlarda bu kiplerden oluşmasını gerektirmez.

## Kaynakça

1. E. W. Leaver, “An analytic representation for the quasi-normal modes of Kerr black holes”, *Proceedings of the Royal Society A* **402** (1985), [doi:10.1098/rspa.1985.0119](https://doi.org/10.1098/rspa.1985.0119).
2. K. D. Kokkotas ve B. G. Schmidt, [“Quasi-Normal Modes of Stars and Black Holes”](https://link.springer.com/article/10.12942/lrr-1999-2), *Living Reviews in Relativity* (1999).
3. Leaver, [Spectral decomposition of the perturbation response of the Schwarzschild geometry](https://doi.org/10.1103/PhysRevD.34.384) (1986).

<a href="/downloads/topic/q-03.md" download="topic-q-03.md">Markdown olarak indir (.md)</a>
