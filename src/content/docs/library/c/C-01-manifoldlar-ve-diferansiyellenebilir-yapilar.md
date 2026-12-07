---
title: "Manifoldlar ve diferansiyellenebilir yapılar"
description: "Koordinat haritaları, düzgün manifoldlar ve teğet uzaylar."
contentType: topic
status: ready
topicId: "C.01"
groupCode: "C"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Topolojik manifold, Hausdorff ve ikinci sayılabilirlik, haritalar ve atlaslar, geçiş fonksiyonları, düzgün yapılar, teğet/koteğet uzayları ve demetleri, düzgün dönüşüm, difeomorfizma, altmanifold, immersiyon ve embedding, konfigürasyon uzaylarının geometrisi. Lisans düzeyi tanımları gerektiği kadar hatırlat.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "İleri bağlantılar", "Kaynakça"]
---

<div data-reading-tools data-record-id="C.01" data-record-type="topic"></div>

## Okuma rehberi

Dünya üzerindeki bir yeri enlem ve boylamla gösterebiliriz. Fakat kutuplarda boylamı tek bir sayı olarak seçmek sorunludur. Sorun dünyanın yüzeyinde bir delik olması değil, kullandığımız koordinatların orada iyi çalışmamasıdır. O hâlde aynı uzayı anlatmak için birden fazla harita kullanabiliriz.

Manifold fikri bu gözlemden başlar: Bütün uzay karmaşık olabilir, ama her noktanın yeterince küçük çevresini bildiğimiz bir Öklid uzayının açık bölgesi gibi görebiliriz. Bu bölümde koordinatları geometrik uzayın kendisinden ayıracağız [1, 2].

Bir harita yeryüzünün tamamını tek bir sayfada kusursuz gösteremez. Fakat bir bölgeden başka bir bölgeye geçerken koordinatların nasıl değiştiğini biliyorsak, yerel haritaları birlikte kullanabiliriz. Bu basit fikir, modern manifold kavramını düşünürken yararlıdır: Önce her küçük bölgede bildiğimiz koordinatları kullanır, sonra örtüştükleri yerlerde bunları birbirine bağlarız.

