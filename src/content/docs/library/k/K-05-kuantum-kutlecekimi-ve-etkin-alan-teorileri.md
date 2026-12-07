---
title: "Kuantum kütleçekimi ve etkin alan teorileri"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "K.05"
groupCode: "K"
prerequisites: ["K.03", "D.05"]
prerequisiteReview: mapped
relatedTopics: ["D.05", "K.03"]
scope: |
  Genel görelilik ve kuantumun birleştirilmesi, pertürbatif kuantizasyon, graviton, Newton sabitinin boyutu, pertürbatif renormalizability sorunu, EFT, yüksek eğrilik terimleri, canonical gravity ve Wheeler–DeWitt, loop quantum gravity/spin networks, asymptotic safety, causal dynamical triangulations, string theory. Programların varsayımları, başarıları, sınırları ve açık soruları. Çözülmüş bir problem gibi sunma.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="K.05" data-record-type="topic"></div>

## Okuma rehberi

Genel görelilik uzayzamanın geometrisini dinamik kabul eder; kuantum alan teorisi ise alanları kuantum ilkeleriyle betimler. Bu iki başarılı kuramın birlikte kullanılabildiği durumlar vardır. Fakat çok yüksek enerjilerde veya geometrinin kuantum dalgalanmalarının göz ardı edilemediği durumlarda, uzayzamanın kendisini de nasıl kuantumlaştıracağımız açık bir araştırma problemidir.

1930’lardan itibaren kütleçekimin kuantum özellikleri çeşitli yaklaşımlarla incelendi. Daha sonra pertürbatif hesaplar, Einstein eylemini kuantum alanı olarak ele aldığımızda yüksek mertebelerde yeni ıraksamalarla karşılaştığımızı gösterdi. Gerard ’t Hooft ve Martinus Veltman 1974’te tek döngülü hesapları araştırdı; Marc Goroff ve Augusto Sagnotti 1980’lerde saf Einstein kütleçekiminde iki döngüde giderilmesi gereken yeni bir ıraksama buldu [1, 2]. Bu sonuçlar, “genel görelilik kuantumla hiçbir koşulda kullanılamaz” demek değildir: Hangi enerjiye ve hangi tahmin hassasiyetine baktığımız önemlidir.

John Donoghue 1994’te genel göreliliği düşük enerjili bir **etkin alan kuramı** olarak ele alıp önde gelen kuantum düzeltmelerinin hesaplanabileceğini gösterdi [3]. Buradaki fikir, çok yüksek enerjideki tam kuramı bilmeden de uygun düşük enerji sorularına sistematik ve sınırlı cevap verebilmektir. Hava direnci ihmal edilen bir mermi hesabı, havanın ve atomların hiç var olmadığını iddia etmediği gibi, etkin kuram da kendi geçerlilik aralığının ötesinde eksiksiz bir kuram olduğunu iddia etmez.

## Ölçekleri hesaplayalım

$c=\hbar=1$ birimlerinde Newton sabitinin boyutu $[G]=E^{-2}$'dir. Bir süreçteki karakteristik enerji $E$ için $GE^2$ boyutsuz bir büyüklüktür. $GE^2\ll1$ olduğunda pertürbatif düşük enerji açılımı uygun koşullarda yararlı olabilir. Ancak tek başına bu eşitsizlik, her arka planda ve her gözlenebilir için yeterli değildir: Eğrilik, kütle ölçekleri ve seçilen durum da hesaba katılmalıdır. Planck enerjisi ölçeği $E_{\rm P}\sim G^{-1/2}$ ile karşılaştırıldığında $GE^2\sim(E/E_{\rm P})^2$ olur; sayısal $8\pi$ çarpanları kullanılan indirgenmiş Planck ölçeğine göre değişir.

Metrik etrafında $g_{\mu\nu}=\bar g_{\mu\nu}+\kappa h_{\mu\nu}$ gibi bir açılım yapıldığında $h_{\mu\nu}$ uygun koşullarda graviton alanıyla ilişkilendirilir. **Graviton**, kütleçekim alanının kuantum kuramındaki varsayımsal kütlesiz spin-2 uyarımıdır; kütleçekim dalgalarının gözlenmesi tek tek gravitonların doğrudan gözlendiği anlamına gelmez.

## Etkin eylem neden çok terimli?

Simetrilerin izin verdiği yerel terimleri enerji ölçeğine göre düzenleyerek şematik biçimde

$$
S_{\rm EFT}=\int d^4x\sqrt{-g}\left[
\frac{R-2\Lambda}{16\pi G}+c_1R^2+c_2R_{\mu\nu}R^{\mu\nu}+\cdots\right]+S_m
$$

yazabiliriz. $R$ Ricci skaleri, $R_{\mu\nu}$ Ricci tensörü ve $c_i$ seçilen normalizasyondaki katsayılardır. Noktalar daha yüksek türevli terimleri ve uygun ölçekte önemli olabilecek başka alanları temsil eder. Dört boyutta Gauss–Bonnet özdeşliği bazı eğrilik karelerinin yerel bağımsızlığını etkiler. Bu eylem kesilmiş bir açılımdır; katsayıları ve uygulanacağı enerji aralığı ayrıca belirlenir [3, 4].

