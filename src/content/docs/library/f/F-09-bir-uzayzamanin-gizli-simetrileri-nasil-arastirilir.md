---
title: "Bir uzayzamanın gizli simetrileri nasıl araştırılır?"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "F.09"
groupCode: "F"
prerequisites: ["F.01", "F.03"]
prerequisiteReview: mapped
relatedTopics: ["F.01", "F.03"]
scope: |
  Metrik analizi, koordinat bağımlılığı, Killing vektörü ve tensörü ansatzları, aşırı belirlenmiş PDE sistemleri, KY/CKY çözümleri, eğrilikten gelen gerekli koşullar, ayrılabilir koordinatlar, indirgenebilirlik, bağımsızlık testleri, Poisson parantezleri, integrallenebilirlik/süperintegrallenebilirlik, pertürbe geometride yaklaşık integraller, sembolik hesaplama, karşı örnekler, limit ve literatür kontrolleri. Bağımsız araştırma için uygulamalı yöntem dosyası.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.09" data-record-type="topic"></div>

## Okuma rehberi

Elimize yeni bir metrik verildiğini düşünelim. Önceki bölümlerdeki Kerr sabitine benzeyen başka bir korunum var mı? “Benziyor” diye varsaymak yeterli değildir. Bu bölüm, bir adayı bulmaktan onun gerçekten korunduğunu göstermeye kadar izlenebilecek bir araştırma yoludur [1, 2].

