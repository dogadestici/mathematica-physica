---
title: "Dörtkutup formülü, çokkutup açılımları ve ışınım tepkisi"
description: "Dörtkutup formülü, çokkutup açılımları ve ışınım tepkisi"
contentType: topic
status: ready
topicId: "Z.17"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Dörtkutup formülü, çokkutup açılımları ve ışınım tepkisi konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.17" data-record-type="topic"></div>

## Değişen bir sistem nasıl dalga üretir?

Bir göle taş attığınızda dalganın enerjisi kıyıya taşınır. Kütleçekimde kaynak ve dalga arasındaki ilişki daha inceliklidir: Toplam kütle korunumu ve kütle merkezi hareketi nedeniyle yalıtılmış bir sistemin önde gelen kütleçekim ışınımı, elektromanyetizmada alışık olduğumuz elektrik dipolünden farklı olarak, genellikle **dörtkutup** düzeyindedir.

Einstein 1916–1918 yıllarında zayıf alan yaklaşımıyla kütleçekim dalgalarını inceledi. Sonraki onlarca yılda koordinat seçimi, enerji ve kaynak hareketinin tutarlı hesaplanması tartışıldı. Peters ve Mathews 1963'te ikili sistemlerin yörüngelerinden yayılan ışınımı hesaplayarak günümüzde hâlâ kullanılan önde gelen sonuçları verdi [1].

## Dörtkutup momenti

Yavaş hareket eden, zayıf iç alanlı ve yalıtılmış bir kaynak için kütle yoğunluğu $\rho$ ile izsiz kütle dörtkutup tensörünü

$$
Q_{ij}=\int \rho(t,\mathbf x)\left(x_i x_j-\frac13\delta_{ij}r^2\right)d^3x
$$

olarak tanımlayalım. İzsiz demek $\delta^{ij}Q_{ij}=0$ demektir. Kaynaktan çok uzakta, gözlem yönüne göre enine–izsiz (**TT**) izdüşümü alınmış dalganın önde gelen terimi

$$
h^{\rm TT}_{ij}(t,\mathbf x)=\frac{2G}{c^4R}\ddot Q^{\rm TT}_{ij}(t-R/c)
$$

şeklindedir. $R$ uzaklık, $t-R/c$ gecikmiş zaman ve nokta zamana göre türevdir. Formül, kaynağın dalga boyuna göre küçük olduğu ve gözlemcinin uzak dalga bölgesinde bulunduğu yaklaşımda kullanılır [1].

Açısal olarak toplam yayılan ortalama güç

$$
P_{\rm GW}=\frac{G}{5c^5}\left\langle\dddot Q_{ij}\dddot Q_{ij}\right\rangle
$$

olur. Tekrarlanan indisler toplanır; açılı ayraç uygun zaman ortalamasıdır. Dörtkutup sabitse veya en fazla doğrusal değişiyorsa üçüncü türev sıfır olduğundan bu mertebede güç çıkmaz. Bu tek formül tüm olası göreli kaynakların eksiksiz ışınımı değildir.

## Dairesel ikili örneği

Kütleler $m_1,m_2$, toplam kütle $M=m_1+m_2$, indirgenmiş kütle $\mu=m_1m_2/M$ ve yörünge ayrımı $a$ olsun. Newtoncu dairesel yörüngede $\Omega^2=GM/a^3$. Kütle merkezi çerçevesinde $\mathbf x=a(\cos\Omega t,\sin\Omega t,0)$ için $Q_{ij}=\mu(x_ix_j-\delta_{ij}a^2/3)$ yazılır.

$Q_{xx}$ ve $Q_{xy}$ içindeki zamana bağlı terimler $2\Omega$ frekansında salınır. Üç kez türev alıp indisleri topladığımızda $\dddot Q_{ij}\dddot Q_{ij}=32\mu^2a^4\Omega^6$ elde edilir. Böylece

$$
P_{\rm GW}=\frac{32}{5}\frac{G^4\mu^2M^3}{c^5a^5}.
$$

Dalgadaki baskın frekans bu yaklaşımda yörünge frekansının iki katıdır. Yörünge enerjisi $E=-G\mu M/(2a)$ ve önde gelen adyabatik enerji dengesi $\dot E=-P_{\rm GW}$ ise

$$
\dot a=-\frac{64}{5}\frac{G^3\mu M^2}{c^5a^3}<0.
$$

Ayrım azalır ve frekans artar. Bu **ışınım tepkisi**, dalganın taşıdığı enerjinin kaynak hareketine geri etkisidir. Denklem dairesel, yavaş ve zayıf alanlı yaklaşık model içindir; birleşmenin son evresinde tek başına güvenilir değildir.

## Enerji kaybını yörüngeye geri koyalım

Dairesel ve yavaş değişen bir Newtoncu ikilide toplam kütle $M$, indirgenmiş kütle $\mu$, ayrım $a$ olsun. Yörünge bağlanma enerjisi $E=-G\mu M/(2a)$ olduğundan $dE/da=G\mu M/(2a^2)>0$ çıkar. Yayılan güce $P>0$ dersek $dE/dt=-P$ ve dolayısıyla

$$
\dot a=-\frac{2a^2 P}{G\mu M}
=-\frac{64}{5}\frac{G^3\mu M^2}{c^5a^3}
$$

elde ederiz. Eksi işaretini, enerji kaybı nedeniyle daha sıkı bağlanan ve küçülen yörünge olarak okuyabiliriz. $a$ yarıya inince bu yaklaşımda $|\dot a|$ sekiz kat artar. Peters 1964'te ortalamalı evrim hesabını dışmerkezli yörüngeler için de geliştirdi [3]. Birleşmeye çok yakınken zayıf alan ve yavaş değişim kabulleri ayrıca sınanır.

## Kaynakça

1. P. C. Peters ve J. Mathews, [“Gravitational Radiation from Point Masses in a Keplerian Orbit”](https://doi.org/10.1103/PhysRev.131.435), *Physical Review* **131** (1963).
2. L. Blanchet, [“Gravitational Radiation from Post-Newtonian Sources and Inspiralling Compact Binaries”](https://doi.org/10.12942/lrr-2014-2), *Living Reviews in Relativity* (2014).
3. Peters, [Gravitational Radiation and the Motion of Two Point Masses](https://doi.org/10.1103/PhysRev.136.B1224) (1964).

<a href="/downloads/topic/z-17.md" download="topic-z-17.md">Markdown olarak indir (.md)</a>
