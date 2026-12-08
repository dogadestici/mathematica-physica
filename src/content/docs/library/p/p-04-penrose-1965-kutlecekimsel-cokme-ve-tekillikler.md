---
title: "Penrose 1965: Kütleçekimsel çökme ve tekillikler"
description: "Yakalanmış yüzey, küresel varsayımlar ve jeodezik eksiklik sonucunun ispat çizgisi."
contentType: topic
status: ready
topicId: "P.04"
groupCode: "P"
prerequisites: ["D.08", "O.04"]
prerequisiteReview: mapped
relatedTopics: ["D.08", "O.04"]
scope: |
  Yakalanmış yüzey, küresel varsayımlar ve jeodezik eksiklik sonucunun ispat çizgisi.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.04" data-record-type="topic"></div>

## Simetriyi kaldırınca çöküşten ne kalır?

1939'da Oppenheimer ve Snyder, basınçsız ve tam küresel simetrili ideal bir yıldızın genel görelilik altında çöküşünü inceledi [2]. Modelde madde giderek sıkışır ve klasik çözüm bir tekilliğe ulaşır. Fakat gerçek bir yıldız tam küresel değildir. Küçük bir şekil bozukluğu, maddenin tam merkezde toplanmasını engelleyebilir miydi? Tekillik yalnızca aşırı simetrik modelin bir kusuru olabilir miydi?

Roger Penrose 1965'te soruyu başka türlü sordu [1]. Her parçacığın yörüngesini çözmek yerine, çöken bölgede ışığın geleceğe doğru nasıl yayılabildiğine baktı. Küçük bir kapalı yüzeyden çıkan ışık bile yerel olarak daralmak zorundaysa, geometri için güçlü bir küresel sonuç elde ediliyordu. Böylece tam küresel simetri varsaymadan bir eksiklik teoremi kurdu.

Bu teorem bütün gerçek yıldızların mutlaka kara deliğe dönüştüğünü söylemez. Doğru cümle daha dikkatli: Belirli geometrik, nedensel ve enerji varsayımları altında uzayzamandaki en az bir geleceğe yönelmiş ışınsal jeodezik tamamlanamaz. Bu kısa cümledeki her sözcüğü açalım.

## Işık demetinin genişlemesi nedir?

Bir yüzeyin her noktasından geleceğe doğru ışık ışınları gönderelim. Birbirine yakın ışınların oluşturduğu küçük demetin kesit alanı $A$ olsun. Işın boyunca uygun bir afin parametre $\lambda$ seçersek **genişleme**

$$
\theta=\frac{1}{A}\frac{dA}{d\lambda}
$$

ile tanımlanır. $\theta>0$ ise yakın ışınların kesiti büyür; $\theta<0$ ise küçülür. Afin parametre ışık ışınının yörüngesini jeodezik denkleminde doğal biçimde parametreler; ışık için öz zaman olmadığına dikkat edin.

Düz uzayda sıradan bir kürenin dışa giden ışınları başlangıçta genişler, içe gidenleri daralır. Geleceğe yönelmiş iki ayrı dik ışın ailesinin **ikisi de** yüzeyin her noktasında negatif genişlemeye sahipse yüzeye gelecek yönünde **yakalanmış yüzey** denir. Burada “kapalı”, düzgün, kompakt ve kenarsız iki boyutlu yüzey anlamındadır; tek başına olay ufkunun tanımı değildir.

![Gelecek ve geçmişe yönelen ışık doğrultularının şeması.](/illustrations/isik-konisi.svg)

*Işık konisi yerel nedensel yönleri gösterir. Yakalanmış yüzeyi anlamak için, tek bir koniye değil, yüzey boyunca bu konilerin oluşturduğu iki dik ışın demetinin alan değişimine bakarız.*

## Odaklanmanın hesabı: Raychaudhuri denklemi

Yüzeye dik ışınsal jeodezik demetinde, ışınların kendi afin parametrelerine göre ilerlediğini ve yüzeye diklik nedeniyle incelenen bölgede burulmasız olduklarını varsayalım. Dört boyutta null Raychaudhuri denklemi

$$
\frac{d\theta}{d\lambda}=-\frac12\theta^2-\sigma_{ab}\sigma^{ab}
-R_{ab}k^ak^b
$$

şeklindedir. $k^a$ ışınların teğet vektörü, $\sigma_{ab}$ demetin şekil bozulmasını anlatan kayma tensörü, $R_{ab}$ Ricci tensörüdür. Kayma terimi negatife katkı yapar; uygun ekran metriğinde $\sigma_{ab}\sigma^{ab}\geq0$'dır. **Null yakınsama koşulu** ise her null $k^a$ için $R_{ab}k^ak^b\geq0$ demektir.

Böylece

$$
\frac{d\theta}{d\lambda}\leq-\frac12\theta^2.
$$

Başlangıçta $\theta(0)=\theta_0<0$ ise, düzgün kaldığı aralıkta $d(1/\theta)/d\lambda\geq1/2$ olur. Buradan

$$
\frac{1}{\theta(\lambda)}\geq\frac{1}{\theta_0}+\frac{\lambda}{2}
$$

elde edilir. Işın yeterince uzatılabilirse en geç $\lambda\leq2/|\theta_0|$ ölçeğinde odaklanma ya da eşlenik nokta oluşur. Bu hesap yereldir: Tek başına küresel teoremin tamamı değildir. Ayrıca $\theta$ bir eşlenik noktada ıraksadığında bunun doğrudan eğrilik skaleri ıraksaması olduğu da söylenemez; demet koordinatları düzgün uzayzamanda bile odaklanabilir.

## Enerji koşulu neden denkleme giriyor?

