---
title: "Tensörler ve metrik geometrisi"
description: "Tensörler, metrik, uzunluk ve geometrik simetriler."
contentType: topic
status: ready
topicId: "C.03"
groupCode: "C"
prerequisites: ["C.01"]
prerequisiteReview: mapped
relatedTopics: ["C.01"]
scope: |
  Tensör çarpımı, tensör tipleri ve demetleri, kontraksiyon, simetrik/antisimetrik tensörler, dejenere olmayan bilineer formlar, metrik imzası, Riemann ve pseudo-Riemann geometrisi, uzunluk/açı/hacim, indis kaldırma ve indirme, koordinat ve ortonormal baz, izometri, konformal dönüşümler, homojenlik ve geometrik izotropi.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "İleri bağlantılar", "Kaynakça"]
---

<div data-reading-tools data-record-id="C.03" data-record-type="topic"></div>

## Okuma rehberi

Bir masanın uzunluğunu metreyle veya santimetreyle yazabiliriz. Sayı değişir, masanın kendisi değişmez. Koordinat değişimlerinde bileşenler de değişir; tensör dili bu farklı sayıların aynı geometrik nesneyi anlatmasını sağlar.

Önce bir vektörle onu ölçen kovektör arasındaki ilişkiyi hatırlayacağız. Sonra iki vektöre bir sayı atayan metrik yardımıyla uzunluk, açı ve uzayzaman aralığını tanımlayacağız. [Manifoldlar ve teğet uzaylar](/library/c/c-01-manifoldlar-ve-diferansiyellenebilir-yapilar/) ön bilgidir [1].

Aynı tepenin yüksekliğini bir haritada enlem–boylamla, başka bir haritada yerel düzlem koordinatlarıyla yazdığımızı düşünelim. Koordinatlarla birlikte sayılar değişebilir; fakat ölçtüğümüz geometrik nesnenin kendisi değişmiş olmak zorunda değildir. Peki hangi bileşen değişimlerinin aynı nesneyi anlattığını nasıl anlarız?

