---
title: "Dünya çizgisi etkin alan teorisi"
description: "Dünya çizgisi etkin alan teorisi"
contentType: topic
status: ready
topicId: "Z.22"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Dünya çizgisi etkin alan teorisi konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.22" data-record-type="topic"></div>

## Bir yıldızın bütün atomlarını izlemek zorunda mıyız?

İki kompakt cismin birbirine uzak olduğu bir yörüngede, her cismin içindeki tüm mikroskobik parçacıkları tek tek çözmek gereksiz olabilir. Cismin boyutu $R$, yörünge ölçeği $r$'den çok küçükse uzun mesafeden görülen etkileri birkaç parametreyle temsil etmeye çalışırız. **Etkin alan teorisinin (EFT)** temel fikri budur: İlgilenilen ölçek için gerekli serbestlik derecelerini ve izin verilen etkileşimleri açıkça düzenlemek.

Goldberger ve Rothstein 2000'lerin ortasında, kompakt cisimlerin kütleçekimsel iki cisim problemine dünya çizgisi EFT yöntemini uyguladılar [1]. Parçacık fiziğindeki alan teorisi araçları burada klasik bir probleme uyarlanıyordu: Hesapta diyagram kullanılması, sonucun zorunlu olarak kuantum olması demek değildi.

## Noktasal terim

$c=1$ ve $(-,+,+,+)$ imzasında, spinsiz ideal bir cismin dünya çizgisi $z^\mu(\lambda)$ için eylemi

$$
S_{\rm pp}=-m\int d\tau=-m\int d\lambda\sqrt{-g_{\mu\nu}\dot z^\mu\dot z^\nu}.
$$

Burada $m$ kütle, $\tau$ öz zaman ve nokta seçilen $\lambda$ parametresine göre türevdir. Dünya çizgisini değiştirip uç noktaları sabit tutarak bu eylemi varye edersek geodezik denklemi elde edilir. Bu, noktasal terimin sınırlı fakat iyi tanımlanmış başlangıç noktasıdır.

Toplam eyleme kütleçekim alanının eylemi ve her cismin dünya çizgisi katkısı eklenir. Ölçeklere göre bazı alan kipleri etkin biçimde hesap dışına alındığında kalan değişkenler için bir etkin eylem elde edilir. Hesabın nasıl düzenlendiği, korunumlu hareket mi yoksa ışınım ve geri tepki mi incelendiğine bağlıdır.

## Sonlu boyut bilgisi nerede?

Gerçek bir yıldız nokta değildir. Dış gelgit alanı yıldızın şeklini değiştirir. Bu etki, simetrilerin izin verdiği daha yüksek mertebeli dünya çizgisi terimleriyle temsil edilebilir. Bir örnek, uygun konvansiyonlarda elektrik tipi gelgit tensörü $\mathcal E_{\mu\nu}$ için şematik olarak

$$
S_{\rm tidal}\sim C_E\int d\tau\,\mathcal E_{\mu\nu}\mathcal E^{\mu\nu}
$$

içerir. $C_E$ yıldızın iç yapısını taşıyan bir **Wilson katsayısıdır**. Sayısal katsayı, işaret ve $\mathcal E$ tanımı kullanılan eylem konvansiyonuna bağlıdır; burada yalnızca izin verilen yapı ve ölçek fikri gösteriliyor. Love sayıları ve gelgit deformabilitesi, uygun eşleştirmede bu tür katsayılarla ilişkilidir.

## Eşleştirme ve mertebe sayımı

**Eşleştirme**, etkin kuramın uzun mesafeli öngörüsünü daha ayrıntılı modelin aynı ölçekteki öngörüsüyle karşılaştırarak katsayıları belirlemektir. Örneğin bir yıldızın gelgit tepkisi iç yapı denklemleriyle bulunur ve EFT katsayısına aktarılır. **Mertebe sayımı** ise $v/c$, $R/r$ ve diğer küçük oranlara göre hangi terimlerin istenen hassasiyette gerekli olduğunu söyler.

Noktasal idealleştirme kısa mesafede ıraksak ifadeler üretebilir. Bunları düzenlemek ve uygun katsayıları yeniden tanımlamak hesap yönteminin parçasıdır; herhangi bir sonsuz terimi gerekçe göstermeden atmak değildir [1]. Sonucun düzenleyiciden bağımsız fiziksel gözlenebilirlerle kontrol edilmesi gerekir.

## Cismin yarıçapı uzak yörüngede ne zaman görünür?

Dış gelgit alanı $\mathcal E_{ij}$ Newton sınırında $GM'/r^3$ mertebesindedir. Doğrusal tepkide indüklenen dörtkutup $Q_{ij}=-\lambda_{\rm tid}\mathcal E_{ij}$ ile tanımlansın. Tepki enerjisi bu ölçeklerle $\lambda_{\rm tid}(GM')^2/r^6$ mertebesindedir. Ayrım iki katına çıktığında bu terim yaklaşık 64 kat küçülür. $\lambda_{\rm tid}$ değeri, cismin iç denklemlerini çözüp dış alanla eşleyerek bulunur. Binnington ve Poisson 2009'da göreli Love sayılarının bu anlamda nasıl tanımlandığını gösterdi [3]. Statik gelgit tepkisi, cismin çınlama kipleri ve soğurması gibi frekansa bağlı etkilerin tamamını belirlemez.

## Kaynakça

1. W. D. Goldberger ve I. Z. Rothstein, [“An Effective Field Theory of Gravity for Extended Objects”](https://doi.org/10.1103/PhysRevD.73.104029), *Physical Review D* **73** (2006).
2. R. A. Porto, [“The Effective Field Theorist's Approach to Gravitational Dynamics”](https://arxiv.org/abs/1601.04914), *Physics Reports* **633** (2016).
3. Binnington ve Poisson, [Relativistic theory of tidal Love numbers](https://doi.org/10.1103/PhysRevD.80.084018) (2009).

<a href="/downloads/topic/z-22.md" download="topic-z-22.md">Markdown olarak indir (.md)</a>
