---
title: "Eğrilik tensörleri"
description: "Riemann eğriliği, Ricci tensörü ve geometrik değişmezler."
contentType: topic
status: ready
topicId: "C.05"
groupCode: "C"
prerequisites: ["C.04"]
prerequisiteReview: mapped
relatedTopics: ["C.04"]
scope: |
  İçsel ve dışsal eğrilik, Gauss eğriliği, paralel taşıma ve Riemann tensörü, kovaryant türev komütatörü, tensör simetrileri, Ricci, skaler eğrilik, Einstein ve Weyl tensörleri, kesitsel eğrilik, cebirsel/diferansiyel Bianchi özdeşlikleri, sabit eğrilikli uzaylar, Kretschmann ve diğer eğrilik değişmezleri.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "İleri bağlantılar", "Kaynakça"]
---

<div data-reading-tools data-record-id="C.05" data-record-type="topic"></div>

## Okuma rehberi

Bir kâğıdı silindir hâline getirelim. Dışarıdan bakınca eğrilmiş görünür; yine de kâğıt üzerinde ölçülen uzaklıkları değiştirmeden onu tekrar düzleyebiliriz. Bir küre yüzeyiniyse yırtmadan ve esnetmeden düzleme açamayız. İlk gözlem dışarıdaki uzaya nasıl yerleştiğimizle, ikincisi yüzeyin kendi içinde yapılan ölçümlerle ilgilidir.

Bu bölümde **içsel eğriliği**, yani yüzeyin veya uzayın kendi geometrisinden anlaşılabilen eğriliği inceleyeceğiz. [Bağlantı ve paralel taşıma](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/) ön bilgisidir [1].

Bir kürenin üzerinde yaşadığınızı ve dışarıdaki üçüncü boyutu göremediğinizi hayal edin. Yaşadığınız yüzeyin eğri olduğunu yine de anlayabilir miydiniz? Yeterince büyük bir üçgenin açılarını veya bir çemberin çevresini ölçmek size bir ipucu verebilirdi.

