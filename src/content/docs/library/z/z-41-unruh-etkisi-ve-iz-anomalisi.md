---
title: "Unruh etkisi ve iz anomalisi"
description: "Unruh etkisi ve iz anomalisi"
contentType: topic
status: ready
topicId: "Z.41"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Unruh etkisi ve iz anomalisi konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.41" data-record-type="topic"></div>

## Boşluk herkes için aynı mı görünür?

Bir laboratuvarda hiç parçacık bulunmadığını söylemek kolay görünebilir. Kuantum alan kuramında ise “parçacık” kavramı, alanı hangi zaman değişkenine göre çözümlediğimizle ve ölçüm aygıtının nasıl hareket ettiğiyle ilişkilidir. 1970'lerde Fulling, Davies ve Unruh'un çalışmaları, düzgün ivmelenen bir detektörün Minkowski vakumuna verdiği tepkinin eylemsiz bir detektörünkinden farklı olabileceğini gösterdi [1, 2].

William Unruh'un 1976 sonucunda, ideal olarak sonsuz süre sabit öz ivmeyle ilerleyen ve uygun biçimde kuantum alana bağlanan bir detektör, Minkowski vakumunda termal denge tepkisi gösterir. Bu, uzayda bütün gözlemcilerin kabul ettiği gerçek bir ısı banyosunun bulunduğunu söylemek değildir: kuantum hâli, detektörün dünya çizgisi ve ölçüm tanımı birlikte önemlidir.

## Sabit ivme ve sıcaklık

Öz ivmesi $a$ olan ideal detektörün Unruh sıcaklığı

$$
T_U=\frac{\hbar a}{2\pi c k_B}
$$

ile verilir. Burada $\hbar$ indirgenmiş Planck sabiti, $c$ ışık hızı ve $k_B$ Boltzmann sabitidir. Dünya yüzeyindeki $a\simeq9.8\,\mathrm{m/s^2}$ değerini yalnızca ölçek hesabında kullanırsak $T_U\simeq4\times10^{-20}\,\mathrm K$ elde ederiz. Bu, gündelik bir laboratuvarın ideal Unruh düzeneğiyle tüm koşullarda aynı olduğu anlamına gelmez; sonlu süre, çevresel ısı ve detektör özellikleri önemlidir.

Sabit ivmeli gözlemci Minkowski uzayzamanının yalnızca belirli bir **Rindler bölgesi** ile nedensel ilişki kurabilir. Minkowski vakumunun bu bölgeye kısıtlanmış korelasyonları, uygun zaman evrimi bakımından termal özellik taşır [2]. Benzer ufuk ve mod ayrışımı fikirleri Hawking etkisinde de görünür; ancak kara delik ışıması ile düz uzayda ivmeli detektör tepkisi aynı fiziksel düzenek değildir.

## Klasik iz neden kuantumda değişebilir?

Enerji-momentum tensörünün **izi**, $T^\mu{}_{\mu}=g^{\mu\nu}T_{\mu\nu}$'dür. Bazı klasik, kütlesiz konformal alan kuramlarında uygun tanımlanan tensörün izi sıfırdır. Kuantum kuramını eğri arka planda düzenleyip renormalize ederken bu klasik simetri tüm koşullarla birlikte korunamayabilir. Renormalize edilmiş beklenen izin sıfırdan farklı çıkmasına **iz anomalisi** veya konformal anomali denir [3].

Örnek olarak iki boyutlu, kütlesiz ve konformal gerçek skaler alan için uygun konvansiyonda

$$
\langle T^\mu{}_{\mu}\rangle=\frac{\hbar}{24\pi}R
$$

yazılır; $c=1$ ve $R$ iki boyutlu skaler eğriliktir. Eğrilik tensörünün işaret konvansiyonu ters seçilirse formülün işareti değişebilir. Dört boyuttaki anomali genel olarak Weyl tensörünün karesi, Euler yoğunluğu ve şemaya bağlı türev terimleri gibi farklı geometrik değişmezler içerir; bu basit iki boyutlu formül doğrudan dört boyuta taşınamaz [3].

Bir kontrol: Bu iki boyutlu örnekte $R=0$ olan düz bir bölgede yazılan eğrilik terimi sıfırdır. Bu sonuç her kuantum hâlinin enerji-momentum tensörünün tüm bileşenlerinin sıfır olduğu anlamına gelmez; yalnızca seçilen anomali ifadesinin izine ilişkindir.

## Ortak konu, farklı olgular

Unruh etkisi detektör tepkisi ve gözlemciye bağlı parçacık kavramıyla ilgilidir. İz anomalisi kuantum beklenen enerji-momentum tensörünün klasik ölçek simetrisini nasıl değiştirdiğiyle ilgilidir. İkisi eğri uzayzamanda kuantum alan kuramının parçalarıdır, fakat biri diğerinin doğrudan ispatı değildir.

## Bir dedektörü ısıtan yanıtı nasıl okuruz?

Sabit ivmeli ideal bir dedektörde enerji aralığı $\Delta E>0$ olsun. Sonsuz süreli durağan limitte uyarılma ve gevşeme oranlarının oranı $\exp[-\Delta E/(k_BT_U)]$ olur. $\Delta E=k_BT_U$ seçilirse yaklaşık $0.368$ elde edilir. Bu bir ayrıntılı denge ifadesidir ve dedektörün hareketi boyunca örneklediği korelasyonlara dayanır. İz anomalisi ise yeniden normalize edilen kuantum gerilim tensörünün izindeki geometrik katkıyla ilgilidir. Örneğin eğri arka planda klasik düzeyde konformal bir alanın izi, yeniden normalizasyonun ardından eğrilikle orantılı terimler içerebilir. Duff'ın 1977 çalışması bu ikinci hesap çizgisinin örneklerinden biridir [4].

## Kaynakça

1. W. G. Unruh, [“Notes on black-hole evaporation”](https://doi.org/10.1103/PhysRevD.14.870), *Physical Review D* **14** (1976).
2. L. C. B. Crispino, A. Higuchi ve G. E. A. Matsas, [“The Unruh effect and its applications”](https://arxiv.org/abs/0710.5373), *Reviews of Modern Physics* **80** (2008).
3. N. D. Birrell ve P. C. W. Davies, *Quantum Fields in Curved Space*, Cambridge University Press (1982).
4. Duff, [Observations on conformal anomalies](https://doi.org/10.1016/0550-3213(77)90410-2) (1977).

<a href="/downloads/topic/z-41.md" download="topic-z-41.md">Markdown olarak indir (.md)</a>
