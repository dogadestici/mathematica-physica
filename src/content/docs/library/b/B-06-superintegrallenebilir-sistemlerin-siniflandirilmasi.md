---
title: "Süperintegrallenebilir sistemlerin sınıflandırılması"
description: "Süperintegrallenebilir sistemlerde integral mertebesi ve potansiyel sınıfları."
contentType: topic
status: ready
topicId: "B.06"
groupCode: "B"
prerequisites: ["B.04"]
prerequisiteReview: mapped
relatedTopics: ["B.04"]
scope: |
  Fris ve Winternitz çizgisi, Smorodinsky–Winternitz sistemleri, Higgs osilatörü, küresel ve hiperbolik Kepler, TTW sistemi, ikinci/yüksek mertebeli integraller, kuadratik ve polinom simetri cebirleri, potansiyel sınıflandırmaları, Bertrand–Darboux denklemi, Stäckel dönüşümü, coupling constant metamorphosis, kuantum süperintegrallenebilirlik ve dejenerasyon.
outline: ["0. Okuma rehberi", "1. Hikâye", "2. Kalem ve kâğıt", "3. Konunun alandaki yeri", "4. Güncel literatür haritası", "5. Araştırmacının not defteri", "6. Kaynakça ve doğrulama kaydı"]
---

<div data-reading-tools data-record-id="B.06" data-record-type="topic"></div>

## Okuma rehberi

Bir sistemi süperintegrallenebilir olarak tanımak, bütün böyle sistemleri sınıflandırmakla aynı problem değildir. Sınıflandırma için önce konfigürasyon uzayı, Hamiltonyenin biçimi, aranan integrallerin derecesi ve hangi dönüşümlerle iki sistemin eşdeğer sayılacağı belirtilir [1].

