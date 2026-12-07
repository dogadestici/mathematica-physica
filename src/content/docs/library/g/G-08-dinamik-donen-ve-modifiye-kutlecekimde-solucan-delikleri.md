---
title: "Dinamik, dönen ve modifiye kütleçekimde solucan delikleri"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "G.08"
groupCode: "G"
prerequisites: ["G.07", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "G.07"]
scope: |
  Zamana bağlı ve kozmolojik solucan delikleri, dinamik boğaz tanımları, dönen geometriler ve Teo, enerji akısı ve anizotropik kaynaklar, f(R) ve f(R,T) çözümleri, etkin enerji koşulları, geodezik dinamik, Hamilton–Jacobi ayrılabilirliği, Killing tensörleri, Klein–Gordon ve skaler alan pertürbasyonları, metrik–madde pertürbasyonları, kararlılık. Heydarzade–Ranjbar makalesini bir okuma örneği olarak kullan. Olası yeni araştırma sorularını özgünlük iddiası olmadan literatürle karşılaştır.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="G.08" data-record-type="topic"></div>

## Okuma rehberi

Önceki bölümde boğazı zamanla değişmeyen ve dönmeyen bir geometri seçtik. Peki boğaz büyüyor ya da dönüyorsa hangi sonuçlar değişir? Daha da önemlisi, Einstein denklemlerinin kendisini değiştirirsek enerji koşulu hesabında hangi tensöre bakmalıyız? Bu sorulara cevap verirken «yeni bir formül bulduk» demekle «doğada bir nesne bulduk» demek arasındaki mesafeyi koruyacağız.

Morris ve Thorne’un durağan, küresel geçit modeli başka soruları da gündeme getirdi. Bir boğazı iki farklı uzayzaman parçasını bir yüzey boyunca birleştirerek kurarsak, o yüzeyde hangi madde gerekir? Matt Visser 1989’da bu tür ince kabuklu örnekleri inceledi [1]. Yüzeydeki enerjiyi ve gerilmeyi hesaba katmadan iki resmi birbirine yapıştırmak yeterli değildi.

Daha sonra Edward Teo 1998’de dönme eksenine sahip geçilebilir solucan deliği geometrilerini araştırdı [2]. Böylece küresel simetrinin sadeleştirdiği bazı sorular yeniden açıldı: Boğazı nasıl tanımlayacağız, dönme hangi ek terimleri getirir ve çözüm pertürbasyonlar altında ne yapar? Dönmenin varlığı tek başına kararlılık veya sıradan maddeyle gerçekleşebilirlik garantisi değildir.

## Zamana bağlı boğaz

Küresel bir uzayzamanda uygun koşullarda alan yarıçapı $R(t,l)$ ve yerel radyal uzaklık koordinatı $l$ kullanılarak bir kesit

$$
ds^2=-d\tau^2+dl^2+R(\tau,l)^2d\Omega^2
$$

biçiminde örneklenebilir. Bu, bütün dinamik solucan deliklerinin en genel metriği değildir; seçtiğimiz eşzamanlı koordinatlı bir modeldir. Belirli $\tau$ anında boğaz adayı $\partial_l R=0$, $\partial_l^2R>0$ koşullarını sağlayan en küçük alanlı küredir. Ama zamana bağlı durumda «boğaz» tanımı seçilen zaman kesitine veya kullanılan ışıksı açılımlara bağlı olabilir. Bu yüzden her hesapta hangi tanımı kullandığımızı söylemeliyiz.

Örnek olarak $R(\tau,l)=\sqrt{l^2+b(\tau)^2}$ ve $b(\tau)>0$ alalım. $\partial_lR=l/R$ olduğundan minimum $l=0$'dadır; orada $\partial_l^2R=1/b>0$. Alan $4\pi b(\tau)^2$ ve değişim hızı $8\pi b\dot b$ olur. Bu yalnızca seçilmiş bir geometridir: Einstein denklemlerinin istediği $T_{ab}$ ayrıca hesaplanmadan madde hakkında sonuç çıkaramayız.

## Dönen geometride yeni terim

Dönme ekseni bulunan örnek bir ansatz

$$
ds^2=-N^2dt^2+\frac{dr^2}{1-b/r}
+r^2K^2\left[d\theta^2+\sin^2\theta\,(d\phi-\omega dt)^2\right]
$$

