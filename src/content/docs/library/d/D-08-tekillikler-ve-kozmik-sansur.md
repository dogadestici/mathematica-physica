---
title: "Tekillikler ve kozmik sansür"
description: "Açıklamalar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "D.08"
groupCode: "D"
prerequisites: ["D.03", "D.07"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "D.07"]
scope: |
  Koordinat ve eğrilik tekilliği, geodezik tamamlanmışlık, Hawking–Penrose teoremlerinin koşulları, tuzaklanmış yüzey, enerji koşulları, çıplak tekillik, zayıf/güçlü kozmik sansür, Cauchy ufku, düzenlilik sınıflarına göre strong cosmic censorship, ekstremal/overspinning/overcharged geometriler. Hipotez ile teoremi ayır, eğrilik skalerinin ıraksamasını tekilliğin tek tanımı olarak verme.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="D.08" data-record-type="topic"></div>

## Okuma rehberi

Bir koordinat formülünde sonsuzluk görürsek hemen uzayzamanın bittiğine karar vermemeliyiz. Dünya'nın kutbunda boylamın belirsizleşmesi, yüzeyin orada delik olduğu anlamına gelmez. Genel görelilikte de önce koordinat sorunu ile uzatılamayan geodeziği ayırırız. Sonra, tekillik teoremlerinin neyi kanıtladığını ve kozmik sansürün neyi hâlâ sorduğunu ele alırız [1, 2].

