---
title: "Etkin tek cisim (EOB) formalizmi"
description: "Etkin tek cisim (EOB) formalizmi"
contentType: topic
status: ready
topicId: "Z.23"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Etkin tek cisim (EOB) formalizmi konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.23" data-record-type="topic"></div>

## İki cismi tek bir hareketle anlatmak

Newton mekaniğinde iki cismin göreli hareketini, indirgenmiş kütleli tek bir parçacığın etkili potansiyeldeki hareketine dönüştürebiliriz. Genel görelilikte iki cisim birbirlerinin oluşturduğu doğrusal olmayan geometriyi etkilediği için aynı basit dönüşüm doğrudan yeterli değildir. Yine de bu fikrin daha gelişmiş bir karşılığı kurulabilir mi?

Alessandra Buonanno ve Thibault Damour, 1999'da **etkin tek cisim (EOB)** yaklaşımını bu soruya yanıt olarak geliştirdiler [1]. Amaç, bilinen post-Newton sonuçlarını etkili bir geometri ve enerji eşlemesi içinde yeniden düzenleyerek birleşmeye yaklaşan hareket için kullanışlı bir model kurmaktı. Sonraki modeller ışınım tepkisi, dönme, gelgit ve sayısal görelilik bilgisiyle genişletildi.

## Newtoncu başlangıç

Kütleler $m_1,m_2$ için $M=m_1+m_2$, $\mu=m_1m_2/M$ ve $\nu=\mu/M$ tanımlayalım. $\nu$ simetrik kütle oranıdır ve $0<\nu\leq1/4$ aralığındadır; eşit kütlede $1/4$, aşırı kütle oranında sıfıra yaklaşır. Kütle merkezi çerçevesindeki Newton Hamiltonyeni

$$
H_N=\frac{p^2}{2\mu}-\frac{GM\mu}{r}
$$

olur. Böylece göreli konum, kütlesi $\mu$ olan etkin bir parçacığın hareketi gibi açıklanır.

## Göreli enerji eşlemesi

EOB'nin yaygın bir enerji eşlemesinde, $G=c=1$ birimlerinde gerçek toplam enerji ile etkin enerji için

$$
H_{\rm real}=M\sqrt{1+2\nu\left(\frac{H_{\rm eff}}\mu-1\right)}
$$

kullanılır [1]. Bu formülü küçük bağlanma enerjisiyle kontrol edelim. $H_{\rm eff}=\mu+E_{\rm eff}$ ve $|E_{\rm eff}|\ll\mu$ ise karekökün ilk terimleri

$$
H_{\rm real}=M+E_{\rm eff}+O(E_{\rm eff}^2)
$$

verir; çünkü $M\nu=\mu$. Böylece durağan kütle $M$ çıkarıldıktan sonra Newtoncu etkin enerjiye dönülür. Bu kontrol bütün yüksek mertebeli EOB eşlemesini kanıtlamaz, ancak normalizasyonun doğru sınırı verdiğini gösterir.

## Potansiyeller, dalgalar ve birleşme

Dönmesiz basit modellerde etkin geometri, $u=GM/(c^2r)$ değişkeninin fonksiyonlarıyla yazılır. Örneğin test parçacığı sınırında radyal potansiyelin önde gelen parçası $A(u)\to1-2u$ olur: Bu Schwarzschild sınırıdır. Sonlu $\nu$ düzeltmeleri ve yeniden toplama tercihleri belirli EOB modelinin parçasıdır.

Konservatif Hamiltonyen tek başına sarmal düşüş üretmez. Kütleçekim dalgasının taşıdığı enerji ve açısal momentumla tutarlı **ışınım tepkisi** de eklenir. Birleşme ve ringdown aşamalarında analitik bilgi, pertürbasyon teorisi ve sayısal görelilik verileri birlikte kullanılabilir [2]. Kalibre edilen parametrelerin geçerli olduğu kütle ve dönüş aralıkları bildirilmelidir; EOB tek bir değişmez formül değil, bir modelleme ailesidir.

## İki cisimden tek cisme: hesap

Konumları $\mathbf x_1,\mathbf x_2$ olan iki cisim için kütle merkezi $\mathbf X=(m_1\mathbf x_1+m_2\mathbf x_2)/M$, göreli konum ise $\mathbf r=\mathbf x_1-\mathbf x_2$ olsun. Hızları bu değişkenlerle yazıp kinetik enerjiye koyduğumuzda

$$
\frac12m_1v_1^2+\frac12m_2v_2^2=\frac12M\dot{\mathbf X}^{2}+\frac12\mu\dot{\mathbf r}^{2}
$$

elde edilir. İlk terim kütle merkezinin hareketidir; merkez durgun seçildiğinde geriye yalnızca indirgenmiş kütlenin göreli hareketi kalır. EOB'nin esin kaynağı bu sadeleşmedir. Göreli durumda eşleme bir koordinat değişiminden ibaret değildir: Hamiltonyenlerin post-Newton açılımlarının mertebe mertebe eşleştirilmesi gerekir [1].

## Sarmal hareketi nasıl elde ederiz?

Hamilton denklemleri, etkin Hamiltonyenden konum ve momentumun zamanla değişimini verir. Işınım tepkisi yoksa bu modelin enerji kaybı yoktur; bu yüzden ikili sistemin dalga yayarak içeri sarmal düşmesini üretemeyiz. Yaklaşık dairesel bir yörüngede enerji dengesi $dE/dt\simeq-\mathcal F$ olarak ifade edilir: $\mathcal F$ dışarı taşınan enerji akısıdır. Akı pozitifse bağlanma enerjisi daha negatif hâle gelir; yörünge küçülür ve frekans yükselir. Gözlenen dalga biçimindeki giderek sıklaşan salınımların temel fikri budur. Ayrıntılı modellerde ufka giren akı ve anlık enerji tanımlarının da dikkatle ele alınması gerekir.

Bir dalga biçimini hesaplarken son aşamada sarmal düşüş, birleşme ve oluşan cismin sönümlü salınımları uygun biçimde birleştirilir. Sayısal görelilik sonuçları, analitik modeli karşılaştırmak ve bazı sürümlerde kalibre etmek için kullanılır. Bu nedenle modelin eğitim ve sınama aralığının dışına taşması, özellikle sıra dışı kütle oranları veya dönmeler için, ek hata değerlendirmesi gerektirir [2, 3].

## Kaynakça

1. A. Buonanno ve T. Damour, [“Effective one-body approach to general relativistic two-body dynamics”](https://doi.org/10.1103/PhysRevD.59.084006), *Physical Review D* **59** (1999).
2. A. Buonanno ve T. Damour, [“Transition from inspiral to plunge in binary black hole coalescences”](https://doi.org/10.1103/PhysRevD.62.064015), *Physical Review D* **62** (2000).

3. A. Buonanno ve B. S. Sathyaprakash, [“Sources of Gravitational Waves: Theory and Observations”](https://arxiv.org/abs/1410.7832), *General Relativity and Gravitation: A Centennial Perspective* (2015).

<a href="/downloads/topic/z-23.md" download="topic-z-23.md">Markdown olarak indir (.md)</a>
