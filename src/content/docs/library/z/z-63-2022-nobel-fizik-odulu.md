---
title: "2022: Kuantum dolanıklığı ve Bell eşitsizlikleri"
description: "Dolanık foton deneyleri, Bell eşitsizlikleri ve kuantum bilgi bilimi."
contentType: topic
status: ready
topicId: "Z.63"
groupCode: "Z"
prerequisites: []
prerequisiteReview: pending
relatedTopics: []
scope: |
  Dolanık foton deneyleri, Bell eşitsizlikleri ve kuantum bilgi bilimi.
outline: ["Tarihsel bağlam", "Ödülün bilimsel gerekçesi", "Temel kavramlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.63" data-record-type="topic"></div>

## Birbirinden uzak iki ölçüm ne kadar uyumlu olabilir?

İki kişiye açmadan önce iki zarf verelim. Birinde kırmızı, diğerinde mavi kart bulunduğunu biliyorlarsa, birinci kişi kendi kartını gördüğünde diğerini de bilir. Burada gizem yoktur: Kartların renkleri baştan belirlenmiştir. Peki kuantum mekaniğinde birbirinden uzak iki parçacığın sonuçları da yalnızca böyle önceden yazılmış bir listeyle açıklanabilir mi?

Einstein, Podolsky ve Rosen 1935'te kuantum kuramının tamamlığına ilişkin bir düşünce deneyi ortaya attı [2]. Uzun süre bu tartışma deneyle çözülemeyecek kadar felsefi göründü. John Bell 1964'te tartışmanın yönünü değiştirdi: Belirli yerellik ve gizli değişken varsayımları altında ölçüm korelasyonlarının uyması gereken bir eşitsizlik türetti [3]. Artık soru deneysel bir sınamaya dönüştürülebiliyordu.

2022 Nobel Fizik Ödülü Alain Aspect, John Clauser ve Anton Zeilinger'e dolanık fotonlarla deneyleri, Bell eşitsizliklerinin ihlalini ortaya koymaları ve kuantum bilgi bilimine öncülükleri için verildi [1].

## Dolanıklık ve korelasyon

**Dolanık durum**, birleşik sistemin durumunun iki parçanın ayrı ayrı durumlarının basit çarpımı olarak yazılamadığı kuantum durumudur. Ölçüm sonuçları $+1$ veya $-1$ olsun. Alice'in seçimi $a$, Bob'unki $b$ iken korelasyonu

$$
E(a,b)=P_{++}+P_{--}-P_{+-}-P_{-+}
$$

ile tanımlarız. Örneğin sonuçlar hep aynıysa $E=1$, hep tersse $E=-1$ olur. Tek bir korelasyon yeterli değildir; farklı ölçüm ayarları arasındaki ilişkileri karşılaştırmamız gerekir.

## CHSH eşitsizliği nereden gelir?

Alice iki ayardan $a,a'$, Bob ise $b,b'$ arasından seçim yapsın. Yerel ve deterministik bir gizli değişken modelinde her sonuç $A(a,\lambda),B(b,\lambda)\in\{-1,+1\}$ ile belirtilsin. $\lambda$ kaynaktan gelen ortak bilgiyi temsil eder. Tek bir $\lambda$ için

$$
A(a,\lambda)[B(b,\lambda)+B(b',\lambda)]
+A(a',\lambda)[B(b,\lambda)-B(b',\lambda)]=\pm2.
$$

Çünkü Bob'un iki sonucunun toplamından veya farkından biri sıfır, diğeri $\pm2$'dir. Aynı gizli değişken dağılımıyla ortalama alınca CHSH sınırına ulaşırız:

$$
|S|=|E(a,b)+E(a,b')+E(a',b)-E(a',b')|\leq 2.
$$

Burada ortak dağılımın ayar seçimlerine bağlı olmadığı da varsayılır. Stokastik yerel modeller için de aynı sınır geçerlidir. Singlet spin durumu için kuantum kuramı $E(a,b)=-\cos(a-b)$ verir; uygun yönlerle $|S|=2\sqrt2$ elde edilir. Foton kutuplaşmasında fiziksel açı kullanıldığında korelasyonda açı farkının iki katı görünür. İhlal, ışık hızından hızlı mesaj gönderildiği anlamına gelmez: Tek taraftaki sonuçların dağılımı öteki kişinin ayarından mesaj çıkarılmasına izin vermez.

## Deneye giden yol

Clauser ve Stuart Freedman 1972'de fotonlarla Bell türü eşitsizlik sınamasını gerçekleştirdi [4]. Aspect ve çalışma arkadaşları 1980'lerde ölçüm ayarlarının değiştirilmesini içeren deneylerle yerellik koşulunu daha sıkı sınadı [5]. Zeilinger ve ekibi dolanıklığın dağıtılması ve 1997'de kuantum ışınlanmasının gösterilmesi gibi çalışmalarla bu ilişkileri bir bilgi işleme kaynağına dönüştürdü [6]. Işınlanan bir insan ya da madde değildir: Bilinmeyen bir kuantum durumunun aktarımı, paylaşılan dolanıklık ve ayrıca klasik iletişim gerektirir.

## Deney neyi dışlar?

Bell ihlali, eşitsizliği türetirken birlikte kullanılan varsayımların tümünün aynı anda korunamayacağını gösterir. Tek başına “gerçeklik yanlıştır” ya da “nedensellik yoktur” sonucunu çıkarmaz. Gerçek deneylerde algılama verimi, ayar seçimi ve olayların uzayzamansal ayrılması önemlidir. Sonraki deneyler başlıca deneysel açıkları aynı deneyde kapatmaya yöneldi [7]. Ölçülen şey korelasyondur; farklı yorumlar bu ortak deneysel sonucu farklı anlatabilir.

## Kaynakça

1. [Nobel Vakfı, 2022 Fizik Ödülü](https://www.nobelprize.org/prizes/physics/2022/summary/).
2. Einstein, Podolsky ve Rosen (1935), [DOI](https://doi.org/10.1103/PhysRev.47.777).
3. Bell (1964), “On the Einstein Podolsky Rosen paradox”, [DOI](https://doi.org/10.1103/PhysicsPhysiqueFizika.1.195).
4. Freedman ve Clauser (1972), [DOI](https://doi.org/10.1103/PhysRevLett.28.938).
5. Aspect, Dalibard ve Roger (1982), [DOI](https://doi.org/10.1103/PhysRevLett.49.1804).
6. Bouwmeester ve arkadaşları (1997), [DOI](https://doi.org/10.1038/37539).
7. Hensen ve arkadaşları (2015), [DOI](https://doi.org/10.1038/nature15759).

<a href="/downloads/topic/z-63.md" download="topic-z-63.md">Markdown olarak indir (.md)</a>
