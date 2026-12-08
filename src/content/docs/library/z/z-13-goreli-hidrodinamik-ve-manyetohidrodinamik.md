---
title: "Göreli hidrodinamik ve manyetohidrodinamik"
description: "Göreli hidrodinamik ve manyetohidrodinamik"
contentType: topic
status: ready
topicId: "Z.13"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Göreli hidrodinamik ve manyetohidrodinamik konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.13" data-record-type="topic"></div>

## Akışkan dediğimizde neyi ortalıyoruz?

Bir yıldızın içindeki her parçacığı ayrı ayrı izlemek yerine küçük ama çok sayıda parçacık içeren bölgelerin ortalama yoğunluk ve hızını izleyebiliriz. Bu **akışkan yaklaşımı** ancak mikroskobik ölçekler ilgilendiğimiz makroskobik ölçeklerden yeterince ayrıldığında anlamlıdır. Göreli rejimde akışkan hızı ve basıncı enerji-momentum tensörüne birlikte girer; manyetik alan da kendi enerjisini ve gerilmesini taşır.

20. yüzyılda özel ve genel göreliliğin akışkan mekaniğiyle birleştirilmesi, ardından plazma fiziği ve sayısal astrofiziğin gelişmesi, nötron yıldızları ve kara delik çevrelerinin modellenmesini mümkün kıldı. Günümüzde genel göreli manyetohidrodinamik, yani GRMHD, güçlü alanlı plazmaların sayısal modellerinde kullanılır [1].

## İdeal akışkan denklemleri

İmza $(-,+,+,+)$ ve $c=1$ seçelim. $u^\mu u_\mu=-1$ ile $u^\mu$ akışkanın dört hızı, $\epsilon$ enerji yoğunluğu ve $p$ izotropik basınçtır. İdeal akışkan için

$$T^{\mu\nu}=(\epsilon+p)u^\mu u^\nu+pg^{\mu\nu}.$$

Madde sayısı yoğunluğu $n$ ile parçacık sayısı korunumunu $\nabla_\mu(nu^\mu)=0$, enerji-momentum korunumunu $\nabla_\mu T^{\mu\nu}=0$ yazarız. Akışkanın yerel durgun sisteminde $u=(1,0,0,0)$ ve metrik Minkowski biçimindeyse $T^{00}=\epsilon$, $T^{ii}=p$ bulunur. Yani enerji yoğunluğu ve üç yöndeki basınç açıkça görülür.

Küçük pertürbasyonlarda uygun adyabatik koşul altında ses hızının karesi $c_s^2=(\partial p/\partial\epsilon)_s$ ile belirlenir; türevde hangi entropi değişkeninin sabit tutulduğu modele göre tanımlanır. Fiziksel bir göreli modelde nedensellik ve kararlılık koşulları ayrıca kontrol edilmelidir. Durum denklemi olmadan korunum yasaları sistemi genel olarak kapanmaz.

## Manyetik alan eklemek

İdeal MHD yaklaşımı, akışkanın kendi durgun sisteminde elektrik alanın sıfır olduğunu varsayar:

$$F_{\mu\nu}u^\nu=0.$$

Bu, bütün gözlemcilerin elektrik alanı sıfır ölçeceği anlamına gelmez. Maxwell denklemleri, akışkan denklemleri ve uygun yük/akım modeli birlikte ele alınır. Alanın toplam enerji-momentum tensörüne katkısı, manyetik basınç ve alan çizgileri boyunca yönlü gerilmeler içerir. Bu yüzden manyetik alanı her zaman izotropik bir gaz basıncı gibi ekleyemeyiz.

İletkenliğin sonsuz kabul edildiği ideal sınır, yeniden bağlanma, direnç ve mikrofizik gibi süreçleri bütünüyle açıklamaz. Nötron yıldızı birleşmesi ve yığılma diski simülasyonlarında ağ çözünürlüğü, durum denklemi, radyasyon ve sınır koşulları sonucu etkiler [1, 2].

## TOV ile bağlantı

Akışkan statik, küresel simetrili, manyetik gerilmeler ihmal edilebilir ve basınç izotropikse korunum denklemi bir önceki bölümdeki TOV dengesine indirgenir. Güçlü manyetik alan veya dönme küreselliği ve izotropiyi bozabilir; o durumda TOV denklemini değişiklik yapmadan kullanmak yeterli değildir.

## Kaynakça

1. J. C. Gammie, C. F. McKinney ve G. Tóth, [“HARM: A Numerical Scheme for General Relativistic Magnetohydrodynamics”](https://doi.org/10.1086/374594), *Astrophysical Journal* **589** (2003).
2. J. P. Freidberg, *Ideal Magnetohydrodynamics*, Plenum Press (1987); genel göreli akışkan için E. Gourgoulhon, [“An Introduction to Relativistic Hydrodynamics”](https://arxiv.org/abs/gr-qc/0603009).

<a href="/downloads/topic/z-13.md" download="topic-z-13.md">Markdown olarak indir (.md)</a>
