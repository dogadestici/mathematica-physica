---
title: "Bilimsel yazım, ispat ve yayın"
description: "Matematiksel fiziğe araştırma odaklı, kaynaklı bir giriş."
contentType: topic
status: ready
topicId: "L.05"
groupCode: "L"
prerequisites: ["0.03"]
prerequisiteReview: mapped
relatedTopics: ["0.03"]
scope: |
  Problem/motivasyon, özgün katkı, tanım/lemma/önerme/teorem, ispat düzeni, ekler, figür, LaTeX, BibTeX, arXiv/preprint, hakem değerlendirmesi, dergi, revizyon mektubu, bilim etiği, AI kullanımı ve gerektiğinde açıklanması, hata düzeltme, açık bilim ve veri/kod erişimi.
outline: ["0. Okuma rehberi", "1. Hikâye", "2. Kalem ve kâğıt", "3. Konunun alandaki yeri", "4. Güncel literatür haritası", "5. Araştırmacının not defteri", "6. Kaynakça ve doğrulama kaydı"]
---

<div data-reading-tools data-record-id="L.05" data-record-type="topic"></div>

## Bir sonucu başkasının yeniden kurabilmesi

Bir makale yazarken zor olan yalnız doğru cevabı bulmak değildir. Okurun hangi soruya cevap aradığımızı, hangi varsayımları kullandığımızı ve sonuca nasıl vardığımızı izleyebilmesi gerekir. “Bu açıktır” diye atladığımız adım bazen gerçekten açıktır; bazen de sonucun en kırılgan yeridir.

Bilimsel iletişimin biçimi zamanla değişti. 1665’te *Philosophical Transactions*, araştırmacıların gözlem ve fikirlerini düzenli olarak yayımlayabildiği erken süreli yayınlardan biri oldu [1]. Bugünkü hakem değerlendirmesinin her ayrıntısını o döneme geri taşımamak gerekir: Değerlendirme uygulamaları tarih boyunca değişti. 1991’de Paul Ginsparg’ın başlattığı elektronik ön baskı arşivi ise makalelerin dergi sürecinden önce paylaşılmasını kolaylaştırdı [2]. Bir ön baskının varlığı, tek başına hakem değerlendirmesinden geçtiğini göstermez.

## İyi bir soru nasıl yazılır?

“Dönen kara delikleri inceledik” bir konu söyler; araştırma sorusu söylemez. Daha belirli bir başlangıç şöyle olabilir: “Belirtilen metrik ve parametre aralığında ekvator düzlemindeki dairesel geodeziklerin varlık koşulları nedir?” Burada geometriyi, hareket türünü ve bulunacak sonucu tanımlayabiliriz. Hangi durumda yeni bir sonuç elde ettiğimizi söylemek için de önceki çalışmayla karşılaştırma gerekir.

Girişte motivasyonu, bilinenleri ve eksik kaldığını düşündüğün soruyu birbirine bağla. Sonucu kendi kapsamıyla belirt: “seçtiğimiz modelde ve şu mertebeye kadar” gibi koşullar bir zayıflık değil, okura verdiğin bilgidir. Yöntemde koordinatlar, birimler, işaret seçimi, sınır koşulları ve kullanılan hesap yöntemi görünür olmalıdır.

## Tanım, önerme ve ispat

**Tanım** bir terimi açıklar; **lemma** başka bir sonuca yardım eden ispatlanmış önermedir; **teorem** de ispatlanmış bir matematiksel önermedir. Aralarındaki adlandırma çoğu zaman sonuçların metindeki rolüne bağlıdır, doğruluk derecesine değil.

Küçük bir örnek: Diferansiyellenebilir $q(t),p(t)$ fonksiyonları $\dot q=p$, $\dot p=-q$ denklemlerini sağlasın. O zaman $H=(q^2+p^2)/2$ sabittir. Gerçekten zincir kuralından

$$
\frac{dH}{dt}=q\dot q+p\dot p=qp-pq=0.
$$

Dolayısıyla $H$, çözümün tanımlı olduğu her bağlı zaman aralığında sabittir. Burada kanıtın dayandığı hareket denklemlerini yazdık; örneğin sisteme sürtünme eklenirse sonuç değişir. Sayısal çıktıda enerjinin yaklaşık sabit görünmesi bu ispatın yerine geçmez; buna karşılık ispat da kodun hatasız olduğunu göstermez.

![Bir bilimsel metinde soru, varsayım, yöntem ve sonucun ilişkisi.](/illustrations/bilimsel-yazim.svg)

## Kaynak, şekil ve yeniden üretim

Kaynak gösterirken gerçekten hangi sonucun nerede bulunduğunu kontrol et. Atıf sayısı doğruluk ölçüsü değildir; makalenin ilgili sürümü, dergisi ve varsa düzeltmesi önemlidir. Bir figürün eksenlerini, birimlerini, parametrelerini ve nasıl üretildiğini açıkla; başkasının görselini kullanacaksan lisansını ve gereken izni incele. LaTeX matematiksel dizgi, BibTeX ve benzeri araçlar kaynak yönetimi için yararlıdır; doğru bibliyografik veriyi kontrol etme sorumluluğu yazardadır.

Araştırma verileri ve kodları paylaşılabiliyorsa sürüm ve erişim adresi, paylaşılamıyorsa nedenleri belirtilmelidir. Başkalarının katkılarını adil biçimde tanımak, kaynakları doğru göstermek ve hataları düzeltmek bilimsel kaydın parçasıdır. Üretken yapay zekâ araçları kullanılıyorsa ilgili derginin güncel kuralları ve gerekli açıklamalar kontrol edilmelidir; araç kullanımı yazarın doğruluk ve kaynak sorumluluğunu ortadan kaldırmaz [3].

## Hakem görüşü ve düzeltme

Ön baskı, gönderim, editörün ilk değerlendirmesi, hakem raporu, revizyon ve karar aynı şey değildir; bütün yazılar bu aşamalardan aynı sırayla geçmez. Bir revizyon mektubunda her yoruma yanıt ver, yaptığın değişikliğin yerini göster; katılmadığın noktada gerekçeni ve mümkünse kontrol hesabını açıkla. Hata yayın sonrasında fark edilirse, önemine göre derginin düzeltme veya geri çekme süreçleri incelenmelidir [4].

## Kaynakça

1. Royal Society, [The history of Philosophical Transactions](https://royalsociety.org/journals/publishing-activities/publishing350/).
2. Ginsparg, P. (2011), [arXiv at 20](https://arxiv.org/abs/1108.2700).
3. ICMJE, [Recommendations: Manuscript preparation](https://www.icmje.org/recommendations/browse/manuscript-preparation/preparing-for-submission.html), ilgili yayın kurallarının örneği.
4. Committee on Publication Ethics, [Retraction guidelines](https://publicationethics.org/retraction-guidelines).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [0.03 — Notasyon, birimler ve matematiksel okuryazarlık (Notation and Conventions)](/library/0/0-03-notasyon-birimler-ve-matematiksel-okuryazarlik-notation-and-conventions/)

<a href="/downloads/topic/l-05.md" download="topic-l-05.md">Markdown olarak indir (.md)</a>