19. yüzyılın sonunda Gregorio Ricci-Curbastro, bu tür dönüşümleri sistemli biçimde ele alan mutlak diferansiyel hesabı geliştirdi. Tullio Levi-Civita ile 1900’deki çalışması yöntemin yayılmasında önemli oldu; daha sonra bu dil genel görelilikte de merkezi bir rol üstlendi. [Levi-Civita’nın tarihsel anlatımı](https://mathshistory.st-andrews.ac.uk/Extras/Levi-Civita_Lezioni/). Şimdi tensörü yalnızca indisli bir tablo olarak değil, koordinat değişse de anlamını koruyan bir nesne olarak tanımlayacağız.

## Tensör nedir?

Bir kovektör $\alpha$, bir teğet vektörü $v$ alır ve $\alpha(v)$ sayısını verir. Şimdi birden çok girdi alan ve her girdisinde ayrı ayrı doğrusal olan işlemleri düşünelim. **Tanım — Tensör.** Bir noktada $(r,s)$ tipinde tensör, $r$ kovektör ve $s$ vektör alıp çoklu doğrusal biçimde sayı üreten nesnedir. Örneğin bir metrik $(0,2)$ tipindedir: iki vektör alır. Bir vektör $(1,0)$, bir kovektör $(0,1)$ tipindedir [1].

Koordinat bazında tensör bileşenleri üst ve alt indislerle gösterilir. Koordinatlar değiştiğinde bileşenler de uygun Jacobian çarpanlarıyla değişir; bütün girdiler dönüştürüldüğünde elde edilen sayı değişmez. Tek başına bir sayı tablosunun tensör oluşturması için bu dönüşüm kuralı gerekir.

**Tensör çarpımı**, daha basit tensörlerden daha çok girdili bir tensör kurar. İki kovektör için $(\alpha\otimes\beta)(v,w)=\alpha(v)\beta(w)$. Bir $(1,1)$ tensörün bir üst ve bir alt indisini eşleyip toplamak **kontraksiyon**dur: $T^i{}_i$ bir skalerdir. Bir $(0,2)$ tensör için $T(v,w)=T(w,v)$ ise simetrik; $T(v,w)=-T(w,v)$ ise antisimetriktir.

Düzlemde $\alpha=dx$, $\beta=dy$, $v=2\partial_x+\partial_y$ ve $w=3\partial_x+4\partial_y$ alalım. $\alpha(v)=2$, $\beta(w)=4$ olduğundan $(\alpha\otimes\beta)(v,w)=8$ olur. Girdileri değiştirince $\alpha(w)\beta(v)=3$ çıkar. Bu iki sayı eşit olmadığından $dx\otimes dy$ tek başına simetrik değildir. Bir sonraki bölümde göreceğimiz $dx\wedge dy$ ise sıralamayı özellikle hesaba katan antisimetrik birleşimdir.

## Metrik: iki vektörü karşılaştırmak

**Tanım — Metrik.** Her noktada iki teğet vektöre düzgün biçimde sayı atayan simetrik ve dejenere olmayan bilineer forma metrik denir. Dejenere olmama, $g(v,w)=0$ bütün $w$'ler için sağlanıyorsa $v=0$ olmasını ister. Bileşenlerle

$$
g(v,w)=g_{ij}v^i w^j,\qquad g_{ij}=g_{ji}.
$$

Riemann metriğinde ayrıca sıfırdan farklı her $v$ için $g(v,v)>0$'dır; uzunluk $\|v\|=\sqrt{g(v,v)}$ olur. Pozitif tanımlılık şartı kaldırıldığında uygun sabit imzalı yapılara **pseudo-Riemann metrikleri** denir. Genel görelilikte Lorentz metriği bunlardandır [2].

Bir bazda metriğin pozitif ve negatif yön sayıları **imza**yı verir. Bu kütüphanede aksi belirtilmedikçe uzayzaman için $(-,+,+,+)$ kullanılır. Minkowski uzayında $g(v,v)=-(v^0)^2+(v^1)^2+(v^2)^2+(v^3)^2$. Sıfırdan farklı bir vektörün karesi negatifse zaman benzeri, pozitifse uzay benzeri, sıfırsa ışık benzeridir. Işık benzeri vektörler bulunduğu için bu metrik bütün yönlerde sıradan uzaklık gibi yorumlanmaz.

## İndis indirme ve koordinatlar

Dejenere olmama metriğin tersini tanımlar: $g^{ik}g_{kj}=\delta^i{}_j$. Bir vektörün metriğe karşılık gelen kovektörü

$$
v_i=g_{ij}v^j,\qquad v^i=g^{ij}v_j
$$

ile bulunur. Buna indis indirme ve kaldırma denir. Bu işlem indeksi yazıda yer değiştirmekten fazlasıdır: metriği kullanarak vektör ve kovektör uzayları arasında eşleme yapar.

Örneğin $(-,+,+,+)$ imzasında $v^\mu=(2,1,0,0)$ ise bileşen bileşen $v_\mu=(-2,1,0,0)$ çıkar. Dolayısıyla $v_\mu v^\mu=(-2)(2)+1(1)=-3$ olur. Birinci bileşenin işaretinin değişmesi, seçtiğimiz metrikten gelir. Karşıt imza kullanılsaydı işaretlerin yorumu birlikte değiştirilmeliydi.

Düzlemde Kartezyen $ds^2=dx^2+dy^2$ olsun. $x=r\cos\phi$, $y=r\sin\phi$ yerleştirildiğinde

$$
ds^2=dr^2+r^2d\phi^2,\qquad g_{ij}=\begin{pmatrix}1&0\\0&r^2\end{pmatrix}.
$$

Dolayısıyla $v=v^r\partial_r+v^\phi\partial_\phi$ için $g(v,v)=(v^r)^2+r^2(v^\phi)^2$. $r>0$'da $\partial_r$ birimdir ama $\partial_\phi$'nin uzunluğu $r$'dir. $e_r=\partial_r$, $e_\phi=r^{-1}\partial_\phi$ ortonormal baz verir. $r=0$'daki koordinat sorunu düzlemin orada eğri veya tekil olduğunu tek başına göstermez.

Riemann metriğinde iki sıfırdan farklı vektörün açısı $\cos\theta=g(v,w)/(\|v\|\|w\|)$ ile tanımlanır. Koordinatlarda hacim elemanı $\sqrt{|\det g|}\,|dx^1\cdots dx^n|$ biçimindedir; düzlem kutupsal koordinatlarda bu $r\,dr\,d\phi$ olur.

## Geometrik simetriler

**İzometri**, $F^*g=g$ koşuluyla metriği koruyan difeomorfizmadır. Düzlemde öteleme ve dönme örnektir. **Konformal dönüşüm** ise $F^*g=\Omega^2g$ koşulunu sağlar; burada $\Omega$ pozitif bir fonksiyondur. Açılar uygun Riemann bağlamında korunur ama uzunluklar genel olarak değişir.

Bir uzayda izometri grubu herhangi bir noktayı diğerine taşıyabiliyorsa uzay **homojendir**. Bir noktayı sabit tutan izometriler o noktadaki uygun yönler arasında geçiş sağlayabiliyorsa orada **izotropidir**. İki kavram farklı soruları cevaplar: biri noktalar, diğeri aynı noktadaki yönler hakkındadır [2].

Hassler, Osten ve Swash [2025 ön baskısında](https://arxiv.org/abs/2509.04595), genişletilmiş alan teorisinde bağlantı, torsiyon ve eğrilik için daha genel bir çerçeve kuruyor. Bu araştırma, burada tanımladığımız sıradan metrik tensörle tamamen aynı fiziksel model değildir.

## Kaynakça

1. David Tong, *General Relativity*, Bölüm 2, tensörler ve kovektörler. [Açık ders notu](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S2.html).
2. David Tong, *General Relativity*, Bölüm 3, metrik ve Riemann geometrisi. [Açık ders notu](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S3.html).
3. Sean M. Carroll, *Lecture Notes on General Relativity*, Bölümler 1–3. [Açık ders notu](https://arxiv.org/abs/gr-qc/9712019).


<a href="/downloads/topic/c-03.md" download="topic-c-03.md">Markdown olarak indir (.md)</a>
