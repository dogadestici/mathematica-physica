---
title: "Genel göreliliğin sınırları ve alternatif teorilerin doğuşu"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.01"
groupCode: "H"
prerequisites: ["D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03"]
scope: |
  Genel göreliliğin başarıları ve klasik kapsamı, tekillikler, kuantum kütleçekimi, karanlık madde/enerji ve kozmolojik sabit problemleri, yüksek enerji, EFT, genel kovaryans, Lovelock teoremi ve kesin varsayımları, yeni alan/eğrilik terimi/bağlantı/boyut/simetri eklemek, alternatif teorilerin fiziksel geçerlilik ölçütleri. Motivasyon ile gözlemsel doğrulamayı karıştırma.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.01" data-record-type="topic"></div>

## Okuma rehberi

Bir kuram çok sayıda sınamadan başarıyla geçince işimiz biter mi? Newton’un kütleçekimi gökcisimlerinin hareketini olağanüstü iyi açıklıyordu; buna rağmen Merkür’ün yörüngesindeki küçük bir fark, ışığın sapması ve zamanın doğası daha genel bir çerçeveye ihtiyaç olduğunu gösterdi. Einstein’ın genel göreliliği bu çerçeveyi kurdu. Bugün soru, onu bir başarısızlık diye kenara atmak değil; nerede çok iyi çalıştığını ve hangi soruları henüz yanıtlamadığını anlamaktır.

1915’te Einstein alan denklemlerini kurduğunda bunlar ışığın sapması ve Merkür’ün yörüngesi gibi sınanabilir sonuçlar veriyordu. 1919 tutulma gözlemleri ışığın Güneş yakınındaki sapmasını sınadı; sonraki on yıllarda radar ölçümleri ve ikili pulsarlar farklı testler sağladı. 2015’te LIGO’nun kaydettiği kara delik birleşme sinyali, kütleçekim dalgalarının doğrudan gözlemiyle başka bir rejimi erişilebilir kıldı [1, 2].

