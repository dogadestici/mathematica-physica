---
title: "Bir kütleçekim teorisi nasıl değerlendirilir?"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.10"
groupCode: "H"
prerequisites: ["H.01", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "H.01"]
scope: |
  Eylem, alan içeriği, simetri, diferansiyel denklem mertebesi, gauge ve kısıtlar, serbestlik dereceleri, vakum ve maksimal simetrik arka plan, lineerleştirilmiş spektrum, ghost/tachyon, nedensellik, iyi konulmuşluk, Newton/GR limitleri, enerji koşulları, korunmuş yükler, gözlemsel kısıtlar, EFT geçerlilik aralığı. Araştırma yönlerinin bilinçli karşılaştırılması için yöntem dosyası.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.10" data-record-type="topic"></div>

## Okuma rehberi

Yeni bir kütleçekim makalesi okurken bir kara delik metriği veya kozmolojik ölçek faktörü görmek heyecan vericidir. Fakat güzel bir çözüm tek başına kuramı değerlendirmeye yetmez. Hangi alanlar var, denklemler neyi belirliyor, çözüm küçük değişikliklere dayanıyor mu ve aynı model deneylerle uyumlu mu? Bu bölüm, önceki kuramları karşılaştırmak için bir çalışma yöntemi sunar.

Bir kuramın etkileyici bir kara delik çözümü verdiğini düşünelim. Bu, kuramın bütün başlangıç verileri için iyi çalıştığını veya gözlemlerle uyumlu olduğunu söyler mi? Fizik tarihinde böyle hızlı bir sonucun neden yanıltıcı olabileceğine dair örnekler vardır.

Fierz ve Pauli’nin 1939 doğrusal kütleli spin-2 kuramı belirli bir başlangıç problemine yanıt veriyordu. Boulware ve Deser 1972’de doğrusal olmayan tamamlamalarda ek bir kipin ortaya çıkabileceğini göstererek başka bir soruyu açtı [1, 2]. İki sonuç çelişmek zorunda değildir; biri daha geniş bir sistemde yeni bir kontrol gerektiğini gösterir. Bu bölümde eylem, kısıtlar, kararlılık ve gözlemi birbirinden ayrı adımlar olarak değerlendireceğiz.

## 1. Önce kuramın ne olduğunu yaz

Eylemi, bağımsız alanları, uzayzaman boyutunu, imzayı ve madde bağlaşımını belirle. Metrik ve bağlantı bağımsız mı? Skaler alan var mı? İlgili sınır terimleri ve sınır koşulları ne? Tek bir alan denklemini kopyalamak, bu soruların cevapları olmadan kuramı yeniden üretmeye yetmez.

Eylemin hangi dönüşümlerde değişmediği de önemlidir. **Ayar simetrisi**, aynı fiziksel durumun birden fazla matematiksel temsilidir; tüm alan bileşenlerini bağımsız gözlenebilir saymamızı engeller. Bu nedenle «metriğin on bileşeni var, öyleyse on fiziksel kip var» çıkarımı doğru değildir.

## 2. Arka planı gerçekten çözüm olarak kontrol et

Minkowski, de Sitter veya bir kara delik metriğini seçmeden önce tam denklemlerde yerine koy. Örneğin metrik $f(R)$ için boşlukta sabit eğrilikli bir adayın izi

$$
f_R(R_0)R_0-2f(R_0)=0
$$

koşulunu sağlamalıdır. $f(R)=R-2\Lambda+\alpha R^2$ seçimi $R_0=4\Lambda$ verir. Bu gerekli koşul tek başına bütün tensörel bileşenleri çözmez. Arka plan denklemlerini sağlamazsa onun çevresindeki pertürbasyon hesabı yanlış bir başlangıçtan yapılmış olur.

## 3. Kipleri ve kararlılığı ayır

Alanları $g_{\mu\nu}=\bar g_{\mu\nu}+h_{\mu\nu}$ gibi arka plan artı küçük pertürbasyon olarak yaz. Eylemi ikinci mertebeye kadar aç, kısıtları ve ayar özgürlüğünü işle, ardından bağımsız kipleri belirle. **Ghost**, uygun fiziksel kipin kinetik terimindeki yanlış işaretle ilişkili sorundur. **Takyonik kararsızlık**, etkili kütle karesinin uygun koşullarda negatif olmasına bağlı büyümedir. Gradyan kararsızlığı ise uzaysal türev terimlerinin işaretleriyle ilişkili olabilir. Bunlar farklı sınamalardır.

