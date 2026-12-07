---
title: "Massive gravity ve üç boyutlu kütleçekim"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.08"
groupCode: "H"
prerequisites: ["H.01", "C.07"]
prerequisiteReview: mapped
relatedTopics: ["C.07", "H.01"]
scope: |
  Kütlesiz/kütleli spin-2, Fierz–Pauli, graviton, serbestlik derecesi sayımı, vDVZ, Vainshtein, Boulware–Deser ghost, dRGT, bimetric, New Massive Gravity, Minimal Massive Gravity, General Massive Gravity, 3D teorilerin yapısı, BTZ, kütle spektrumu, kritik noktalar, chiral gravity ve sınır teorileri.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.08" data-record-type="topic"></div>

## Okuma rehberi

Işığın kütlesi yokken bazı alan kuantalarının kütlesi vardır. Kütleçekim dalgalarının kuantumu olarak düşünülen **graviton** için de böyle bir kütle tasarlanabilir mi? Bunun cevabı yalnızca bir denkleme $m^2$ eklemek değildir: kütle, alanın hangi bağımsız kutuplanmaları taşıdığını ve kısıtların nasıl çalıştığını değiştirir. Bu bölümde gözlenmiş olanın klasik kütleçekim dalgaları olduğunu, tek tek gravitonların doğrudan gözlenmediğini akılda tutalım.

Bir alan kuramında kütle eklemek yalnızca bir sayıyı değiştirmez; alanın kaç bağımsız kutuplanma taşıdığını da etkiler. Fierz ve Pauli 1939’da düz uzayda serbest kütleli spin-2 alanı için özel bir kütle terimini inceledi [1]. Dört boyutta bu kuram beş fiziksel kutuplanma taşırken kütlesiz genel görelilikte iki kutuplanma bulunur.

Fakat doğrusal düzeyde kurulan bir modelin doğrusal olmayan tamamlaması otomatik olarak sağlıklı değildir. 1970’lerde vDVZ süreksizliği, Vainshtein mekanizması ve Boulware–Deser’in gösterdiği ek kip, sorunun farklı parçalarını ortaya çıkardı [2–4]. Daha sonra dRGT kuramında belirli bir istenmeyen kipin yokluğu araştırıldı. Bu tarih, doğrusal başarıyı bütün arka planlarda kararlılık garantisiyle karıştırmamamız gerektiğini gösterir.

## Beş serbestlik derecesi nereden geliyor?

Dört boyutlu Minkowski uzayında $h_{\mu\nu}=h_{\nu\mu}$ simetrik alanın on bileşeni vardır. $h=\eta^{\mu\nu}h_{\mu\nu}$ izi ve $m>0$ iken özel Fierz–Pauli kütle birleşimi

$$
\mathcal L_{\rm mass}=-\frac{m^2}{4}(h_{\mu\nu}h^{\mu\nu}-h^2)
$$

olarak seçilir; genel eylemde buna uygun işaretli kütlesiz spin-2 kinetik terimi eklenir. Boşluk alan denkleminin diverjansı $\partial^\mu h_{\mu\nu}=\partial_\nu h$ kısıtını verir. Alan denkleminin iziyle birlikte $h=0$ ve dolayısıyla $\partial^\mu h_{\mu\nu}=0$ bulunur [1, 5]. İyi tanımlı kütleli düz-uzay çözümünde kalan sayı $10-4-1=5$'tir. Bunlar beş bağımsız kutuplanmadır; kütlesiz dört boyutlu genel görelilikte iki yerel kutuplanma bulunur.

Bu sayım boşluktaki doğrusal, $m\ne0$ kuram içindir. İz teriminin katsayısını keyfî değiştirdiğimizde aynı kısıt otomatik olarak korunmaz; ek sağlıksız skaler kip ortaya çıkabilir.

![Kütlesiz ve kütleli spin-2 alanlarının dört boyutta kutuplanmaları.](/illustrations/spin2-kutuplanma.svg)

## Sıfır kütle limiti neden hassas?

Doğrusal Fierz–Pauli kuramında kaynaklar arasındaki etkileşimin $m\to0$ limiti, belirli varsayımlar altında genel göreliliğin doğrusal sonucuyla tam çakışmaz: buna vDVZ süreksizliği denir [2]. Vainshtein, kütle küçülürken bir kaynağın yakınında doğrusal olmayan terimlerin önemli olabileceğini gösterdi [3]. Bu yüzden limit ile doğrusallaştırmanın sırası önemlidir; perdelemenin her çözümde başarılı olduğu ayrıca gösterilmelidir.