Carter Kerr geometrisini incelerken yalnızca bilinen simetrileri saymakla kalmadı; Hamilton–Jacobi denkleminde beklenmedik bir ayrılma buldu ([1968 makalesi](https://doi.org/10.1103/PhysRev.174.1559)). Bu olay bir araştırmacıya şu soruyu bırakır: Önümüzde yeni bir metrik varsa, görünür simetrilerin ötesinde böyle bir yapı bulunup bulunmadığını nasıl sistematik olarak ararız?

İşe metriği ve bağlantısını doğru hesaplayarak başlamak gerekir. Ardından denenmek istenen tensörün denklemi, elde edilen niceliğin korunumu ve bilinen sabitlerden bağımsızlığı ayrı ayrı sınanır. 2024’te Gray ve Kubizňák’ın belirli Kerr–NUT–AdS arka planlarında skaler simetri operatörlerine ilişkin [çalışması](https://arxiv.org/abs/2401.03553), bu araştırma çizgisinin güncel bir örneğidir. Seçtiğimiz bir ansatz içinde çözüm bulamamak ise genel bir yokluk teoremi değildir.

## Önce geometriyi tanıyın

Metriğin koordinatlarını, imzasını, parametrelerini ve hangi bölgede terslenebilir olduğunu yazın. Bir bileşende görülen ıraksama koordinat sorunundan kaynaklanabilir; koordinat değişmezleri ve uygun başka yamalar incelenmelidir. Metrik katsayıları bir koordinata bağlı değilse karşılık gelen koordinat vektörü yerel bir Killing adayıdır. Fakat yalnız bu yöntemle, seçilmiş koordinatlarda açık görünmeyen bütün simetrileri bulduğunuzu iddia edemezsiniz.

Sonra $\nabla_{(\mu}\xi_{\nu)}=0$ Killing denklemini ve ikinci dereceden simetri arıyorsanız $\nabla_{(\alpha}K_{\mu\nu)}=0$ sistemini kurun. Bilinmeyen bileşen sayısından daha fazla denklem çıkabildiği için sistem genellikle **aşırı belirlenmiştir**. Belirli bir ansatz, örneğin bütün bileşenlerin yalnız $r$'ye bağlı olması, problemi daraltır ama o varsayıma uymayan çözümleri baştan dışlar [1].

## Elle yapılabilen bir araştırma

Öklid düzleminde $g=dx^2+dy^2$ ve bilinmeyen simetrik $K_{xx},K_{xy},K_{yy}$ olsun. Bağlantı sıfırdır. Killing tensörü denkleminin bağımsız bileşenleri

$$
\partial_xK_{xx}=0,\quad \partial_yK_{yy}=0,\quad
\partial_yK_{xx}+2\partial_xK_{xy}=0,\quad
\partial_xK_{yy}+2\partial_yK_{xy}=0.
$$

Şimdi $K_{xx}=y^2$, $K_{xy}=-xy$, $K_{yy}=x^2$ adayını deneyelim. İlk iki türev sıfırdır; üçüncüsü $2y-2y=0$, dördüncüsü $2x-2x=0$ verir. Dolayısıyla

$$
K_{ij}u^iu^j=(yu^x-xu^y)^2
$$

korunur. Fakat burada durmayalım: Bu ifade dönme Killing alanından gelen açısal momentumun karesidir. Yeni bir Killing tensörü bulduk; ama yeni ve bağımsız gizli integral bulmuş olmadık. **İndirgenebilirlik kontrolü** bu ayrımı yapar.

## Bağımsızlık ve involüsyon ayrı kontrollerdir

$2n$ boyutlu faz uzayında aday sabitler $I_1,\ldots,I_k$ olsun. Fonksiyonel bağımsızlık için $dI_1,\ldots,dI_k$ diferansiyellerinin ilgili düzenli bölgede bağımsızlığı, eşdeğer olarak uygun Jacobian'ın rankı incelenir. Tek bir sayısal noktada rankın yüksek çıkması o nokta yakınında bilgi verir; bütün küresel bölgenin kanıtı değildir. Özel yörüngelerde rank düşebilir.

Ardından Poisson parantezlerini hesaplayın. Her $I_i$ için $\{I_i,H\}=0$ olması korunumu verir; Liouville integrallenebilirliği için seçilen $n$ integralin birbirleriyle de $\{I_i,I_j\}=0$ sağlaması gerekir. Ek bağımsız integrallerle süperintegrallenebilirlik, ayrı bir sayı ve bağımsızlık problemidir [1].

## Başka yapılar ve yaklaşık simetri

Antisimetrik bir aday için KY denklemi, kapalı CKY adayı için $dh=0$ ve ilgili CKY denklemi sınanır. Eğrilikten gelen uyumluluk koşulları bazı adayları elemekte yardımcıdır; gerekli koşulun sağlanması tek başına yeterli çözüm olduğu anlamına gelmez. Hamilton–Jacobi veya dalga denkleminin ayrılması da bir ipucudur; kullanılan metrik, alan ve koordinatlar belirtilmelidir.

Bir $g_\epsilon=g_0+\epsilon h+O(\epsilon^2)$ pertürbasyonunda aday $I_\epsilon=I_0+\epsilon I_1+O(\epsilon^2)$ yazıldığında **yaklaşık korunum** iddiası için $\{I_\epsilon,H_\epsilon\}=O(\epsilon^2)$ açıkça kontrol edilir. Bu, sonucun hangi bölgede ve ne kadar süre geçerli olduğunu tek başına belirlemez; uzun zamanlarda küçük hatalar birikebilir [2].

## Sembolik hesap nasıl kontrol edilir?

Bir bilgisayar cebiri sistemi metrik tersini, bağlantıyı, kovaryant türevleri ve parantezleri hesaplayabilir. Önce indis konumları ile bağlantı konvansiyonunu sabitleyin; sonra sistemin döndürdüğü **her bağımsız denklem bileşenini** yerine koyup sadeleştirin. İkinci bir kontrol olarak bilinen düz uzay veya Kerr limitine, boyutlara ve farklı düzenli koordinatlardaki tensörel sonuca bakın. Sayısal birkaç örnek hata yakalamaya yardımcıdır; sıfır olduğunu sembolik ispatlamaz. Çalışılan aralığı, kullanılan yazılımı ve varsayımları araştırma notuna kaydetmek sonucu yeniden üretilebilir kılar.

Song He ve Yi Li [2024 ön baskılarında](https://arxiv.org/abs/2407.11178) ters yönden de ilerliyor: Önce bir Killing tensörü belirleyip onunla uyumlu metrikler için diferansiyel denklemleri çözüyorlar. Bu, aşağıdaki “verilen metriğin simetrisini bul” yönteminin tamamlayıcı bir araştırma yoludur.

## Kaynakça

1. Valeri P. Frolov, Pavel Krtouš ve David Kubizňák, [“Black holes, hidden symmetries, and complete integrability”](https://arxiv.org/abs/1705.05482): Killing tensörleri, parantezler ve bağımsızlık.
2. Nicolas Yunes ve Leo C. Stein, [“Non-Spinning Black Holes in Alternative Theories of Gravity”](https://arxiv.org/abs/1101.2921): pertürbatif geometrilere örnek; yaklaşık korunumun verilen modelde ayrıca hesaplanması gerektiği unutulmamalıdır.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)
- [F.03 — Killing tensörleri ve gizli simetriler](/library/f/f-03-killing-tensorleri-ve-gizli-simetriler/)

<a href="/downloads/topic/f-09.md" download="topic-f-09.md">Markdown olarak indir (.md)</a>