Bernhard Riemann 1854’te Göttingen’de verdiği derste, geometriyi yalnız alışılmış iki veya üç boyutla sınırlamadan nasıl kurabileceğimizi araştırdı ([dersin metni](https://www.maths.tcd.ie/pub/HistMath/People/Riemann/Geom/)). Bugünkü düzgün manifold tanımı o gün bütün ayrıntılarıyla ortaya çıkmış değildi. Riemann’ın sorusu ile sonraki topolojik ve diferansiyel tanımlar arasındaki uzun gelişmeyi ayıralım. Şimdi harita ve geçiş dönüşümünü tanımlayarak yerel parçaların nasıl bir bütün oluşturduğunu göreceğiz.

## Bir haritadan atlasa

**Tanım — Topolojik manifold.** $n$ boyutlu bir topolojik manifold, her noktası açık bir çevresinde $\mathbb R^n$'in açık bir kümesine homeomorf olan; ayrıca Hausdorff ve ikinci sayılabilirlik koşullarını sağlayan bir topolojik uzaydır. Homeomorfizma, iki yönü de sürekli ve bire bir bir eşlemedir. Hausdorff koşulu farklı noktaların ayrık açık çevrelerle ayrılabilmesini ister. İkinci sayılabilirlik, bütün açık kümeleri oluşturmak için sayılabilir bir açık küme tabanı bulunmasıdır [1].

**Tanım — Harita ve atlas.** $U\subset M$ açık ve $\varphi:U\to\mathbb R^n$ görüntüsüne bir homeomorfizma ise $(U,\varphi)$ bir koordinat haritasıdır. Bütün noktaları kapsayan uyumlu haritalar ailesine atlas denir. Haritaların görüntüleri $\mathbb R^n$'in açık kümeleri olmalıdır. Bir noktanın koordinatları, o noktanın kendisi değil, seçilen haritanın verdiği sayılardır.

İki haritanın bölgeleri kesişiyorsa aynı noktayı iki farklı sayı dizisiyle anlatabiliriz. Bir koordinat dizisinden diğerine geçiş

$$
\psi\circ\varphi^{-1}:\varphi(U\cap V)\longrightarrow\psi(U\cap V)
$$

ile verilir. **Düzgün manifold**, geçiş dönüşümleri bütün mertebelerde türevlenebilir bir atlasla donatılmış manifolddur. Bu sayede farklı haritalarla yapılan türev hesapları birbiriyle uyumlu olur [1].

Buradaki $\varphi^{-1}$ işaretini sırayla okuyalım. Önce birinci haritanın sayılarını alıp $\varphi^{-1}$ ile manifold üzerindeki noktaya dönüyoruz; ardından aynı noktaya $\psi$ haritasını uyguluyoruz. Örneğin düzlemde $x>0$ yarı düzleminde Kartezyen $(x,y)$ ile kutupsal $(r,\phi)$ koordinatları arasında

$$
r=\sqrt{x^2+y^2},\qquad \phi=\arctan(y/x)
$$

geçişini kullanabiliriz. Bu formül yalnız belirttiğimiz bölgede uygun bir açı aralığıyla kullanılıyor. Aynı nokta değişmedi; onu iki sayı çiftiyle adlandırdık. $x=0$'daki başarısızlık, düzlemin orada kaybolduğunu değil, bu özel formülün o bölgede uygun olmadığını gösterir.

Bir çember $S^1$ bir boyutlu manifolddur: her noktaya yeterince yakından bakarsak küçük bir aralığa benzer. Bütün çemberi tek bir açıyla, kesinti ve tekrar olmadan açık bir aralığa yerleştiremeyiz; birden fazla harita kullanırız. Buna karşılık iki doğrunun düzlemde kesiştiği noktanın küçük çevresi tek bir açık aralığa benzemez; kesişim noktası dahil edilen bütün şekil bir boyutlu manifold değildir.

## Teğet vektör ve kovektör

Bir yol üzerinde yürüyen kişinin anlık hızı, bulunduğu noktadaki teğet yöndedir. Manifoldun dışarıdaki bir uzaya çizilmesi zorunlu olmadığından teğet vektörü, düzgün fonksiyonların o noktadaki yönlü türevini veren işlem olarak tanımlayabiliriz [2].

**Tanım — Teğet uzay.** $p\in M$ noktasındaki bütün teğet vektörlerin oluşturduğu vektör uzayı $T_pM$'dir. Yerel koordinatlarda bir vektör

$$
v=v^i\left.\frac{\partial}{\partial x^i}\right|_p,\qquad v(f)=v^i\frac{\partial f}{\partial x^i}(p)
$$

biçimindedir. Burada $f$ düzgün bir fonksiyon, $v(f)$ ise $f$'nin $v$ yönündeki değişimidir. Tekrarlanan üst ve alt indis üzerinden toplam alıyoruz. $T_pM$'nin boyutu $n$'dir.

Bir örnek yapalım: $\mathbb R^2$ üzerinde $p=(1,2)$, $v=3\partial_x-\partial_y$ ve $f(x,y)=x^2+y$ olsun. $\partial_xf=2x$, $\partial_yf=1$ olduğundan $v(f)=3(2\cdot1)-1=5$ bulunur. Yani bu vektör yönünde ilerlerken $f$'nin o noktadaki anlık değişim hızı 5'tir. Aynı vektörü başka koordinatlarla yazsak bile bu sonuç değişmez.

**Tanım — Kovektör.** $T_pM$ üzerindeki doğrusal sayı üreten bir dönüşüm $\alpha:T_pM\to\mathbb R$ kovektördür. Bütün kovektörlerin uzayı $T_p^*M$ ile gösterilir. Örneğin $df_p(v)=v(f)$ bir kovektördür; $dx^i(\partial/\partial x^j)=\delta^i{}_j$ olduğundan $\alpha=\alpha_i dx^i$ yazılır.

Bütün noktalardaki teğet uzayları birlikte $TM$, kovektör uzayları ise $T^*M$ adlı demetleri oluşturur. Bunları “her noktanın üzerine iliştirilmiş vektör uzayları” olarak düşünebilirsiniz. Mekanikte konfigürasyon manifoldu $Q$ olduğunda $T^*Q$ konum ve eşlenik momentumların standart faz uzayıdır; bu bağlantı [Hamilton formalizminde](/library/a/a-04-hamilton-formalizmi/) kullanıldı.

## Dönüşümler ve altmanifoldlar

$F:M\to N$ dönüşümü koordinat haritalarında düzgün fonksiyonlarla ifade ediliyorsa düzgündür. **Difeomorfizma**, kendisi ve tersi düzgün olan bire bir ve örten dönüşümdür. Böyle bir dönüşüm aynı düzgün geometrik yapının farklı adlarla yazılmasına izin verir.

$N$ içindeki düzgün bir $M$ altmanifoldu, her noktası yakınında uygun koordinatlarla son koordinatları sıfır olan bir küme gibi görünür. Örneğin $S^1=\{(x,y):x^2+y^2=1\}$ düzlemde düzgün bir altmanifolddur: $F(x,y)=x^2+y^2-1$ için gradyan çember üzerinde hiç sıfır olmaz.

**İmmersiyon**, diferansiyeli her noktada bire bir olan düzgün dönüşümdür. **Gömme** (*embedding*) ise buna ek olarak görüntüsü üzerinde altuzay topolojisiyle homeomorf olan immersiyondur. İmmersiyon yerel düzgünlüğü, gömme ise görüntüye yerleşmenin küresel tutarlılığını da ister [1]. Bu ayrımı öğrenmek için çemberin düzleme olağan yerleşimi iyi bir ilk örnektir.

Bu geometrik dilin bir uygulaması, Mendes ve çalışma arkadaşlarının [2025 ön baskısında](https://arxiv.org/abs/2509.07291) kara delik ikilileri için başlangıç dilimlerinde kısıt denklemlerini çözmesidir. Çalışma manifold tanımının kendisini değil, belirli bir sayısal genel görelilik problemini ele alır.

## Kaynakça

1. MIT OpenCourseWare, *Geometry of Manifolds*, 1–7. dersler. [Açık ders notları](https://ocw.mit.edu/courses/18-965-geometry-of-manifolds-fall-2004/pages/lecture-notes/).
2. David Tong, *General Relativity*, Bölüm 2, manifoldlar, teğet vektörler ve kovektörler. [Cambridge açık ders notu](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S2.html).


<a href="/downloads/topic/c-01.md" download="topic-c-01.md">Markdown olarak indir (.md)</a>
