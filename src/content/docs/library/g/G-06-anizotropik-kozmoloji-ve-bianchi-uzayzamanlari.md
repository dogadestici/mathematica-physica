---
title: "Anizotropik kozmoloji ve Bianchi uzayzamanları"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "G.06"
groupCode: "G"
prerequisites: ["G.05"]
prerequisiteReview: mapped
relatedTopics: ["G.05"]
scope: |
  Homojen ama anizotropik evrenler, üç boyutlu Lie cebirleri ve Bianchi sınıflandırması, Bianchi I, Kasner, Bianchi V ve IX, yöne bağlı ölçek faktörü, shear scalar, ortalama Hubble, anizotropi ölçüleri, Mixmaster, tekillik yakınında kaotik dinamik, madde modelleri.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="G.06" data-record-type="topic"></div>

## Okuma rehberi

Bir balonu her yönde aynı hızla şişirmek ile yumuşak bir hamuru bir yönde diğerlerinden daha hızlı uzatmak farklıdır. Bir uzay homojen olduğu hâlde genişleme hızının yönlere göre farklı olması da mümkündür. İşte anizotropik kozmolojinin çıkış sorusu budur: Evreni her yönde aynı kabul etmezsek denklemler neye dönüşür ve gözlemler hangi farklara izin verir?

Evrenin büyük ölçekte homojen olduğunu varsaydığımızda, her yönde aynı hızda genişlediğini de kabul etmek zorunda mıyız? Bir hamurun her noktasının aynı biçimde davranırken bir yönde diğerinden hızlı uzadığını düşünmek, bu iki varsayımın ayrı olabileceğini görmeye yardım eder.

Luigi Bianchi 1898’de üç boyutlu sürekli dönüşüm gruplarını sınıflandırırken bugünkü kozmolojik gözlemleri açıklamıyordu. Daha sonra bu matematiksel sınıflandırma, uzaysal olarak homojen evren modellerini düzenlemek için kullanıldı. Edward Kasner’ın 1921’deki boşluk çözümü de farklı yönlerde farklı genişleme örneği verdi ([özgün makale ve tarihsel açıklama](https://users.camk.edu.pl/akr/kasneredibiopap.grg.pdf)). Önce Bianchi I üzerinde bu yönlü hızların nasıl tanımlandığını görelim.

## Üç yön, üç ölçek

En basit örnek Bianchi I için $G=c=1$ ve $(-,+,+,+)$ işaretiyle

$$
ds^2=-dt^2+a_1(t)^2dx^2+a_2(t)^2dy^2+a_3(t)^2dz^2.
$$

Burada $a_i>0$ üç doğrultunun ölçek faktörleri, $t$ eşlik eden gözlemcinin öz zamanıdır. Metriğin katsayıları $x,y,z$'ye bağlı değildir: uzaysal ötelemeler homojenliği gösterir. Ama $a_1,a_2,a_3$ farklıysa her yön eşdeğer değildir. Düz FLRW, $a_1=a_2=a_3=a$ özel durumudur.

Yönlü genişleme hızları $H_i=\dot a_i/a_i$, ortalama ölçek $a=(a_1a_2a_3)^{1/3}$ ve ortalama hız $H=\dot a/a=(H_1+H_2+H_3)/3$ olsun. Son eşitlik, $\ln a=(\ln a_1+\ln a_2+\ln a_3)/3$ türetilerek görülür. Kaymanın büyüklüğünü

$$
\sigma^2=\frac12\sum_{i=1}^{3}(H_i-H)^2
$$

olarak tanımlayalım. $\sigma^2\geq0$ ve yalnızca üç yönlü hız eşitse sıfırdır. Kaymanın sıfır olması tek başına her Bianchi modelinin bütün fiziksel içeriğinin izotropik olduğunu söylemez; burada tanımımız Bianchi I metriğine ilişkindir.

![Üç yönde farklı ölçek değişimini gösteren şema.](/illustrations/bianchi-genisleme.svg)

## Kasner örneği: boşluk durağan demek değildir

$\rho=p=\Lambda=0$ ve $t>0$ iken $a_i=t^{p_i}$ deneyelim. $p_i$ sabit olduğunda $H_i=p_i/t$. Boşluk Einstein denklemleri sıfır olmayan değişken çözüm için

$$
p_1+p_2+p_3=1,\qquad p_1^2+p_2^2+p_3^2=1
$$

koşullarını verir [2, 3]. Örneğin $(-1/3,2/3,2/3)$ her ikisini de sağlar. $x$ yönü zamanla küçülürken $y,z$ yönleri büyür. Hacim $a_1a_2a_3=t$ ile büyüdüğünden ortalama genişleme pozitiftir; her yönün büyümesi gerekmez.

Bu örnekte $H=1/(3t)$. Sapmaların kareleri toplamı $2/(3t^2)$ olduğu için $\sigma^2=1/(3t^2)$. Demek ki ortalama genişleme ile yönler arasındaki farkı ayrı ayrı takip etmemiz gerekir. $p=(1,0,0)$ gibi özel Kasner seçimleri düz uzayzamanı farklı koordinatlarda verebilir; her $t=0$ koordinat sınırını otomatik olarak eğrilik tekilliği sayamayız.

## Maddenin rolü ve gözlemler

Anizotropik gerilmenin bulunmadığı Bianchi I modellerinde Einstein denklemleri $\dot\sigma_i+3H\sigma_i=0$ verir; burada $\sigma_i=H_i-H$. Dolayısıyla $\sigma_i\propto a^{-3}$ ve $\sigma^2\propto a^{-6}$. Bu, genişleme sırasında kaymanın azaldığını söyler; ancak madde basınçları, uzaysal eğrilik veya başka kaynaklar farklıysa aynı basit yasa otomatik olarak geçmez [3].

Planck işbirliği 2016’da mikrodalga arka planında belirli Bianchi şablonlarını sınadı [4]. Böyle bir analiz «her olası anizotropi tamamen dışlandı» anlamına gelmez: sonuç kullanılan modele ve veriye bağlıdır. Verma ve çalışma arkadaşları 2024’te Pantheon+ süpernova verilerini belirli bir Bianchi I modeliyle karşılaştırarak modele bağlı kısıtlar elde etti [5]. Bulgularını evrenin kesinlikle anizotropik olduğunun kanıtı diye okumamalıyız.

## Kaynakça

1. Bianchi, L. (1898), [Sugli spazii a tre dimensioni che ammettono un gruppo continuo di movimenti](https://doi.org/10.1007/BF01444283).
2. Kasner, E. (1921), [Geometrical theorems on Einstein's cosmological equations](https://users.camk.edu.pl/akr/kasneredibiopap.grg.pdf), tarihsel çözüm için ayrıca [3].
3. Grøn, Ø. ve Hervik, S., [Einstein's General Theory of Relativity](https://doi.org/10.1007/978-0-387-69200-5), homojen kozmolojiler; ayrıca [Scholarpedia: Bianchi universes](http://www.scholarpedia.org/article/Bianchi_universes).
4. Planck Collaboration (2016), [Planck 2015 results. XVIII. Background geometry and topology of the Universe](https://arxiv.org/abs/1502.01593).
5. Verma ve ark. (2024), [Constraints on Bianchi-I type universe with SH0ES anchored Pantheon+ SNIa data](https://doi.org/10.1088/1475-7516/2024/06/071).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [G.05 — Kozmolojinin matematiksel temelleri](/library/g/g-05-kozmolojinin-matematiksel-temelleri/)

<a href="/downloads/topic/g-06.md" download="topic-g-06.md">Markdown olarak indir (.md)</a>