Örneğin $f(R)=R+\alpha R^2$ modelinde düz boşluk çevresinde iz denklemi $(\Box-m^2)R=0$ ve $m^2=1/(6\alpha)$ verir. $\alpha>0$ iken bu kütle karesi pozitiftir; ancak bu tek hesap bütün arka planlar, sınırlar ve madde türleri için tam kararlılık kanıtı değildir.

## 4. Denklem sistemi ve gözlem

Bir başlangıç değer probleminin **iyi konulmuş** olması; uygun başlangıç verisi için çözümün varlığını, tekliğini ve veriye sürekli bağımlılığını gerektirir. Denklemlerin görünürde ikinci mertebeden olması bunu tek başına kanıtlamaz. Sınır koşulları ve nedensel yayılım da incelenmelidir.

Ardından aynı parametrelerle Newton limiti, Güneş Sistemi ölçümleri, ikili sistemler, kütleçekim dalgaları ve kozmoloji sınanır. Enerji koşulları, korunmuş yükler ve termodinamik ancak belirtilen teori ve sınır koşulları altında kullanılır. **Etkin alan kuramı** ise yalnız belli enerji ve eğrilik aralığında güvenilir olabilir; sınırının dışındaki tahminler aynı kesinlikle sunulmamalıdır [3].

## 5. Bir ölçümü bir kurama dönüştürmeyelim

2026’da Chung ve Yunes belirli eğrilik-bağlı alanlar için kara delik sönüm sinyallerinden üst sınırlar çıkardı [4]. Bir model parametresinin kısıtlanması, bütün alternatiflerin çürütülmesi değildir. Aynı şekilde bir veri kümesine iyi uyum, bağımsız gözlemleri veya modelin matematiksel sağlığını otomatik olarak garanti etmez.

Bir makaleyi bitirdiğinde kendi notuna şu beş cevabı yaz: **Eylem ve alanlar ne? Arka plan hangi denklemi çözüyor? Kaç fiziksel kip var? Kararlılık hangi pertürbasyonlar için gösterildi? Hangi gözlem hangi parametreyi sınırlıyor?** Bir cevap makalede yoksa tahmin etmek yerine «bu çalışmada gösterilmiyor» yazmak daha iyi bilimdir.

2025’te yayımlanan DESI işbirliği analizi [6], gökada kümelenmesini belirli değiştirilmiş kütleçekim parametreleriyle karşılaştırdı ve incelediği parametreler için genel görelilikle uyum buldu. Bu, kullanılan veri birleşimi ve model ailesi içinde bir sonuçtur.

## Kaynakça

1. Fierz, M. ve Pauli, W. (1939), [On relativistic wave equations for particles of arbitrary spin](https://doi.org/10.1098/rspa.1939.0140).
2. Boulware, D. G. ve Deser, S. (1972), [Can gravitation have a finite range?](https://doi.org/10.1103/PhysRevD.6.3368).
3. Burgess, C. P. (2004), [Quantum Gravity in Everyday Life: General Relativity as an Effective Field Theory](https://arxiv.org/abs/gr-qc/0311082).
4. Chung, A. K.-W. ve Yunes, N. (2026), [Black hole ringdown spectroscopy of curvature-coupled scalar and pseudoscalar fields](https://arxiv.org/abs/2506.14695).
5. LIGO–Virgo–KAGRA Collaboration, [Tests of General Relativity with GWTC-3](https://arxiv.org/abs/2112.06861), 2021 ön baskısı.

6. Ishak ve ark. (DESI Collaboration, 2025), [Modified Gravity Constraints from the Full Shape Modeling of Clustering Measurements from DESI 2024](https://arxiv.org/abs/2411.12026).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [H.01 — Genel göreliliğin sınırları ve alternatif teorilerin doğuşu](/library/h/h-01-genel-goreliligin-sinirlari-ve-alternatif-teorilerin-dogusu/)
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/h-10.md" download="topic-h-10.md">Markdown olarak indir (.md)</a>
