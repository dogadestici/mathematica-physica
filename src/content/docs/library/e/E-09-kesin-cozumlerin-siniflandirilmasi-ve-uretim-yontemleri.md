---
title: "Kesin çözümlerin sınıflandırılması ve üretim yöntemleri"
description: "Kavramlar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "E.09"
groupCode: "E"
prerequisites: ["D.03", "C.05"]
prerequisiteReview: mapped
relatedTopics: ["C.05", "D.03"]
scope: |
  Metrik ansatz, Weyl tensörünün Petrov sınıflandırması, Segre sınıflandırması, principal null directions, Kerr–Schild, Ernst denklemi, çözüm üreten dönüşümler, Plebański–Demiański ailesi, Newman–Janis algoritması ve sınırları, Weyl çözümleri, kara delik teklik/no-hair teoremleri ve varsayımları, koordinat eşdeğerliği. Israel birleşim koşulları, ince kabuklar ve düzenli geometrilerle bağlantı.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.09" data-record-type="topic"></div>

## Okuma rehberi

Einstein denklemlerinde bilinmeyen şey tek bir sayı değil, uzayzamanın metriğidir. Üstelik denklemler doğrusal değildir. Bu yüzden bütün çözümleri tek seferde yazmak yerine önce belirli bir simetri veya geometrik yapı seçer, sonra denklemlerin bu koşullarla hangi çözümlere izin verdiğini sorarız. Bu bölüm, bu araştırmanın başlıca araçlarını birbirinden ayırmak için bir haritadır [1, 2].

Einstein denklemlerinin bilinen bir çözümünü bulmak bile zorken, ondan başka çözümler üreten bir yöntem bulabilir miyiz? 1960’larda durağan ve eksenel simetrili geometriler üzerinde çalışan araştırmacılar, denklemleri daha yönetilebilir biçimlere sokmanın yollarını arıyordu.