Penrose'un 1965'teki teoremi tekilliği ele alırken “bir eğrilik sayısı mutlaka sonsuz olur” demek yerine, bazı ışık geodeziklerinin sonlu afin parametrede uzatılamamasına odaklandı. 2025'te Jonathan Brook ve Chris Stevens, Kerr uzayzamanının farklı uzantılarında teoremin varsayımlarını ve eğrilik skalerleriyle geodezik eksikliğinin ayrımını yeniden inceledi. Bu çalışma bir ön baskıdır; sonucu, bütün Kerr uzantılarının teoremin koşullarını sağladığı diye okumamalıyız. [Penrose'un makalesi](https://doi.org/10.1103/PhysRevLett.14.57); [Brook–Stevens ön baskısı](https://arxiv.org/abs/2504.04674).

1960’lara gelindiğinde genel göreliliğin bazı çözümlerinde tekillikler biliniyordu. Fakat eleştirilecek açık bir nokta vardı: Bu çözümler çoğu zaman tam küresel simetri gibi güçlü varsayımlar kullanıyordu. Gerçek bir yıldız kusursuz küre değilse sonuç ortadan kalkabilir miydi?

Roger Penrose 1965’te farklı bir yol önerdi. Kütleçekimsel çöküşte oluşabilecek **tuzaklanmış yüzeyleri** kullanarak, belirli enerji ve küresel nedensellik varsayımları altında uzayzamanın jeodezik bakımdan eksik olması gerektiğini gösterdi ([özgün makale](https://doi.org/10.1103/PhysRevLett.14.57)). Burada “eksik”, bir serbest düşüş yolunun uygun parametre bakımından sonsuza dek sürdürülememesi demektir; tek başına teleskopla sonsuz yoğunluk ölçüldüğü anlamına gelmez. Şimdi bu geometrik fikrin hangi koşullara dayandığını adım adım açalım.

## Koordinat sorunu mu, geometri sorunu mu?

Schwarzschild koordinatlarında $r=2M$ noktasında metrik bileşenlerinden biri ıraksar. Fakat başka bir koordinat sistemiyle bu yüzey düzgünce geçilebilir. Buna karşılık $r=0$ yaklaşımında eğrilik skalerlerinden Kretschmann değişmezi

$$
R_{\alpha\beta\gamma\delta}R^{\alpha\beta\gamma\delta}=\frac{48M^2}{r^6}
$$

ıraksar ($G=c=1$, $M>0$). Bir skalerin ıraksaması koordinat değiştirerek giderilemeyecek bir eğrilik sorununun işaretidir. Yine de **tekillik yalnızca eğrilik skalerinin ıraksamasıyla tanımlanmaz**: skalerlerin sonlu kaldığı başka eksiklik türleri de vardır [1].

**Geodezik eksiklik**, afin parametreli en az bir geodeziğin sonlu parametre değerinde, söz konusu uzayzaman içinde daha ileri uzatılamamasıdır. Kütleli serbest gözlemci için afin parametre öz zaman seçilebilir. Ancak sırf uzayzamanın bir parçasını yapay biçimde kesmek de eksiklik yaratır; fiziksel yorumda daha büyük, uygun düzgünlükte bir uzantı olup olmadığına bakmak gerekir.

### Bir eksiklik örneği: düzlemden bir nokta çıkarırsak

Sıradan Öklid düzleminden $(0,0)$ noktasını çıkaralım. $x$ ekseni boyunca orijine yaklaşan doğru, sonlu uzunlukta çıkarılmış noktaya ulaşır; ama üzerinde çalıştığımız delikli düzlemde daha ileri devam ettirilemez. Buna rağmen düzlemin eğriliği her yerde sıfırdır. Eksikliği kaldırmak için çıkarılan noktayı geri ekleyebiliriz.

Bu, Lorentz uzayzamanında bir tekillik teoreminin kendisi değildir; yalnızca “geodezik eksikliği” ile “eğrilik ıraksaması”nın ayrı fikirler olduğunu gösteren basit bir benzetmedir. Fiziksel bir uzayzamanı genişletirken hangi alanların ve hangi türevlerin uzantıda bulunmasını istediğimizi belirtmemiz gerekir.

## Penrose teoremi ne söyler?

Teoremin yaygın bir biçiminde uzayzaman küresel hiperboliktir ve kompakt olmayan bir Cauchy yüzeyine sahiptir; kapalı, geleceğe tuzaklanmış bir yüzey bulunur ve her null $k$ için $R_{\mu\nu}k^\mu k^\nu\geq0$ geçerlidir. Uygun düzgünlük varsayımları altında sonuç, geleceğe doğru en az bir null geodeziğin eksik olmasıdır [2].

**Cauchy yüzeyi**, uzayzaman içindeki her uzatılamayan nedensel eğrinin tam bir kez kestiği uzaysı başlangıç yüzeyidir. Tuzaklanmış yüzeyde her iki geleceğe yönelmiş dik ışık demetinin genişlemesi negatiftir. Raychaudhuri denklemi bu demetlerin odaklanmasına yardımcı olur; teoremin son adımı ise küresel nedensel ve topolojik varsayımları kullanır. Dolayısıyla “madde varsa her durumda tekillik oluşur” teoremin sonucu değildir. Teorem ayrıca tekilliğin tam yerini, eğrilik hızını veya uzaktaki bir gözlemciye görünürlüğünü tek başına söylemez.

Hawking ve Hawking–Penrose teoremleri farklı başlangıç, enerji, nedensellik ve jeneriklik koşulları kullanır. Her birinin varsayımlarını ayrı okumak gerekir; bunlar tek bir koşulsuz teorem değildir [2].

### Neden üç tür varsayım var?

Tuzaklanmış yüzey bize belirli bir başlangıç bölgesinde ışık demetlerinin daraldığını söyler. Null yakınsama koşulu, bu daralmayı Raychaudhuri denkleminde tersine çevirecek bir Ricci katkısına izin vermez. Küresel hiperboliklik ve kompakt olmayan Cauchy yüzeyi ise bu yerel bilginin bütün nedensel yapı açısından sonuç vermesini sağlar. Bu üç parçayı birbirine eklemeden teoremin vardığı geodezik eksikliğe ulaşamayız.

Bir benzetmeyle, bir araç için “frenine basılıyor” bilgisinden ne zaman ve nerede duracağını söylemek için yolun eğimi, sürtünme ve başlangıç hızı da gerekir. Benzetmedeki ayrıntılar teoremin kanıtı değildir; yalnızca yerel hareket bilgisinin neden ek varsayımlar gerektirdiğini hatırlatır.

## Kozmik sansür: iki farklı soru

**Zayıf kozmik sansür**, kabaca, uygun genel başlangıç verilerinden oluşan kütleçekimsel çöküşte tekil davranışın uzak gözlemcilere çıplak biçimde görünmemesi fikridir. Asimptotik düz uzayzamanlarda bu soru gelecekteki null sonsuzlukla nedensel bağlantı üzerinden keskinleştirilir. **Güçlü kozmik sansür** ise, yine uygun genel veriler için, maksimal küresel hiperbolik gelişimin belirli bir düzenlilik sınıfında daha ileri uzatılamamasıyla ilgilidir. Biri uzak gözlemcinin ne görebildiğini, diğeri klasik başlangıç verilerinin belirleyiciliğini sorgular [1, 3].

“Genel” sözcüğünün hangi veri kümesinde ne anlama geldiği, madde modeli, kozmolojik sabit ve uzantının $C^0$, $C^2$ gibi düzenlilik sınıfı sonucu değiştirir. Bu nedenle kozmik sansürü her durumda kanıtlanmış bir yasa olarak sunmuyoruz. Bir **Cauchy ufku**, başlangıç yüzeyinin verileriyle tek başına belirlenen bölgenin sınırıdır; onun ardındaki olası uzantılar güçlü sansür tartışmasının örneklerindendir.

### “Çıplak” neye göre?

Bir olayın geleceğinden uzaktaki gözlemciye ışık gönderilebiliyorsa, o olay gözlemci için prensipte erişilebilir olabilir. Asimptotik olarak düz modellerde bütün böyle uzak ışık gözlemcilerinin ideal sınırına gelecekteki null sonsuzluk, $\mathscr I^+$ denir. Kara delik bölgesi, oraya geleceğe yönelmiş nedensel bir sinyal gönderemeyen olaylardan oluşur. Bu tanım bütün uzayzamanın geleceğini kullanır; yalnız tek bir anda ölçülen yoğunluktan olay ufkunun konumunu her zaman çıkaramayız.

Tekilliğin kendisi çoğu zaman manifoldun içindeki sıradan bir nokta olarak tanımlanmadığından, “tekillikten ışık çıkıyor” sözü dikkatli kullanılmalıdır. Kesin tanım seçilen uzayzamanın sınırı ve nedensel yapısı üzerinden kurulur [1, 3].

## Yüklü ve dönen örnekler

İdeal Reissner–Nordström çözümünde geometrik birimlerle $|Q|>M$ olduğunda ufuk kökü yoktur ve merkezdeki tekil sınır dışarıdan görülebilir. Benzer şekilde Kerr ailesinde $|a|>M$ aşırı dönme rejimidir. Fakat tam çözüm ailesinde çıplak tekil bir parametre seçebilmek, düzgün ve fiziksel olarak kabul edilebilir başlangıç verilerinin doğal evrimle o duruma ulaştığını tek başına kanıtlamaz. Kararlılık ve maddeyle geri tepki hesaba katılmalıdır.

Jonathan Brook ve Chris Stevens’ın [2025 ön baskısı](https://arxiv.org/abs/2504.04674), Kerr’in farklı uzantılarında teoremin varsayımlarını ve eğrilik skalerleriyle geodezik eksikliğinin ayrımını inceliyor. Bu çalışma kozmik sansürün bütün biçimlerini çözmüş değildir.

## Kaynakça

1. David Tong, [*General Relativity*, §6](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S6.html): koordinat uzantıları, tekillikler ve yüklü kara delikler.
2. José M. M. Senovilla ve David Garfinkle, [“The 1965 Penrose singularity theorem”](https://arxiv.org/abs/1410.5226): hipotezler ve teoremin yorumu.
3. Mihalis Dafermos ve Jonathan Luk, [“The interior of dynamical vacuum black holes I”](https://arxiv.org/abs/1710.01722): düzenliliğin güçlü sansür tartışmasındaki rolüne araştırma örneği.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [D.07 — Raychaudhuri denklemi ve geodezik kongrüanslar](/library/d/d-07-raychaudhuri-denklemi-ve-geodezik-kongruanslar/)

<a href="/downloads/topic/d-08.md" download="topic-d-08.md">Markdown olarak indir (.md)</a>
