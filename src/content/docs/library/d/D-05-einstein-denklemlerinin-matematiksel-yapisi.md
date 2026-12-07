---
title: "Einstein denklemlerinin matematiksel yapısı"
description: "Açıklamalar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "D.05"
groupCode: "D"
prerequisites: ["D.03", "C.05"]
prerequisiteReview: mapped
relatedTopics: ["C.05", "D.03"]
scope: |
  Doğrusal olmama, gauge/koordinat serbestliği, kısıt ve evrim denklemleri, harmonik koordinatlar, başlangıç değer problemi, ADM 3+1 ayrıştırması, lapse/shift, içsel/dışsal eğrilik, Gauss–Codazzi, Hamiltonyen ve momentum kısıtları, PDE sınıfları, varlık/teklik ve iyi konulmuşluk. Genel teoremlerin gerekli fonksiyon uzayları ve yerel/global koşulları.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="D.05" data-record-type="topic"></div>

## Okuma rehberi

Bir ipin bugünkü şeklini ve hızını biliyorsak daha sonra ne olacağını hesaplamaya çalışabiliriz. Einstein denklemlerinde de benzer bir soru vardır: uzayın bir andaki geometrisini verirsek gelecekteki uzayzaman belirlenir mi? Yanıt “evet, fakat verilen başlangıç verileri bazı kısıtları sağlamalı ve koordinat serbestliği hesaba katılmalıdır” biçimindedir [1, 2]. Bu bölümde $c=G=1$ ve $(-,+,+,+)$ kullanılır.

Bir taşın bugünkü konumunu ve hızını bilirsek Newton mekaniğinde, uygun koşullarda, sonraki hareketini hesaplamayı bekleriz. Genel görelilikte benzer soru çok daha inceliklidir: Uzayın bir andaki geometrisini ve onun değişimini verdiğimizde gelecekteki uzayzaman belirlenir mi? Üstelik bu veriler serbestçe seçilemez; Einstein denklemlerinin kısıtlarını sağlamalıdır.

