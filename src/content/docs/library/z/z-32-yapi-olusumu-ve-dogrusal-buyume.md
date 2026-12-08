---
title: "Yapı oluşumu ve doğrusal büyüme"
description: "Yapı oluşumu ve doğrusal büyüme"
contentType: topic
status: ready
topicId: "Z.32"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Yapı oluşumu ve doğrusal büyüme konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.32" data-record-type="topic"></div>

## Küçük yoğunluk farkı nasıl büyür?

Erken evrendeki yoğunluk her yerde tam aynı değilse biraz daha yoğun bir bölge çevresindeki maddeyi çekebilir. Fakat bütün süreç “yoğun olan her yer hemen çöker” kadar basit değildir: Evren genişler, basınç hareketi etkiler ve ışınım ile maddenin göreli önemi zamanla değişir.

Jeans'ın 1902'deki kararsızlık analizi, kütleçekim ile basınç arasındaki rekabet için temel bir başlangıçtır. Genişleyen bir evrende büyüme denklemlerinin geliştirilmesi ve kozmik arka plan ölçümleri, bu fikrin modern yapı oluşumu hesabına bağlanmasını sağladı [1]. Burada doğrusal ve Newtoncu yaklaşımın geçerli olduğu ölçeklere odaklanıyoruz.

## Yoğunluk karşıtlığı

Ortalama yoğunluk $\bar\rho(t)$ ve yerel yoğunluk $\rho(t,\mathbf x)$ için

$$\delta(t,\mathbf x)=\frac{\rho-\bar\rho}{\bar\rho}$$

tanımlayalım. $|\delta|\ll1$ ise doğrusal yaklaşım kullanılabilir. Örneğin $\delta=0.01$, yoğunluğun ortalamanın yüzde biri üzerinde olduğu anlamına gelir. $\delta\sim1$ olduğunda pertürbasyon çarpımlarını ihmal etmek genel olarak uygun değildir.

Basınçsız, kendi kütleçekimiyle etkileşen maddenin yeterince küçük ama doğrusal ve ufuk-altı ölçeklerdeki büyümesi için

$$\ddot\delta+2H\dot\delta-4\pi G\bar\rho_m\delta=0.$$

İkinci terim genişlemenin büyümeyi yavaşlatan katkısıdır; son terim kütleçekimsel kümelenmeyi temsil eder. Bu basit denklem ışınım basıncı, nötrino serbest akışı veya genel göreli tüm büyük ölçek etkilerini kapsamaz [1].

## Madde baskın evrende çözelim

Düz, basınçsız maddeyle dolu Einstein–de Sitter modelinde $a\propto t^{2/3}$, $H=2/(3t)$ ve $4\pi G\bar\rho_m=2/(3t^2)$'dir. $\delta=t^p$ deneyelim. Denklem

$$p(p-1)+\frac43p-\frac23=0$$

verir. Kökler $p=2/3$ ve $p=-1$'dir. Dolayısıyla

$$\delta(t)=A\,t^{2/3}+B\,t^{-1}=A' a+B'a^{-3/2}.$$

İlk terim büyüyen, ikincisi azalan kiptir. Birinci kip için ölçek faktörü iki katına çıkarsa doğrusal $\delta$ da iki katına çıkar; ama bu büyüme sonsuza kadar aynı denklemle sürdürülemez.

![Madde baskın evrende büyüyen ve azalan kipler](/diagrams/kozmik-buyume.svg)

## Gerçek evrende büyüme

Karanlık enerji genişlemeyi etkilediğinde büyüme genellikle $\delta\propto a$ yasasından yavaşlar. $D(a)$ doğrusal büyüme faktörü ve $f=d\ln D/d\ln a$ büyüme hızıdır. Galaksi kümelenmesi, merceklenme ve kırmızıya kayma uzayı bozulmaları bu büyümeye duyarlıdır. Galaksiler maddenin kusursuz izleyicileri değildir; **galaksi yanlılığı**, gözlem seçimi ve doğrusal olmayan evrim modellenmelidir [1].

## Kaynakça

1. D. Huterer, [“Growth of Cosmic Structure: Probing Dark Energy Beyond Expansion”](https://arxiv.org/abs/2212.05003), *Astronomy and Astrophysics Review* **31** (2023).
2. P. J. E. Peebles, *The Large-Scale Structure of the Universe*, Princeton University Press (1980).

<a href="/downloads/topic/z-32.md" download="topic-z-32.md">Markdown olarak indir (.md)</a>
