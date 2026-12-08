---
title: "Sıçrayan ve döngüsel kozmolojiler"
description: "Sıçrayan ve döngüsel kozmolojiler"
contentType: topic
status: ready
topicId: "Z.39"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Sıçrayan ve döngüsel kozmolojiler konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.39" data-record-type="topic"></div>

## Genişlemeden önce büzülme olabilir mi?

FLRW evrenini madde ve ışınım içeren basit çözümlerle geçmişe doğru izlediğimizde ölçek faktörü sıfıra yaklaşabilir. Bu, kullandığımız klasik modelin sonuna işaret eder; tek başına kuantum kütleçekiminin ne yapacağını söylemez. Bir araştırma olasılığı, evrenin önce büzülüp sonlu bir en küçük boyuttan sonra yeniden genişlemesidir. Buna **kozmolojik sıçrama** denir.

Döngüsel evren düşüncelerinin eski örnekleri vardır; modern sıçrama modelleri genel görelilik, alan kuramı ve kuantum kütleçekimi bağlamında farklı biçimlerde geliştirildi [1]. Hepsinin aynı mekanizmayı, aynı maddeyi veya aynı gözlemsel öngörüyü kullandığı söylenemez. Bazı modellerde sıçrama tek bir geçiştir, bazılarında birden fazla döngü önerilir.

## Sıçramanın yerel koşulları

Ölçek faktörü $a(t)>0$ olsun. Düzgün bir asgari noktada

$$
H=\frac{\dot a}{a}=0,\qquad \dot H>0
$$

koşulları, $\ddot a>0$ ile birlikte büzülmeden genişlemeye geçişi gösterir. $H=0$ anının tek başına sıçrama olduğunu söyleyemeyiz: bir maksimumda genişleme büzülmeye de dönebilir.

![Sıçrama sırasında ölçek faktörünün şematik davranışı](/diagrams/sicrama-olcek.svg)

## Düz genel görelilikte enerji koşulu

$c=1$ ve uzaysal eğrilik $k$ ile Friedmann denklemlerinin uygun birleşimi

$$
\dot H=-4\pi G(\rho+p)+\frac{k}{a^2}
$$

verir. $k=0$ olan düz evrende $\dot H>0$ için $\rho+p<0$ gerekir. İdeal akışkan için bu, sıçrama anında **null enerji koşulunun** ihlalidir. Sonuç yalnızca klasik Einstein denklemleri, düz FLRW geometri ve bu madde tanımı altında çıkar. Pozitif uzaysal eğrilik, değiştirilmiş kütleçekim veya kuantum düzeltmeleri varsayımları değiştirerek farklı yollar açabilir [1].

Basit bir matematik örneği $a(t)=a_b(1+t^2/t_b^2)$, $a_b,t_b>0$ olsun. $t=0$'da $H=0$ ve $\dot H=2/t_b^2>0$ bulunur. Bu fonksiyonu yazmak kendi başına onu üreten tutarlı bir madde kuramı bulunduğunu göstermez; Einstein denklemleri ve kararlılık ayrıca sınanmalıdır.

## Bir modelin cevaplaması gerekenler

Büzülme sırasında anizotropiler büyüyebilir; düz olmayan ve homojen olmayan pertürbasyonların kontrolü gerekir. Ayrıca seçilen alan kuramında hayalet veya gradyan kararsızlıkları, güçlü bağlaşım ve etkin kuramın geçerlilik sınırı incelenmelidir [1, 2]. Evrenin sonlu bir asgari ölçek faktörüne sahip olması, bütün eğrilik değişmezlerinin veya bütün geodeziklerin otomatik olarak düzenli olduğunu garantilemez.

Bir sıçrama modeli CMB, ilkel element bollukları ve yapı oluşumuyla uyumlu başlangıç pertürbasyonları üretmelidir. Şu anda böyle bir senaryo gözlemsel olarak doğrulanmış bir geçmiş olarak kabul edilmemelidir; karşılaştırılabilir kuramsal modeller ailesidir.

