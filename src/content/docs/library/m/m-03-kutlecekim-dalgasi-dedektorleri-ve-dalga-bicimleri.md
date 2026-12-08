---
title: "Kütleçekim dalgası dedektörleri ve dalga biçimleri"
description: "İnterferometri, sinyal işleme, PN, etkin tek cisim ve sayısal görelilik yöntemlerinin geçerlilik alanları."
contentType: topic
status: ready
topicId: "M.03"
groupCode: "M"
prerequisites: ["D.09", "J.07"]
prerequisiteReview: mapped
relatedTopics: ["D.09", "J.07"]
scope: |
  İnterferometri, sinyal işleme, PN, etkin tek cisim ve sayısal görelilik yöntemlerinin geçerlilik alanları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="M.03" data-record-type="topic"></div>

## Önce bir uyarı: dalga ile dedektörün çıktısı aynı şey değil

14 Eylül 2015'te ABD'deki Hanford ve Livingston LIGO dedektörleri kısa bir sinyal kaydetti. Şekli giderek hızlanan ve güçlenen birkaç salınımın ardından sönüyordu. 11 Şubat 2016'da LIGO–Virgo işbirliği, GW150914 adı verilen bu olayın birleşen iki kara delikten gelen kütleçekim dalgasıyla uyumlu olduğunu duyurdu [1]. Einstein'ın 1916'daki dalga hesabından yaklaşık bir yüzyıl sonra, daha önce pulsar yörüngelerinde dolaylı biçimde sınanan dalga Dünya'da doğrudan saptanmıştı.

Burada “doğrudan”, dedektörün uzayzamandan geçen dalganın yol açtığı ölçülebilir gerinime duyarlı olmasıdır. Dedektör ekranı bize kara deliklerin fotoğrafını veya kütlelerini doğrudan vermez. Alet çıktısı kalibre edilir, gürültü değerlendirilir, sinyal farklı dalga biçimi modelleriyle karşılaştırılır; kütle ve uzaklık gibi özellikler bu karşılaştırmadan, belirsizlikleriyle çıkarılır.

## İnterferometre neyi karşılaştırır?

LIGO'nun birbirine dik iki kolu yaklaşık dört kilometre uzunluğundadır. Lazer ışığı iki kola ayrılır; aynalardan dönen ışık birleştirildiğinde faz farkı girişim çıktısını değiştirir. Bir kütleçekim dalgası, geliş yönüne ve polarizasyona bağlı olarak iki kolun optik yol uzunluklarına farklı katkı yapabilir. Basit bir ifade ile

$$
h\sim\frac{\Delta L}{L}.
$$

Burada $h$ boyutsuz **gerinim**, $L$ kol uzunluğu ve $\Delta L$ uygun diferansiyel uzunluk değişimi ölçeğidir. Tanımda kullanılan geometri ve polarizasyona göre sayısal çarpanlar değişebilir. $L=4\,\mathrm{km}$ ve $h\sim10^{-21}$ için $Lh\sim4\times10^{-18}\,\mathrm m$ olur. Bu hesap bir ölçek tahminidir; gerçek dedektörün optik kavitesi, frekansa bağlı yanıtı ve kalibrasyonu basit bir cetvel ölçümünden çok daha karmaşıktır [2].

![İki kollu bir lazer interferometresinin sade şeması](/diagrams/interferometre.svg)

Şema temel çalışma fikrini gösterir; LIGO kollarındaki optik kavite ve diğer geliştirmeler çizilmemiştir.

Lazer frekans gürültüsü, sismik hareket, ısıl titreşimler ve kuantum kökenli ölçüm gürültüsü farklı frekanslarda önem kazanır. Bir dedektördeki kısa bir arıza sinyali gök kaynağını taklit edebilir. Birden çok dedektörde zaman, biçim ve genliğin birlikte incelenmesi bu nedenle önemlidir; ancak aynı kaynağın her dedektörde aynı genlikte görülmesi gerekmez çünkü yön ve polarizasyona duyarlılık farklıdır.

## Dalgayı hangi modellerle hesaplarız?

Bir çift kara deliğin yaşamını üç evrede düşünelim. **Sarmal yaklaşmada** uzaklık azalırken frekans artar. **Birleşmede** geometri güçlü ve hızla değişkendir. Sonrasında oluşan cismin **ringdown** denilen sönümlü salınımları baskınlaşır.

