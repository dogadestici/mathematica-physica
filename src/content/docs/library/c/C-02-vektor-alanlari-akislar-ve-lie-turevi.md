---
title: "Vektör alanları, akışlar ve Lie türevi"
description: "Vektör alanlarından akışlara, Lie parantezine ve Lie türevine."
contentType: topic
status: ready
topicId: "C.02"
groupCode: "C"
prerequisites: ["C.01"]
prerequisiteReview: mapped
relatedTopics: ["C.01"]
scope: |
  Vektör alanı, integral eğrileri, yerel/global akışlar, bir parametreli dönüşümler, pushforward/pullback, Lie parantezi, komütasyon, Frobenius teoremi ve integrallenebilir dağılımlar, Lie türevinin akış üzerinden tanımı, skaler, vektör, form ve tensörler üzerinde Lie türevi. İzometri ve Killing simetrisine geçiş.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "İleri bağlantılar", "Kaynakça"]
---

<div data-reading-tools data-record-id="C.02" data-record-type="topic"></div>

## Okuma rehberi

Bir hava haritasında her noktaya bir ok çizildiğini düşünelim. Ok rüzgârın o yerdeki yönünü ve hızını göstersin. Okları tek tek değil, birlikte ele aldığımızda bir **vektör alanı** elde ederiz. Bir yaprağın hareketini bulmak için de her anda bulunduğu yerdeki oku izleriz.

Bu resim, bir vektör alanı ile onun oluşturduğu hareket arasındaki ilişkiyi verir. Ardından iki farklı hareketin sırasını değiştirmenin ne anlama geldiğini ve bir geometrik nesnenin hareket boyunca nasıl değiştiğini inceleyeceğiz [1, 2].

