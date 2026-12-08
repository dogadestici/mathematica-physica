---
title: "WKB ve asimptotik analiz"
description: "Küçük parametre açılımları, dönüm noktaları ve eşleştirme."
contentType: topic
status: ready
topicId: "Q.04"
groupCode: "Q"
prerequisites: ["J.01"]
prerequisiteReview: mapped
relatedTopics: ["J.01"]
scope: |
  Küçük parametre açılımları, dönüm noktaları ve eşleştirme.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Q.04" data-record-type="topic"></div>

## Yaklaşık çözüm neden işe yarar?

Bir denklemi tam olarak çözememek, onun hakkında hiçbir şey söyleyemeyeceğimiz anlamına gelmez. Bazen dalganın biçimi bulunduğu yere göre çok hızlı, ortamın özellikleri ise yavaş değişir. Küçük dalgalara yakından, arka plana uzaktan bakarsak hesap sadeleşir. Wentzel, Kramers ve Brillouin 1926'da kuantum mekaniği bağlamında bu tür bir yaklaşım geliştirdiler; adlarının baş harfleriyle WKB diye anılır. Benzer asimptotik düşüncelerin daha eski kökleri de vardır [1].

**Asimptotik yaklaşım**, seçilen bir parametre belirli bir sınıra giderken hatası kontrol edilen bir yaklaşık ifadedir. Her yerde geçerli kesin bir eşitlik değildir. Kuantum örneğinde küçük parametreyi $\hbar$ üzerinden takip ederiz; fiziksel olarak asıl karşılaştırma, eylem ölçeğiyle $\hbar$ arasındadır.

## Bir boyutta WKB türetimi

Zamandan bağımsız Schrödinger denklemini

$$
-\frac{\hbar^2}{2m}\psi''+V(x)\psi=E\psi
$$

olarak yazalım. $E>V(x)$ bölgesinde klasik momentum büyüklüğü $p(x)=\sqrt{2m(E-V(x))}$'dir. $\psi=A(x)e^{iS(x)/\hbar}$ biçimini deneyelim. Yerine koyup $\hbar$'nın en düşük mertebesini toplarsak $S'^2=p^2$, yani $S'=\pm p$ çıkar. Sonraki mertebe $2A'S'+AS''=0$ verir; buradan $A\propto p^{-1/2}$ bulunur. Böylece

$$
\psi(x)\approx \frac{C_+}{\sqrt{p(x)}}e^{\frac{i}{\hbar}\int^x p(s)ds}+\frac{C_-}{\sqrt{p(x)}}e^{-\frac{i}{\hbar}\int^x p(s)ds}.
$$

İntegralin alt sınırı sabit faza yedirilebilir. $p$ sabitse bu ifade tam düzlem dalgalarına döner. Yaklaşımın yerel koşullarından biri $\hbar |p'|/p^2\ll1$ olmasıdır: momentum bir dalga boyu boyunca fazla değişmemelidir.

## Dönüm noktasında dikkat

$E=V(x)$ ise $p=0$ olur. Yukarıdaki genlik ıraksar; bu, fiziksel dalganın zorunlu olarak sonsuz olduğu anlamına gelmez, kullandığımız yaklaşımın o noktada bozulduğunu gösterir. Basit dönüm noktasının yakınında denklem Airy fonksiyonlarıyla yaklaşık çözülür ve iki taraftaki WKB çözümleri eşleştirilir [2].

$E<V$ bölgesinde $\kappa=\sqrt{2m(V-E)}$ tanımlarsak çözümler salınımlı olmak yerine yaklaşık $\kappa^{-1/2}e^{\pm\int\kappa dx/\hbar}$ biçiminde büyür veya azalır. İki basit dönüm noktası $a,b$ arasındaki kalın bir engelde, ek koşullar altında iletim olasılığının baskın üstel çarpanı

$$
T\sim\exp\left[-\frac{2}{\hbar}\int_a^b\kappa(x)\,dx\right]
$$

olur. Ön çarpan ve eşleştirme probleme bağlıdır; bu ifade her engel için kesin eşitlik değildir [1].

## Kara delik dalgalarıyla ilişki

Kara delik pertürbasyonlarında da etkin potansiyel içeren dalga denklemleri çıkar. Uygun rejimlerde WKB ile saçılma veya quasinormal modlar yaklaşık incelenir. Ancak modların sönümlü ve sınır koşullarının genellikle giden/ufka düşen türden olması, yukarıdaki kapalı kuantum sistemi hesabını doğrudan aynen kullanmamızı engeller. Önce denklemi ve sınır koşullarını açıkça belirtmeliyiz.

## Yaklaşımın sınırını sayıyla görelim

$y''+k(x)^2y=0$ olsun ve $k>0$ olsun. $y=k^{-1/2}e^{i\int k\,dx}$ ifadesini denklemde yerine koyarsak, fazdan gelen $k^2$ terimleri birbirini götürür. Geriye $y$ ile çarpılan

$$
\frac{3(k')^2}{4k^2}-\frac{k''}{2k}
$$

kalır. Bu artığı, denklemde tuttuğumuz $k^2$ ölçeğiyle karşılaştırırız. Örneğin boyutsuz $x>0$ için $k=\sqrt{x}$ seçersek artık $5/(16x^2)$, göreli ölçek ise $5/(16x^3)$ olur. $x$ küçülürken yaklaşımın niçin bozulduğunu açıkça görüyoruz. Basit bir dönüm noktasında katsayının doğrusal açılımı Airy denklemini verir. Kara delik kipleri için potansiyel tepesine dayalı WKB hesabı ayrı bir sınır değer problemidir. Iyer ve Will 1987'de bu problem için yüksek mertebeli terimleri geliştirdi [3].

## Kaynakça

1. B. Zwiebach, [*Semiclassical approximation*, MIT OpenCourseWare](https://www.ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/bf207c35150e1f5d93ef05d4664f406d_MIT8_06S18ch3.pdf).
2. NIST DLMF, [Büyük parametreli diferansiyel denklemler ve dönüm noktaları](https://dlmf.nist.gov/2.8).
3. Iyer ve Will, [Black-hole normal modes: A WKB approach](https://doi.org/10.1103/PhysRevD.35.3621) (1987).

<a href="/downloads/topic/q-04.md" download="topic-q-04.md">Markdown olarak indir (.md)</a>
