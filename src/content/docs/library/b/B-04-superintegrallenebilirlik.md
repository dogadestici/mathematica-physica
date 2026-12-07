---
title: "Süperintegrallenebilirlik"
description: "Ek korunum yasaları ve yörünge geometrisi."
contentType: topic
status: ready
topicId: "B.04"
groupCode: "B"
prerequisites: ["B.02"]
prerequisiteReview: mapped
relatedTopics: ["B.02"]
scope: |
  Liouville integrallenebilirliğinden ek ilk integrallere geçiş, minimal ve maksimal süperintegrallenebilirlik, bağımsızlık ile involüsyon ayrımı, düzenli ve durağan olmayan bölgede 2n−1 üst sınırının gerekçesi, kapalı/bağlı yörüngelerle ilişki ve gerekli varsayımlar, simetri cebirleri, ikinci ve yüksek mertebeli integraller, klasik ve kuantum süperintegrallenebilirlik, eğri uzaylar, sınıflandırma problemleri. Ek integrallerin tamamının karşılıklı involüsyonda olması gerekmez. İleri kaynak Miller–Post–Winternitz.
outline: ["0. Okuma rehberi", "1. Hikâye", "2. Kalem ve kâğıt", "3. Konunun alandaki yeri", "4. Güncel literatür haritası", "5. Araştırmacının not defteri", "6. Kaynakça ve doğrulama kaydı"]
---

<div data-reading-tools data-record-id="B.04" data-record-type="topic"></div>

## Okuma rehberi

Liouville integrallenebilirliği $n$ serbestlik derecesi için $n$ bağımsız ve involüsyonda ilk integral ister. Bazı sistemlerde bunlardan daha fazla bağımsız korunum niceliği vardır. Bu bölümde ek niceliklerin yörüngeyi nasıl kısıtladığını inceliyoruz [1].

İki cisimli Kepler probleminde enerji ve açısal momentumdan başka, yörüngenin yönüyle ilişkili bir korunan vektör daha vardır. Bu “fazladan” bilgi tesadüfi bir süs mü, yoksa belirli sistemleri daha güçlü biçimde kısıtlayan genel bir olgunun örneği mi? Araştırmacılar 20. yüzyılda birden fazla koordinat sisteminde ayrılabilen sistemler ve onların korunan nicelikleri üzerinde çalışırken bu soru belirginleşti.

