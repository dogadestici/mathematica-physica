---
title: "Süperkütleçekim ve BPS kara delikleri"
description: "Süperkütleçekim ve BPS kara delikleri"
contentType: topic
status: ready
topicId: "Z.48"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Süperkütleçekim ve BPS kara delikleri konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.48" data-record-type="topic"></div>

## Simetriyi yerelleştirince ne değişir?

Elektrik yüküne ilişkin ayar simetrisi, elektromanyetik alanın kuruluşunda önemli rol oynar. Benzer bir soruyu süpersimetri için sorabiliriz: Bozonik ve fermiyonik durumları ilişkilendiren dönüşümün parametresini uzayzamanda noktadan noktaya değiştirmeye izin verirsek ne olur? Böyle bir **yerel süpersimetri** kütleçekimiyle birlikte ele alındığında süperkütleçekim kuramlarına ulaşılır.

1976'da Daniel Freedman, Sergio Ferrara ve Peter van Nieuwenhuizen ilk süperkütleçekim kuramını kurdular; aynı dönemde Stanley Deser ve Bruno Zumino da bağımsız bir formülasyon geliştirdi [1, 2]. Bu çalışmaların etkileyici yanı, süpersimetrinin yerelleştirilmesinin kütleçekim alanıyla yakından bağlantılı olmasıydı. En basit dört boyutlu örnekte gravitonun yanında spin-$3/2$ bir alan, **gravitino**, bulunur. Bunlar parçacık keşfi değil, kuramın alan içeriğidir.

## BPS sınırı nereden gelir?

Kuantum kuramında bir durumun normu negatif olamaz. Süpersimetri cebirinde süperyüklerin uygun birleşimlerinin normlarının pozitifliği, uygun koşullarda kütle ile korunmuş yükler arasında bir alt sınır verir. Bunu şematik olarak

$$
M\geq |Z|
$$

şeklinde yazalım. Burada $Z$ süpersimetri cebirindeki **merkezi yükün** uygun normalizasyonla alınmış değeridir; birimi ve ifadesi seçilen kurama bağlıdır. Eşitliği sağlayan durumlara BPS durumları denir. Bu durumlar süpersimetrinin bir kısmını koruyabilir ve bazı özellikleri güçlü düzeltmelere karşı korunabilir [3].

Bunu bir denge benzetmesiyle okuyabiliriz: Kütlenin yüklerce belirlenen sınırdan daha aşağıya inmesine cebirin pozitifliği izin vermez; sınırın üzerine çıkmak mümkündür. Ancak $Z$'yi her kuramda doğrudan sıradan elektrik yüküyle özdeşleştiremeyiz. Korunan süpersimetri sayısı, ek skalerler ve yüklerin tanımı modele göre değişir.

## Ekstremal kara delikle ilişki

Elektrik yüklü, dönmeyen Reissner–Nordström çözümünde $G=c=1$ ve uygun yük normalizasyonunda ufuk yarıçapları

$$
r_\pm=M\pm\sqrt{M^2-Q^2}
$$

olur. $M>|Q|$ iken iki kök vardır; $M=|Q|$ olduğunda kökler birleşir ve çözüm **ekstremal** olur. $M<|Q|$ ise bu çözümde gerçek ufuk kökü bulunmaz. Bu cebirsel kontrol, ekstremalliğin ne anlama geldiğini gösterir.

BPS ile ekstremallik aynı tanım değildir. Uygun bir süperkütleçekim kuramına gömüldüğünde bazı ekstremal çözümler süpersimetri de korur ve BPS olur; buna karşılık her ekstremal çözüm otomatik olarak BPS değildir. Hangi alanların bulunduğu ve Killing spinörü koşullarının sağlanıp sağlanmadığı ayrıca incelenir [3].

## Mikro durumlar ve entropi

Kara delik entropisi yarı klasik düzeyde $S_{\rm BH}=k_{\rm B}A/(4\ell_{\rm P}^2)$ ile ufuk alanına bağlanır. İstatistiksel fizikte ise $\Omega$ eşit ağırlıklı mikrodurum için $S=k_{\rm B}\ln\Omega$ yazarız. Bu iki ifadeyi aynı sistem için karşılaştırabilmek, geometrik bir alanın çok sayıdaki kuantum durumuyla nasıl ilişkilendiğini araştırmak demektir.

Strominger ve Vafa 1996'da belirli beş boyutlu, yüklü ve süpersimetrik bir kara delik ailesi için sicim kuramındaki bran durumlarını saydılar; uygun büyük yük limitinde sonuç alan yasasıyla uyuştu [4]. Süpersimetri, farklı bağlaşım rejimleri arasında korunabilen nicelikleri izlemeye yardımcı olur. Bu sonuç çok önemlidir, fakat genel dönen astrofiziksel kara deliklerin bütün mikrodurumlarının aynı hesapla sayıldığı anlamına gelmez.

## Ne hâlâ açık?

Süpersimetri ve onun yerel biçimleri henüz doğrudan doğrulanmış değildir. Gerçekçi evrene bağlantı için simetrinin nasıl kırıldığı, parçacık tayfının ve kozmolojik sabitin nasıl belirlendiği, ideal BPS koşullarından uzak kara deliklerin nasıl ele alınacağı ayrıca araştırılır. BPS örneklerinin değeri, zor bir problemi denetlenebilir özel bir durumda hesaplanabilir hâle getirmeleridir.

## Kaynakça

1. D. Z. Freedman, P. van Nieuwenhuizen ve S. Ferrara, [“Progress Toward a Theory of Supergravity”](https://doi.org/10.1103/PhysRevD.13.3214), *Physical Review D* **13** (1976).
2. S. Deser ve B. Zumino, [“Consistent Supergravity”](https://doi.org/10.1016/0370-2693(76)90189-7), *Physics Letters B* **62** (1976).
3. T. Mohaupt, [“Black Holes in Supergravity and String Theory”](https://arxiv.org/abs/hep-th/0004098), ders notları (2000).
4. A. Strominger ve C. Vafa, [“Microscopic Origin of the Bekenstein-Hawking Entropy”](https://arxiv.org/abs/hep-th/9601029), *Physics Letters B* **379** (1996).

<a href="/downloads/topic/z-48.md" download="topic-z-48.md">Markdown olarak indir (.md)</a>
