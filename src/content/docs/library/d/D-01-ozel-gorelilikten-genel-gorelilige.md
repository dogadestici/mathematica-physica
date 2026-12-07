---
title: "Özel görelilikten genel göreliliğe"
description: "Açıklamalar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "D.01"
groupCode: "D"
prerequisites: ["C.03", "C.04", "C.09"]
prerequisiteReview: mapped
relatedTopics: ["C.03", "C.04", "C.09"]
scope: |
  Newton mekaniğinin sınırları, ışık hızı, Lorentz dönüşümü, Minkowski uzayzamanı, dört-vektörler, öz zaman, relativistik enerji ve momentum, eylemsiz/ivmeli gözlemciler, Rindler koordinatları, eşdeğerlik ilkesi, kütleçekimsel zaman genişlemesi, kütleçekimin geometrikleştirilmesi. Tam bir özel görelilik kitabı yerine gerekli fiziksel temel.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="D.01" data-record-type="topic"></div>

## Okuma rehberi

Yere bıraktığımız bir taş düşer; Dünya çevresindeki bir uydu ise sürekli düşmesine rağmen yere ulaşmaz. Bu iki hareketi tek bir fikirle anlatabilir miyiz? Genel göreliliğe giden yol, önce uzay ve zaman ölçümlerinin gözlemciye bağlı olduğunu, sonra da serbest düşmenin uzayzaman geometrisiyle anlatılabileceğini fark etmekten geçer. Bu bölümde $(-,+,+,+)$ işaretini kullanacağız; $c$ boşluktaki ışık hızıdır [1, 2].

1905’te Einstein özel görelilikte ışık hızının bütün eylemsiz gözlemciler için aynı olması gerektiğini ele aldı. Fakat kütleçekim bu çerçeveye nasıl sığacaktı? 1907’de serbest düşen bir gözlemcinin yerel deneyimi üzerine düşünmesi, kütleçekim ve ivme arasındaki ilişkiyi yeni bir araştırma sorusuna dönüştürdü.

