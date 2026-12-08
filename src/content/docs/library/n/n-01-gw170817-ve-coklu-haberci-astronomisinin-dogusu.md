---
title: "GW170817 ve çoklu haberci astronomisinin doğuşu"
description: "Kütleçekim dalgası, gama ışını patlaması ve elektromanyetik karşılık; yayılma hızı sınırının emisyon zamanı ve model varsayımları."
contentType: topic
status: ready
topicId: "N.01"
groupCode: "N"
prerequisites: ["M.03", "G.09", "H.06"]
prerequisiteReview: mapped
relatedTopics: ["M.03", "G.09", "H.06"]
scope: |
  Kütleçekim dalgası, gama ışını patlaması ve elektromanyetik karşılık; yayılma hızı sınırının emisyon zamanı ve model varsayımları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="N.01" data-record-type="topic"></div>

## Aynı olayı iki farklı dille dinlemek

17 Ağustos 2017'de, saat 12.41 UTC civarında, LIGO ve Virgo verilerinde yaklaşık yüz saniye süren bir kütleçekim dalgası sinyali bulundu. Daha önce görülen kara delik birleşmelerinden farklı olarak bu sinyal, çok daha hafif iki kompakt cismin içeri doğru sarmal düşüşüyle uyumluydu. Yaklaşık 1.7 saniye sonra Fermi uydusunun gama ışını dedektörü kısa bir patlama kaydetti. INTEGRAL uydusu da aynı patlamayı gördü [1, 2].

Habercilerin birbirine yakın zamanlarda görülmesi yalnızca başlangıçtı. Dünyanın birçok yerindeki teleskop, kütleçekim dalgasının işaret ettiği geniş gökyüzü bölgesini taradı. Saatler sonra NGC 4993 galaksisinde yeni bir optik kaynak bulundu. Bu kaynak daha sonra kızılötesi, X-ışını ve radyo dalgalarında da izlendi. **GW170817**, **GRB 170817A** ve optik geçici kaynak aynı olaya ilişkin farklı veri kümelerinin adlarıdır; bunların birlikte yorumlanması, iki nötron yıldızının birleşmesine güçlü kanıt oluşturdu [1].

Çoklu haberci astronomisi 2017'de ilk kez başlamadı: 1987A süpernovasından ışık ve nötrino gözlemleri daha eski bir örnektir. GW170817'nin özgün yanı, bir kütleçekim dalgası kaynağının elektromanyetik karşılığının ilk kez bu şekilde saptanmasıdır.

![GW170817 için farklı habercilerin gözlem sırası](/diagrams/gw170817-zaman-cizgisi.svg)

## Her aygıt ne gördü?

| Haberci | Ölçüm | Yorum için gereken |
| --- | --- | --- |
| Kütleçekim dalgası | İnterferometrelerde kalibre edilmiş gerinim zaman serisi | Dalga biçimi modeliyle kütle, uzaklık ve yön kestirimi |
| Gama ışını | Foton sayımlarında kısa süreli artış | Patlamanın zamanını, tayfını ve gökyüzü bölgesini belirleme |
| Görünür ve kızılötesi ışık | Yeni kaynağın parlaklığı ve tayfının günler içindeki değişimi | Atılan maddenin opaklığı, sıcaklığı ve nükleer süreçlerin modellenmesi |
| Radyo ve X-ışını | Daha geç ortaya çıkan ve evrilen yayım | Dış ortamla etkileşim ve jet geometrisi modelleri |

Kütleçekim dalgasının biçimi iki cismin kütlelerine ve madde içeren cisimlerin gelgit deformasyonuna duyarlıdır. Optik ve kızılötesi yayımın zamanla değişimi **kilonova** modelleriyle uyumludur: Birleşmede dışarı atılan, nötronca zengin maddede ağır çekirdeklerin oluşması ve radyoaktif bozunmaların maddeyi ısıtması önemli rol oynar. Ancak tek bir parlaklık eğrisinden tüm elementlerin miktarı doğrudan okunmaz; atomik opaklıklar ve madde dağılımı modele bağlıdır [1].

## 1.74 saniye bize hız hakkında ne söyler?

Ölçülen gama başlangıcı, kütleçekim dalgasıyla belirlenen birleşme zamanından $(1.74\pm0.05)$ saniye sonradır [2]. Basitçe, iki haberci aynı anda ve aynı yerden çıkmış, sabit $D$ mesafesini yaklaşık $c$ hızında katetmiş olsun. O zaman

$$
|\Delta v|/c\sim |\Delta t|/(D/c).
$$

Yaklaşık 40 megaparseklik uzaklığın ışıkla aşılması yüz milyon yıldan fazla sürdüğünden, birkaç saniyelik fark $10^{-15}$ mertebesinde bir orana karşılık gelir. Fakat **aynı anda yayılma varsayımı ölçülmüş değildir**: Gama ışını jetin oluşması ve çevreden çıkması nedeniyle birleşmeden sonra üretilebilir. Özgün analiz, emisyon gecikmesi ve uzaklık için açık varsayımlarla $(v_{\rm GW}-v_\gamma)/c$ için yaklaşık $-3\times10^{-15}$ ile $+7\times10^{-16}$ arasında bir sınır verir [2]. Farklı kaynak varsayımları farklı sınır doğurur.

## Alternatif kütleçekime etkisi

Bu hız karşılaştırması, bazı skaler–tensör ve Horndeski modellerinde kozmolojik arka plan üzerinde dalga hızını etkileyen parametre birleşimlerini kuvvetle sınırlar. Ama “bütün Horndeski kuramları elendi” demek doğru değildir: Hangi eylemin, arka planın, frekans aralığının ve ek varsayımların kullanıldığı belirtilmelidir [3]. Işığın ve dalganın emisyon süreçlerine ilişkin belirsizlik de sonucun bir parçasıdır.

## Nötrinolar ne oldu?

Olay yönünde ve belirlenen zaman pencerelerinde yüksek enerjili nötrino aramaları yapıldı; anlamlı eşlik eden nötrino sinyali bulunmadı. Bu bir **üst sınır** olarak yorumlanır: Dedektör duyarlılığına ve varsayılan nötrino tayfına göre bazı güçlü emisyon senaryoları sınırlanabilir. Nötrino bulunmaması her enerjide hiç nötrino üretilmediğini kanıtlamaz [4].

## Kaynakça

1. LIGO Scientific Collaboration, Virgo Collaboration ve diğerleri, [“Multi-messenger Observations of a Binary Neutron Star Merger”](https://arxiv.org/abs/1710.05833), *Astrophysical Journal Letters* **848** (2017).
2. LIGO Scientific Collaboration, Virgo Collaboration, Fermi-GBM ve INTEGRAL, [“Gravitational Waves and Gamma-rays from a Binary Neutron Star Merger”](https://arxiv.org/abs/1710.05834), *Astrophysical Journal Letters* **848** (2017).
3. J. M. Ezquiaga ve M. Zumalacárregui, [“Dark Energy After GW170817”](https://arxiv.org/abs/1710.05901), *Physical Review Letters* **119** (2017).
4. ANTARES, IceCube, Pierre Auger, LIGO ve Virgo işbirlikleri, [“Search for High-energy Neutrinos from Binary Neutron Star Merger GW170817”](https://arxiv.org/abs/1710.05839), *Astrophysical Journal Letters* **850** (2017).

<a href="/downloads/topic/n-01.md" download="topic-n-01.md">Markdown olarak indir (.md)</a>