Bir problemde beklenmedik sayıda korunan nicelik bulmak sevindiricidir. Ama araştırmacının bir sonraki sorusu daha zordur: Başka hangi sistemler aynı özelliğe sahiptir ve hepsini bulduğumuzu nasıl biliriz? 1960’larda Smorodinsky, Winternitz ve çalışma arkadaşları çoklu ayrılabilir sistemler üzerinde çalışırken bu sınıflandırma sorusu modern biçimini almaya başladı [derleme](https://arxiv.org/abs/1309.2694).

Burada bir katalog oluşturmanın ön koşullarını açık yazmak gerekir. İki boyutlu mu, üç boyutlu mu çalışıyoruz? Potansiyelin hangi türüne izin veriyoruz? Hareket sabitleri momentuma göre en çok kaçıncı dereceden olabilir? Bunlar değiştiğinde sınıflandırılan aile de değişir. Dolayısıyla bir teoremin “bütün sistemleri” dediği yerde, hangi sınıfın bütününü kastettiğini inceleyeceğiz.

## Sınıflandırmanın verileri

Bir kütüphanedeki kitapları düşünelim: Yalnızca “kitap” demek hangi rafta arayacağımızı söylemez. Süperintegrallenebilir sistemlerde de önce hangi uzayda çalıştığımızı ve ne tür korunum yasaları aradığımızı seçmemiz gerekir. Düzlemde bir parçacık ile küre üzerinde hareket eden bir parçacığın mümkün hareketleri farklıdır; dolayısıyla sınıflandırmaları da farklı sorulardır.

Bir korunum yasasının momentumlara nasıl bağlı olduğu özellikle yararlıdır. Momentumun kendisi birinci dereceden, karesi ikinci derecedendir. Bu derece, integrali bulmak için hangi bilinmeyen fonksiyonları arayacağımızı belirler.

**Tanım — İntegralin mertebesi.** Momentumlarda polinom olarak yazılan bir ilk integralin mertebesi, polinomun en yüksek momentum derecesidir. Örneğin $L=xp_y-yp_x$ birinci, $L^2$ ikinci mertebedendir. Genel bir doğal Hamiltonyen

$$
H=\frac12g^{ij}(q)p_ip_j+V(q)
$$

olarak yazılır. Burada $g^{ij}$ kinetik yapıyı belirler ve $V$ potansiyeldir. İkinci mertebeden integral arandığında $F=K^{ij}p_ip_j+W(q)$ gibi bir ansatz alınır. $\{F,H\}=0$ koşulunda momentumların farklı dereceleri ayrı ayrı sıfıra eşitlenir. En yüksek derece $K$ için Killing tensörü koşulunu, daha düşük derece ise $W$ ile $V$ arasındaki uyumluluk koşullarını verir [1].

**Tanım — Killing tensörü.** Simetrik $K^{ij}$ tensörü, yalnız kinetik Hamiltonyenin akışı boyunca $K^{ij}p_ip_j$ sabit kalacak şekilde $\nabla_{(i}K_{jk)}=0$ koşulunu sağlıyorsa ikinci mertebeden Killing tensörüdür. Potansiyel eklendiğinde bu koşul tek başına yeterli değildir; $W$ için ek denklem de çözülmelidir.

## Düzlemde örnek: engelli osilatör

Soyut sınıflandırmayı somutlaştıralım. Yatay ve düşey yönlerde birer osilatör alalım. Bu kez her yönde, parçacık eksene yaklaştığında büyüyen birer potansiyel terimi de ekleyelim. $b$ ve $c$ pozitifse bunlar ilgili eksene yaklaşmayı zorlaştıran engeller gibi düşünülebilir. Matematiksel ifadeyi $x,y>0$ bölgesinde yazıyoruz; böylece paydalar sıfır olmaz.

Önce yatay enerjinin niçin korunduğunu, ardından daha az belirgin ikinci integrali inceleyeceğiz.

Pozitif bölgede $x,y>0$ ve kütle $m>0$ için

$$
H=\frac{p_x^2+p_y^2}{2m}+a(x^2+y^2)+\frac{b}{x^2}+\frac{c}{y^2}
$$

alalım. $H_x=p_x^2/(2m)+ax^2+b/x^2$ korunur; çünkü $H=H_x+H_y$ ayrılır ve $\{H_x,H_y\}=0$. Bu ayrışma yalnız bir gösterim kolaylığı değildir. $H_x$ yalnızca $x,p_x$ değişkenlerini, $H_y$ ise yalnızca $y,p_y$ değişkenlerini içerir. Dolayısıyla aralarındaki Poisson parantezi sıfırdır ve yatay enerji düşey hareketten etkilenmez. Fakat bu iki enerji, iki serbestlik derecesi için yalnızca Liouville integrallenebilirliğini verir. Süperintegrallenebilirlik için yeni, bağımsız bir bilgi arıyoruz.

İkinci bağımsız integral

$$
F=L^2+2m\left(b\frac{y^2}{x^2}+c\frac{x^2}{y^2}\right),\qquad L=xp_y-yp_x
$$

olur. Doğrudan türev alınca $\dot L=2by/x^3-2cx/y^3$; $F$'nin potansiyel kısmının türevi $2L\dot L$ terimini iptal eder. Böylece $\dot F=0$. $H,H_x,F$ genel noktalarda bağımsızdır; bu Smorodinsky–Winternitz ailesinin bir örneğidir [1]. Eksenlerde potansiyel tekil olabildiğinden tanım bölgesi önemlidir.

Bu iptali bir adım daha açalım. Hamilton denklemlerinden $\dot x=p_x/m$, $\dot y=p_y/m$ ve

$$
\dot p_x=-2ax+\frac{2b}{x^3},\qquad
\dot p_y=-2ay+\frac{2c}{y^3}
$$

elde edilir. $L=xp_y-yp_x$ türevlendiğinde hız terimleri birbirini götürür, merkezî $a(x^2+y^2)$ kuvvetinin torku sıfır olur ve geriye yukarıdaki $\dot L$ kalır. Şimdi $W=2m(by^2/x^2+cx^2/y^2)$ yazalım. $x\dot y-y\dot x=L/m$ kullanılarak

$$
\dot W=-2L\left(\frac{2by}{x^3}-\frac{2cx}{y^3}\right)=-2L\dot L
$$

bulunur. Böylece $\dot F=2L\dot L+\dot W=0$ olur. Burada korunan şey tek başına $L$ değil, $L^2$ ile engel terimlerinin toplamıdır; $b=c=0$ özel durumunda $L$ de korunur.

## Yöntemler ve farklı aileler

Düzlemde ikinci dereceli integral koşullarının $W$ için uyumluluğu, potansiyelin sağlaması gereken Bertrand–Darboux türü diferansiyel denklemlere götürür. Çözüm kümesi seçilen metrik ve eşdeğerlik grubuna bağlıdır; bir düzlem sınıflandırması kendiliğinden eğri uzaydaki tüm sistemleri sınıflandırmaz [1]. Küre üzerindeki Higgs osilatörü ve eğri uzaydaki Kepler benzerleri, kinetik geometrinin sınıflandırmaya nasıl girdiğini gösterir.

**Tanım — Stäckel dönüşümü.** Uygun bir potansiyel bileşenini kullanarak Hamiltonyen ailesi ile enerji ve bağlaşım parametrelerini birbirine bağlayan dönüşümdür. Bu yöntem bazı süperintegrallenebilir aileleri ilişkilendirir; terslenebilirlik ve potansiyelin sıfır olmadığı bölge ayrıca belirtilmelidir [1]. TTW gibi sistemler, rasyonel parametre değerlerinde yüksek mertebeli ek integrallerin ortaya çıkabildiğini gösterir [2].

Kuantum durumda integralin yerini diferansiyel operatör, Poisson parantezinin yerini komütatör alır. Klasik formülün doğrudan operatöre dönüştürülmesinde sıralama ve eğrilik düzeltmeleri gerekebilir. Korunum operatörü bulmak ile spektrumun dejenerasyonunu sınır koşullarıyla hesaplamak ayrı adımlardır.

Bu koşulların neden önemli olduğunu Šnobl’un [2024 ön baskısı](https://arxiv.org/abs/2408.04457) gösteriyor: ele alınan üç boyutlu sistem, kuadratik korunumlar taşımasına rağmen hiçbir ortogonal koordinat sisteminde beklenen türde ayrılmıyor. Sonuç, bütün sınıflandırmaların yanlışlığı değil, varsayımların açıkça yazılması gerektiğidir.

## Kaynakça

1. W. Miller Jr., S. Post ve P. Winternitz, “Classical and quantum superintegrability with applications,” *Journal of Physics A* 46 (2013), 423001. [Açık makale](https://arxiv.org/abs/1309.2694).
2. E. G. Kalnins, W. Miller Jr. ve G. S. Pogosyan, “Superintegrability and higher order constants for classical and quantum systems,” *Journal of Physics A* 43 (2010), 265205. [Açık makale](https://arxiv.org/abs/0912.2278).


<a href="/downloads/topic/b-06.md" download="topic-b-06.md">Markdown olarak indir (.md)</a>