**Yeniden normalize edilemez** sözü burada, pertürbatif yaklaşımda keyfî yüksek mertebelerde yeni tür karşı-terimlere ihtiyaç duyulmasını anlatır. Düşük enerjide istenen sabit bir hassasiyet için sonlu sayıda terimle tahmin yapmayı imkânsız kılmaz. Buna karşılık EFT’nin başarısı, Planck ölçeğinin çok üzerindeki tam bir kuramın bulunduğunu göstermez.

![Enerji ölçeği arttıkça etkin kuramın geçerlilik sorusunun değişmesi.](/illustrations/eft-enerji-olcegi.svg)

## Araştırma yolları

Farklı programlar sorunu farklı başlangıç noktalarından ele alır:

- **Kanonik kütleçekim** geometrinin durumları ve kısıtlarıyla çalışır; Wheeler–DeWitt denklemi bazı kanonik yaklaşımlarda biçimsel bir kısıt denklemidir. Zamanın nasıl yorumlanacağı ve operatörlerin tanımı ayrıca araştırılır.
- **Döngü kuantum kütleçekimi** bağlantı değişkenleri ve spin ağları gibi yapılardan yararlanır; geometrik operatörlerin belirli tayfları incelenir. Belirli bir matematiksel sonuç, bütün kozmolojik veya deneysel sonuçların doğrulandığı anlamına gelmez [5].
- **Asimptotik güvenlik** kuantum kütleçekiminin yüksek enerjide uygun bir renormalizasyon grubu sabit noktasına yaklaşma olasılığını araştırır. Sabit noktanın varlığı ve fiziksel sonuçları kullanılan yöntemlerle sınanır [6].
- **Sicim kuramı** temel uyarımları noktasal parçacıklar yerine sicimlerle ele alan geniş bir çerçevedir; kütleçekim kuantumları uygun tayflarda ortaya çıkar. Belirli bir matematiksel model ile doğadaki bütün parametrelerin deneysel olarak saptanması farklı aşamalardır [7].
- **Nedensel dinamik üçgenlemeler**, uzayzaman geometrilerini uygun nedensellik koşullarıyla ayrık yapılardan inceleyen bir yaklaşımdır [8]. Sürekli limit ve fiziksel öngörüler model ve hesap yöntemine bağlıdır.

Bu programların her biri kendi varsayımları ve açık sorunlarıyla değerlendirilmelidir. Caron-Huot ve Li 2024 ön baskılarında, çok sayıda alan türü bulunan modellerde kütleçekimli saçılma genliklerini inceleyerek etkin kuramın olası kesme ölçeğini araştırdı [9]. Bu, belirli varsayımlara dayanan kuramsal bir ölçek analizidir; kuantum kütleçekiminin deneysel keşfi veya tek bir yüksek enerji tamamlanmasının kanıtı değildir.

## Kaynakça

1. ’t Hooft, G. ve Veltman, M. (1974), [One-loop divergencies in the theory of gravitation](https://www.numdam.org/item/AIHPA_1974__20_1_69_0/).
2. Goroff, M. H. ve Sagnotti, A. (1986), [The ultraviolet behavior of Einstein gravity](https://doi.org/10.1016/0550-3213(86)90193-8).
3. Donoghue, J. F. (1994), [General relativity as an effective field theory: The leading quantum corrections](https://arxiv.org/abs/gr-qc/9405057).
4. Burgess, C. P. (2004), [Quantum Gravity in Everyday Life: General Relativity as an Effective Field Theory](https://arxiv.org/abs/gr-qc/0311082).
5. Ashtekar, A. ve Lewandowski, J. (2004), [Background independent quantum gravity: a status report](https://arxiv.org/abs/gr-qc/0404018).
6. Reuter, M. ve Saueressig, F. (2012), [Quantum Einstein Gravity](https://arxiv.org/abs/1202.2274).
7. Tong, D., [String Theory lecture notes](https://www.damtp.cam.ac.uk/user/tong/string.html).
8. Ambjørn, J., Jurkiewicz, J. ve Loll, R. (2004), [Emergence of a 4D world from causal quantum gravity](https://arxiv.org/abs/hep-th/0404156).
9. Caron-Huot, S. ve Li, Y.-Z. (2024 ön baskısı), [Gravity and a universal cutoff for field theory](https://arxiv.org/abs/2408.06440).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [K.03 — Kuantum alan teorisinin yapısı](/library/k/k-03-kuantum-alan-teorisinin-yapisi/)
- [D.05 — Einstein denklemlerinin matematiksel yapısı](/library/d/d-05-einstein-denklemlerinin-matematiksel-yapisi/)

<a href="/downloads/topic/k-05.md" download="topic-k-05.md">Markdown olarak indir (.md)</a>
