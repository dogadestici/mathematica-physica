---
title: "Penrose diyagramları ve konformal sıkıştırma"
description: "Penrose diyagramları ve konformal sıkıştırma"
contentType: topic
status: ready
topicId: "Z.01"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Penrose diyagramları ve konformal sıkıştırma konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.01" data-record-type="topic"></div>

## Sonsuzu bir sayfaya sığdırmak

Bir ışık ışını sonsuza kadar yol alırsa nereye gider? Soru biraz tuhaf görünebilir: Sonsuzluk, gidebileceğimiz sıradan bir nokta değildir. Fakat uzayzamanın bütününü anlamak için ışığın, maddenin ve gözlemcilerin uzak gelecekte nasıl davrandığını bilmek isteriz. Roger Penrose 1963 tarihli çalışmasında bu soruyu ışınımı ve yalıtılmış sistemleri anlamak için geometrik bir biçimde sordu: Sonsuzda olanları, ışık konilerini koruyarak sonlu bir sınırda temsil edebilir miyiz? [1]

Bu fikir, daha önce Minkowski diyagramlarında gördüğümüz ışık konilerini bütün uzayzamana yaymamıza yarar. Ancak bir diyagram, uzaklıkları doğru ölçen bir harita değildir. İki noktanın birbirine sinyal gönderip gönderemediğini okumak için yapılmıştır.

## Konformal dönüşüm neyi korur?

Bir $g_{ab}$ metriğini pozitif bir $\Omega^2$ fonksiyonuyla çarpıp $\widetilde g_{ab}=\Omega^2g_{ab}$ elde edelim. Buna **konformal ölçekleme** denir. $k^a$ bir ışık yönündeyse $g_{ab}k^ak^b=0$ olduğundan, $\widetilde g_{ab}k^ak^b=0$ da olur. Demek ki ışık konileri değişmez. Zamansı ve uzaysı yönlerin işareti de $\Omega>0$ olan iç bölgede korunur. Buna karşılık uzunluklar ve öz zamanlar genellikle değişir.

Konformal sıkıştırmada $\Omega$, fiziksel bölgenin içinde pozitiftir; uygun bir sınırda sıfıra gider. Bu sınır fiziksel uzayzamana eklenen geometrik bir sınırdır; orada duran bir duvar olduğunu düşünmemeliyiz [1, 2].

## Düz uzayzamanda hesabı adım adım yapalım

Işık hızını $c=1$ seçelim. Küresel simetriyi göstermek için açısal koordinatları şimdilik bastırırsak radyal kesitte

$$
ds^2=-dt^2+dr^2,\qquad r\geq 0.
$$

Işınsal koordinatlar $u=t-r$ ve $v=t+r$ olsun. Buradan $ds^2=-du\,dv$ çıkar. $u$ ve $v$ bütün gerçek değerleri alabilecekken

$$
U=\arctan u,\qquad V=\arctan v
$$

seçimi onları $(-\pi/2,\pi/2)$ aralığına taşır. $du=\sec^2U\,dU$ ve $dv=\sec^2V\,dV$ olduğundan

$$
ds^2=-\frac{dU\,dV}{\cos^2U\cos^2V}.
$$

İçeride pozitif olan $\Omega=2\cos U\cos V$ ile çarpalım. $T=U+V$ ve $R=V-U$ dersek $dU\,dV=(dT^2-dR^2)/4$ ve

$$
d\widetilde s^2=-dT^2+dR^2.
$$

Dolayısıyla radyal ışık doğruları $dT=\pm dR$ biçiminde, yani diyagramda 45 dereceyle çizilir. $r\geq0$ koşulu $R\geq0$ demektir. Aşağıdaki elmasın **sağ yarısı** dört boyutlu Minkowski uzayzamanının radyal diyagramıdır; sol yarı bir boyutlu uzayın negatif yönünü gösteren yardımcı yansımadır.

![Minkowski uzayzamanının konformal diyagramı](/diagrams/penrose-minkowski.svg)

