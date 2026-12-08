---
title: "CMB fiziği: Sachs–Wolfe, akustik tepeler ve polarizasyon"
description: "CMB fiziği: Sachs–Wolfe, akustik tepeler ve polarizasyon"
contentType: topic
status: ready
topicId: "Z.31"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  CMB fiziği: Sachs–Wolfe, akustik tepeler ve polarizasyon konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.31" data-record-type="topic"></div>

## Gökyüzündeki çok küçük sıcaklık farkları

Kozmik mikrodalga arka planı (CMB), erken evrende ışığın maddeyle sık etkileştiği sıcak dönemden kalan ışımanın bugün gözlenen kısmıdır. Evren genişleyip soğudukça elektronlar ve çekirdekler nötr atomlar oluşturabildi; fotonların saçılma olasılığı azaldı ve ışık daha serbest yayılmaya başladı. Bu olay tek bir matematiksel anda gerçekleşmez: **son saçılma yüzeyi** sonlu kalınlıktaki bir dönem için yararlı bir yaklaşımdır.

Penzias ve Wilson 1965'te mikrodalga arka planı gözlediler. COBE'nin 1990'lardaki sıcaklık anizotropisi ölçümlerini sonraki balon ve uydu deneyleri izledi. WMAP ve Planck açısal tayfı ayrıntılı biçimde ölçerek akustik tepelerin kozmolojik bilgi taşımasını sağladı [1, 2].

## Gökyüzünü harmoniklere ayırmak

Gökyüzü yönü $\hat n$ için sıcaklık farkı $\Theta(\hat n)=\Delta T(\hat n)/\bar T$ olsun. Küresel harmoniklerle

$$
\Theta(\hat n)=\sum_{\ell=0}^{\infty}\sum_{m=-\ell}^{\ell}a_{\ell m}Y_{\ell m}(\hat n)
$$

yazılır. $\ell$ açısal ölçekle ilişkilidir: büyük $\ell$ genel olarak daha küçük açıları gösterir. İstatistiksel izotropi varsayımında açısal güç tayfı $C_\ell=\langle|a_{\ell m}|^2\rangle$ ile tanımlanır; açı parantezi uygun istatistiksel topluluk ortalamasıdır. Tek gökyüzü gözlemi, maske, gürültü ve **kozmik varyans** nedeniyle bu ortalamayı kusursuz ölçmez.

## Sachs–Wolfe ve akustik salınımlar

Fotonlar kütleçekim potansiyellerinden çıkarken frekansları değişir; ayrıca foton–baryon plazmasının yoğunluk ve hız dalgalanmaları sıcaklığa katkı yapar. Büyük açılarda, basit adyabatik madde-baskın ve uygun işaret koşullarında, sıradan Sachs–Wolfe katkısı yaklaşık $\Delta T/T\simeq\Phi/3$ biçiminde ifade edilir. Bu, gökyüzündeki tüm katkıların genel formülü değildir: yol boyunca değişen potansiyellerin **tümleşik Sachs–Wolfe** katkısı ve Doppler etkisi de vardır [1].

Erken foton–baryon plazmasında basınç ile kütleçekim rekabet eder ve akustik salınımlar oluşur. Farklı dalga sayıları son saçılma döneminde farklı evrededir; bazıları sıkışma veya seyrelme uçlarına yakın olduğunda güç tayfında tepeler oluşur. Tepe konumları ve yükseklikleri geometri, madde ve baryon miktarları gibi parametrelere bağlıdır.

![CMB açısal güç tayfındaki akustik tepelerin şematik gösterimi](/diagrams/cmb-akustik.svg)

Şekil ölçüm verisi değildir. Gerçek tayfta $\ell$, seçilen güç gösterimi, hata çubukları ve kozmolojik parametreler açıkça belirtilmelidir.

## Polarizasyon

Thomson saçılması, uygun açısal anizotropiye sahip ışığı doğrusal polarize edebilir. Gökyüzündeki polarizasyon örüntüsü dönüşüm özelliklerine göre **E** ve **B** kiplerine ayrılır. Birincil skaler pertürbasyonlar doğrusal mertebede E üretir; B kipleri tensör pertürbasyonlarından veya örneğin kütleçekimsel merceklenmeyle E'nin dönüşmesinden gelebilir. Bu nedenle herhangi bir B sinyalini otomatik olarak ilkel kütleçekim dalgası keşfi saymayız.

## Kaynakça

1. W. Hu ve S. Dodelson, [“Cosmic Microwave Background Anisotropies”](https://arxiv.org/abs/astro-ph/0110414), *Annual Review of Astronomy and Astrophysics* **40** (2002).
2. Planck Collaboration, [“Planck 2018 results. VI. Cosmological parameters”](https://arxiv.org/abs/1807.06209), *Astronomy & Astrophysics* **641** (2020).
3. R. K. Sachs ve A. M. Wolfe, [“Perturbations of a Cosmological Model and Angular Variations of the Microwave Background”](https://doi.org/10.1086/148982), *Astrophysical Journal* **147** (1967).

<a href="/downloads/topic/z-31.md" download="topic-z-31.md">Markdown olarak indir (.md)</a>