Bir diferansiyel denklemde bir çözümü biliyorsak, onu başka bir çözüme dönüştürecek hareketler bulabilir miyiz? 19. yüzyılda Sophus Lie, diferansiyel denklemleri sürekli dönüşüm gruplarıyla inceleyerek bu soruya yöneldi. Bir denklemin simetrisini bilmek, bazen çözümünü kolaylaştırabiliyordu. [Lie’ın çalışmaları ve dönemi](https://mathshistory.st-andrews.ac.uk/Biographies/Lie/).

Bugünkü dilde bir vektör alanı, her noktada küçük bir hareket yönü belirler. Bu yönleri zaman boyunca izlediğimizde bir akış elde ederiz; sonra başka bir alanın bu akış altında nasıl değiştiğini sorabiliriz. Lie türevi bu karşılaştırmanın cevabıdır. Modern tanımı Lie’ın bütün tarihsel gösterimiyle aynı saymadan, dönüşüm fikrinin neden işe yaradığını basit bir örnekle kuracağız.

## Alanlar ve integral eğrileri

**Tanım — Vektör alanı.** $M$ manifoldunun her $p$ noktasına $T_pM$ uzayından düzgün biçimde bir $X_p$ vektörü atayan kurala düzgün vektör alanı denir. Yerel koordinatlarda $X=X^i(x)\partial_i$ yazılır. Bir düzgün fonksiyon üzerindeki etkisi $X(f)=X^i\partial_i f$ yönlü türevidir.

**Tanım — İntegral eğrisi.** $\gamma(t)$ eğrisi her anda $\dot\gamma(t)=X_{\gamma(t)}$ koşulunu sağlıyorsa $X$'in integral eğrisidir. Başka bir deyişle eğrinin hızı, o anda bulunduğu noktadaki oka eşittir. Yeterince düzgün bir alan için verilen başlangıç noktasından en azından kısa bir süre boyunca tek bir integral eğrisi geçer [1].

Bu eğrinin başlangıç noktası $p$ ise, zamanda $t$ kadar ilerleyince ulaşılan noktayı $\Phi_t(p)$ ile gösterelim. Bu aileye $X$'in **akışı** denir. Tanımlı olduğu yerlerde $\Phi_0=\mathrm{id}$ ve $\Phi_{t+s}=\Phi_t\circ\Phi_s$ sağlanır. Her akış her zaman için tanımlı olmayabilir: $\mathbb R$ üzerinde $X=x^2\partial_x$ ve $x(0)=1$ için $x(t)=1/(1-t)$ çözümü $t=1$'de sonsuza gider. Bütün başlangıç noktaları için tüm zamanlarda tanımlı akışa sahip alana **tam** denir.

Daha basit bir akışı açıkça bulalım. Gerçek doğru üzerinde $X=2\partial_x$ alırsak integral eğrisi $\dot x=2$ denklemini çözer. $x(0)=p$ başlangıç koşuluyla $x(t)=p+2t$ olur; dolayısıyla $\Phi_t(p)=p+2t$. Örneğin $p=1$ noktasından önce bir, sonra iki zaman birimi gidersek $\Phi_2(\Phi_1(1))=7$ elde ederiz. Doğrudan üç birim gitmek de $\Phi_3(1)=7$ verir. Bu örnekte bütün zamanlar için çözüm bulunduğundan alan tamdır.

## Bir alanı dönüşümle taşımak

$F:M\to N$ düzgün dönüşümünün diferansiyeli $dF_p:T_pM\to T_{F(p)}N$, $p$'deki teğet vektörü görüntüdeki teğet vektöre taşır; buna **ileri itme** (*pushforward*) denir. Örneğin $F(x)=2x$ ise bir boyuttaki hız vektörünün katsayısı iki katına çıkar.

Bir fonksiyon veya form için ters yöndeki işlem **geri çekme**dir: $g:N\to\mathbb R$ için $F^*g=g\circ F$. Bir $\alpha$ bir-formu için $(F^*\alpha)_p(v)=\alpha_{F(p)}(dF_p v)$. Önce vektörü ileri taşır, sonra görüntüdeki kovektörle eşleştiririz. Genel bir dönüşümde vektör alanının bütün olarak ileri taşınabilmesi için ek koşullar gerekir; difeomorfizmada bu işlem doğrudan tanımlıdır [2].

## İki hareketin sırası: Lie parantezi

Önce $X$ yönünde, sonra $Y$ yönünde ilerlemek; önce $Y$, sonra $X$ yönünde ilerlemekle aynı olmak zorunda değildir. Bu farkın sonsuz küçük karşılığı **Lie parantezidir**:

$$
[X,Y](f)=X(Yf)-Y(Xf),\qquad
[X,Y]^i=X^j\partial_jY^i-Y^j\partial_jX^i.
$$

Örneğin düzlemde $X=\partial_x$ ve $Y=x\partial_y$ olsun. $X$, $x$ yönünde sabit hızla ilerletir; $Y$'nin $y$ yönündeki hızı ise konuma bağlıdır. Doğrudan hesap $[X,Y]=\partial_y$ verir. Önce $x$'i değiştirmek, sonraki $y$ hareketinin hızını değiştirir. Yerel akışların komüt etmesi için parantezin sıfır olması tam olarak ilgili koşuldur [1].

Bu parantezi bir $f(x,y)$ fonksiyonu üzerinde açalım: $X(Yf)=\partial_x(x\partial_yf)=\partial_yf+x\partial_x\partial_yf$, buna karşılık $Y(Xf)=x\partial_y\partial_xf$. Yeterince düzgün $f$ için karışık türevler eşit olduğundan fark yalnız $\partial_yf$'tir. Bu her $f$ için geçerli olduğu için $[X,Y]=\partial_y$ yazarız.

## Lie türevi: akış boyunca değişim

Farklı noktalardaki vektörleri doğrudan çıkarmak zordur: farklı teğet uzaylarına aittirler. Akış bir karşılaştırma yolu sağlar. **Lie türevi**, $X$ akışıyla geometrik nesneyi aynı noktaya geri getirip ilk değişim hızını almaktır.

Skaler $f$ ve vektör alanı $Y$ için

$$
\mathcal L_Xf=X(f),\qquad \mathcal L_XY=[X,Y].
$$

Bir $\alpha$ bir-formunda $({\cal L}_X\alpha)_i=X^j\partial_j\alpha_i+\alpha_j\partial_iX^j$ olur. Diferansiyel formlarda **Cartan formülü** $\mathcal L_X\alpha=d(\iota_X\alpha)+\iota_X(d\alpha)$ şeklindedir. Burada $\iota_X$ formun ilk girdisine $X$ koyar. Genel tensörlerin Lie türevi çarpım ve Leibniz kurallarıyla belirlenir [1, 2].

Bir metrik için $\mathcal L_Xg=0$ ise $X$ bir **Killing vektör alanıdır**: yerel akışı metriği korur ve yerel izometriler üretir. Böylece Lie türevi, geometrik simetriyi denklem olarak ifade eder.

## Dağılımlar ve Frobenius fikri

Her noktada teğet uzayının belirli boyutlu bir altuzayını seçelim; düzgün ve sabit ranklı böyle bir seçime **dağılım** denir. Örneğin düzlemde her noktada yatay yönlerin seçilmesi bir boyutlu dağılımdır. Yatay doğruların teğetleri bu yönlerdir; dolayısıyla dağılım eğrilerle gerçekleştirilebilir.

Frobenius teoremi, düzgün sabit ranklı bir dağılımın yerel olarak böyle altmanifoldların teğet uzaylarından oluşması için, dağılıma teğet her iki düzgün alanın Lie parantezinin yine dağılıma teğet olmasının gerekli ve yeterli olduğunu söyler. Bu koşula **involütiflik** denir [1]. Burada sözü edilen Lie parantezidir; faz uzayı fonksiyonlarının Poisson involüsyonuyla aynı işlem değildir.

Song He ve Yi Li’nin [2024 ön baskısı](https://arxiv.org/abs/2407.11178), belirli gizli simetrilerle uyumlu metrikleri ve geodezikleri inceliyor. Bu, Lie türevinin doğrudan yeni bir uygulaması olarak değil, görünür dönüşüm simetrileriyle daha genel korunumların nasıl ayrıldığını gösteren ileri bir bağlantı olarak okunmalı.

## Kaynakça

1. MIT OpenCourseWare, *Geometry of Manifolds*, özellikle vektör alanları ve [Lie türevi, ders 29](https://ocw.mit.edu/courses/18-965-geometry-of-manifolds-fall-2004/292c457f2098de38b253ff53638c52a5_lecture29.pdf); [tüm ders notları](https://ocw.mit.edu/courses/18-965-geometry-of-manifolds-fall-2004/pages/lecture-notes/).
2. David Tong, *General Relativity*, Bölüm 2. [Açık ders notu](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S2.html).


<a href="/downloads/topic/c-02.md" download="topic-c-02.md">Markdown olarak indir (.md)</a>
