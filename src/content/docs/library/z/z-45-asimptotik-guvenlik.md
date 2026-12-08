---
title: "Asimptotik güvenlik"
description: "Asimptotik güvenlik"
contentType: topic
status: ready
topicId: "Z.45"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Asimptotik güvenlik konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.45" data-record-type="topic"></div>

## Bir kuram kısa mesafede neden zorlanır?

Bir kuramı farklı enerji ölçeklerinde kullandığımızda etkileşim katsayılarının değerleri değişebilir. Bu tek başına bir sorun değildir; kuantum alan teorisinde sıradan bir durumdur. Asıl soru, daha yüksek enerjilere gittiğimizde anlamlı ve öngörü gücü olan bir sınır bulunup bulunmadığıdır.

Genel göreliliği alışılmış pertürbasyon açılımıyla kuantumlaştırdığımızda, giderek daha yüksek mertebelerde yeni düzeltmeler gerekir. Steven Weinberg'in 1970'lerde ortaya koyduğu **asimptotik güvenlik** önerisi şu olasılığı açtı: Belki sorun, kuantum alan kuramının kendisinde değil, yalnızca zayıf etkileşim etrafındaki açılımda yatıyordur. Bağlaşım katsayıları yüksek enerjide sıfıra gitmek yerine sıfırdan farklı bir sabit noktaya yaklaşabilir. Martin Reuter'in 1998'de işlevsel renormalizasyon grubu ile yaptığı hesaplar bu fikri belirli yaklaşımlarda somut olarak araştırmanın yolunu açtı [1, 2].

## Ölçek ve sabit nokta

$k$ incelenen enerji ölçeği, $g_i(k)$ ise bir kuramı tarif eden **boyutsuz** bağlaşım sabitleri olsun. Renormalizasyon grubu akışı

$$
k\frac{dg_i}{dk}=\beta_i(g_1,g_2,\ldots)
$$

ile tanımlanır. $\beta_i$ fonksiyonları, ölçek değiştiğinde her parametrenin nasıl değiştiğini anlatır. Bütün beta fonksiyonlarının aynı anda sıfır olduğu $g_i^*$ noktasına **sabit nokta** denir. Sıfır bağlaşım noktasına Gaussian; en az bir uygun bağlaşımın sıfır olmadığı noktaya Gaussian olmayan sabit nokta denir.

Basit bir oyuncak örnekte $\beta(g)=2g-bg^2$, $b>0$ olsun. Sabit noktalar $g=0$ ve $g_*=2/b$'dir. $0<g<g_*$ için ölçek büyüdükçe $g$ artar; $g>g_*$ için azalır. Böylece bu tek değişkenli örnekte akış yüksek enerjide $g_*$'a yaklaşır. Bu cebirsel örnek tek başına kütleçekiminde böyle bir noktanın bulunduğunu kanıtlamaz; yalnızca fikri gösterir.

## Newton sabiti neden boyutsuzlaştırılır?

Dört boyutta $\hbar=c=1$ birimlerinde Newton sabiti $G$ enerji cinsinden eksi iki boyutuna sahiptir. Bu nedenle $g(k)=k^2G(k)$ boyutsuzdur. Eğer bu tanımla $g(k)\to g_*$ ise $G(k)\sim g_*/k^2$ elde edilir. Burada $G(k)$ belirli renormalizasyon tanımındaki ölçeğe bağlı bağlaşımdır; onu her deneyde ölçülen Newton sabitiyle veya doğrudan bir uzaklık fonksiyonuyla düşünmeden özdeşleştirmemeliyiz.

Sabit noktaya yaklaşmak tek başına yeterli değildir. Noktanın yakınındaki akışları doğrusallaştırıp kaç bağımsız parametrenin ölçümle belirlenmesi gerektiğine bakarız. Sonlu sayıda serbest parametreyle diğerlerinin öngörülebilmesi, yaklaşımın hedeflediği öngörü gücüdür [1, 2].

## Hesaplar neyi gösteriyor, neyi göstermiyor?

Pratikte etkili eylemde mümkün bütün terimler yerine sonlu bir alt küme seçilmesine **kesme** (*truncation*) denir. Farklı kesmelerde benzer sabit nokta işaretleri bulunması önemli bir araştırma sonucudur. Bununla birlikte seçimin, ayar koşulunun ve yaklaşık hesabın sonuca etkisi kontrol edilmeli; tam kuramda sabit noktanın varlığı ve fiziksel tutarlılık ayrı ayrı incelenmelidir [1, 3].

Bu yaklaşım, düşük enerjide genel göreliliği etkin alan kuramı olarak kullanmakla da çelişmez: Birincisi yüksek enerjiye uzanan olası tamamlamayı, ikincisi belirli düşük enerji aralığındaki hesapları konu alır. Asimptotik güvenlik bugün güçlü biçimde araştırılan bir adaydır; deneyle doğrulanmış nihai cevap değildir.

## Kaynakça

1. R. Percacci, [“Asymptotic Safety”](https://arxiv.org/abs/0709.3851), *Approaches to Quantum Gravity* (2009).
2. M. Reuter, [“Nonperturbative Evolution Equation for Quantum Gravity”](https://arxiv.org/abs/hep-th/9605030), *Physical Review D* **57** (1998).
3. M. Reuter ve F. Saueressig, [“Quantum Einstein Gravity”](https://arxiv.org/abs/1202.2274), *New Journal of Physics* **14** (2012).
4. A. Eichhorn, [“An Asymptotically Safe Guide to Quantum Gravity and Matter”](https://arxiv.org/abs/1810.07615), *Frontiers in Astronomy and Space Sciences* **5** (2019).

<a href="/downloads/topic/z-45.md" download="topic-z-45.md">Markdown olarak indir (.md)</a>