Üst eğik kenar $\mathscr I^+$, gelecekte ışığın ulaştığı **gelecek ışınsal sonsuzluk**; alt eğik kenar $\mathscr I^-$, geçmiş ışınsal sonsuzluktur. $i^+$ ve $i^-$ sırasıyla gelecekteki ve geçmişteki zamansı sonsuzluğu, $i^0$ uzaysı sonsuzluğu gösterir. $r=0$ doğrusu gerçek bir sınır veya tekillik değildir: küresel koordinatların merkezidir.

## Bir kara delikte ne değişir?

Olay ufku, gelecekteki ışınsal sonsuzluğa sinyal gönderebilen bölgenin sınırıdır. Diyagramı okurken bir olaydan geleceğe yönelen ışık doğrularını izleriz: Hiçbiri $\mathscr I^+$'ya varamıyorsa olay kara delik bölgesindedir. Bu tanım bütün geleceği kullanır; tek bir anda yapılan yerel ölçümle genel olarak belirlenemez. Schwarzschild'in **maksimal uzantısı** ile çöken bir yıldızın diyagramı aynı değildir: İlkindeki ek bölgeleri her fiziksel çöküşte var saymamalıyız [2].

Bir deneme yapın: $r=0$ üzerindeki sonlu bir olaydan sağ yukarı 45 derecelik bir çizgi çıkarın. Çizgi $\mathscr I^+$'ya varır. Bu, düz uzayzamanda merkezden yayılan ışığın uzak gözlemcilere ulaşabileceğini anlatır; çizginin kâğıt üzerindeki uzunluğu geçen fiziksel zaman değildir.

## Bir ışın nerede biter?

Düz uzayzamanın radyal kısmında $u=t-r$, $v=t+r$ olsun ve $U=\arctan u$, $V=\arctan v$ seçelim. Şimdi $r=r_0>0$ konumunda bekleyen bir gözlemciyi izleyelim. $t\to+\infty$ iken hem $u$ hem $v$ artar. Dolayısıyla $(U,V)\to(\pi/2,\pi/2)$ ve yol gelecekteki zamansı sonsuza, $i^+$ noktasına gider. $u=u_0$ olan dışarı giden ışıkta ise yalnızca $v$ artar. Bu kez $U$ sonlu iç değerinde kalır ve $V\to\pi/2$ olur. Uç nokta gelecekteki ışınsal sonsuz $\mathscr I^+$ üzerindedir. Son olarak $t=0$ anında $r\to\infty$ alırsak $(U,V)\to(-\pi/2,\pi/2)$, yani uzaysal sonsuz $i^0$ elde edilir. Bu üç limit aynı geometrik sınır parçasına gitmez.

Penrose'un 1963'teki çalışmasında bu ayrım, ışımanın sonsuzdaki davranışını geometrik bir yüzey üzerinden tanımlamaya yarıyordu [1]. Kruskal'ın 1960 tarihli uzantısı ise Schwarzschild ufkundan düzgün geçişi açıkça gösteriyordu [3]. İlki sonsuzu bir konformal sınıra taşır. İkincisi ufukta düzenli koordinatlar kurar. Schwarzschild diyagramını okurken iki işlemin ne işe yaradığını bilmek, ufku ve ışınsal sonsuzu ayırt etmeyi kolaylaştırır.

## Kaynakça

1. R. Penrose, “Asymptotic Properties of Fields and Space-Times”, *Physical Review Letters* **10**, 66–68 (1963), [doi:10.1103/PhysRevLett.10.66](https://doi.org/10.1103/PhysRevLett.10.66).
2. S. Carroll, *Lecture Notes on General Relativity*, [bölüm 7: Schwarzschild çözümü ve nedensel yapı](https://ned.ipac.caltech.edu/level5/March01/Carroll3/Carroll7.html).
3. Kruskal, [Maximal Extension of Schwarzschild Metric](https://doi.org/10.1103/PhysRev.119.1743) (1960).

<a href="/downloads/topic/z-01.md" download="topic-z-01.md">Markdown olarak indir (.md)</a>
