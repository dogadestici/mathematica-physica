---
title: "Lie grupları ve Lie cebirleri"
description: "Sürekli simetriler, Lie cebirleri ve grup etkileri."
contentType: topic
status: ready
topicId: "C.07"
groupCode: "C"
prerequisites: ["C.01", "C.02"]
prerequisiteReview: mapped
relatedTopics: ["C.01", "C.02"]
scope: |
  Lie grubu, grup etkileri, Lie cebiri, üstel dönüşüm, adjoint/coadjoint etkiler, yapı sabitleri, temel temsil teorisi, SO(n), SU(n), SL(n), Lorentz ve Poincaré grupları, Casimir operatörleri, izometri grupları, homojen ve koset uzaylar, fiziksel simetrilerin sınıflandırılması.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "İleri bağlantılar", "Kaynakça"]
---

<div data-reading-tools data-record-id="C.07" data-record-type="topic"></div>

## Okuma rehberi

Bir çemberi merkezi etrafında döndürdüğümüzde yine aynı çemberi görürüz. Dönüş açısını biraz değiştirebildiğimiz için burada sürekli bir simetri vardır. Üstelik iki dönmeyi art arda uygulamak yine bir dönmedir; hiçbir şey yapmamak ve dönüşü geri almak da mümkündür. Bu özellikler bizi grup kavramına götürür.

Sürekli dönüşümlerin tamamıyla uğraşmak bazen zordur. Bunları özdeşlik dönüşümüne çok yakınken incelemek, yani sonsuz küçük üreteçlerine bakmak hesabı kolaylaştırır. Lie cebiri bu yerel bilgiyi toplar [1, 2].

