---
title: "Kütleçekim dalgalarının matematiksel ve fiziksel yapısı"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "J.07"
groupCode: "J"
prerequisites: ["D.02"]
prerequisiteReview: mapped
relatedTopics: ["D.02"]
scope: |
  Dalga denklemleri, Green fonksiyonları, retarded çözümler, quadrupole, polarizasyon, frekans, inspiral/merger/ringdown, post-Newtonian, effective one-body, sayısal görelilik, self-force, memory, EMRI, Kerr integrallenebilirliğinin yörünge modellerindeki rolü. LIGO/Virgo/KAGRA/LISA bağlamı, gözlemsel iddiaları güncel kaynakla doğrula.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="J.07" data-record-type="topic"></div>

## Okuma rehberi

Birbirinin çevresinde dönen iki cisim, uzayzamanda değişen bir kütle dağılımı oluşturur. Bu değişim yeterli koşullarda uzaklara kütleçekim dalgaları taşıyabilir. Buradaki dalga, bir ortamın içinden yayılan sıradan bir ses dalgası değil; geometrinin ölçülebilir uzaklıklar üzerindeki zamanla değişen etkisidir.

Einstein 1916’da zayıf alan yaklaşımında kütleçekim dalgalarını araştırdı ve 1918’de ışınım hesabına ilişkin sonraki çalışmasını yayımladı [1]. Ancak dalgaların koordinat seçiminden bağımsız fiziksel etkisi ve enerji taşıması uzun süre tartışıldı. Hulse ve Taylor’ın 1974’te keşfettiği ikili pulsarın yörünge değişimi, genel göreliliğin ışınım öngörüsüyle karşılaştırılabilecek önemli bir dolaylı sınama sağladı [2].

14 Eylül 2015’te LIGO iki kara deliğin birleşmesinden gelen GW150914 sinyalini kaydetti; sonuç 2016’da açıklandı [3]. Böylece tarihsel denklem, kilometrelerce uzunlukta kollara sahip algılayıcılardaki çok küçük bir göreli uzunluk değişimiyle sınanabiliyordu. Tek bir ölçüm genel göreliliğin her olası koşulda eksiksiz olduğunu kanıtlamaz; fakat güçlü kütleçekim rejiminde yeni bir gözlem penceresi açar.

## Dalga, kutuplanma ve ölçüm

Düz arka plan yakınında vakumda uygun TT gauge için $\Box h_{ij}^{\rm TT}=0$ olur. Dalga $z$ yönünde ilerliyorsa enine düzlemde

$$
h_{ij}^{\rm TT}=
\begin{pmatrix}h_+&h_\times&0\\h_\times&-h_+&0\\0&0&0\end{pmatrix}.
$$

$h_+$ ve $h_\times$ iki bağımsız kutuplanma genliğidir. **Strain** $h$ boyutsuz göreli uzaklık değişimi ölçeğidir. Bir interferometrenin yanıtı, dalganın geliş yönüne, kutuplanmasına ve algılayıcı kollarının yönüne bağlıdır; tek bir kol uzunluğunun değişimiyle tüm kutuplanmaları her durumda eşsiz belirleyemeyiz.

## Kaynak neden kuadrupolle başlıyor?

Yavaş hareket eden, zayıf alanlı ve yalıtılmış bir kaynak için izsiz kütle kuadrupol momenti $Q_{ij}$ kullanılarak uzak bölgedeki önde gelen alan yaklaşık

$$
h_{ij}^{\rm TT}(t,\mathbf x)
=\frac{2G}{c^4R}\,\ddot Q_{ij}^{\rm TT}(t-R/c)
$$

olarak yazılır. $R$ kaynağa uzaklık, nokta kaynak zamanına göre türev ve TT üst işareti enine–izsiz izdüşümdür. $t-R/c$ **gecikmiş zaman**dır: Gözlenen etki kaynağın daha önceki durumundan gelir. Denklem yalnız bu yaklaşımın geçerli olduğu rejimde okunmalıdır; birleşmenin bütün şiddetli doğrusal olmayan evresini tek başına çözmez [4].

## Birleşmenin üç evresi

İkili sistem önce yavaşça birbirine yaklaşan **inspiral**, ardından güçlü alanlı **birleşme**, sonra yeni kara deliğin sönümlü **ringdown** evresinden geçer. Frekansın ve genliğin inspiralde artan karakterine İngilizcede *chirp* denir. Post-Newtoncu yaklaşım yavaş hız ve zayıf alan için seri açılımlar kurar; sayısal görelilik tam denklemleri hesaplamalı olarak çözerek birleşme evresine erişir. Etkin tek cisim (EOB) yaklaşımı bu bilgileri düzenlemenin başka bir yoludur. Çok büyük kütle oranlı ikililerde öz-kuvvet ve Kerr yörüngelerinin frekans yapısı ayrı önem kazanır.

![Inspiral, birleşme ve sönüm evrelerini gösteren şematik dalga.](/illustrations/gw-birlesme.svg)

2025’te gözlenen GW250114 üzerine LIGO–Virgo–KAGRA analizi, birleşme sonrası sinyalde birden fazla sönümlü modu inceleyerek kara delik spektroskopisi yaptı [5]. Uzay tabanlı LISA, Avrupa Uzay Ajansı liderliğinde hazırlanan bir görevdir; NASA’nın görev sayfası fırlatmayı 2030’ların ortası için planlandığını belirtiyor [6]. Bu gelecek görev, hâlihazırda yapılmış bir LISA gözlemi değildir.

## Kaynakça

1. Einstein, A. (1916), [Näherungsweise Integration der Feldgleichungen der Gravitation](https://edition-open-sources.org/media/sources/10/4/sources10chap2.pdf).
2. Hulse, R. A. ve Taylor, J. H. (1975), [Discovery of a pulsar in a binary system](https://doi.org/10.1086/181708).
3. LIGO Scientific Collaboration ve Virgo Collaboration (2016), [Observation of Gravitational Waves from a Binary Black Hole Merger](https://doi.org/10.1103/PhysRevLett.116.061102).
4. Maggiore, M., [Gravitational Waves, Vol. 1](https://doi.org/10.1093/acprof:oso/9780198570745.001.0001).
5. LIGO–Virgo–KAGRA Collaboration, [Black Hole Spectroscopy and Tests of General Relativity with GW250114](https://arxiv.org/abs/2509.08099).
6. NASA, [LISA görev sayfası](https://science.nasa.gov/mission/lisa/).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.02 — Klasik alan teorisi](/library/d/d-02-klasik-alan-teorisi/)

<a href="/downloads/topic/j-07.md" download="topic-j-07.md">Markdown olarak indir (.md)</a>
