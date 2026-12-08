---
title: "Solucan delikleri"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "G.07"
groupCode: "G"
prerequisites: ["G.01", "G.03", "G.04"]
prerequisiteReview: mapped
relatedTopics: ["G.01", "G.03", "G.04"]
conceptIds: ["throat"]
scope: |
  Einstein–Rosen köprüsü, Wheeler, geçilebilir/geçilemez geometriler, Morris–Thorne metriği, redshift ve shape function, boğaz, proper radial distance, embedding, flare-out ve ufuk koşulları, Einstein denklemlerinden rho/p_r/p_t hesabı, enerji koşulları, gelgit kuvveti, geodezikler, ışık sapması ve gölgeler, fiziksel sınırlamalar. Ellis–Bronnikov, junction koşulları, thin-shell örneklerine giriş.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="G.07" data-record-type="topic"></div>

## Okuma rehberi

Bir kâğıtta iki uzak noktayı bir çizgiyle birleştirmek yerine kâğıdı katlayıp birbirine yaklaştırdığımızı düşünelim. Bu benzetme «kısa yol» fikrini verir; ama gerçek uzayın dışarıdaki bir boyuta katlanması gerektiğini göstermez. Solucan deliği, uzayzaman geometrisi içinde iki bölgeyi bağlayan bir yapı için kullanılan isimdir. Buradaki soru yalnızca böyle bir denklem yazıp yazamayacağımız değil; içinden geçilip geçilemeyeceği ve geometrinin hangi kaynakla sürdürülebileceğidir.

Einstein ve Nathan Rosen 1935’te parçacıkları tekilliksiz bir geometrik yapı içinde temsil etme problemiyle uğraşıyordu. Bu bağlamda iki bölgeyi birleştiren bir köprü geometrisini ele aldılar [1]. Fakat onların araştırdığı köprüyü, bilimkurgu filmlerindeki gibi bir aracın güvenle geçebileceği bir tünelle doğrudan özdeşleştiremeyiz.

Michael Morris ve Kip Thorne 1988’de başka bir soru sordular: Önceden geçilebilir olmasını istediğimiz bir geometri seçersek Einstein denklemleri onu açık tutan madde hakkında ne söyleyecek [2]? Bu ters yöndeki yöntem, boğaz ve enerji koşulları arasındaki ilişkiyi görünür kıldı. Matematiksel olarak bir geometri yazabilmek, onu doğada gözlediğimiz veya gerekli maddeyi üretebildiğimiz anlamına gelmez. Şimdi boğazı tanımlayarak hesabı birlikte izleyeceğiz.

## Boğazı tanımlayalım

Küresel simetrik, durağan Morris–Thorne metriği $G=c=1$, $(-,+,+,+)$ ile

$$
ds^2=-e^{2\Phi(r)}dt^2+\frac{dr^2}{1-b(r)/r}+r^2d\Omega^2
$$

şeklindedir. $r$ alan yarıçapıdır: simetri küresinin alanı $4\pi r^2$'dir. $\Phi$ kırmızıya kayma fonksiyonu, $b$ şekil fonksiyonudur. **Boğaz** iki tarafa ilerledikçe alan yarıçapının büyüdüğü en küçük küre olarak alınır; yarıçapı $r_0$ için $b(r_0)=r_0$. Bu koordinatta $g_{rr}$'nin boğazda sonsuz görünmesi tek başına fiziksel tekillik değildir.

Uygun radyal uzaklık $dl=\pm dr/\sqrt{1-b(r)/r}$ ile tanımlanır; iki işaret boğazın iki tarafını gösterir. Geçilebilirlik için boğazda $\Phi$ sonlu olmalı, yani bu statik modelde sonsuz kırmızıya kayma ufku bulunmamalıdır. Bu koşul tek başına güvenli gelgit kuvvetlerini veya kararlılığı garanti etmez.

![Boğazda en küçük yarıçapa sahip uzaysal kesitin şeması.](/illustrations/solucan-bogazi.svg)

## Açılma koşulundan enerji koşuluna