Post-Newtoncu (PN) yöntem, hızın ışık hızına ve alanın karakteristik kuvvetine göre küçük olduğu durumda seri açılımları kullanır. Göreli düzeltmeler sistematik olarak eklenir; birleşmenin en güçlü alanında sonlu mertebeli bir seriye güvenmek güçleşir. **Etkin tek cisim** (EOB) yaklaşımı iki cisim dinamiğine ilişkin bilgiyi etkin bir problem içinde yeniden düzenler ve çeşitli sürümlerde sayısal sonuçlarla karşılaştırılır. **Sayısal görelilik** ise Einstein denklemlerini bilgisayarda çözerek özellikle birleşme evresine erişir; çözünürlük, başlangıç verileri ve hesaplama maliyeti dikkate alınmalıdır. Bu yöntemler birbirinin tümüyle rakibi değildir: Dalga biçimi ailelerinde birleştirilebilirler [3, 4].

## Frekansın yükselmesi kütleye nasıl bağlanır?

Genel göreliliğin en düşük mertebedeki, dairesel ve baskın kuadrupol yaklaşımında dalga frekansı $f$ ile değişim hızı $\dot f$ arasında

$$
\dot f=\frac{96}{5}\pi^{8/3}\left(\frac{G\mathcal M_c}{c^3}\right)^{5/3}f^{11/3},\qquad \mathcal M_c=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}
$$

bağıntısı vardır. $\mathcal M_c$ **cıvıltı kütlesi**dir. Bu denklemi tersine çevirirsek, frekansın ne kadar hızlı yükseldiğinden kütlelerin belirli bir birleşimi tahmin edilebilir. Kozmolojik kaynaklarda dedektörde ölçülen frekanstan doğrudan çıkarılan değer kırmızıya kaymış kütledir; kaynak çerçevesindeki kütle için kırmızıya kayma/kozmoloji bilgisi gerekir. Yörünge dışmerkezliği, spin ve yüksek mertebe etkileri basit ifadeyi değiştirir.

## Veriden sonuca: eşleştirilmiş süzme

Veri $d(t)$ sinyal ve gürültü içerir. **Eşleştirilmiş süzme**, veriyi bir dizi kuramsal şablonla, gürültünün frekansa bağlı özelliklerini de hesaba katarak karşılaştırır. Benzerlik büyüdüğünde bir aday bulunabilir; ardından arka plan değerlendirmesi, veri kalitesi incelemeleri ve bağımsız yöntemlerle kontrol yapılır. Parametre kestiriminde tek bir en iyi eğriyle yetinilmez; kütle, spin, yön ve uzaklık gibi parametrelerin olasılık dağılımları elde edilir. Şablon ve gürültü varsayımları sonuçları etkileyebilir.

GW150914 için ilk yayında sinyalin yaklaşık 35–250 Hz aralığında yükseldiği, tepe geriniminin yaklaşık $10^{-21}$ olduğu bildirildi [1]. Aynı analizde başlangıç kütleleri yaklaşık $36$ ve $29$ Güneş kütlesi olarak çıkarıldı; bunlar ham ölçümler değil, genel görelilik dalga biçimleri ve açıklanan varsayımlar altındaki, belirsizlikleri olan kaynak parametreleridir. Aynı yayında yanlış alarm oranı ve uzaklık için de ayrı belirsizlikler verilir; sinyalin genliği tek başına bütün bu sonuçları belirlemez.

## Pulsarla ortaklık ve fark

Her iki yöntemde de genel görelilik enerji taşınmasına ilişkin nicel tahmin verir. Pulsar zamanlaması uzun süreli atım varışlarından yörünge evrimini çıkarır; interferometre ise geçen dalganın dedektör üzerindeki diferansiyel etkisine duyarlıdır. Bu nedenle farklı frekans, kaynak evresi ve sistematik hataları sınarlar. Biri ötekini gereksiz kılmaz.

## Kaynakça

1. LIGO Scientific Collaboration ve Virgo Collaboration, [“Observation of Gravitational Waves from a Binary Black Hole Merger”](https://arxiv.org/abs/1602.03837), *Physical Review Letters* **116** (2016).
2. LIGO Scientific Collaboration ve Virgo Collaboration, [“GW150914: The Advanced LIGO Detectors in the Era of First Discoveries”](https://arxiv.org/abs/1602.03838), *Physical Review Letters* **116** (2016).
3. L. Blanchet, [“Gravitational Radiation from Post-Newtonian Sources and Inspiralling Compact Binaries”](https://arxiv.org/abs/1310.1528), *Living Reviews in Relativity* **17** (2014).
4. A. Buonanno ve T. Damour, [“Effective one-body approach to general relativistic two-body dynamics”](https://doi.org/10.1103/PhysRevD.59.084006), *Physical Review D* **59** (1999).

<a href="/downloads/topic/m-03.md" download="topic-m-03.md">Markdown olarak indir (.md)</a>
