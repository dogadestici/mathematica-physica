---
title: "Komar yükleri"
description: "Killing simetrileriyle Komar kütlesi ve açısal momentumun yüzey integralleri."
contentType: topic
status: ready
topicId: "I.02"
groupCode: "I"
prerequisites: ["D.03", "F.01"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "F.01"]
scope: |
  Killing akımları ve özdeşlikleri, Komar akımının türetimi, Hodge duali, Stokes, kütle ve açısal momentum, normalizasyon, Schwarzschild/Kerr, kozmolojik sabit ve sınır terimleri, durağan olmayan durumların sınırlamaları.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="I.02" data-record-type="topic"></div>

## Okuma rehberi

Bir uzayzamanın geometrisi zamanda değişmiyorsa, bu simetriyi kullanarak onun kütlesini bir yüzey integraliyle tanımlayabilir miyiz? Arthur Komar 1959’da bu soruyla ilişkili kovaryant bir yüzey integrali geliştirdi [1]. Bu, genel görelilikte enerjinin yerel olarak nerede bulunduğunu çözmekten farklı bir soruydu: Uygun simetri varsa, onun ürettiği toplam nicelik sınırdan okunabilir miydi?

Bu ayrım bir problemin hikâyesini de anlatır. Einstein’ın koordinata bağlı enerji ifadeleri genel bir yerel yoğunluğun güçlüğünü göstermişti; Noether’in 1918 teoremi simetrilerden korunum bağıntıları elde etmenin genel yolunu açıklamıştı. Komar’ın yaklaşımında bir **Killing vektörü**, yani metriği değiştirmeyen sürekli bir dönüşüm, yüzey yükünün ana girdisi olur. Şimdi bu yükün neden korunduğunu hesaplayalım.

## Killing vektöründen akıma

$(-,+,+,+)$ imzası ve $G=c=1$ kullanacağız. Bir $\xi^\mu$ Killing vektörü

$$
\nabla_\mu\xi_\nu+\nabla_\nu\xi_\mu=0
$$

koşulunu sağlar. İz alınca $\nabla_\mu\xi^\mu=0$ bulunur. Ricci tensörünü, aşağıdaki işaretli Killing özdeşliğiyle uyumlu eğrilik konvansiyonunda tanımlayalım:

$$
\nabla_\mu\nabla^\mu\xi^\nu=-R^\nu{}_{\rho}\xi^\rho.
$$

$F^{\mu\nu}=2\nabla^{[\mu}\xi^{\nu]}$ antisimetrik tensörünü alırsak, Killing denklemi ve özdeşlik

$$
\nabla_\mu F^{\mu\nu}=-2R^\nu{}_{\rho}\xi^\rho
$$

verir. Akımın diverjansı sıfırdır: Antisimetrik bir tensörün çift kovaryant diverjansında bağlantı komütatöründen gelen Ricci büzülmesi antisimetrik tensörle sıfırlanır. Bu nedenle uygun Stokes teoremiyle hacim akımı sınır akısına bağlanır. İşaretleri başka bir Riemann konvansiyonunda yazan kaynaklarla karşılaştırırken tanımlar birlikte çevrilmelidir.

## Kütle ve açısal momentum neden ayrı katsayılı?

$\xi=\partial_t$ sonsuzda birim zaman ötelemesine normalize edilmiş durağan Killing vektörü, $\xi^\flat=g_{\mu\nu}\xi^\nu dx^\mu$ ona karşılık gelen bir-form ve $*$ Hodge duali olsun. Asimptotik düz durumda, uygun yönelim ve sonsuzdaki iki-küreyle Komar kütlesi

$$
M_{\rm K}=-\frac1{8\pi}\lim_{r\to\infty}\int_{S_r}*d\xi^\flat
$$

olarak tanımlanır [2]. Eksenel Killing alanı $\psi=\partial_\phi$ için yaygın açısal momentum konvansiyonu ise

$$
J_{\rm K}=\frac1{16\pi}\lim_{r\to\infty}\int_{S_r}*d\psi^\flat
$$

şeklindedir. Katsayılar ve işaretler yüzey yönelimiyle birlikte seçilir; birini değiştirdiğimizde diğerlerini kontrol etmeliyiz. Zaman ve dönme yükleri için farklı katsayı kullanılması tarihsel literatürde “iki katsayısı” tartışmasına yol açmıştır; bunu bir denklemdeki yazım hatası sayamayız [3].

## Schwarzschild üzerinde hesap

Dış bölgede $f=1-2M/r$ ve $\xi=\partial_t$ için $\xi^\flat=-f\,dt$. Dolayısıyla

$$
d\xi^\flat=-f'(r)\,dr\wedge dt,\qquad f'(r)=\frac{2M}{r^2}.
$$

Seçtiğimiz yüzey yöneliminde $*d\xi^\flat=-2M\sin\theta\,d\theta\wedge d\phi$. İki-kürenin açısal integrali $4\pi$ olduğundan

$$
M_{\rm K}=-\frac1{8\pi}(-2M)(4\pi)=M.
$$

Burada $M$ geometrik kütledir; fiziksel kütleyle $M=GM_{\rm fiziksel}/c^2$ ilişkilidir. Schwarzschild dış bölgesi vakum olduğundan aynı yönelimle onu çevreleyen uygun kürelerde akı aynıdır. Bu sonuç her dinamik uzayzamanda her yüzey için değişmeyen kütle bulunduğu anlamına gelmez.

## Sınırlar ve araştırma bağlantısı

Durağan olmayan bir geometride uygun zamansı Killing vektörü olmayabilir. Kozmolojik sabit bulunduğunda $R_{\mu\nu}=0$ vakum ilişkisi de değişir; iç ve dış yüzeyleri karşılaştırırken hacim katkısını ve uygun arka plan/sınır koşullarını hesaba katmak gerekir. Kerr’de kütle ve dönme yükleri uygun simetri alanlarıyla hesaplanır; bir metrik katsayısını gelişigüzel entegre etmek yeterli değildir [2, 3].

Daha genel kuramlarda Noether yüklerinin değişimi Iyer–Wald yöntemine götürür. Rignon-Bret ve Speziale’nin 2024 çalışması [5], ışıksı sonsuzdaki BMS yüklerinin cebirini belirli sınır reçeteleriyle inceler. Bu ışınımlı durum, Komar’ın durağan simetriyle kurduğu yükle özdeş değildir; sınır koşullarının neden önemli olduğunu gösteren daha genel bir araştırma örneğidir.

## Kaynakça

1. Komar, A. (1959), [Covariant conservation laws in general relativity](https://doi.org/10.1103/PhysRev.113.934).
2. Cassani, D. (2021), [Black Holes and Semiclassical Quantum Gravity: Komar integrals](https://www.ggi.infn.it/laces/LACES19/BlackHoleLectures_LACES2019_online.pdf), ilgili yüzey yükü bölümleri.
3. Szabados, L. B. (2009), [Quasi-Local Energy-Momentum and Angular Momentum](https://doi.org/10.12942/lrr-2009-4).
4. Iyer, V. ve Wald, R. M. (1994), [Some Properties of Noether Charge and a Proposal for Dynamical Black Hole Entropy](https://arxiv.org/abs/gr-qc/9403028). Bu temel çalışma, güncel araştırmalarda kullanılan kuramsal çerçevedir.

5. Rignon-Bret, A. ve Speziale, S. (2024), [Center-less BMS charge algebra](https://arxiv.org/abs/2405.01526).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)

<a href="/downloads/topic/i-02.md" download="topic-i-02.md">Markdown olarak indir (.md)</a>
