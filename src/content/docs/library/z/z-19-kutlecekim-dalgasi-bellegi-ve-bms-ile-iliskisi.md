---
title: "Kütleçekim dalgası belleği ve BMS ile ilişkisi"
description: "Kütleçekim dalgası belleği ve BMS ile ilişkisi"
contentType: topic
status: ready
topicId: "Z.19"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kütleçekim dalgası belleği ve BMS ile ilişkisi konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.19" data-record-type="topic"></div>

## Dalga geçince her şey eski yerine döner mi?

Bir kütleçekim dalgasını çizerken çoğu zaman sıfır etrafında salınan bir eğri kullanırız. Gerçekten her sinyalin geçişinden sonra yakın iki serbest parçacığın uzaklığı tam eski değerine dönmek zorunda mıdır? Bazı süreçlerde cevap hayırdır: Dalga geçtikten sonra göreli konumda kalıcı bir değişim kalabilir. Buna **kütleçekim dalgası belleği** denir.

Belleğin doğrusal örnekleri 1970'lerde, doğrusal olmayan katkısı ise 1991'de Demetrios Christodoulou tarafından incelendi [1]. Daha sonraki çalışmalar bu kalıcı değişimi uzayzamanın sonsuzdaki simetrileri ve yumuşak graviton bağıntılarıyla ilişkilendirdi [2]. Tarihsel sonuçları tek bir kişinin tek bir tarihte bütün biçimleri bulduğu şeklinde özetlememeliyiz.

## İki parçacık ne ölçer?

Zayıf, uzak bölgedeki bir dalga için başlangıçta yakın ve yaklaşık serbest iki parçacığın ayrım vektörü $\xi^i$ olsun. TT ayarında ve önde gelen mertebede dalga geçişinden önce ve sonra

$$
\Delta\xi^i\simeq\frac12\Delta h^{\rm TT}_{ij}\,\xi_0^j,\qquad
\Delta h^{\rm TT}_{ij}=h^{\rm TT}_{ij}(+\infty)-h^{\rm TT}_{ij}(-\infty).
$$

$\xi_0$ başlangıç ayrımıdır. Örneğin yalnızca artı kutuplanmada $x$ doğrultusunda $\Delta h_+=10^{-21}$ ve başlangıç ayrımı $L=4\,\mathrm{km}$ seçilirse $\Delta L\simeq L\Delta h_+/2=2\times10^{-18}\,\mathrm m$ bulunur. Bu yalnızca ideal geometrik ölçek hesabıdır; belirli bir dedektörün doğrudan bu yer değiştirmeyi ölçebileceği sonucu değildir.

![Dalga geçişinden sonra kalıcı değişimi gösteren şematik sinyal](/diagrams/dalga-bellegi.svg)

## Doğrusal ve doğrusal olmayan katkı

Sonsuza kaçan veya son durumda farklı hızlarla hareket eden madde, uygun koşullarda **doğrusal/sıradan bellek** oluşturabilir. Kütleçekim dalgalarının kendileri enerji taşıdığından, onların enerji akısı da **doğrusal olmayan/null bellek** katkısına kaynak olur [1]. Bu ayrım, “bellek yalnızca maddenin kalıcı hareketidir” düşüncesinin neden eksik olduğunu gösterir.

Buradaki yer değiştirme belleği, literatürde incelenen hız belleği veya spin belleğiyle aynı tanım değildir. Bir sinyalin kısa bir süre ortalamasının sıfırdan farklı olması da tek başına sonsuz zamanlar arasında kalıcı belleğin kanıtı sayılmaz.

## BMS ile bağlantı

Asimptotik düz uzayzamanın gelecekteki ışınsal sonsuzluğu $\mathscr I^+$ yakınında, Bondi–Metzner–Sachs (**BMS**) grubu sıradan uzayzamansal ötelemeleri ve açıya bağlı **süperötelemeleri** içerir. Uygun sınır koşullarında dalga öncesi ve sonrası ışınsal veriler arasındaki fark, süperöteleme ile ilişkilendirilebilir [2].

Bu, dedektörün ölçtüğü etkinin “sadece koordinat seçimi olduğu” anlamına gelmez: karşılaştırılan iki serbest dünya çizgisi arasındaki bağıl değişim fiziksel olarak tanımlanabilir. BMS ifadesi sonsuzdaki geometrik açıklamadır; yerel dedektör cevabına geçerken mesafe, yönelim ve gözlem süresi ayrıca hesaplanmalıdır.

## Kaynakça

1. D. Christodoulou, [“Nonlinear Nature of Gravitation and Gravitational-Wave Experiments”](https://doi.org/10.1103/PhysRevLett.67.1486), *Physical Review Letters* **67** (1991).
2. A. Strominger ve A. Zhiboedov, [“Gravitational Memory, BMS Supertranslations and Soft Theorems”](https://arxiv.org/abs/1411.5745), *Journal of High Energy Physics* (2016).
3. M. Favata, [“The gravitational-wave memory effect”](https://arxiv.org/abs/1003.3486), *Classical and Quantum Gravity* (2010).

<a href="/downloads/topic/z-19.md" download="topic-z-19.md">Markdown olarak indir (.md)</a>