Yvonne Choquet-Bruhat 1952’de Einstein denklemlerinin yerel başlangıç-değer problemine temel bir matematiksel yanıt verdi. Robert Geroch ile 1969’daki çalışma ise uygun başlangıç verilerinin maksimal küresel hiperbolik gelişimini ele aldı ([özgün makale](https://doi.org/10.1007/BF01645389)). Yerel varlık, küresel uzayzamanın her yerde tek ve tekilliksiz olduğu anlamına gelmez. Birazdan başlangıç verileriyle kısıtlar arasındaki ilişkiyi bu ayrımı koruyarak inceleyeceğiz.

## Neden sıradan bir dalga denklemi değil?

Einstein denklemleri metrik ve onun ikinci türevlerini içerir. Bağlantı metrik ve ilk türevlerinden, eğrilik ise bağlantının türevi ve bağlantı çarpımlarından oluştuğundan denklemler genel olarak **doğrusal değildir**. Aynı geometrinin farklı koordinatlarla anlatılabilmesi denklemlerde **koordinat/gauge serbestliği** yaratır: farklı sayısal metrik bileşenleri aynı fiziksel çözümü temsil edebilir.

Harmonik koordinatlar $\Box_g x^\mu=0$ koşulunu sağlar. Bu seçimde Einstein denklemlerinin baş terimi, metrik bileşenleri için eğri uzayzaman dalga işlemcisine benzer. Bu, uygun azaltılmış sistemin hiperbolik PDE yöntemleriyle incelenmesini sağlar; koordinat koşulunun ve kısıtların evrim boyunca korunması ayrıca gösterilmelidir [1, 3].

## Uzayzamanı dilimlemek

Bir uzayzaman bölgesini uzaysı $\Sigma_t$ yüzeyleriyle düşünelim. **İndüklenmiş metrik** $h_{ij}$ her dilimdeki uzaklıkları, **dış eğrilik** $K_{ij}$ ise bu dilimin uzayzamana nasıl yerleştiğini ve komşu dilimlerle ilişkisini anlatır. $n^\mu$ geleceğe yönelmiş birim normal, $K_{ij}=-\tfrac12\mathcal L_n h_{ij}$ tanımımızdır. $\mathcal L_n$ normal yönündeki Lie türevidir.

![Uzayzamanın uzaysı dilimlere ayrılmasını, normal ve zaman akışını gösteren şema.](/illustrations/adm-dilimler.svg)

Şekil yalnızca iki boyutlu bir şemadır: gerçek dilim üç boyutludur. Dilimler arasındaki koordinat zamanını $t$ seçince

$$
ds^2=-N^2dt^2+h_{ij}(dx^i+\beta^i dt)(dx^j+\beta^j dt)
$$

olur. **Lapse** $N$, normal doğrultudaki öz zaman aralığını koordinat zamanı ile ilişkilendirir; **shift** $\beta^i$, koordinat çizgilerinin dilim boyunca yana kaymasını gösterir. Bunlar fiziksel eğriliğin kendisi değil, dilimleme ve koordinat seçimiyle ilişkili alanlardır. $N>0$ ve uygun düzgünlük varsayılır.

## Başlangıç verileri serbestçe seçilemez

$D_i$, $h_{ij}$ ile uyumlu türev; ${}^{(3)}R$ dilimin skaler eğriliği; $K=h^{ij}K_{ij}$ olsun. Madde için $\rho=T_{\mu\nu}n^\mu n^\nu$ ve $j_i=-h_i{}^\mu T_{\mu\nu}n^\nu$ tanımlarıyla Einstein denklemlerinin normal doğrultudaki izdüşümleri

$$
{}^{(3)}R+K^2-K_{ij}K^{ij}=16\pi\rho+2\Lambda,
$$

$$
D_j(K^{ij}-h^{ij}K)=8\pi j^i
$$

şeklindedir. İlki **Hamiltonyen kısıtı**, ikincisi üç bileşenli **momentum kısıtı**dır. Bunlar $h_{ij}$ ve $K_{ij}$ başlangıç verilerinin her zaman bağımsız seçilemeyeceğini söyler. Denklemler, Gauss–Codazzi geometrik bağıntılarıyla Einstein denklemlerinin izdüşümlerinden elde edilir; kalan bileşenler evrimi belirler [2].

En basit kontrol: Minkowski uzayında sabit zaman dilimi için $h_{ij}=\delta_{ij}$, $K_{ij}=0$, $\rho=j^i=\Lambda=0$. Her iki taraf da sıfırdır. Bu sadece bir çözümdür; eğri bir uzayzamanın bazı dilimlerinde $K_{ij}=0$ olsa bile $h_{ij}$ düz olmak zorunda değildir.

## Varlık, teklik ve sınırlar

Bir problemin **iyi konulmuş** olması; uygun veri sınıfında çözümün varlığını, tekliğini ve verilere sürekli bağımlılığını gerektirir. Genel görelilikte teklik, koordinat dönüşümlerine karşılık gelen difeomorfizmler bakımından anlaşılır. Uygun düzgünlükte kısıtları sağlayan vakum başlangıç verileri, yerel bir uzayzaman gelişimi ve izometriye kadar tek bir maksimal küresel hiperbolik gelişim belirler. Yerel varlık tüm zamanlar boyunca düzgünlük, tekillik oluşmaması veya seçilen koordinatların her yerde geçerli kalması demek değildir [1, 3].

Hiperbolik, eliptik ve parabolik sınıflandırma, bir PDE'nin baş türev yapısına ilişkindir. İyi seçilmiş evrim sistemi dalga denklemine benzer hiperbolik yapı gösterebilir; kısıtları çözmek için kullanılan yöntemlerde eliptik denklemler ortaya çıkabilir. Bunları tüm Einstein denklemlerine koşulsuz tek bir etiket yapıştırmak gibi okumamak gerekir.

Mendes, Vu, Long, Pfeiffer ve Owen’ın [2025 ön baskısı](https://arxiv.org/abs/2509.07291), kara delik ikililerinin başlangıç verilerinde kısıtların sayısal çözümünü inceliyor. Soyut görünen Hamiltonyen ve momentum kısıtları, bu tür bir simülasyonda başlangıç geometrisini kurarken doğrudan karşımıza çıkar.

## Kaynakça

1. James Isenberg, [“Initial Value Problem in General Relativity”](https://arxiv.org/abs/1304.1960): başlangıç verileri, gelişim ve iyi konulmuşluk.
2. Éric Gourgoulhon, [*3+1 Formalism and Bases of Numerical Relativity*](https://arxiv.org/abs/gr-qc/0703035): dilimleme, kısıtlar ve işaret seçimi.
3. Hans Ringström, [*The Cauchy Problem in General Relativity*](https://doi.org/10.4171/053): matematiksel çerçeve ve teoremler.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [C.05 — Eğrilik tensörleri](/library/c/c-05-egrilik-tensorleri/)

<a href="/downloads/topic/d-05.md" download="topic-d-05.md">Markdown olarak indir (.md)</a>
