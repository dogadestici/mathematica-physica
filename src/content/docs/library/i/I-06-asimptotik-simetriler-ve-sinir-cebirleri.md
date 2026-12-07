---
title: "Asimptotik simetriler ve sınır cebirleri"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "I.06"
groupCode: "I"
prerequisites: ["F.01", "C.06"]
prerequisiteReview: mapped
relatedTopics: ["C.06", "F.01"]
scope: |
  Sınır koşulları, asimptotik Killing vektörleri, fiziksel/saf gauge dönüşümleri, BMS, supertranslations ve superrotations, Brown–Henneaux, Virasoro, merkezi genişleme, yüzey yükü cebiri, AdS sınırı, soft theorems, gravitational memory, holografi ve Kerr/CFT altyapısı.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="I.06" data-record-type="topic"></div>

## Okuma rehberi

Bir odanın tam ortasında dururken küçük bir hareket yaparsak, odanın duvarlarına göre yerimiz değişir. Fakat odadan çok uzakta, ölçümü yaptığımız sınırı da değiştiren bir dönüşüm düşünürsek, bu değişimi hâlâ yalnızca “koordinat adı değiştirmek” diye geçiştirebilir miyiz? Genel görelilikte **asimptotik simetriler**, uzayzamanın uzak sınırında seçtiğimiz davranış koşullarını koruyan dönüşümlerdir. Bunların bir kısmı fiziksel yüzey yükleriyle ilişkili olabilir.

1960’ların başında Hermann Bondi ve çalışma arkadaşları, kütleçekim dalgalarının çok uzaklara taşıdığı enerjiyi incelemek istiyordu. Bunun için ışığın dışarı doğru ilerlediği **ışıksı sonsuzda** hangi koordinat değişimlerinin izin verilen geometriyi koruduğunu sordular. Rainer Sachs aynı araştırma çizgisinde, beklenenden daha büyük bir simetri grubu buldu [1, 2]. Bugün bu yapıya Bondi–van der Burg–Metzner–Sachs, kısaca **BMS**, grubu diyoruz.

Şaşırtıcı olan şuydu: Düz uzayzamanın Poincaré grubundaki olağan ötelemelerden daha geniş, gökyüzünün yönüne bağlı ötelemeler de ortaya çıkıyordu. Bunlara **süperöteleme** denir. Sınır koşulları değişirse izin verilen dönüşümler ve yükler de değişebilir; dolayısıyla “asimptotik simetri” demeden önce hangi sınıra baktığımızı söylemeliyiz.

## Tam simetri ile sınır simetrisi

Bir Killing vektörü $\xi$ için $\mathcal L_\xi g_{\mu\nu}=0$: metrik bütün bölgede değişmez. Asimptotik Killing alanında ise gereklilik daha zayıftır; $\mathcal L_\xi g_{\mu\nu}$, seçilen sınırda yalnızca izin verilen mertebelerde değişmelidir. $\mathcal L$ Lie türevidir. Bu nedenle her asimptotik simetri tam bir Killing simetrisi değildir.

Sınırda yükü sıfır olan ve fiziksel durumu değiştirmeyen uygun dönüşümlere **saf gauge** diyebiliriz. Sınır yükü veya radyatif veri üzerinde etkisi olan dönüşümler ise fiziksel asimptotik simetri olarak ele alınabilir. Bu ayrım, eyleme, sınır koşullarına ve yük reçetesine bağlıdır; her koordinat dönüşümüne baştan aynı etiketi yapıştırmamalıyız [3].

## Süperötelemeyi bir örnekle görelim

Asimptotik düz uzayzamanda $u$ gecikmiş zamanı, $x^A=(\theta,\phi)$ gökyüzü küresi üzerindeki açıları göstersin. Bir süperötelemenin sınırdaki temel etkisini

$$
u\longmapsto u+f(\theta,\phi)
$$

ile düşünebiliriz. $f$ küre üzerinde düzgün bir fonksiyondur. $f$ sabitse olağan zaman ötelemesi elde edilir. $f$'nin küresel harmonik açılımındaki $\ell=0,1$ parçaları dört olağan uzayzaman ötelemesine karşılık gelir; $\ell\geq2$ bileşenler ek süperötelemelerdir. Örneğin $f=\epsilon P_2(\cos\theta)$ seçimi, kuzey–güney doğrultularıyla ekvatoru farklı kaydırır. Bu bir gözlemcinin yerel saatini keyfî biçimde yeniden kurmakla aynı fiziksel yorum değildir; sınır geometrisi ve yüklerle birlikte değerlendirilir.