Einstein denklemi $R_{ab}-\tfrac12Rg_{ab}+\Lambda g_{ab}=8\pi G T_{ab}/c^4$ olsun. Null vektör için $g_{ab}k^ak^b=0$ olduğundan metrikle orantılı terimler daralmada kaybolur ve

$$
R_{ab}k^ak^b=\frac{8\pi G}{c^4}T_{ab}k^ak^b
$$

bulunur. Böylece $T_{ab}k^ak^b\geq0$ biçimindeki null enerji koşulu, Einstein denklemleri altında null yakınsama koşulunu sağlar. Teorem doğrudan geometrik yakınsama koşuluyla da ifade edilebilir. Klasik enerji koşulunun ihlal edilebildiği kuantum durumları için aynı sonucu otomatik uygulayamayız.

## Teoremin varsayımları ve mantığı

Yaygın modern biçimiyle Penrose teoremini şöyle söyleyebiliriz [1, 3]: Düzgün ve zaman yönelimli bir uzayzamanın kompakt olmayan bir Cauchy yüzeyi bulunsun; null yakınsama koşulu geçerli olsun; ayrıca düzgün, kapalı, geleceğe yakalanmış bir yüzey var olsun. O zaman uzayzaman **geleceğe doğru null jeodezik olarak eksiktir**.

**Cauchy yüzeyi**, her uzatılamaz nedensel eğrinin tam bir kez kestiği uzaysı yüzeydir. Kompakt olmaması kabaca uzaysal dilimin kompakt bir kapalı evren olmaması koşuludur. **Eksiklik** ise en az bir uygun afin parametreli null jeodeziğin sonlu parametre değerinde daha fazla uzatılamamasıdır. Eksik jeodezik uzayzamanın içindeki sıradan bir noktada son bulmak zorunda değildir; matematiksel olarak mevcut modelin uzanımına ilişkin bir sonuçtur.

İspatın fikrini dört adımda izleyelim:

1. Yakalanmış yüzeyin iki geleceğe yönlü dik ışın ailesi başlangıçta daralır.
2. Yakınsama koşulu ve Raychaudhuri denklemi, jeodezikler yeterince uzarsa bu ışınların düzgün biçimde sonsuza dek sınır oluşturamayacağını gösterir.
3. Bütün geleceğe yönlü null jeodeziklerin tam olduğunu varsayarsak, yüzeyin nedensel geleceğinin uygun sınırı $E^+(S)=J^+(S)\setminus I^+(S)$ kompakt olur. Burada $J^+(S)$, $S$'den geleceğe yönelmiş nedensel eğrilerle ulaşılabilen noktalar; $I^+(S)$ ise zamansı eğrilerle ulaşılabilen noktalardır.
4. Cauchy yüzeyiyle kurulan izdüşüm ve nedensellik özellikleri bu sınırın kompaktlığını kompakt olmayan Cauchy yüzeyiyle çeliştirir. Öyleyse bütün null jeodeziklerin tam olduğu varsayımı yanlıştır.

Bu, tam teknik ispatın yerini alan bir yol haritasıdır. Kompaktlık, sınırın yapısı ve izdüşümün özellikleri ayrıca kanıt gerektirir. Genişletilmiş ayrıntılar için [3]'e bakın.

## Teoremin söylemediği şeyler

Teorem doğrudan olay ufkunun varlığını, eksik yolun yerini ya da bir eğrilik skalerinin mutlaka sonsuza gittiğini ispatlamaz. **Kozmik sansür**, tekilliklerin dış gözlemcilerden saklanmasına ilişkin ek ve ayrı bir sorudur. Aynı şekilde klasik genel görelilikteki eksiklik sonucundan kuantum kütleçekimin son cevabı çıkarılamaz.

Yine de tarihsel değişim büyüktü: Çöküşteki eksikliğin yalnızca kusursuz küresel simetriye bağlı olmadığını gösteren güçlü bir yöntem ortaya çıkmıştı. Penrose'un çalışması, 2020 Nobel Fizik Ödülü'nün gerekçesinde kara delik oluşumunun genel göreliliğin sağlam bir öngörüsü olduğunun gösterilmesiyle ilişkilendirildi [4]. Daha geniş çerçeve için [tekillikler ve kozmik sansür](/library/d/d-08-tekillikler-ve-kozmik-sansur/) ve [Raychaudhuri denklemi](/library/d/d-07-raychaudhuri-denklemi-ve-geodezik-kongruanslar/) bölümlerine bakın.

## Kendiniz kontrol edin

1. Düz uzaydaki sıradan bir küresel yüzey niçin geleceğe yakalanmış değildir?
2. $\theta_0=-2$ için yukarıdaki tahmin hangi afin parametre ölçeğini verir?
3. Bir ışın demetinin odaklanmasıyla uzayzaman eğriliğinin sonsuza gitmesi neden aynı iddia değildir?

## Kaynakça

1. Penrose, “Gravitational Collapse and Space-Time Singularities”, *Physical Review Letters* **14**, 57–59 (1965), [DOI](https://doi.org/10.1103/PhysRevLett.14.57).
2. Oppenheimer ve Snyder, “On Continued Gravitational Contraction” (1939), [DOI](https://doi.org/10.1103/PhysRev.56.455).
3. Steinbauer, “The Singularity Theorems of General Relativity and Their Low Regularity Extensions” (2022), [DOI](https://doi.org/10.1365/s13291-022-00263-7).
4. [Nobel Vakfı, 2020 Fizik Ödülü](https://www.nobelprize.org/prizes/physics/2020/summary/).
5. Hawking ve Penrose, “The singularities of gravitational collapse and cosmology” (1970), [DOI](https://doi.org/10.1098/rspa.1970.0021).

<a href="/downloads/topic/p-04.md" download="topic-p-04.md">Markdown olarak indir (.md)</a>
