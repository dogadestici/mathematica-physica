---
title: "Quasinormal modlar ve kara delik spektroskopisi"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "J.05"
groupCode: "J"
prerequisites: ["J.01", "J.04"]
prerequisiteReview: mapped
relatedTopics: ["J.01", "J.04"]
conceptIds: ["qnm"]
scope: |
  Normal/QNM ayrımı, açık sistem ve sönüm, kompleks frekanslar, ufuk/sonsuzluk sınır koşulları, quasinormal spektrum, ringdown, Green fonksiyonları, WKB, Leaver continued fractions, pseudospectral yöntem, eikonal limit ve foton yörüngesi ilişkisinin sınırları, alternatif kütleçekim ve solucan deliklerinde QNM, spektroskopi.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="J.05" data-record-type="topic"></div>

## Okuma rehberi

Bir çana hafifçe vurduğumuzda yalnızca bir ses duymaz, zamanla sönen belirli titreşimler duyarız. Bir kara deliğin küçük bir bozulmaya verdiği yanıtı düşünürken bu benzetme işe yarar: Geometri de belirli frekanslarla salınıp dışarı dalga yayabilir. Ama kara delik bir çan gibi kapalı bir sistem değildir; enerji ufka ve uzaklara akabilir. Bu nedenle karşımıza çıkan frekanslar genellikle karmaşıktır.

1957’de Regge ve Wheeler, Schwarzschild geometrisinin küçük bozulmalara nasıl tepki verdiğini incelerken bir dalga denklemi elde etti [1]. Sonraki yıllarda kara deliğin belirli sönümlü titreşimleri incelendi; Edward Leaver 1985’te bunları hesaplamak için devamlı kesir yöntemini geliştirdi [2]. Kara deliğin “hangi notaları çaldığını” bilmek artık yalnızca matematiksel bir merak değildi: Eğer bu frekanslar ölçülürse geometrinin özellikleri sınanabilirdi.

14 Eylül 2015’te kaydedilen GW150914, birleşen kara deliklerden kütleçekim dalgalarının doğrudan gözlemiydi [3]. Daha sonra araştırmacılar birleşme sonrasındaki sönüm bölümünden birden fazla modu ayırt etmeye çalıştı. Bu araştırma programına **kara delik spektroskopisi** denir. Bir sinyalde bir dalga şeklinin görülmesiyle birçok bağımsız modun güvenilir ölçümü aynı iddia değildir.

## Normal moddan kuazinormal moda

Kapalı ve enerji kaybı olmayan ideal bir sistemde normal modların frekansları uygun koşullarda gerçektir. Kara delik pertürbasyonunda ise dış sınırdan dalga çıkar, ufuktan içeri dalga girer. Bu **açık sınır koşulları**, özdeğer problemini genel olarak öz-eşlenik kapalı sistem probleminden farklı hâle getirir.

Zamana bağlılığı $e^{-i\omega t}$ seçelim. $\omega=\omega_R+i\omega_I$ ise

$$
e^{-i\omega t}=e^{-i\omega_R t}e^{\omega_I t}.
$$

Sönüm için bu konvansiyonda $\omega_I<0$ gerekir. Örneğin $\omega=2-0.1i$ ise genlik $e^{-0.1t}$ ile azalır; sönüm zaman ölçeği $\tau=1/0.1=10$'dur. Frekansın birimi seçilen zaman biriminin tersidir. $e^{+i\omega t}$ kullanan bir kaynak sönüm işaretini ters yazar; formülü karşılaştırmadan önce konvansiyonu kontrol etmek gerekir.

## Ufukta ve sonsuzda ne isteriz?

Schwarzschild dış bölgesinde $dr_*/dr=(1-2M/r)^{-1}$ ve bir radyal değişken $\Psi\sim e^{-i\omega t}R(r_*)$ alalım. $r_*\to-\infty$ ufka, $r_*\to+\infty$ uzaysal sonsuza yaklaşır. Kuazinormal mod koşulları

