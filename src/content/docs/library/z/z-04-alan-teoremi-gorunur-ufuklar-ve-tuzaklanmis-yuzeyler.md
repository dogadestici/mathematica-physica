---
title: "Alan teoremi, görünür ufuklar ve tuzaklanmış yüzeyler"
description: "Alan teoremi, görünür ufuklar ve tuzaklanmış yüzeyler"
contentType: topic
status: ready
topicId: "Z.04"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Alan teoremi, görünür ufuklar ve tuzaklanmış yüzeyler konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.04" data-record-type="topic"></div>

## Işığın iki yönde de daralması

Bir küre üzerindeki ışıklı noktaların aynı anda kısa bir ışık darbesi gönderdiğini düşünelim. Dışa giden ışık cephesinin alanı genellikle büyür, içeri gideninki küçülür. Yeterince güçlü kütleçekimde ise geleceğe yönelen iki ışık demetinin alanı da küçülebilir. Roger Penrose'un 1965'te kullandığı **tuzaklanmış yüzey** fikri bu yerel geometrik davranışı yakalar [1].

Bir yüzeyden çıkan ışın demeti boyunca kesit alanı elemanı $A$ olsun. Parametre $\lambda$ ile ilerlerken **açılım**

$$
\theta=\frac{1}{A}\frac{dA}{d\lambda}
$$

olarak tanımlanır. Daha genel olarak alan elemanının logaritmik türevi alınır. Geleceğe yönelen dış ve iç null normallere $\ell^a,n^a$ diyelim. İki açılım da negatifse kapalı yüzey geleceğe tuzaklanmıştır. Dış açılım sıfır, iç açılım negatifse **marjinal dışa tuzaklanmış yüzey** elde ederiz. Null normallerin pozitif yeniden ölçeklenmesi açılımın sayısal değerini değiştirir; sıfır ve işaret korunur.

![Olağan, marjinal ve tuzaklanmış yüzeylerde açılımlar](/diagrams/null-yuzeyler.svg)

## Schwarzschild'de açık hesap

$G=c=1$ ile içeri yönelen Eddington–Finkelstein koordinatlarında

$$
ds^2=-f(r)dv^2+2dv\,dr+r^2d\Omega^2,\qquad f(r)=1-\frac{2M}{r}.
$$

Geleceğe yönelen $\ell=\partial_v+\frac f2\partial_r$ ve $n=-\partial_r$ seçelim; bunlar $\ell\cdot n=-1$ sağlar. Kürenin alanı $4\pi r^2$ olduğundan, herhangi bir normal $k$ için $\theta_k=2k(r)/r$'dir. Böylece

$$
\theta_{(\ell)}=\frac{f(r)}r,\qquad \theta_{(n)}=-\frac2r.
$$

$r>2M$ için işaretler artı/eksidir; $r=2M$'de dış açılım sıfırdır; $r<2M$'de ikisi negatiftir. Bu hesap seçilen küresel kesitler ve normaller için yapılmıştır. $r=2M$ Schwarzschild'de hem bu kesitlerin marjinal yüzeyiyle hem olay ufkuyla örtüşür; dinamik durumlarda bu eşitlik genellikle geçerli değildir.

## Görünür ufuk ile olay ufku

Belirli bir uzaysı kesitte dışa doğru en dışta bulunan uygun marjinal yüzeye **görünür ufuk** denir; ayrıntılı tanım ve varlık seçilen kesite bağlıdır. **Olay ufku** ise gelecekteki ışınsal sonsuzluğa ulaşabilen olayların geçmişinin sınırıdır. Onu tam olarak belirlemek bütün geleceği bilmemizi gerektirir. Bu yüzden görünür ufuk yerel/kesitsel, olay ufku küresel bir kavramdır.

## Alan neden azalmaz?

Hawking'in klasik alan teoremi, uygun nedensellik ve düzgünlük varsayımları, null yakınsama koşulu $R_{ab}k^ak^b\geq0$ ve ufuk üreteçlerinin uygun geleceksel davranışı altında, olay ufku kesitlerinin alanının geleceğe doğru azalmadığını söyler [2]. Einstein denklemlerinde null enerji koşulu bu yakınsama koşulunu sağlar.

Fikrin çekirdeği null Raychaudhuri denklemidir. Afin parametreli ve dönüsüz bir null demette

$$
\frac{d\theta}{d\lambda}=-\frac12\theta^2-\sigma_{ab}\sigma^{ab}-R_{ab}k^ak^b.
$$

Sağ taraf belirtilen koşullarda pozitif değildir. Ufuk üretecinde negatif açılım uygun küresel varsayımlarla bağdaşmayan odaklanmaya götürür; dolayısıyla açılım negatif olamaz ve alan azalmaz. Bu paragraf ispatın fikridir; küresel varsayımlar ayrıntılı teoremin parçasıdır. Kuantum alanlarının etkileri klasik enerji koşullarını ihlal edebildiğinden Hawking ışımasıyla bu klasik sonucu doğrudan özdeşleştirmeyiz.

## Kaynakça

1. R. Penrose, “Gravitational Collapse and Space-Time Singularities”, *Physical Review Letters* **14** (1965), [doi:10.1103/PhysRevLett.14.57](https://doi.org/10.1103/PhysRevLett.14.57).
2. S. W. Hawking, “Gravitational radiation from colliding black holes”, *Physical Review Letters* **26** (1971), [doi:10.1103/PhysRevLett.26.1344](https://doi.org/10.1103/PhysRevLett.26.1344).
3. A. Ashtekar ve B. Krishnan, [“Isolated and Dynamical Horizons”](https://doi.org/10.12942/lrr-2004-10), *Living Reviews in Relativity* (2004).

<a href="/downloads/topic/z-04.md" download="topic-z-04.md">Markdown olarak indir (.md)</a>
