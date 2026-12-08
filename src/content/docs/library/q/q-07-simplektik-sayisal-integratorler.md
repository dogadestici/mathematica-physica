---
title: "Simplektik sayısal integratörler"
description: "Hamilton akışları, ayrıştırma, simplektik Euler ve Verlet yöntemleri; yakınsama ve enerji hatası."
contentType: topic
status: ready
topicId: "Q.07"
groupCode: "Q"
prerequisites: ["A.06", "L.04"]
prerequisiteReview: mapped
relatedTopics: ["A.06", "L.04"]
scope: |
  Hamilton akışları, ayrıştırma, simplektik Euler ve Verlet yöntemleri; yakınsama ve enerji hatası.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Q.07" data-record-type="topic"></div>

## Hesaplanan yörünge neden zamanla bozulur?

Bir gezegenin yörüngesini bilgisayarda hesapladığımızı düşünelim. Her adımda küçük bir yuvarlama veya ayrıklaştırma hatası yapabiliriz. Önemli soru yalnızca bir adımın doğru olup olmadığı değildir: Milyonlarca adım sonra hesap hâlâ aynı türden bir fiziksel hareketi mi gösteriyor? Geometrik sayısal yöntemler bu soruya hareketin faz uzayındaki yapısını koruyarak yaklaşır [1].

Hamilton sisteminde $(q,p)$ konum ve eşlenik momentum, $H(q,p)$ Hamiltonyen olsun. Kanonik koordinatlarda simplektik iki-form $\omega=dq\wedge dp$'dir. Bir $\Phi$ dönüşümü için $\Phi^*\omega=\omega$ ise dönüşüme **simplektik** deriz. Bir serbestlik derecesinde bu koşul yönü koruyan alanın korunmasıyla örtüşür; daha yüksek boyutlarda yalnızca hacmin korunması yeterli değildir.

![Harmonik salınıcıda faz uzayı ve sabit enerji eğrileri](/diagrams/simplektik-faz.svg)

## Euler ile simplektik Euler'i karşılaştıralım

Harmonik salınıcıyı $H=(p^2+q^2)/2$ seçelim. Denklemler $\dot q=p$, $\dot p=-q$'dur. Açık Euler yöntemi

$$
q_{n+1}=q_n+hp_n,\qquad p_{n+1}=p_n-hq_n
$$

verir. Bu adımın matrisi $\bigl(\begin{smallmatrix}1&h\\-h&1\end{smallmatrix}\bigr)$ ve determinantı $1+h^2$'dir. Dolayısıyla faz uzayında alan genişler; ayrıca $q_{n+1}^2+p_{n+1}^2=(1+h^2)(q_n^2+p_n^2)$ olduğu için hesaplanan enerji her adımda büyür.

Şimdi momentumu önce güncelleyip yeni değeri konumda kullanalım:

$$
p_{n+1}=p_n-hq_n,\qquad q_{n+1}=q_n+hp_{n+1}.
$$

Bu **simplektik Euler** yönteminin matrisi $\bigl(\begin{smallmatrix}1-h^2&h\\-h&1\end{smallmatrix}\bigr)$, determinantı $1$'dir. İki boyutta bu simplektikliği gösterir. Yöntem yine hata yapar; orijinal $H$ enerjisini her adımda tam koruduğunu söyleyemeyiz.

## Verlet adımı nereden gelir?

$H=T(p)+V(q)$ ayrılabiliyorsa, yalnızca $V$ etkisiyle momentum güncellemesi ve yalnızca $T$ etkisiyle konum güncellemesi ayrı ayrı çözülebilir. Yarım momentum, tam konum, yarım momentum sırasıyla

$$
p_{n+1/2}=p_n-\frac h2V'(q_n),
$$
$$
q_{n+1}=q_n+hT'(p_{n+1/2}),\qquad p_{n+1}=p_{n+1/2}-\frac h2V'(q_{n+1})
$$

elde edilir. Bu adım **Störmer–Verlet** yöntemidir. Her alt akış simplektiktir, bileşkeleri de simplektiktir. Yöntem simetrik ve ikinci mertebedendir: yeterli düzgünlük ve sabit sonlu zaman aralığında küresel hata $O(h^2)$'dir [1].

Salınıcıda adım büyüklüğü yine önemlidir: $0<h<2$ aralığında Verlet'in doğrusal salınıcı haritası kararlı salınımlı davranış verir; daha büyük adımda simplektik olması kararlılığı kurtarmaz. Uygun koşullarda enerji hatası uzun süre sınırlı salınabilir, fakat bu her problemde veya değişken adımlı her uygulamada otomatik değildir.

## Kendiniz deneyin

$q_0=1$, $p_0=0$ ve $h=0.1$ alıp iki yöntemi 1000 adım çalıştırın. $H_n=(q_n^2+p_n^2)/2$ değerlerini karşılaştırın. Açık Euler'de $H_n=H_0(1+h^2)^n$ tam sonucunu sınama olarak kullanabilirsiniz. Ardından $h$'yi yarıya indirip hatanın nasıl değiştiğine bakın. Sayısal doğruluk, geometrik özellik ve hesap maliyetini ayrı ayrı değerlendirin.

## Alan korunumu ile kararlılık arasındaki fark

$H=(p^2+q^2)/2$ harmonik osilatöründe, adımı $h$ olan tekme-kayma simplektik Euler güncellemesi $p'=p-hq$, $q'=q+hp'$ olsun. $q,p$ sıralamasında dönüşüm matrisi

$$
A=\begin{pmatrix}1-h^2 & h\\-h&1\end{pmatrix}
$$

olur. $\det A=1$ faz düzleminde alanın korunduğunu gösterir. Özdeğerlerin toplamı $2-h^2$, çarpımı birdir. $0<h<2$ iken özdeğerler birim çemberde karmaşık eşleniktir. $h>2$ iken gerçek özdeğerlerden birinin mutlak değeri biri aşar ve genel bir başlangıç koşulu sayısal olarak büyür. Demek ki yöntem simplektik olsa bile zaman adımı kararlılığı belirler. Bu örnekte $h=2$ sınırında ayrıca çift özdeğer incelenmelidir.

Verlet yöntemi atomların zaman içindeki hareketini hesaplamak için de kullanıldı [3]. Bir kütleçekim yörüngesini uzun süre izlerken yöntemden beklediğimiz şey, enerjinin her adımda tam aynı çıkmasından ziyade, uygun adım boyutunda uzun süreli hata davranışının denetlenmesidir.

## Kaynakça

1. E. Hairer, C. Lubich ve G. Wanner, [“Geometric numerical integration illustrated by the Störmer–Verlet method”](https://www.math.mcgill.ca/gantumur/docs/down/gniverlet.pdf), *Acta Numerica* **12** (2003).
2. E. Hairer, C. Lubich ve G. Wanner, *Geometric Numerical Integration*, [doi:10.1007/3-540-30666-8](https://doi.org/10.1007/3-540-30666-8).
3. Verlet, [Computer Experiments on Classical Fluids. I. Thermodynamical Properties of Lennard-Jones Molecules](https://doi.org/10.1103/PhysRev.159.98) (1967).

<a href="/downloads/topic/q-07.md" download="topic-q-07.md">Markdown olarak indir (.md)</a>