$$
R\sim e^{-i\omega r_*}\quad(r_*\to-\infty),\qquad
R\sim e^{+i\omega r_*}\quad(r_*\to+\infty)
$$

şeklindedir: Gelecek ufkunda içeri, sonsuzda dışarı giden dalgayı seçiyoruz. Kerr’de ufuk yakınındaki fazda $\omega$ yerine $\omega-m\Omega_H$ görünür; $m$ eksenel indis, $\Omega_H$ ufkun açısal hızıdır. Karmaşık frekanslarda bu koşullar uygun analitik devamla yorumlanır; radyal fonksiyonun sabit zamanda büyümesi tek başına zamansal kararsızlık kanıtı değildir [4].

![Sönümlü titreşim ve genlik zarfı.](/illustrations/qnm-sonum.svg)

## Spektrumdan gözleme

Schwarzschild için boyutsal analiz $G=c=1$ birimlerinde frekansın $\omega\propto1/M$ ölçeğiyle değişmesini bekletir. Kerr’de frekans ayrıca boyutsuz dönmeye, mod indislerine ve seçilen sınır koşullarına bağlıdır. **Overtone**, aynı açısal ailede farklı sönüm derecesindeki bir başka moddur. Tek bir frekansı ölçmek, bütün olası geometrileri eşsiz biçimde belirlemek için genellikle yeterli değildir.

Green fonksiyonu yaklaşımında kuazinormal frekanslar uygun koşullarla tanımlanmış yanıt fonksiyonunun kutuplarıyla ilişkilidir. Ancak tam sinyal yalnızca bu kutuplardan oluşmak zorunda değildir: İlk darbe, geç-zaman kuyrukları ve olası diğer katkılar da bulunabilir [4]. WKB yaklaşımı belirli potansiyel ve mod rejimlerinde yararlıdır; Leaver’ın devamlı kesir yöntemi ise farklı bir sayısal yaklaşımdır. Yöntemlerin yakınsaması ve sınır koşulları ayrı ayrı sınanmalıdır.

2025’te kaydedilen GW250114 üzerine LIGO–Virgo–KAGRA analizi, birleşme sonrası sinyalde en az iki modun veriyi açıklamak için gerekli olduğunu ve ölçümlerin incelenen genel görelilik modeliyle uyumlu olduğunu bildirdi [5]. Bu, bütün alternatif kuramların elendiği veya her modun sınırsız hassasiyetle ölçüldüğü anlamına gelmez.

## Kaynakça

1. Regge, T. ve Wheeler, J. A. (1957), [Stability of a Schwarzschild Singularity](https://doi.org/10.1103/PhysRev.108.1063).
2. Leaver, E. W. (1985), [An analytic representation for the quasi-normal modes of Kerr black holes](https://doi.org/10.1098/rspa.1985.0119).
3. LIGO Scientific Collaboration ve Virgo Collaboration (2016), [Observation of Gravitational Waves from a Binary Black Hole Merger](https://doi.org/10.1103/PhysRevLett.116.061102).
4. Berti, E., Cardoso, V. ve Starinets, A. O. (2009), [Quasinormal modes of black holes and black branes](https://arxiv.org/abs/0905.2975).
5. LIGO–Virgo–KAGRA Collaboration, [Black Hole Spectroscopy and Tests of General Relativity with GW250114](https://arxiv.org/abs/2509.08099).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [J.01 — Pertürbasyon teorisinin matematiksel temelleri](/library/j/j-01-perturbasyon-teorisinin-matematiksel-temelleri/)
- [J.04 — Schwarzschild ve Kerr pertürbasyonları](/library/j/j-04-schwarzschild-ve-kerr-perturbasyonlari/)

<a href="/downloads/topic/j-05.md" download="topic-j-05.md">Markdown olarak indir (.md)</a>
