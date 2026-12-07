---
title: "Conformal Killing–Yano tensörleri ve principal tensor"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "F.06"
groupCode: "F"
prerequisites: ["F.05", "C.06"]
prerequisiteReview: mapped
relatedTopics: ["C.06", "F.05"]
conceptIds: ["principal-tensor"]
scope: |
  CKY denklemi, kapalı ve co-closed formlar, Hodge dualitesi, principal tensor, nondegeneracy, özdeğerler ve Darboux bazları, canonical koordinatlar, wedge kuvvetleri, Killing tower, birincil Killing vektörü, on-shell/off-shell metrikler, geometrik yapıların hangi varsayımlar altında elde edildiği.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.06" data-record-type="topic"></div>

## Okuma rehberi

Önce Killing vektörünü gevşetip metrikte ortak bir ölçek değişimine izin vermiştik: Konformal Killing vektörü böyle ortaya çıkmıştı. Benzer bir genişletme antisimetrik Killing–Yano formları için de yapılabilir. Bu bölümde önce tanımı okuyacağız; ardından “kapalı” ve “asal” sıfatlarının ayrı ayrı ne eklediğini göreceğiz [1, 2].

Kerr’de bir gizli simetri bulduğumuzda hemen daha geniş bir soru sorabiliriz: Birbirinden ayrı görünen birden fazla korunum yasası, ortak bir geometrik nesnenin farklı yüzleri olabilir mi? Konformal Killing–Yano formları bu araştırmada önemli bir dil sağladı.