Bir denklemin çözümünü biliyoruz ama başka çözümleri arıyoruz. Eğer denklemi bozmadan bir çözümü dönüştüren sürekli hareketleri bulabilirsek, tek tek bütün çözümleri sıfırdan hesaplamak zorunda kalmayabiliriz. Sophus Lie’ın 19. yüzyıldaki diferansiyel denklem araştırmalarında sürekli dönüşüm grupları bu nedenle önemliydi [Lie’ın çalışmaları](https://mathshistory.st-andrews.ac.uk/Biographies/Lie/).

Bir dönüşüm grubuna çok yakından baktığımızda onun sonsuz küçük üreteçlerini ve bu üreteçlerin birbirleriyle ilişkisini görürüz. Buna Lie cebiri diyeceğiz. Ancak küçük bir komşulukta aynı cebire sahip olmak, grupların küresel topolojilerinin de aynı olduğu anlamına gelmez. Önce dönmeler üzerinden grup ile cebirin neyi ayrı ayrı anlattığını görelim.

## Grup ve düzgünlük

**Tanım — Grup.** Bir $G$ kümesi üzerinde birleşmeli bir çarpım, birim eleman ve her eleman için ters varsa $G$ bir gruptur. Dönüşümleri çarpmak onları art arda uygulamak demektir; işlem sırası genel olarak önemlidir. Her iki eleman için $gh=hg$ ise grup **abelyendir**.

**Tanım — Lie grubu.** Hem düzgün manifold hem grup olan, çarpım ve ters alma işlemleri düzgün dönüşümler olan gruptur. $SO(2)$ düzlemde yönelimi koruyan dönmelerin grubudur:

$$
R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\qquad
R(\theta)R(\phi)=R(\theta+\phi).
$$

Açılar $2\pi$ farkla aynı dönüşü gösterdiğinden grup manifold olarak çembere benzer. $SO(2)$ abelyendir; üç boyuttaki farklı eksenler etrafındaki dönmeler genel olarak sıraya bağlı olduğundan $SO(3)$ abelyen değildir.

Matrisin ilk sütunu, başlangıçta $(1,0)$ olan birim okun dönme sonrası $(\cos\theta,\sin\theta)$ konumunu gösterir. $\theta=\pi/2$ seçildiğinde bu ok $(0,1)$ olur; bir çeyrek tur daha aynı işlemi yaparsak $(-1,0)$ elde ederiz. İki matrisin çarpımındaki $R(\theta+\phi)$ ifadesi, bu iki açının toplandığını kaydeder. Aynı matrisin tersi $R(-\theta)$'dır: ters yönde aynı açı kadar dönmek başlangıç yönünü geri getirir.

## Sonsuz küçük dönüşüm

**Tanım — Lie cebiri.** Bir Lie grubunun birim elemanındaki teğet uzayına, uygun parantez işlemiyle donatıldığında Lie cebiri denir. Parantez bilineer ve antisimetriktir; ayrıca Jacobi özdeşliği $[X,[Y,Z]]+[Y,[Z,X]]+[Z,[X,Y]]=0$ sağlanır. Matris Lie gruplarında parantez matris komütatörüdür: $[A,B]=AB-BA$ [1].

$SO(2)$ örneğinde

$$
J=\left.\frac{dR(\theta)}{d\theta}\right|_{\theta=0}
=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad R(\theta)=e^{\theta J}.
$$

Buradaki matris üstel fonksiyonu $e^A=I+A+A^2/2!+\cdots$ serisiyle tanımlanır. Genel bir Lie grubunda **üstel dönüşüm** $\exp:\mathfrak g\to G$, cebir elemanını oluşturduğu tek parametreli altgrubun birim zamandaki elemanına götürür. Yerel olarak özdeşlik çevresinde koordinat kurar; her grupta tüm gruba bire bir ve örten olmak zorunda değildir.

Bir baz $T_a$ seçildiğinde $[T_a,T_b]=c^c{}_{ab}T_c$ katsayılarına **yapı sabitleri** denir. Örneğin üç boyutlu dönme cebirinde uygun yönelimle $[J_i,J_j]=\epsilon_{ijk}J_k$. Bu bağıntı dönmelerin hangi sırada yapıldığının önemli olmasını cebirsel olarak kaydeder.

Burada $\epsilon_{ijk}$, $(1,2,3)$ indislerinin çift yer değiştirmelerinde $+1$, tek yer değiştirmelerinde $-1$ olan ve iki indis aynıysa sıfır olan Levi-Civita sembolüdür; tekrar eden $k$ üzerinden toplam alınır. Örneğin $[J_1,J_2]=J_3$, ama sırayı ters çevirirsek $[J_2,J_1]=-J_3$ olur. $J$ harfi bu bölümde dönme üretecidir; önceki momentum haritası bölümünde kullanılan $J$ ile aynı nesne olduğu varsayılmamalıdır.

## Gruplar bir uzaya nasıl etki eder?

**Grup etkisi**, her $g\in G$ için $M$ üzerinde bir dönüşüm seçen ve birim ile çarpıma uyumlu olan işlemdir: $e\cdot p=p$, $(gh)\cdot p=g\cdot(h\cdot p)$. Sabit bir noktanın bütün $g\cdot p$ görüntüleri onun **yörüngesi**, noktayı sabit bırakan elemanlar ise **izotropi altgrubu**dur. Örneğin $SO(3)$ birim küre üzerinde etkilidir; kuzey kutbunu sabit bırakan dönmeler kutup ekseni çevresindekilerdir. Bu bakımdan küre $SO(3)/SO(2)$ homojen uzayıyla özdeşleştirilebilir [1].

Bir grup elemanı cebir üzerinde $\operatorname{Ad}_gX$ ile **adjoint etki** yapar. Matris grubunda $\operatorname{Ad}_gX=gXg^{-1}$'tir. Dual uzaydaki **coadjoint etki**, seçilen eşleşmeye göre $\langle\operatorname{Ad}^*_g\mu,X\rangle=\langle\mu,\operatorname{Ad}_{g^{-1}}X\rangle$ ile tanımlanır. Momentum haritası ve geometrik indirgemede bu dual etkiyle karşılaşmıştık [3].

Eşleşme parantezi $\langle\mu,X\rangle$, $\mu$ doğrusal fonksiyonunun $X$ üretecine uygulandığında verdiği sayıdır. Sağ taraftaki $g^{-1}$, grup elemanını üretece uygulama yönüyle dual değere uygulama yönünün tutarlı olmasını sağlar. Bu ifade bir çarpma işlemi olarak ezberlenmek zorunda değildir: önce $X$'i $\operatorname{Ad}_{g^{-1}}$ ile değiştirin, ardından $\mu$'yü o sonuca uygulayın.

## Fizikte sık görülen gruplar

$SO(n)$ gerçek $n$ boyutlu Öklid uzayında yönelimi ve iç çarpımı koruyan dönüşümlerdir. $SU(n)$, determinantı 1 olan üniter karmaşık matrislerden; $SL(n,\mathbb R)$ ise determinantı 1 olan gerçek matrislerden oluşur. Lorentz grubu Minkowski metriğini korur; Poincaré grubu Lorentz dönüşümlerine uzayzaman ötelemelerini ekler.

**Temsil**, grup elemanlarını bir vektör uzayının terslenebilir doğrusal dönüşümleriyle, çarpımı koruyacak şekilde eşleştirmektir. Örneğin $SO(3)$'ün üç boyutlu vektörler üzerindeki olağan etkisi bir temsildir. **Casimir elemanı**, uygun cebirsel anlamda bütün üreteçlerle komüt eden özel bir elemandır; dönmeler için açısal momentumun karesi $J_1^2+J_2^2+J_3^2$ temel örnektir. Temsil seçildiğinde bu eleman bir operatör olur ve kuantum durumlarını sınıflandırmaya yardım eder [2].

Grup ve cebir tam olarak aynı bilgi değildir. Cebir özdeşlik çevresindeki yerel yapıyı verir; farklı küresel topolojiye sahip gruplar aynı Lie cebirini paylaşabilir. Örneğin $SU(2)$, $SO(3)$'ün iki katlı örtüsüdür; bu ayrım spinorları tartışırken önem kazanır [2].

Gay-Balmaz ve Wu [2024 ön baskılarında](https://arxiv.org/abs/2412.19368), Lie grupları üzerindeki stokastik Hamiltonyen sistemler için yapıyı koruyan sayısal yöntemleri inceliyor. Sürekli simetri dili böylece yalnızca soyut dönüşümlerde değil, bir hesabın ayrık adımlarında neyin korunacağını sormakta da kullanılıyor.

## Kaynakça

1. MIT OpenCourseWare, *Introduction to Lie Groups*, özellikle başlangıç dersleri. [Açık ders notları](https://ocw.mit.edu/courses/18-755-introduction-to-lie-groups-fall-2004/pages/lecture-notes/).
2. David Tong, *Gauge Theory*, simetriler ve Lie grupları. [Cambridge açık ders notları](https://www.damtp.cam.ac.uk/user/tong/gaugetheory/).
3. Jerrold E. Marsden, *Lectures on Geometric Methods in Mathematical Physics*, symmetry and reduction. [Açık PDF](https://www.cds.caltech.edu/~marsden/volume/LGMMP/lgmmp.pdf).


<a href="/downloads/topic/c-07.md" download="topic-c-07.md">Markdown olarak indir (.md)</a>
