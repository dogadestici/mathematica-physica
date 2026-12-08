---
title: "Kerr ve Carter sabiti"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.04"
prerequisites: []
relatedTopics: ["E.04", "F.04"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.04" data-record-type="lab"></div>

## Araştırma sorusu

Dönen bir kara deliğin çevresinde enerji ve dönme eksenindeki açısal momentum korunur. Peki bunlar yörüngeyi çözmeye yeter mi? Brandon Carter 1968’de Kerr geometrisinin Hamilton–Jacobi denkleminin ayrılabildiğini gösterdi ve ek bir sabit ortaya çıktı [1]. Bu ek sabit açık bir koordinat dönmesinden doğmadığı için *gizli simetri* ile ilişkilendirilir.

$G=c=1$ birimlerinde, Kerr kütle parametresi $M$, dönme parametresi $a$ ve Boyer–Lindquist koordinatları kullanalım. $\Sigma=r^2+a^2\cos^2\theta$, $\Delta=r^2-2Mr+a^2$ olsun. Parçacığın kütle parametresi $\mu$; zaman benzeri hareket için $\mu>0$, ışık benzeri hareket için $\mu=0$’dır. $E=-p_t$, $L_z=p_\phi$.

## Hamilton–Jacobi ayrımı

Eylem fonksiyonunu $S=-Et+L_z\phi+S_r(r)+S_\theta(\theta)+\mu^2\lambda/2$ diye arayalım. Burada $\lambda$ afin parametredir ve $g^{\mu\nu}\partial_\mu S\partial_\nu S=-\mu^2$ kullanılır. $\Sigma$ ile çarpıldığında $r$’ye ve $\theta$’ya bağlı terimler ayrılır. Bu laboratuvarda kısa yazım için $Q$ ile gösterdiğimiz sabit, konu sayfasındaki $\mathcal Q$ ile aynıdır. Ayrılma sabitini bu konvansiyonla yazarsak [2]

$$
Q=p_\theta^2+\cos^2\theta\left[a^2(\mu^2-E^2)+\frac{L_z^2}{\sin^2\theta}\right],
$$

$$
(\Sigma\dot r)^2=\big[E(r^2+a^2)-aL_z\big]^2-\Delta\big[\mu^2r^2+(L_z-aE)^2+Q\big],
$$

$$
(\Sigma\dot\theta)^2=Q-\cos^2\theta\left[a^2(\mu^2-E^2)+\frac{L_z^2}{\sin^2\theta}\right].
$$

Nokta afin parametreye göre türevdir. Kimi kaynaklar $K=Q+(L_z-aE)^2$ sabitine de Carter sabiti der; sonuçları karşılaştırırken bu farkı belirtmek gerekir. Kareköklerin gerçek olması, verilen başlangıç koşulları için hareketin izinli olduğu bölgeleri belirler.

## Simetri ve kontroller

$Q$ ikinci dereceden bir Killing tensörünün ürettiği korunumla ilişkilidir. Dört boyutlu uzayzamanın sekiz boyutlu kotanjant faz uzayında $H=\tfrac12g^{\mu\nu}p_\mu p_\nu$, $E$, $L_z$ ve $Q$ genel bölgelerde fonksiyonel olarak bağımsızdır ve uygun Poisson parantezleri sıfırdır. Bu, genel geodezik akışın Liouville integrallenebilirliğini açıklar; özel dairesel veya ekvator yörüngelerinde bağımsızlık kaybolabilir.

$a\to0$ için $Q=p_\theta^2+L_z^2\cot^2\theta=L^2-L_z^2$: küresel simetride toplam açısal momentumun eksen dışı kısmını tanırız. Başlangıçta $\theta=\pi/2$, $p_\theta=0$ ise $Q=0$ ve ekvator düzlemi korunur. Tersi koşulun her parametre ve başlangıç durumu için aynı yorumu verdiğini varsaymadan ayrıca kontrol etmek gerekir.

Bu ayrılma Kerr için gösterilmiştir; keyfî bir metrikte benzer bir $Q$’nun korunması otomatik değildir. Yeni bir metriği incelerken Killing tensörü denklemi veya Hamilton–Jacobi ayrılması ayrıca çözülmelidir.

## Bir başlangıç verisini inceleyelim

Birim kütleli bir parçacık için $M=1$, $a=0{,}5$, $E=0{,}95$, $L_z=2$, $\theta=\pi/2$ ve $p_\theta=1$ seçelim. Doğrudan açısal formülden $Q=1$ çıkar. Bu bir başlangıç verisinin açısal kontrolüdür; henüz radyal konumu ve momentumu seçmedik. Örneğin $r=8$ için $\Sigma=64$, $\Delta=48{,}25$ ve radyal potansiyel

$$
R(8)=[E(8^2+a^2)-aL_z]^2-\Delta[8^2+(L_z-aE)^2+Q]\simeq356{,}04.
$$

$R(8)>0$ olduğundan bu noktada $\Sigma\dot r=\pm\sqrt{R(8)}$ seçilebilir; iki işaret dışa ve içe yönleri ayırır. Hesabı bir kâğıtta yeniden yaparken önce $E(64{,}25)-1=60{,}0375$, sonra $64+(2-0{,}475)^2+1=67{,}325625$ değerlerini kontrol et. Radyal ve açısal potansiyellerin pozitif olması yerel başlangıç verisinin bir kontrolüdür; tek başına yörüngenin kararlılığını belirlemez.

## Kaynaklar

1. Carter, B. (1968), [Global Structure of the Kerr Family of Gravitational Fields](https://doi.org/10.1103/PhysRev.174.1559).
2. Frolov, V. P., Krtouš, P. ve Kubizňák, D. (2017), [Black holes, hidden symmetries, and complete integrability](https://arxiv.org/abs/1705.05482).

## İlgili ana konu bağlantıları

- [E.04 — Kerr geodezikleri ve parçacık dinamiği](/library/e/e-04-kerr-geodezikleri-ve-parcacik-dinamigi/)
- [F.04 — Carter sabiti ve Kerr'deki gizli simetri](/library/f/f-04-carter-sabiti-ve-kerr-deki-gizli-simetri/)


<a href="/downloads/lab/r-04.md" download="lab-r-04.md">Markdown olarak indir (.md)</a>