Başarılı sınamalar araştırmanın bittiği anlamına gelmedi. Klasik genel göreliliği kuantum alanlarıyla hangi enerji aralığında birlikte kullanabiliriz ve daha yüksek enerjilerde ne gerekir? Donoghue’nun 1994’teki [etkin alan kuramı çalışması](https://arxiv.org/abs/gr-qc/9405057), düşük enerjide bazı kuantum düzeltmelerinin tam bir kuantum kütleçekimi bilinmeden de hesaplanabileceğini gösteren bir örnektir. Yeni kuram arayışını, genel göreliliğin bütün sınamalarda yanlışlandığı iddiasıyla karıştırmayalım.

## Başarılar ile açık soruları ayıralım

Genel görelilikte madde ve geometri arasındaki ilişki, $(-,+,+,+)$ işareti ve $c=1$ birimleriyle,

$$
G_{\mu\nu}+\Lambda g_{\mu\nu}=8\pi G T_{\mu\nu}
$$

olarak yazılır. $g_{\mu\nu}$ metrik, $G_{\mu\nu}$ Einstein tensörü, $T_{\mu\nu}$ madde ve ışınımın enerji-momentum tensörü, $\Lambda$ kozmolojik sabit, $G$ Newton sabitidir. $G_{\mu\nu}=R_{\mu\nu}-\tfrac12 Rg_{\mu\nu}$; $R_{\mu\nu}$ Ricci eğriliği ve $R$ onun izidir.

Bu denklem klasik bir kuramdır: geometriyi kuantum operatörü olarak kurmaz. Tekillik teoremleri belirli varsayımlarda bazı geodeziklerin tamamlanamayacağını gösterir; bu, doğada sonsuzluğu gördüğümüz ya da tek bir kuantum kuramının zorunlu olarak seçildiği anlamına gelmez. Karanlık madde gözlemleri ve evrenin hızlanan genişlemesi de başka sorular doğurur. Hem yeni bileşenler içeren genel görelilik modelleri hem de değiştirilmiş kütleçekim modelleri araştırılır; gözlemle ayırt edilmeleri gerekir [3].

## Neyi değiştirebiliriz?

Bir yaklaşım denklemlere ek skaler alan koyar; başka bir yaklaşım eğriliğin $R^2$ gibi daha yüksek kuvvetlerini ekler. Bağlantıyı metrikten bağımsız ele almak, boyut sayısını değiştirmek veya simetri varsayımlarını değiştirmek de mümkündür. Bunlar birbirinin eşanlamlısı değildir. **Genel kovaryans**, denklemlerin koordinat değişimlerinde uygun biçimde yazılmasıdır; tek başına herhangi bir kuramın genel görelilikle aynı fiziksel içeriğe sahip olduğunu söylemez.

2015’te LIGO’nun gözlediği GW150914 dalgası kara delik birleşmesiyle uyumlu bulundu [2]. 2021’de LIGO–Virgo–KAGRA işbirliğinin GWTC-3 verilerinden yaptığı genel görelilik sınamaları [4], birçok sapma parametresini sınırladı. Bu, bütün alternatifleri tek hamlede dışlamaz: sonuç, hangi modelin hangi parametresinin sınandığına bağlıdır.

## Lovelock sorusu

Dört boyutta yalnızca metriğe ve onun en çok ikinci türevlerine yerel olarak bağlı, simetrik, kovaryant korunmuş ve ikinci türevlerde uygun doğrusal yapıya sahip doğal bir rank-iki tensör ararsak, Lovelock teoreminin standart sonucu Einstein tensörü ile metrikten oluşan doğrusal birleşimdir [5]. Burada boyut ve varsayımlar belirleyicidir. Yeni bir skaler eklemek, daha yüksek türevlere izin vermek ya da daha yüksek boyuta geçmek teoremi «çürütmek» değil, varsayımlarından birini değiştirmektir.

## Etkin kuram ve sınanabilirlik

Düşük enerjide bir **etkin alan kuramı**, daha yüksek enerjideki ayrıntıları tek tek bilmeden, ilgili simetrilerin izin verdiği terimleri enerji ölçeğine göre düzenler. Bir eğrilik karesi teriminin bulunması, bu terimle yazılan eylemin keyfî yüksek enerjilerde eksiksiz bir kuantum kütleçekimi olduğunu göstermez [6].

Yeni bir model okurken şu soruları soralım: Madde hangi metriğe bağlanıyor? Genel görelilik hangi limitte geri geliyor? Başlangıç değer problemi ve pertürbasyonlar iyi tanımlı mı? Güneş Sistemi, kütleçekim dalgaları ve kozmolojiyle aynı parametrelerle uyumlu mu? Teorik motivasyon ile gözlemsel doğrulama farklı adımlardır.

Chung ve Yunes’in 2026 çalışması [7], kara delik birleşmelerinin sönüm evresinde eğrilikle bağlaşan skaler alanlar için belirli model parametrelerini sınırladı. Bulguyu bütün alternatif kuramların dışlanması şeklinde yorumlamamak gerekir.

## Kaynakça

1. Einstein, A. (1915), [The Field Equations of Gravitation](https://einsteinpapers.press.princeton.edu/vol6-trans/158).
2. LIGO Scientific Collaboration ve Virgo Collaboration (2016), [Observation of Gravitational Waves from a Binary Black Hole Merger](https://doi.org/10.1103/PhysRevLett.116.061102).
3. Planck Collaboration (2020), [Planck 2018 results VI: Cosmological parameters](https://arxiv.org/abs/1807.06209).
4. LIGO–Virgo–KAGRA Collaboration (2021 ön baskısı), [Tests of General Relativity with GWTC-3](https://arxiv.org/abs/2112.06861).
5. Lovelock, D. (1971), [The Einstein Tensor and Its Generalizations](https://doi.org/10.1063/1.1665613).
6. Burgess, C. P. (2004), [Quantum Gravity in Everyday Life: General Relativity as an Effective Field Theory](https://arxiv.org/abs/gr-qc/0311082).

7. Chung, A. K.-W. ve Yunes, N. (2026), [Black hole ringdown spectroscopy of curvature-coupled scalar and pseudoscalar fields](https://arxiv.org/abs/2506.14695).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/h-01.md" download="topic-h-01.md">Markdown olarak indir (.md)</a>