## Bir sıçramanın yakınında zamanı açalım

Düzgün bir minimumun $t=0$ anında olduğunu seçelim. $\dot a(0)=0$ olduğundan Taylor açılımı

$$
a(t)=a_b+\frac12\ddot a(0)t^2+O(t^3),\qquad a_b>0,\quad \ddot a(0)>0
$$

şeklindedir. Küçük negatif zamanlarda $\dot a<0$, küçük pozitif zamanlarda $\dot a>0$ olur: Önce büzülme, sonra genişleme vardır. Yalnızca $\dot a=0$ bilinseydi bunun bir maksimum mu, minimum mu olduğu söylenemezdi. Aynı şekilde bu yerel açılım evrenin çok daha önce ya da sonra nasıl davrandığını belirlemez.

## Düz evrende engel nereden çıkıyor?

Klasik düz FLRW modelinde ilk Friedmann denklemi $H^2=8\pi G\rho/3$'tür. Sıçrama anında $H=0$ olduğundan bu varsayımlar altında toplam $\rho=0$ gerekir. İkinci denklemden de $\dot H>0$ için toplam $\rho+p<0$ çıkar. Demek ki sıradan, pozitif yoğunluklu ve $\rho+p\geq0$ sağlayan tek bir ideal akışkanı alıp denklemleri değiştirmeden düz bir sıçrama elde edemeyiz. Bu, bütün sıçramaların olanaksızlığı değil; açıkça belirtilmiş varsayımların sonucudur [1].

## Döngülerde hatırlanması gerekenler

Bir kez sıçramakla sonsuz kez döngü yapmak aynı iddia değildir. Döngüsel bir model, her büzülme ve genişleme boyunca entropinin, anizotropinin ve küçük düzensizliklerin nasıl davrandığını da açıklamalıdır. Özellikle büzülme sırasında bazı katkılar hızla büyüyebilir; düzgün seçilmiş bir arka plan çözümü, yakınındaki bütün çözümlerin de düzgün kalacağını garanti etmez. Bu nedenle bir araştırmacı hem arka planı hem pertürbasyon denklemlerini ve geçerli oldukları enerji aralığını incelemelidir [1, 2].

## Bir döngü önceki döngüyü hatırlar mı?

Anizotropi içeren basit bir büzülen arka planda etkin kayma katkısı $a^{-6}$ gibi büyür. Korunan bir akışkanın basıncı $p=w\rho$ ve $w$ sabitse süreklilik denklemi $\rho\propto a^{-3(1+w)}$ verir. Oran $\rho_{\rm kayma}/\rho\propto a^{3(w-1)}$ olur. $w>1$ olduğunda büzülme sırasında oran azalır. Bu, ekpirotik büzülmenin bazı modellerde anizotropiyi bastırabilmesinin gerekçesidir. Sıçrama boyunca pertürbasyonların evrimi, kuvvetli bağlaşım ve döngüler arası entropi bilançosu yine ayrı ayrı sınanır. Steinhardt ve Turok'un 2002 önerisi bu tekrarlanan evrim fikrine tarihli bir örnektir [3].

## Kaynakça

1. R. Brandenberger ve P. Peter, [“Bouncing Cosmologies: Progress and Problems”](https://arxiv.org/abs/1603.05834), *Foundations of Physics* **47** (2017).
2. M. Koehn, J.-L. Lehners ve B. Ovrut, [“Nonsingular bouncing cosmology: Consistency of the effective description”](https://doi.org/10.1103/PhysRevD.93.103501), *Physical Review D* **93** (2016).
3. Steinhardt ve Turok, [A Cyclic Model of the Universe](https://doi.org/10.1126/science.1070462) (2002).

<a href="/downloads/topic/z-39.md" download="topic-z-39.md">Markdown olarak indir (.md)</a>