Sabit zaman ve ekvator kesitini Öklid uzayına yerleştirdiğimiz yardımcı diyagramda $dz/dr=\pm(r/b-1)^{-1/2}$. Boğazdan uzaklaşırken kesitin açılması $b'(r_0)<1$ gerektirir. Üst çizgi $d/dr$ türevini gösteriyor. Bu yardımcı çizim uzayzamanın gerçekten dış bir Öklid uzayında bulunduğu iddiası değildir.

Einstein denklemlerinden statik ortonormal çerçevede enerji yoğunluğu $\rho=b'/(8\pi r^2)$ ve radyal basınç $p_r=[-b/r^3+2(1-b/r)\Phi'/r]/(8\pi)$ çıkar [2]. $\Phi'$ düzenli kabul edilirse boğazda

$$
\rho+p_r=\frac{b'(r_0)-1}{8\pi r_0^2}<0.
$$

Radyal ışıksı vektör için bu birleşim $T_{ab}k^ak^b$ ile orantılı olduğundan ışıksı enerji koşulu bozulur. Sonuç, Einstein denklemleri ve burada saydığımız statik, küresel ve düzenli boğaz varsayımları altındadır; bütün alternatif kuramlara aynı biçimde genellenemez.

## Hesaplayalım

$\Phi=0$, $b(r)=r_0^2/r$ seçelim. $b(r_0)=r_0$, $b'(r_0)=-1<1$ ve $r>r_0$ için $b/r<1$. $l=0$ boğaz olacak şekilde integral $r^2=l^2+r_0^2$ verir; bu, $l$'nin her iki işaretinde $r\geq r_0$ olduğunu gösterir. Boğazda $\rho+p_r=-1/(4\pi r_0^2)<0$: matematiksel geçit için gereken kaynak sıradan pozitif enerjili mükemmel akışkan olmak zorunda değildir.

## Araştırmada ne soruluyor?

Gao, Jafferis ve Wall 2017’de anti-de Sitter bağlamında kuantum etkiler ve özel sınır etkileşimleriyle geçilebilir hâle getirilen bir model inceledi [3]. Bu, astrofiziksel bir solucan deliği gözlemi veya insan taşımaya uygun bir teknoloji değildir. 2018’de Maldacena, Milekhin ve Popov belirli dört boyutlu teorik düzeneklerde geçilebilir örnekler tartıştı [4]; fiziksel gerçekleşebilirlik ve kararlılık ayrı sorulardır. Bugüne kadar doğrulanmış bir makroskopik solucan deliği gözlemi yoktur.

Kontou’nun 2024 tarihli çalışması [5], kuantum enerji eşitsizliklerinin bu tür geometrilere getirdiği kısıtları inceler; kuramsal sınırların seçilen kuantum alanına ve geometriye bağlı olması önemlidir.

## Kaynakça

1. Einstein, A. ve Rosen, N. (1935), [The Particle Problem in the General Theory of Relativity](https://doi.org/10.1103/PhysRev.48.73).
2. Morris, M. S. ve Thorne, K. S. (1988), [Wormholes in spacetime and their use for interstellar travel](https://doi.org/10.1119/1.15620).
3. Gao, P., Jafferis, D. L. ve Wall, A. C. (2017), [Traversable Wormholes via a Double Trace Deformation](https://arxiv.org/abs/1608.05687).
4. Maldacena, J., Milekhin, A. ve Popov, F. (2018; 2020’de güncellenmiş ön baskı), [Traversable wormholes in four dimensions](https://arxiv.org/abs/1807.04726).
5. Kontou, E.-A. (2024), [Wormhole restrictions from quantum energy inequalities](https://arxiv.org/abs/2405.05963).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [G.01 — Enerji-momentum tensörü ve relativistik madde](/library/g/g-01-enerji-momentum-tensoru-ve-relativistik-madde/)
- [G.03 — İzotropi, anizotropi ve homojenlik](/library/g/g-03-izotropi-anizotropi-ve-homojenlik/)
- [G.04 — Enerji koşulları ve egzotik madde](/library/g/g-04-enerji-kosullari-ve-egzotik-madde/)

<a href="/downloads/topic/g-07.md" download="topic-g-07.md">Markdown olarak indir (.md)</a>