## dRGT ve diğer kütleli kuramlar

de Rham, Gabadadze ve Tolley’in dRGT kuramı, özel doğrusal olmayan potansiyeliyle Boulware–Deser adlı altıncı ghost kipini ortadan kaldırmak üzere kuruldu [6]. Bu sonuç, belirli eylem ve kısıt yapısına ilişkindir; her arka planda bütün kararsızlıkların dışlandığı anlamına gelmez. İki metriğin de dinamik olduğu bimetric modeller ilişkili ama ayrı kuramlardır.

Üç boyutta saf Einstein kütleçekiminde yerel yayılan graviton yoktur. Bununla birlikte **New Massive Gravity** özel eğrilik kareleriyle kütleli kipler taşır [7]; TMG ise Chern–Simons terimiyle farklı bir kütleli kuramdır. Minimal Massive Gravity ve General Massive Gravity adları da farklı eylem ve alan denklemlerine karşılık gelir. BTZ gibi küresel çözümlerin varlığı, yerel kip sayısıyla aynı soru değildir.

## Gözlem neyi sınar?

Kütleli bir dalganın yayılma ilişkisi düz uzayda $E^2=p^2+m^2$ biçimindedir ($c=\hbar=1$). Örneğin frekansa bağlı yayılma, belirli varsayımlarla kütleçekim dalgası sinyalinin fazını değiştirebilir. LIGO–Virgo–KAGRA’nın GWTC-3 analizi [8] bu tür sapmaları sınamıştır; sonuç kullanılan dalga modeli ve yayılma varsayımları altında yorumlanır ve gravitonun doğrudan tekil parçacık olarak gözlendiğini göstermez.

Kozmolojik ölçümler farklı kütleçekim modellerinin etkilerini de sınar. DESI işbirliğinin 2025 analizi [9] belirli değiştirilmiş kütleçekim parametrelerini verilerle karşılaştırdı; bu analiz özel bir kütleli graviton kütlesi ölçümü olarak yorumlanmamalıdır.

## Kaynakça

1. Fierz, M. ve Pauli, W. (1939), [On relativistic wave equations for particles of arbitrary spin in an electromagnetic field](https://doi.org/10.1098/rspa.1939.0140).
2. van Dam, H. ve Veltman, M. (1970), [Massive and massless Yang–Mills and gravitational fields](https://doi.org/10.1016/0550-3213(70)90416-5); Zakharov, V. I. (1970), [Linearized gravitation theory and the graviton mass](https://www.jetp.ras.ru/cgi-bin/dn/e_012_02_0312.pdf).
3. Vainshtein, A. I. (1972), [To the problem of nonvanishing gravitation mass](https://doi.org/10.1016/0370-2693(72)90147-5).
4. Boulware, D. G. ve Deser, S. (1972), [Can gravitation have a finite range?](https://doi.org/10.1103/PhysRevD.6.3368).
5. Hinterbichler, K. (2012), [Theoretical Aspects of Massive Gravity](https://arxiv.org/abs/1105.3735).
6. de Rham, C., Gabadadze, G. ve Tolley, A. J. (2011), [Resummation of Massive Gravity](https://arxiv.org/abs/1011.1232).
7. Bergshoeff, E. A., Hohm, O. ve Townsend, P. K. (2009), [Massive Gravity in Three Dimensions](https://arxiv.org/abs/0901.1766).
8. LIGO–Virgo–KAGRA Collaboration, [Tests of General Relativity with GWTC-3](https://arxiv.org/abs/2112.06861), 2021 ön baskısı.

9. Ishak ve ark. (DESI Collaboration, 2025), [Modified Gravity Constraints from the Full Shape Modeling of Clustering Measurements from DESI 2024](https://arxiv.org/abs/2411.12026).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [H.01 — Genel göreliliğin sınırları ve alternatif teorilerin doğuşu](/library/h/h-01-genel-goreliligin-sinirlari-ve-alternatif-teorilerin-dogusu/)
- [C.07 — Lie grupları ve Lie cebirleri](/library/c/c-07-lie-gruplari-ve-lie-cebirleri/)

<a href="/downloads/topic/h-08.md" download="topic-h-08.md">Markdown olarak indir (.md)</a>