Lorentz dönüşümleri kürenin konformal Killing alanlarıyla ilişkilendirilir. **Süperdönme** adı literatürde daha geniş açısal dönüşüm önerileri için kullanılır; düzgün küresel alanlarla tekil ya da daha genel dönüşümlere izin vermek farklı sınır koşulları ve yük sorunları doğurur [3].

![Işıksı sonsuzda yönlere bağlı süperötelemenin şeması.](/illustrations/bms-superoteleme.svg)

## Başka bir sınır, başka bir cebir

1986’da J. David Brown ve Marc Henneaux farklı bir uzayzamanı ele aldı: üç boyutlu anti-de Sitter (AdS) geometrisinin uzak sınırı [4]. Uygun sınır koşullarını koruyan dönüşümlerin cebiri, iki Virasoro cebiriyle ve klasik merkezi genişlemeyle ilişkilidir. AdS yarıçapı $\ell$ ve üç boyutlu Newton sabiti $G_3$ ile standart Brown–Henneaux normalizasyonunda

$$
c_L=c_R=\frac{3\ell}{2G_3}.
$$

Buradaki $c_L,c_R$ merkezi yüklerdir; ışık hızı $c$ değildir. Bu sonuç üç boyutlu Einstein kütleçekimi ve seçilen AdS sınır koşulları içindir. Dört boyutlu asimptotik düz BMS cebiriyle aynı yapı değildir. “Merkezi genişleme”, yüklerin cebirinde simetri üreteçlerinin kendisinden bağımsız ek bir terim bulunmasını anlatır.

## Hafıza, yumuşak dalgalar ve güncel sorular

Bir kütleçekim dalgası geçtikten sonra uygun serbest düşen algılayıcılar arasındaki göreli uzaklıkta kalıcı bir değişim kalabilir: buna **kütleçekimsel hafıza** denir. Uygun asimptotik koşullarda hafıza, süperötelemeler ve düşük frekanslı “yumuşak” graviton teoremleri arasında ilişkiler kurulabilir [5]. Bu ilişkiler belirli saçılma ve sınır varsayımlarına dayanır; tek bir olayın gözlendiğini söylemek değildir.

Rignon-Bret ve Speziale 2024’te Wald–Zoupas reçetesiyle BMS yük cebirini inceledi [6]. Olağan BMS için elde ettikleri sonuçla tekil süperdönmeleri içeren genişletilmiş durum arasında fark vardır; ikincisinde artık alan-bağımlı terimlerin rolü ayrıca tartışılır. Bir kaynakta “merkezi terim yok” ifadesini gördüğümüzde hangi simetri ve sınır sınıfından söz edildiğine bakmamız gerekir.

## Kaynakça

1. Bondi, H., van der Burg, M. G. J. ve Metzner, A. W. K. (1962), [Gravitational waves in general relativity VII](https://doi.org/10.1098/rspa.1962.0161).
2. Sachs, R. K. (1962), [Gravitational waves in general relativity VIII](https://doi.org/10.1098/rspa.1962.0206).
3. Strominger, A. (2018), [Lectures on the Infrared Structure of Gravity and Gauge Theory](https://arxiv.org/abs/1703.05448).
4. Brown, J. D. ve Henneaux, M. (1986), [Central Charges in the Canonical Realization of Asymptotic Symmetries](https://doi.org/10.1007/BF01211590).
5. Strominger, A. ve Zhiboedov, A. (2016), [Gravitational Memory, BMS Supertranslations and Soft Theorems](https://arxiv.org/abs/1411.5745).
6. Rignon-Bret, A. ve Speziale, S. (2024), [Center-less BMS charge algebra](https://arxiv.org/abs/2405.01526).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)
- [C.06 — Diferansiyel formlar ve Cartan formalizmi](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/)

<a href="/downloads/topic/i-06.md" download="topic-i-06.md">Markdown olarak indir (.md)</a>