şeklindedir [2]. $N$ zaman katsayısı, $b$ şekil fonksiyonu, $K$ açısal geometrinin ölçeği ve $\omega$ yerel referans çerçevelerinin sürüklenme hızını temsil eder; bunlar genel olarak $r,\theta$'ya bağlı olabilir. Parantezi açınca $dt\,d\phi$ çapraz terimi görülür. Bu, zaman ve açısal yönün koordinat ifadesinde karıştığını gösterir; tek başına ölçülmüş bir dönme veya kararlılık kanıtı değildir. $\omega=0$ seçimi bu çapraz terimi kaldırır, ama $N,K,b$ açıya bağlıysa geometri yine küresel simetrik olmak zorunda değildir.

## İnce kabuk ve kararlılık

İki bölge bir boğaz yüzeyinde birleştirildiğinde yüzeyde dağılımsal bir enerji-momentum bulunabilir. Israel birleşme koşullarında $S_{ij}=-( [K_{ij}]-h_{ij}[K])/(8\pi)$ yazılır: $h_{ij}$ yüzeyin indüklenmiş metriği, $K_{ij}$ dış eğriliği, köşeli parantez iki taraf arasındaki uygun yönlendirilmiş sıçramadır [1, 3]. Hangi normal yönünün seçildiği işaretleri etkiler. Bir geometrinin çizilebilmesi, yüzeydeki maddenin fiziksel veya kararlı olduğunu göstermez.

Küresel bir kabuğun hareketi bazı modellerde $\dot a^2+V(a)=0$ şeklinde ifade edilir. $a$ boğaz yarıçapı ve $V$ etkili potansiyeldir. Statik bir çözümde $V(a_0)=V'(a_0)=0$; aynı madde modeli ve sınır koşullarıyla yapılan küçük radyal pertürbasyon analizinde $V''(a_0)>0$ yerel kararlılık ölçütüdür. Bu, her türlü dönme, radyasyon veya kuantum pertürbasyonu altında kararlılık anlamına gelmez [3].

## Değiştirilmiş kuramlarda «egzotik» olan ne?

Alan denklemlerini sembolik olarak $G_{ab}=8\pi(T^{\rm madde}_{ab}+T^{\rm etkin}_{ab})$ biçimine getirebiliriz. $T^{\rm etkin}$ geometriden taşınan ek terimleri gösterir; yeniden düzenlemeye bağlıdır ve bağımsız sıradan madde olduğu varsayılmamalıdır. Boğaz yakınında geometrik odaklanma koşulu bozulurken gerçek madde $T^{\rm madde}_{ab}k^ak^b\geq0$ sağlayabilir. Bu iddia ancak seçilen kuramın alan denklemleri, eşleşme koşulları ve tüm kaynak terimleri birlikte kontrol edilince anlamlıdır [4].

Güncel çalışmalarda kuantum alanları ve özel sınır koşullarıyla geçilebilirlik de inceleniyor. Gao, Jafferis ve Wall’un modeli [5], belirli anti-de Sitter sistemlerine aittir; bunu doğrudan astrofiziksel, dönen bir geçidin gözlemi olarak okumamalıyız. 2024’te yayımlanan bir karşılaştırma [6], iki farklı değiştirilmiş kütleçekim çerçevesinde belirli solucan deliği modellerini inceleyerek enerji koşullarının kurama ve seçilen çözüme duyarlılığını örnekledi. Bir makale okurken sırasıyla kuramı, boğaz tanımını, enerji tensörünü, ufukları ve kararlılık varsayımlarını aramak iyi bir başlangıçtır.

## Kaynakça

1. Visser, M. (1989), [Traversable wormholes: Some simple examples](https://arxiv.org/abs/0809.0907).
2. Teo, E. (1998), [Rotating traversable wormholes](https://arxiv.org/abs/gr-qc/9803098).
3. Poisson, E. ve Visser, M. (1995), [Thin-shell wormholes: Linearization stability](https://arxiv.org/abs/gr-qc/9506083).
4. Lobo, F. S. N. ve Oliveira, M. A. (2009), [Wormhole geometries in f(R) modified theories of gravity](https://arxiv.org/abs/0909.5539).
5. Gao, P., Jafferis, D. L. ve Wall, A. C. (2017), [Traversable Wormholes via a Double Trace Deformation](https://arxiv.org/abs/1608.05687).
6. [A comparative study of wormhole geometries under two different modified gravity formalisms](https://doi.org/10.1140/epjc/s10052-024-12744-3) (2024).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [G.07 — Solucan delikleri](/library/g/g-07-solucan-delikleri/)
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/g-08.md" download="topic-g-08.md">Markdown olarak indir (.md)</a>
