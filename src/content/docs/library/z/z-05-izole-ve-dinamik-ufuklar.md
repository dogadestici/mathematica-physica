---
title: "İzole ve dinamik ufuklar"
description: "İzole ve dinamik ufuklar"
contentType: topic
status: ready
topicId: "Z.05"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  İzole ve dinamik ufuklar konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.05" data-record-type="topic"></div>

## Ufkun büyümesini bulunduğu yerde incelemek

Olay ufkunu çizmek için uzayzamanın bütün geleceğini bilmemiz gerekir. Oysa sayısal bir kara delik birleşmesi simülasyonunda henüz geleceğin tamamı elimizde değildir: bilgisayar verileri adım adım üretir. 1990'ların sonundan itibaren geliştirilen **izole ufuk** ve **dinamik ufuk** çerçeveleri, kara deliğin yakınındaki geometriden yararlanarak dengeyi ve büyümeyi tarif etmeye yöneldi [1, 2].

Bu yaklaşımda bir uzaysı kesitteki kapalı iki yüzeyleri düşünürüz. Geleceğe yönelen dış ve iç null normallerin açılımları $\theta_{(\ell)}$ ve $\theta_{(n)}$ olsun. Marjinal dışa tuzaklanmış bir yaprakta $\theta_{(\ell)}=0$, $\theta_{(n)}<0$ seçilir. Böyle yüzeylerin oluşturduğu üç boyutlu tüpün geometrik niteliği, ufkun evrimi hakkında bilgi verir.

## İzole ufuk: yerel denge

Bir **genişlemeyen ufuk**, belirli düzgünlük ve enerji koşulları altında, uygun null üreteçleri boyunca açılımı sıfır olan null bir üç yüzeydir. **İzole ufuk** tanımı buna bağlantı verisinin uygun zamansal değişmezliğini de ekler [1]. Bu, bütün uzayzamanın her yerde durağan olmasını gerektirmez: ufuk yakınında denge varken uzakta başka süreçler bulunabilir.

Böyle bir durumda seçilen yaprakların alanı ufuk boyunca değişmez. Yüzey kütleçekimi gibi nicelikler için null normalin ölçeklenmesi önemlidir; uygun ek koşullar ve normalizasyon belirtilmeden sayısal değer tek başına belirlenmiş sayılmaz.

## Dinamik ufuk: alan değişimi

**Dinamik ufuk**, bu çerçevede, dış null açılımı sıfır ve iç açılımı negatif kapalı yapraklarla kaplanan uzaysı bir üç yüzeydir [2]. Uzaysı oluşu, üzerinde zamanda ilerleme tanımının null bir olay ufkundakinden farklı geometrik anlamı olduğunu hatırlatır. Uygun enerji koşulları altında yaprakların alanı belirli dışa yönelim boyunca artar. Bu artış, uygun tanımlarla madde ve kütleçekimsel akılarla ilişkilendirilebilir; her akıyı Newtoncu yerel enerji yoğunluğu gibi düşünmemeliyiz [2].

## Basit örnek: içeri düşen Vaidya akısı

İleri ışınsal zaman $v$ ve $G=c=1$ ile

$$
ds^2=-\left(1-\frac{2M(v)}r\right)dv^2+2dv\,dr+r^2d\Omega^2.
$$

Bir önceki bölümdeki normallerle dış açılım $\theta_{(\ell)}=[1-2M(v)/r]/r$ olur. Dolayısıyla küresel marjinal yaprakların yarıçapı $r_H(v)=2M(v)$ ve alanı

$$
A(v)=4\pi r_H^2=16\pi M(v)^2,\qquad \frac{dA}{dv}=32\pi M(v)M'(v).
$$

$M>0$ ve $M'>0$ ise bu yaprakların alanı artar. Tüp üzerinde $dr=2M' dv$ koyunca açısal olmayan indüklenmiş çizgi elemanı $ds_H^2=4M'(v)dv^2$ olur; dolayısıyla $M'>0$ iken tüp uzaysı, $M'=0$ iken null'dur. Bu hesap, içeri yönelen pozitif null akının basit küresel modeline özgüdür; her dinamik ufkun $r=2M(v)$ biçiminde olduğu sonucu çıkmaz.

Önemli fark: $r=2M(v)$ genel olarak **olay ufkunun** konumu değildir. Olay ufku, dışa giden null ışınların tüm gelecekteki davranışıyla belirlenir. İzole ve dinamik ufuklar da kendi tanımları ve seçilmiş yapraklanmalarıyla kullanılmalıdır.

## Her denge tüm uzayzamanın dengesi mi?

Ashtekar ve çalışma arkadaşları 2000'de izole ufuk tanımını dönme ve bozulmaya izin verecek şekilde genişletti [3]. Uzakta ışınım bulunurken ufkun kendisi denge koşullarını sağlayabilir. Vaidya örneğinde bunu alanla karşılaştırın. Marjinal kürenin alanı $A(v)=16\pi M(v)^2$ ise $dA/dv=32\pi M\,dM/dv$. İçeri akı kesilip $M$ sabit kaldığında bu alan değişimi sıfırlanır. Burada $v$ ileri zaman koordinatıdır. Dinamik ve izole ufuk ayrımını bütün uzayzamanı tek bir anda durağan saymadan kurabilmemizin nedeni, koşulları ilgili ufuk hiperyüzeyi üzerinde tanımlamamızdır.

## Kaynakça

1. A. Ashtekar ve B. Krishnan, [“Isolated and Dynamical Horizons and Their Applications”](https://doi.org/10.12942/lrr-2004-10), *Living Reviews in Relativity* **7** (2004).
2. A. Ashtekar ve B. Krishnan, [“Dynamical Horizons and Their Properties”](https://doi.org/10.1103/PhysRevD.68.104030), *Physical Review D* **68** (2003).
3. Ashtekar ve arkadaşları, [Generic Isolated Horizons and Their Applications](https://doi.org/10.1103/PhysRevLett.85.3564) (2000).

<a href="/downloads/topic/z-05.md" download="topic-z-05.md">Markdown olarak indir (.md)</a>
