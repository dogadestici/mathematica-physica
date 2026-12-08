---
title: "LISA ve aşırı kütle oranlı sarmallar"
description: "Uzay interferometrisi, LISA bilim hedefleri, EMRI sinyalleri ve Kerr parametre kestirimi."
contentType: topic
status: ready
topicId: "M.08"
groupCode: "M"
prerequisites: ["E.12", "M.03"]
prerequisiteReview: mapped
relatedTopics: ["E.12", "M.03"]
scope: |
  Uzay interferometrisi, LISA bilim hedefleri, EMRI sinyalleri ve Kerr parametre kestirimi.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="M.08" data-record-type="topic"></div>

## Neden bir dedektörü uzaya taşımak istiyoruz?

Yer tabanlı LIGO gibi interferometreler, Dünya'dan geçen ve saniyede onlarca veya yüzlerce kez salınabilen kütleçekim dalgalarına duyarlıdır. Çok daha yavaş, dakikalar ile saatler sürebilen salınımlar için kilometrelerce daha uzun kollar ve Dünya'daki düşük frekanslı sismik ortamdan uzak bir düzenek istenir. ESA'nın NASA katkılı **Laser Interferometer Space Antenna** (LISA) görevi bu pencere için geliştiriliyor [1, 2].

Fikir, serbest düşen kütleler arasındaki çok küçük uzaklık değişimlerini lazerle karşılaştırmaktır. 2015'te fırlatılan LISA Pathfinder, temel serbest düşüş ve hassas ölçüm teknolojilerini uzayda sınadı. LISA'nın kendisi henüz gözlem yapmıyor; ESA görev sayfasında fırlatma 2035 için planlanıyor ve takvim değişebilir [2]. Bu nedenle aşağıdaki kaynak sayıları ve ölçüm duyarlılıkları hedef veya model öngörüsüdür, gerçekleşmiş LISA gözlemi değildir.

## Üç araç, uzun lazer bağlantıları

Tasarımda üç uzay aracı yaklaşık eşkenar bir üçgen oluşturur; araçlar arası uzaklık yaklaşık 2.5 milyon kilometredir [1]. Her araç içindeki test kütleleri mümkün olduğunca serbest düşer. Araçlar arasındaki lazer bağlantılarının fazları karşılaştırılarak bağıl değişimler izlenir. Üçgen sabit bir rijit çubuk değildir: Araçlar Güneş çevresinde yörüngeler üzerinde ilerler ve kolların uzunluğu zamanla değişir.

Bu durum önemli bir alet sorununu ortaya çıkarır. Lazer frekansındaki küçük dalgalanmalar, farklı uzunluklardaki kollarda doğrudan çıkarılamayacak kadar büyük olabilir. **Zaman gecikmeli interferometri**, farklı bağlantılardaki verileri ışığın seyahat sürelerine göre geciktirerek uygun biçimde birleştirir ve lazer gürültüsünü bastırmayı amaçlar. Gerçek analiz, hassas mesafe bilgisi ve gürültü modellemesi gerektirir.

## EMRI: küçük bir cisim büyük kara deliğin çevresinde

**Aşırı kütle oranlı sarmal** ya da EMRI, yıldız kütleli kara delik gibi kompakt bir cismin çok daha büyük bir kara delik çevresinde yavaşça içeri sarmal hareketidir. Küçük kütle $\mu$, büyük kütle $M$ ve $\eta=\mu/M\ll1$ olsun. Örneğin $\mu=10M_\odot$ ve $M=10^6M_\odot$ için $\eta=10^{-5}$ çıkar. Kütle oranı küçük olsa da biriken yörünge fazı büyük olabilir; bu yüzden küçük düzeltmeler uzun gözlem boyunca önem kazanır.

En basit yaklaşımda küçük cisim Kerr geometrisinin geodeziğini izler. Ancak kendisinin oluşturduğu pertürbasyon yörüngeye geri etki eder: Buna **öz-kuvvet** denir. Bu geri etki enerji ve açısal momentum kaybıyla birlikte yörüngeyi yavaşça değiştirir. İlk yaklaşım, küçük cismin etkisini tümüyle yok sayarak uzun süreli sarmalı hesaplamak için yeterli değildir [3].

## Neden yörünge bir “harita” olabilir?

Kerr geometrisindeki genel bağlı yörüngelerde radyal hareket, kutupsal salınım ve azimutal dönme farklı karakteristik frekanslar taşır. Bu frekanslar ve zamanla değişimleri, merkezi kütle ve spin gibi parametrelere duyarlıdır. Uzun bir sinyalde çok sayıda evrenin izlenmesi, uzayzaman özelliklerini sınamak için zengin bilgi verebilir.

Bununla birlikte “Kerr geometrisinin haritasını çıkarmak” doğrudan bir fotoğraf çekmek değildir. Dedektörün lazer fazı verisi farklı kaynakların toplamı ve gürültü içerir; dalga biçimi modelleriyle eşleştirme yapılır. Kaynak sayısı, yörünge dağılımı, çevredeki madde etkileri ve yeterli öz-kuvvet hassasiyeti öngörüleri değiştirir. LISA'nın hangi EMRI'leri hangi doğrulukla ölçeceği, görev ve kaynak varsayımlarına bağlıdır.

## Pulsar dizileri ve yer dedektörleriyle ilişki

PTA'lar nanohertz ölçeğinde yıllara yayılan sinyallere; LISA daha yüksek, yaklaşık milihertz çevresindeki frekanslara; yer interferometreleri ise daha yüksek frekanslı kaynaklara bakar. Bunlar aynı ölçümün yinelenmesi değil, farklı kaynak kütleleri ve yörünge evrelerine açılan pencerelerdir. Bazı ikili sistemler uygun koşullarda farklı gözlemevlerinin bantlarından farklı zamanlarda geçebilir; bunun her kaynak için gerçekleşeceği varsayılmamalıdır.

## Kaynakça

1. P. Amaro-Seoane ve diğerleri, [“Laser Interferometer Space Antenna”](https://arxiv.org/abs/1702.00786), görev önerisi (2017).
2. ESA, [“LISA”](https://www.esa.int/missions/about-us/directorates/science/lisa/lisa), görev bilgileri.
3. L. Barack ve A. Pound, [“Self-force and radiation reaction in general relativity”](https://arxiv.org/abs/1805.10385), *Reports on Progress in Physics* **82** (2019).
4. S. Babak ve diğerleri, [“Science with the space-based interferometer LISA. V. Extreme mass-ratio inspirals”](https://arxiv.org/abs/1703.09722), *Physical Review D* **95** (2017).

<a href="/downloads/topic/m-08.md" download="topic-m-08.md">Markdown olarak indir (.md)</a>