Carl Friedrich Gauss’un yüzey geometrisi üzerine çalışmaları, eğriliğin yalnızca yüzeyin dışarıdan nasıl kıvrıldığına bakılarak tanımlanması gerekmediğini gösterdi. Riemann ve Christoffel’in sonraki katkıları, bu düşüncelerin daha yüksek boyutlarda ve farklı araçlarla geliştirilmesine yardım etti [Gauss](https://mathshistory.st-andrews.ac.uk/Biographies/Gauss/), [Christoffel](https://mathshistory.st-andrews.ac.uk/Biographies/Christoffel/). Modern eğrilik tensörü bu uzun gelişimin sonucudur. Şimdi onu paralel taşıma çevrimindeki farktan başlayarak anlamaya çalışalım.

## Kapalı bir yol ve Riemann tensörü

Bir kürenin üzerinde bir ok çizip oku yönünü yerel olarak değiştirmeden kapalı bir yol boyunca taşıdığımızı düşünelim. Başladığımız yere dönünce ok ilk yönünden farklı olabilir. Bu karşılaştırma paralel taşımayla yapılır; küçük kapalı yoldaki değişimin ilk anlamlı kısmı eğrilik tarafından belirlenir.

**Tanım — Riemann eğriliği.** Bu sayfada bağlantının eğrilik işlemini

$$
R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z
$$

olarak seçiyoruz. Son terim, vektör alanlarının kendilerinin komüt etmeyebilmesini düzeltir. Bu seçimle $R(\partial_i,\partial_j)\partial_l=R^k{}_{lij}\partial_k$ ve

$$
R^k{}_{lij}=\partial_i\Gamma^k{}_{jl}-\partial_j\Gamma^k{}_{il}
+\Gamma^k{}_{im}\Gamma^m{}_{jl}-\Gamma^k{}_{jm}\Gamma^m{}_{il}.
$$

Bu uzun ifadedeki indisleri tek tek okuyalım. $\partial_i$, $i$'inci koordinata göre kısmi türev; $\Gamma^k{}_{ij}$ ise önceki bölümde tanımlanan bağlantı katsayısıdır. $i,j$, küçük kapalı yolu oluşturan iki yönü; $l$, taşıdığımız vektörün başlangıçtaki baz yönünü; $k$ ise çıkan değişimin hangi bileşenini okuduğumuzu belirtir. Tekrarlanan $m$ indisi üzerinden toplam alınır. Farklı kaynaklar bu dört indisi farklı sırada yazabildiğinden yalnız sembole değil, bu tanıma da bakmak gerekir.

Başka kaynaklar $R$ için eksi işareti kullanabilir; tek bir formülü işaret seçimini karşılaştırmadan aktarmamalıyız. Koordinat bazında $[\nabla_i,\nabla_j]V^k=R^k{}_{lij}V^l$ olur. Burada bağlantı vektör alanı üzerinde uygulanmıştır; torsiyonlu bağlantıda farklı biçimde yazılan bileşen komütatörlerinde ek torsiyon terimleri ortaya çıkabilir [1].

## Kürenin eğriliği

Yarıçapı $a>0$ olan kürenin metriği $ds^2=a^2(d\theta^2+\sin^2\theta\,d\phi^2)$ olsun. Koordinatlar kutuplarda tekildir; hesabı $0<\theta<\pi$ bölgesinde yapıyoruz. Levi-Civita katsayılarından

$$
\Gamma^\theta{}_{\phi\phi}=-\sin\theta\cos\theta,\qquad
\Gamma^\phi{}_{\theta\phi}=\cot\theta
$$

ve simetriden $\Gamma^\phi{}_{\phi\theta}=\cot\theta$ elde edilir. Formüle yerleştirelim:

$$
R^\theta{}_{\phi\theta\phi}
=\partial_\theta(-\sin\theta\cos\theta)
-\Gamma^\theta{}_{\phi\phi}\Gamma^\phi{}_{\theta\phi}
=\sin^2\theta.
$$

Dolayısıyla $R_{\theta\phi\theta\phi}=a^2\sin^2\theta$. Gauss eğriliği, iki boyutta teğet düzlemin içsel eğrilik sayısıdır; burada $K=R_{\theta\phi\theta\phi}/\det g=1/a^2$ bulunur. Koordinatların kutupta tekil olması kürenin eğriliğinin orada sonsuz olduğu anlamına gelmez.

Oranı açıkça hesaplayalım: $g_{\theta\theta}=a^2$, $g_{\phi\phi}=a^2\sin^2\theta$ ve çapraz katsayı sıfırdır. Bu yüzden $\det g=a^4\sin^2\theta$. Payı bu ifadeye böldüğümüzde $\sin^2\theta$ sadeleşir ve $K=1/a^2$ kalır. Daha büyük yarıçaplı bir kürede eğrilik daha küçüktür; düzlem sınırına yaklaştığımız $a\to\infty$ durumunda bu sayı sıfıra yaklaşır.

## Riemann'dan Ricci'ye

**Ricci tensörü**, bu sayfadaki indis sırasıyla $R_{lj}=R^k{}_{lkj}$ kontraksiyonudur. Bir kez daha metrikle toplarsak **skaler eğrilik** $R=g^{lj}R_{lj}$ elde edilir. Kürede $R_{ij}=a^{-2}g_{ij}$ ve $R=2/a^2$'dır. Simetrik **Einstein tensörü**

$$
G_{ij}=R_{ij}-\tfrac12Rg_{ij}
$$

olarak tanımlanır. Levi-Civita bağlantısı için daraltılmış Bianchi özdeşliği $\nabla^iG_{ij}=0$'dır. Bu, Einstein denklemlerinde enerji-momentumun kovaryant korunmasıyla ilişkilidir [1, 2].

Riemann tensörünün Levi-Civita bağlantısında antisimetri, çift değiştirme simetrisi ve cebirsel Bianchi özdeşliği vardır; diferansiyel Bianchi özdeşliği $\nabla_{[m}R^k{}_{|l|ij]}=0$ biçimindedir. Bu bağıntılar keyfî torsiyonlu bağlantılar için aynı biçimde varsayılmamalıdır.

**Kesitsel eğrilik**, bir noktada seçilen iki boyutlu teğet düzleme atanan eğriliktir. Sabit kesitsel eğrilikli $n$ boyutlu bir uzayda $R_{ijkl}=K(g_{ik}g_{jl}-g_{il}g_{jk})$, $R_{ij}=(n-1)Kg_{ij}$ ve $R=n(n-1)K$ olur; bu formülde $R_{ijkl}=g(R(\partial_k,\partial_l)\partial_j,\partial_i)$ sıralaması kullanılır.

Boyut en az dörtse **Weyl tensörü**, Riemann tensörünün izleri çıkarılmış kısmıdır. Ricci tensörünün sıfır olması bütün Riemann eğriliğinin sıfır olması anlamına gelmez. Bir diğer sayı olan **Kretschmann değişmezi** $R_{abcd}R^{abcd}$'dir. Bunlar koordinattan bağımsızdır; fakat Lorentz geometrisinde tek bir değişmezin sıfır olması bütün eğriliğin sıfır olduğunu her zaman göstermez [2].

Hassler ve ortaklarının [2025 ön baskısı](https://arxiv.org/abs/2509.04595), genişletilmiş bir alan kuramında eğrilik ve torsiyon benzeri yapıları araştırıyor. Bu ileri örnekte kullanılan genelleştirilmiş tensörler, standart Riemann eğriliğiyle doğrudan özdeş sayılmamalı.

## Kaynakça

1. David Tong, *General Relativity*, Bölüm 3, eğrilik ve Bianchi özdeşlikleri. [Açık ders notu](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S3.html).
2. Sean M. Carroll, *Lecture Notes on General Relativity*, Bölüm 3. [Açık ders notu](https://arxiv.org/abs/gr-qc/9712019). İşaret ve indis sırası kaynakla karşılaştırılmalıdır.


<a href="/downloads/topic/c-05.md" download="topic-c-05.md">Markdown olarak indir (.md)</a>
