---
title: "2024: Yapay sinir ağlarının fiziksel temelleri"
description: "Yapay sinir ağlarıyla makine öğrenmesini mümkün kılan temel keşifler ve istatistiksel fizikle ilişkileri."
contentType: topic
status: ready
topicId: "Z.65"
groupCode: "Z"
prerequisites: []
prerequisiteReview: pending
relatedTopics: []
scope: |
  Yapay sinir ağlarıyla makine öğrenmesini mümkün kılan temel keşifler ve istatistiksel fizikle ilişkileri.
outline: ["Tarihsel bağlam", "Ödülün bilimsel gerekçesi", "Temel kavramlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.65" data-record-type="topic"></div>

## Bir ağ nasıl hatırlayabilir?

Bir arkadaşınızın yüzünü eksik ışıkta bile tanıyabilirsiniz. Görüntü daha önce gördüğünüz fotoğrafla aynı değildir; yine de eksik bilgiden tanıdık bir örüntüye ulaşırsınız. Böyle bir işlem matematiksel olarak nasıl düşünülebilir? 1980'lerde John Hopfield, istatistiksel fizikteki etkileşen spinlerden esinlenen bir ağla bu soruya bir yanıt verdi [2].

Geoffrey Hinton ve çalışma arkadaşları ise olasılıksal ağların verilerdeki örüntülerden nasıl öğrenebileceği üzerinde çalıştı. 2024 Nobel Fizik Ödülü Hopfield ve Hinton'a yapay sinir ağlarıyla makine öğrenmesini mümkün kılan temel keşif ve buluşları için verildi [1]. Modern yapay zekâ çok daha geniş bir topluluğun katkısıyla gelişmiştir; ödülün kapsamını bütün alanın tek bir keşfine indirgememeliyiz.

## Hopfield ağı: Enerji ve çağrışım

Basit modelimizde her düğüm $s_i=+1$ veya $-1$ durumunda olsun. $w_{ij}=w_{ji}$ simetrik bağlantı ağırlıkları ve $\theta_i$ eşikleriyle bir enerji tanımlayalım:

$$
E=-\frac12\sum_{i\ne j}w_{ij}s_i s_j+\sum_i\theta_i s_i.
$$

Buradaki enerji, mutlaka ölçülen fiziksel enerji olmak zorunda olmayan matematiksel bir amaç fonksiyonudur. Bir düğüm, komşularının ağırlıklı etkisine göre **tek tek** güncellendiğinde ve eşitlik durumları uygun biçimde ele alındığında enerji artmaz. Ağ yerel bir en aza yerleşir. Bağlantılar örüntüler saklanacak biçimde seçilmişse, bozulmuş bir girdi bu saklanan örüntülerden birine yaklaşabilir [2].

Ama her yerel minimum istenen bir anı değildir. Sahte çekiciler oluşabilir; kapasite ve başlangıç durumları sonucu sınırlar. Üstelik bütün düğümleri aynı anda güncellemek, tek tek güncellemedeki monoton enerji azalmasını genel olarak garanti etmez. “Enerji azalıyor” sözünü ancak hangi güncelleme kuralını kullandığımızı belirterek söyleyebiliriz.

## Boltzmann makinesi: Belirsizliğe yer açmak

Hinton ve Terrence Sejnowski'nin geliştirdiği Boltzmann makinesi, durumlara olasılık atar [3]. Sabit parametreler altında denge dağılımının biçimi

$$
P(s)=\frac{e^{-E(s)/T}}{Z},\qquad Z=\sum_s e^{-E(s)/T}
$$

olur. $T$ burada modelin sıcaklık parametresi, $Z$ olasılıkların toplamını bire eşitleyen bölüşüm fonksiyonudur. Düşük enerjili durumlar daha olasıdır, fakat sıcaklık sıfır değilken diğer durumlar bütünüyle yasaklanmaz. Öğrenmede bağlantılar verilerde görülen ilişkilerle modelin ürettiği ilişkiler arasındaki farka göre değiştirilir. Gizli düğümler, doğrudan gözlemlenmeyen örüntüleri temsil edebilir.

Hopfield ağı bir başlangıç örüntüsünden kararlı bir duruma gitme fikrini görünür kılar; Boltzmann makinesi ise dağılımları öğrenme fikrini öne çıkarır. Her ikisini de günümüzün büyük dil modelleriyle özdeşleştirmek doğru değildir. Çağdaş ağların mimarileri, eğitim yöntemleri ve ölçekleri çok çeşitlidir.

## Fizikle bağ nerede?

Spin modellerinde bir parçanın durumu komşularıyla etkileşir; ağda düğümler de ağırlıklarla birbirine bağlanır. Enerji, faz uzayında hangi yapıların tercih edildiğini anlamak için ortak bir matematik dili sağlar. Bu benzerlik, biyolojik beynin doğrudan bir spin camı olarak çözüldüğü ya da yapay ağların insan gibi anladığının kanıtlandığı anlamına gelmez.

Öğrenme başarısı, eğitim verisinin kapsamına ve değerlendirme yöntemine bağlıdır. Bir ağ eğitim örneklerini hatırlasa bile yeni koşullarda güvenilir davranmayabilir. Bu yüzden modelin ürettiği sonuç ile bağımsız olarak doğrulanmış bilimsel sonuç birbirinden ayrılmalıdır.

## Kaynakça

1. [Nobel Vakfı, 2024 Fizik Ödülü](https://www.nobelprize.org/prizes/physics/2024/summary/).
2. Hopfield (1982), “Neural networks and physical systems with emergent collective computational abilities”, [DOI](https://doi.org/10.1073/pnas.79.8.2554).
3. Ackley, Hinton ve Sejnowski (1985), “A Learning Algorithm for Boltzmann Machines”, [DOI](https://doi.org/10.1207/s15516709cogsc0901_7).
4. [Nobel Komitesi, 2024 bilimsel arka plan](https://www.nobelprize.org/prizes/physics/2024/advanced-information/).

<a href="/downloads/topic/z-65.md" download="topic-z-65.md">Markdown olarak indir (.md)</a>