Smorodinsky, Winternitz ve çalışma arkadaşlarının 1960’lardaki araştırmaları modern süperintegrallenebilirlik incelemelerinin önemli basamaklarındandır [derleme](https://arxiv.org/abs/1309.2694). Bir sistemi integrallenebilir yapan sayıda sabit bulduktan sonra daha fazla bağımsız sabit bulunması, ortak seviye kümesini daha da daraltır. Bu cümleyi her yörüngenin her koşulda aynı davranacağı şeklinde genelleştirmeden, birazdan boyut sayımıyla açıklayacağız.

## Tanım ve boyut sınırı

Bir harita üzerinde nerede olduğumuzu bulmaya çalıştığımızı düşünelim. Yalnızca “deniz seviyesinden yüksekliğin 100 metre” olduğunu bilirsek birçok noktada olabiliriz. Bir de başka bir bağımsız bilgi verirsek olasılıklar azalır. Korunan nicelikler de hareketin gidebileceği faz uzayı noktalarını benzer biçimde sınırlar.

Önce “bağımsız” sözcüğüne dikkat edelim. Enerji $E$ korunuyorsa $2E$ de korunur; ama ikincisi yeni bir bilgi vermez. İşe yarayan ek integral, diğerlerinden yerel olarak çıkarılamayan ayrı bir bilgi taşımalıdır. Bu yüzden bağımsızlığı sayarken yalnız formüllerin farklı görünmesine bakamayız.

**Tanım — Süperintegrallenebilir sistem.** $2n$ boyutlu simplektik faz uzayındaki bir Liouville integrallenebilir sistem, Hamiltonyen dâhil $n$'den fazla fonksiyonel bağımsız ilk integrale sahipse süperintegrallenebilirdir. Ek integrallerin tamamının birbirleriyle Poisson parantezi sıfır olmak zorunda değildir. $2n-1$ bağımsız ilk integral varsa sistem **maksimal süperintegrallenebilir** denir [1].

Neden $2n-1$? Önce iki boyutlu bir haritada yürüdüğümüzü düşünelim. Tek bir bağımsız koşul bizi bir eğriye indirebilir; ikinci bağımsız koşul genellikle bir nokta seçer. Ama hareket sürüyorsa durumun değişebileceği en az bir yön kalmalıdır. Bu nedenle hareket eden bir yörüngeyi, bağımsız koşullarla sıfır boyutlu bir noktaya sıkıştıramayız. Aynı fikir $2n$ boyutlu faz uzayında da geçerlidir.

Bu üst sınır durağan olmayan düzenli noktalarda görülür. Her ilk integral $F$ için $dF(X_H)=0$; dolayısıyla bağımsız diferansiyellerin ortak çekirdeğinde sıfırdan farklı $X_H$ bulunur. $2n$ boyutlu teğet uzayda en fazla $2n-1$ bağımsız diferansiyel olabilir. Denge noktalarında $X_H=0$ olduğundan bu yerel gerekçe doğrudan uygulanmaz.

Ortak düzenli seviye boyutu $2n-k$'dır. Maksimal durumda bir boyut kalır: hareket, bu seviyenin bağlı bileşeninde bir eğri izler. Düzenli bileşen ayrıca kompakt ve akış üzerinde durağan noktasız ise çemberdir ve hareket periyodiktir. Kompaktlık veya düzgünlük olmadan bütün yörüngelerin kapalı olduğu sonucuna varılamaz [1].

## Örnek: iki boyutlu izotropik osilatör

Bir parçacık hem sağa sola hem yukarı aşağı salınabilsin. İki yöndeki yayların doğal frekansları eşitse harekete izotropik osilatör diyoruz. Bu eşitlik önemlidir: sistem bir ekseni diğerine tercih etmez ve düzlemde döndürüldüğünde aynı görünür. Bunun sonucu olarak enerjiye ek bir korunum niceliği bulabiliriz.

Aşağıdaki $H$ toplam enerji, $H_x$ yalnız yatay hareketin enerjisi, $L$ ise düzleme dik eksene göre açısal momentumdur. İki koordinat ve iki momentumla çalıştığımızdan faz uzayı dört boyutludur.

$m,\omega>0$ için

$$
H=\frac{p_x^2+p_y^2}{2m}+\frac{m\omega^2}{2}(x^2+y^2),\qquad
H_x=\frac{p_x^2}{2m}+\frac{m\omega^2x^2}{2},\qquad L=xp_y-yp_x.
$$

$H_x$ korunur; dönme simetrisinden $L$ de korunur. $H,H_x,L$ genel noktalarda bağımsız üç integraldir; $n=2$ olduğundan sistem maksimaldir. Bağımsızlık her noktada geçerli değildir: örneğin orijinde diferansiyeller sıfırlanır. $H_x$ ve $L$ genel olarak involüsyonda değildir; örneğin $\{H_x,L\}=-m\omega^2xy-p_xp_y/m$. Bu, ek integralin Liouville ailesiyle komüt etmesi gerekmediğini gösterir.

Korunumu doğrudan da görebiliriz. Hamilton denklemleri $\dot x=p_x/m$, $\dot p_x=-m\omega^2x$ ve $y$ için benzer denklemlerdir. Bunları $L=xp_y-yp_x$'in türevine yerleştirdiğimizde

$$
\dot L=\frac{p_xp_y}{m}-m\omega^2xy-\frac{p_yp_x}{m}+m\omega^2yx=0
$$

çıkar. Buna karşılık $\{H_x,L\}$ yukarıdaki ifadeden görüldüğü gibi genellikle sıfır değildir. Yani iki nicelik aynı Hamiltonyen hareket boyunca ayrı ayrı korunabilir; bu, birbirleriyle Poisson parantezlerinin sıfır olmasını gerektirmez. Liouville ailesini örneğin $H_x,H_y$ olarak seçeriz; $L$ fazladan bilgiyi verir.

## Klasikten kuantuma

Klasikte ilk integraller Poisson paranteziyle, kuantumda simetri operatörleri Hamiltonyenle komütatörleri üzerinden incelenir. Kuantum simetrileri enerji seviyelerindeki dejenerasyonu açıklamaya yardım edebilir; operatör sıralaması, tanım alanı ve sınır koşulları ayrıca belirlenmelidir. İntegraller momentumlarda ikinci veya daha yüksek dereceli olabilir; bunların cebiri sıklıkla polinom bağıntılarla kapanır [1].

Escobar-Ruiz, Azuaje ve Gordiano [2025 ön baskılarında](https://arxiv.org/abs/2506.17519), iki boyutlu örneklerde üç bağımsız integralin Poisson cebirini inceliyor. Bu, fazladan bir integralin yalnızca daha fazla sayıda denklem değil, yeni bir cebirsel yapı da getirebildiğini gösterir.

## Kaynakça

1. W. Miller Jr., S. Post ve P. Winternitz, “Classical and quantum superintegrability with applications,” *Journal of Physics A* 46 (2013), 423001. [Açık makale](https://arxiv.org/abs/1309.2694), [DOI](https://doi.org/10.1088/1751-8113/46/42/423001).


<a href="/downloads/topic/b-04.md" download="topic-b-04.md">Markdown olarak indir (.md)</a>