Einstein 1912–13’te Marcel Grossmann’ın yardımıyla diferansiyel geometrinin araçlarına yöneldi. Birlikte geliştirdikleri 1913 *Entwurf* denklemleri, 1915’te ulaşılan nihai alan denklemleriyle aynı değildi. Aradaki dönem farklı matematiksel ve fiziksel seçeneklerin sınandığı bir arayıştı [tarihsel inceleme](https://physicstoday.aip.org/features/arch-and-scaffold-how-einstein-found-his-field-equations). Aşağıda serbest düşüş fikrinin neden yerel olduğuna ve gelgit etkilerinin neden tamamen yok edilemediğine bakacağız.

## İki olay arasındaki aralık

Bir **olay**, belirli bir yerde ve belirli bir zamanda gerçekleşen şeydir. İki yakın olay arasındaki Minkowski aralığı

$$
ds^2=-c^2dt^2+dx^2+dy^2+dz^2
$$

şeklindedir. Farklı eylemsiz gözlemciler $dt$ ve $dx$ değerlerinde anlaşmayabilir; fakat bu birleşimin değeri üzerinde anlaşırlar. Eylemsiz gözlemci, başka kuvvetlerin etkisi yokken sabit hızla hareket eden gözlemcidir. $x$ doğrultusunda birbirine göre $v$ hızıyla giden iki böyle gözlemcinin koordinatları

$$
x'=\gamma(x-vt),\qquad t'=\gamma\left(t-\frac{vx}{c^2}\right),\qquad \gamma=\frac{1}{\sqrt{1-v^2/c^2}}
$$

ile ilişkilidir. Burada $|v|<c$ ve $y'=y$, $z'=z$ alınmıştır. Yerine koyarsanız $-c^2dt'^2+dx'^2=-c^2dt^2+dx^2$ bulursunuz. Zaman dönüşümündeki $x$ terimi, uzak olayların eşzamanlılığının gözlemciye bağlı olduğunu gösterir; yalnızca saatlerin yavaşlaması değildir [1].

## Saat ve enerji ne ölçer?

**Öz zaman**, bir saatin kendi dünya çizgisi boyunca ölçtüğü zamandır. Zamansı bir yol için $d\tau=\sqrt{-ds^2}/c$; sabit $v$ hızında $d\tau=dt/\gamma$ olur. Bu karşılaştırma aynı eylemsiz koordinatlarda verilen iki olay arasında yapılır; farklı yol izleyen saatlerin karşılaştırılması için yolların başlangıç ve bitiş olayları belirtilmelidir.

Dört-hız $u^\mu=dx^\mu/d\tau$, dört-momentum $p^\mu=mu^\mu$ ve $x^0=ct$ kullanıldığında $p^\mu=(E/c,\mathbf p)$ olur. Normu değişmezdir:

$$
E^2=|\mathbf p|^2c^2+m^2c^4.
$$

Durgun parçacıkta $E=mc^2$; sıfır durgun kütleli ışık için $E=c|\mathbf p|$ çıkar. Işığın kendi boyunca geçen bir öz zamanı yoktur; bu nedenle fotona ait bir durgun gözlemci tanımlamıyoruz.

## Asansörden eğriliğe

Penceresiz küçük bir asansörde serbest düşüyorsanız yanınızdaki küçük cisimler de sizinle birlikte düşer ve kısa bir süre için ağırlıksız görünür. **Zayıf eşdeğerlik ilkesi**, yeterince küçük test cisimlerinin serbest düşüşünün bileşimlerinden bağımsız olduğunu söyler. Einstein eşdeğerlik ilkesi daha güçlüdür: yeterince küçük bir serbest düşen laboratuvarda kütleçekimi dışındaki fizik yasaları özel göreliliktekine yaklaşır. Bu, her ivmeli laboratuvarın tüm bir kütleçekim alanıyla küresel olarak aynı olduğu anlamına gelmez [1, 2].

Dünya'nın iki farklı noktasına doğru düşen cisimlerin yolları tam paralel değildir. Böyle **gelgit etkileri**, laboratuvar küçültülse de yol ayrımının uygun ölçüsünde görülen eğrilikle ilişkilidir; tek bir noktada koordinat seçerek ortadan kaldırılamaz. Bu yüzden genel görelilikte $\eta_{\mu\nu}$ yerine konuma bağlı $g_{\mu\nu}$ metriğini kullanırız. Metrik saatlerin süresini ve ışık konilerini; bağlantı, serbest parçacıkların yerel hareketini belirler.

![Serbest düşüşte bir noktaya yönelen komşu yolların şeması.](/illustrations/genel-gorelilik-gelgit.svg)

Şema yalnızca gelgit etkisinin sezgisel bir resmidir: oklar gerçek uzayzaman geodeziklerinin bire bir çizimi değildir.

## İvmeli gözlemci ve kütleçekimsel saatler

Düz uzayzamanda $ct=\rho\sinh(a\eta/c)$, $x=\rho\cosh(a\eta/c)$ dönüşümüyle $x>|ct|$ bölgesinde Rindler koordinatları kurulur; $\rho>0$, $a$ sabit ivme boyutunda bir parametredir. Metrik

$$
ds^2=-\frac{a^2\rho^2}{c^2}d\eta^2+d\rho^2+dy^2+dz^2
$$

olur. Sabit $\rho$ gözlemcileri ivmelidir; metriğin alışılmadık görünmesi tek başına eğrilik olduğunu göstermez. Aslında bu uzayzaman hâlâ düzdür [1].

Zayıf ve durağan bir alanda, potansiyel $\Phi$ için $|\Phi|/c^2\ll1$ iken duran bir saatin süresi yaklaşık $d\tau\simeq(1+\Phi/c^2)dt$ olur. Daha yüksek potansiyelde duran saat, aynı koordinat zamanı aralığında daha fazla öz zaman kaydeder. Bu karşılaştırma seçilen durağan gözlemciler için geçerlidir.

Bu kuramın modern hesap uygulamalarından birinde Mendes ve ortakları [2025 ön baskılarında](https://arxiv.org/abs/2509.07291), kara delik çiftleri için Einstein denklemlerinin kısıtlarını sağlayan başlangıç verileri araştırıyor. Bu, eşdeğerlik ilkesinin yeni bir deneysel testi değil, denklemlerin sayısal kullanımına örnektir.

## Kaynakça ve devam

1. Sean Carroll, [*Lecture Notes on General Relativity*, §§1, 4](https://arxiv.org/abs/gr-qc/9712019): özel görelilik, eşdeğerlik ilkesi ve Newton limiti.
2. David Tong, [*General Relativity*, §1](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S1.html): serbest hareket ve eşdeğerlik ilkesi.

Bir sonraki bölüm, parçacıkların yanında uzayzamanın her noktasında değer alan alanları ve bu alanların hareket denklemlerini kurar.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [C.03 — Tensörler ve metrik geometrisi](/library/c/c-03-tensorler-ve-metrik-geometrisi/)
- [C.04 — Bağlantılar, paralel taşıma ve geodezikler](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/)
- [C.09 — Lorentz geometrisi ve nedensellik](/library/c/c-09-lorentz-geometrisi-ve-nedensellik/)

<a href="/downloads/topic/d-01.md" download="topic-d-01.md">Markdown olarak indir (.md)</a>