Frederick Ernst [1968’de](https://doi.org/10.1103/PhysRev.167.1175) bu problemde karmaşık bir potansiyel kullanarak birbirine bağlı denklemleri yeniden yazdı. Böyle bir yeniden yazımın değeri yalnızca kısa görünmesi değildir: Denklemin simetrilerini ve bazı çözüm üretme dönüşümlerini daha görünür kılabilir. Ama üretilen her matematiksel ifade otomatik olarak düzenli, gözlenebilir veya uygun sınır koşullarına sahip bir uzayzaman değildir. Şimdi yöntemin hem gücünü hem sınırını ayıracağız.

## Kesin çözüm ne demek?

Bir **kesin çözüm**, belirtilmiş alan denklemlerini ve gerekli koşulları, kullanılan ifade alanında tam olarak sağlayan geometridir. “Kesin” olması onun her yerde düzgün, her yerde fiziksel veya doğada gözlenmiş olduğu anlamına gelmez. Bir metrik koordinatlarda basit yazılmasa da kesin çözüm olabilir. Ayrıca aynı geometri farklı koordinatlarda farklı metrik bileşenlerine sahip olabilir.

Bir **ansatz**, aradığımız çözüm için önceden seçtiğimiz biçimdir. Örneğin durağan ve küresel simetrik bir metrikte fonksiyonların yalnızca $r$'ye bağlı olduğunu varsaymak, genel problemi belirli bir sınıfa indirir. Ardından kalan Einstein denklemleri çözülmeli ve başlangıçtaki varsayımlar denetlenmelidir. Ansatza uymayan çözümler var olamaz sonucunu çıkaramayız.

## Eğriliğe göre sınıflandırma

Dört boyutta Riemann eğriliği, Ricci kısmına ve **Weyl tensörüne** ayrılır. Weyl tensörü yerel gelgit geometrisinin, Ricci tensörüyle belirlenmeyen kısmını taşır. **Asal null yön**, Weyl tensörünün belirli cebirsel koşulunu sağlayan null doğrultudur. Bu yönlerin çakışma biçimleri **Petrov sınıflandırmasını** verir: genel tip I; tekrarlı yönleri olan tip II, D, III, N; Weyl tensörü sıfır olan tip O [1].

Örneğin Schwarzschild ve Kerr, uygun düzenli bölgelerinde tip D'dir: iki tekrarlı asal null yönleri vardır. Tip D bilgisi tek başına metriğin mutlaka Kerr olduğunu söylemez. $M=0$ ile düz uzaya geçildiğinde Weyl tensörü sıfır olur ve tip O'ya geçilir; bir sınıflandırmayı tekil parametre sınırında otomatik korumamalıyız.

**Segre sınıflandırması** farklı bir şeyi inceler: Ricci tensöründen ya da enerji-momentum tensöründen kurulan doğrusal dönüşümün özdeğer ve cebirsel yapısını. Örneğin vakumda $R_{\mu\nu}=0$ iken bile Weyl sıfır olmayabilir. Bu yüzden Petrov tipini ve madde tensörünün Segre tipini aynı sınıflandırma sanmıyoruz.

## Bir çözümü özel biçimde yazmak: Kerr–Schild

Bazen metrik, bilinen bir arka plan $\bar g$ üzerine basit görünümlü bir terim eklenerek yazılır:

$$
g_{\mu\nu}=\bar g_{\mu\nu}+2Hk_\mu k_\nu,\qquad
\bar g^{\mu\nu}k_\mu k_\nu=0.
$$

Burada $H$ bir skaler, $k$ arka plana göre null bir bir-formdur. $k^\mu=\bar g^{\mu\nu}k_\nu$ ile ters metrik tam olarak

$$
g^{\mu\nu}=\bar g^{\mu\nu}-2Hk^\mu k^\nu
$$

olur. Bunu iki ifadeyi çarparak kontrol edelim: Son terimdeki $k^\alpha k_\alpha=0$ olduğundan karesel katkı kaybolur, kalan çapraz terimler birbirini götürür. Bu yapı bazı Einstein denklemlerini basitleştirir; fakat keyfî $H$ ve $k$ seçimi otomatik olarak çözüm üretmez. Kerr, uygun koordinatlarda düz arka planlı bir Kerr–Schild biçiminde yazılabilen önemli bir örnektir [1].

## Ernst denklemi neyi azaltır?

Durağan ve eksenel simetrik vakumda, uygun yerel koordinatlar ve koşullar altında metrik işlevleri **Ernst potansiyeli** adlı karmaşık bir $\mathcal E=f+i\chi$ içinde toplanabilir. Burada $f$, durağan Killing alanının normuyla ilişkili, $\chi$ ise bükülmeyi anlatan potansiyeldir. Bir yaygın konvansiyonda indirgenmiş denklem

$$
(\operatorname{Re}\mathcal E)\,\nabla^2\mathcal E=\nabla\mathcal E\cdot\nabla\mathcal E
$$

şeklindedir; türevler yardımcı düz üç boyutlu uzayın eksenel simetrik fonksiyonları için alınır. Denklem hâlâ doğrusal değildir. Bu indirgeme, belirli simetrilere sahip vakum sınıfı içindir; bütün Einstein denklemlerini koşulsuz tek bir denklemle çözmüş olmuyoruz [2]. Uygun dönüşümler bilinen potansiyellerden yenilerini üretmeye yardımcı olabilir, fakat dönüşümün düzenlilik ve sınır koşullarını koruyup korumadığı ayrıca araştırılır.

## İsimler, aileler ve fiziksel koşullar

Plebański–Demiański ailesi belirli dört boyutlu tip D çözümleri ortak bir çerçevede toplar; Kerr, yük, ivme veya kozmolojik sabit gibi parametrelerin uygun sınırlarıyla ilişki kurulabilir. Her parametre seçimi düzenli ve asimptotik düz bir kara delik değildir. Newman–Janis algoritması bazı koordinatlarda karmaşıklaştırma işlemleriyle yeni aday metrikler kurar; uygulanışı tek başına ortaya çıkan ifadenin istenen madde denklemlerini çözdüğünün kanıtı değildir [1].

**Teklik** veya “saçsızlık” teoremleri, uygun durağanlık, düzenlilik, ufuk ve asimptotik koşullar altında belirli dört boyutlu Einstein–Maxwell kara deliklerinin Kerr–Newman ailesiyle sınırlanmasına ilişkin sonuçlardır. Hipotezler kaldırıldığında aynı sonucun sürmesi garanti değildir [3]. Bir iç madde bölgesi dış vakumla birleştirilirse, sınırdaki indüklenmiş metrik ve dış eğrilik karşılaştırılır; dış eğrilikteki uygun sıçrama ince kabuk enerji-momentumuyla ilişkilidir. Bağlama koşulları, iki çözümün yalnızca yan yana yazılmasıyla karşılanmış olmaz.

## Bir çözümle karşılaşınca

Önce hangi alan denkleminin çözüldüğünü ve parametrelerin anlamını belirleyin. Ardından metriğin hangi koordinat bölgesinde kullanıldığını, eğrilik değişmezlerini, ufuk ve olası sınırları kontrol edin. Bilinen bir çözüme dönüşüm öne sürülüyorsa yalnızca benzer görünen katsayılar değil, geçerli bir koordinat eşlemesi ve geometrik değişmezler de incelenmelidir.

Joon-Hwi Kim’in [2024’te arşive sunduğu çalışma](https://arxiv.org/abs/2412.19611), Newman–Janis yöntemiyle Taub–NUT yapıları arasındaki belirli bir bağlantıyı inceliyor. Üretilen bir adayın alan denklemlerini ve sınır koşullarını karşılayıp karşılamadığı ayrıca denetlenmelidir.

## Kaynakça

1. Hans Stephani ve diğerleri, *Exact Solutions of Einstein’s Field Equations*, 2. baskı, Cambridge University Press (2003); erişilebilir genel çerçeve için Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019).
2. Jonatan Lenells ve Long Pei, [“Exact solution of a Neumann boundary value problem for the stationary axisymmetric Einstein equations”](https://arxiv.org/abs/1810.02162): Ernst denklemi ve bir sınır değer problemi.
3. Piotr T. Chruściel, João Lopes Costa ve Markus Heusler, [“Stationary Black Holes: Uniqueness and Beyond”](https://arxiv.org/abs/1205.6112): teklik sonuçları ve varsayımları.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [C.05 — Eğrilik tensörleri](/library/c/c-05-egrilik-tensorleri/)

<a href="/downloads/topic/e-09.md" download="topic-e-09.md">Markdown olarak indir (.md)</a>