Özellikle belirli Kerr–NUT–(A)dS geometrilerinde uygun bir **principal tensör** kullanılarak simetrilerden oluşan bir yapı kurulabilir [Frolov ve Kubizňák’ın incelemesi](https://arxiv.org/abs/0802.0322). Burada “principal”, herhangi bir konformal Killing–Yano formunun yeni adı değildir: Kapalılık ve uygun dejenere olmama koşulları belirleyicidir. Birazdan önce formun tanımını, sonra bu koşulların neden işe yaradığını göreceğiz.

## İki-form için konformal Killing–Yano denklemi

$D\ge3$ boyutlu bir metrik manifold ve antisimetrik $h_{ab}$ iki-formu olsun. Köşeli parantez $A_{[bc]}=(A_{bc}-A_{cb})/2$ ile normalleştirilmiş antisimetrikleştirmeyi göstersin. $h$ **kapalı konformal Killing–Yano iki-formu** ise $dh=0$ ve

$$
\nabla_a h_{bc}=g_{ab}\xi_c-g_{ac}\xi_b=2g_{a[b}\xi_{c]},
\qquad \xi_c=\frac{1}{D-1}\nabla^a h_{ac}.
$$

İkinci bağıntıyı kontrol etmek için ilk denklemin $a,b$ indislerini $g^{ab}$ ile büzün: $D\xi_c-\xi_c=(D-1)\xi_c$ çıkar. $dh=0$, yerel olarak uygun bölgelerde $h=db$ yazılabilmesiyle ilişkilidir; **kapalı**, $h=0$ demek değildir ve küresel $b$ potansiyelinin varlığı topolojiye bağlıdır.

Genel bir konformal Killing–Yano iki-formunda ayrıca $dh$'den gelen tamamen antisimetrik türev parçası bulunur. Bu nedenle yukarıda yazdığımız kısa denklem, genel CKY denkleminin **kapalı durumdaki** özel biçimidir. Önceki bölümdeki KY iki-formunda ise kovaryant türev bütünüyle antisimetriktir; uygun işaret tanımıyla eş-türevi sıfırdır (**co-closed**). Her kapalı CKY formu KY olmak zorunda değildir [1].

## Küçük bir hesap: kapalı olmak sabit olmak değil

İki boyutlu Öklid düzleminde $h=x\,dx\wedge dy$ alalım. $dh$ bir üç-form olur; iki boyutta tüm üç-formlar sıfır olduğundan $dh=0$. Ama $\partial_xh_{xy}=1$: form sabit değildir. Bu örnek kapalı olmanın ne demek olduğunu göstermek içindir; yukarıdaki $D\ge3$ asal tensör geometrisi iddiasının bir örneği değildir.

Daha yüksek boyutta $h=db$ ise $dh=d^2b=0$ özdeşliğiyle kapalılık doğrudan görülür. Bunun tersi yerel olarak Poincaré lemması koşullarında geçerlidir; küresel potansiyel için ayrıca topolojiye bakılır.

## Hodge eşleniği ne yapar?

Yönlendirilmiş, metrikli $D$ boyutlu bir uzayda **Hodge yıldızı** $*$, bir $p$-formu $(D-p)$-forma dönüştürür. Metrik, yön ve işaret seçimi bu işlemin tanımına girer. Uygun düzgünlükte Hodge eşleniği, kapalı CKY formları KY formlarına; KY formlarını kapalı CKY formlarına götürür [1]. Dört boyutta iki-formun Hodge eşleniği yine iki-formdur. Böylece Kerr'de kapalı CKY yapı ile önceki bölümde gördüğümüz KY iki-formu arasında bağ kurulur; yıldızın iki kez uygulanmasındaki işaret imzaya ve dereceye bağlıdır.

## Asal tensör ne demek?

**Asal tensör** (principal tensor), burada kapalı bir konformal Killing–Yano iki-formunun uygun anlamda **yozlaşmamış** olanına verilen addır. Standart kanonik Kerr–NUT–(A)dS kurulumunda bu, en büyük genel rank ve geometrinin boyutuna uygun sayıda fonksiyonel olarak bağımsız özdeğer koordinatları içerir. Yalnızca bir noktada tensörün sıfır olmaması, hatta yalnızca matris rankının yüksek olması, bu koşulların tamamı değildir [1, 2]. Lorentz imzasında null özdeğerli istisnai yapılar da bulunabildiğinden genel teklik ifadeleri ilave varsayımlarla okunmalıdır [3].

Antisimetrik bir formu uygun yerel bazda basit ikili bloklara ayırmak, **Darboux biçimi** fikridir. Bu blokların değişen özdeğerleri bazı kanonik koordinatları seçmeye yardımcı olur. Bu, her koordinat tekilliğinin ya da her özdeğerin küresel olarak iyi olduğu anlamına gelmez.

## Bir yapıdan simetri ailesine

Asal iki-form $h$'nin dış çarpım kuvvetleri $h$, $h\wedge h$, $h\wedge h\wedge h,\ldots$ oluşturulabilir; derece boyutu aşınca yeni form sıfırdır. Bunların Hodge eşleniklerinden uygun KY formları, daha sonra simetrik Killing tensörleri elde edilir. Bu yapıya **Killing kulesi** denir. Adı birçok yeni nesne üretildiğini söyler; her üretilen integralin bağımsızlığı veya birbirleriyle involüsyonu, ilgili geometri ve düzenli bölge için ayrıca gösterilmelidir [1].

Asal formun ıraksamasından tanımlanan $\xi$'nin Killing vektörü olması keyfî her CKY uzayında varsayılmamalıdır; Einstein geometrileri ve standart kanonik aile gibi uygun koşullar gerekir. **Off-shell**, belirli alan denklemleri uygulanmadan tanımlanan geometrik yapıyı; **on-shell**, seçilen alan denklemleri ayrıca sağlandığında oluşan durumu anlatır. Sonraki bölüm bu farkı bir metrik örneğinde kullanacak.

![İki-formdan gizli simetriye giden yapının şeması.](/illustrations/killing-kulesi.svg)

Şemadaki oklar, belirtilen koşullar altında yapılan geometrik işlemleri gösterir; her ok tek başına fonksiyonel bağımsızlık teoremi değildir.

Gray ve Kubizňák’ın [2024 çalışması](https://arxiv.org/abs/2401.03553), asal tensörün alan pertürbasyonlarında nasıl kullanılabileceğine bir örnektir. Öte yandan Frolov ve arkadaşlarının [2018 çalışması](https://doi.org/10.1103/PhysRevD.97.104071), Lorentz imzasında bazı null özdeğerli olasılıkların genel teklik iddialarında neden önemli olduğunu gösterir.

## Kaynakça

1. Valeri P. Frolov, Pavel Krtouš ve David Kubizňák, [“Black holes, hidden symmetries, and complete integrability”](https://arxiv.org/abs/1705.05482): CKY formları, asal tensör ve Killing kulesi.
2. Pavel Krtouš, Valeri P. Frolov ve David Kubizňák, [“Hidden Symmetries of Higher Dimensional Black Holes and Uniqueness of the Kerr–NUT–(A)dS spacetime”](https://arxiv.org/abs/0804.4705).
3. Valeri P. Frolov ve diğerleri, [“New metrics admitting the principal Killing–Yano tensor”](https://doi.org/10.1103/PhysRevD.97.104071): Lorentz imzasında ek olasılıklar.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [F.05 — Killing–Yano tensörleri](/library/f/f-05-killingyano-tensorleri/)
- [C.06 — Diferansiyel formlar ve Cartan formalizmi](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kavramlar
- [Principal tensor / Principal tensor](/catalogs/glossary/#principal-tensor)

<a href="/downloads/topic/f-06.md" download="topic-f-06.md">Markdown olarak indir (.md)</a>
