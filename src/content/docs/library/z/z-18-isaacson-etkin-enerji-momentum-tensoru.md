---
title: "Isaacson etkin enerji-momentum tensörü"
description: "Isaacson etkin enerji-momentum tensörü"
contentType: topic
status: ready
topicId: "Z.18"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Isaacson etkin enerji-momentum tensörü konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.18" data-record-type="topic"></div>

## Dalganın kendisi de geometriyi etkiler mi?

Kütleçekim dalgası enerji taşıyorsa, genel göreliliğin kendi mantığı gereği bu enerji de uzayzamanın davranışına katkıda bulunmalıdır. Fakat burada tanıdık bir güçlük çıkar: Kütleçekim için her koordinatta aynı biçimde yerelleştirilen sıradan bir enerji yoğunluğu tanımlamak mümkün değildir.

Richard Isaacson 1968'de, dalga boyu arka planın değişim ölçeğinden çok küçük olduğunda bu soruya bir yaklaşım verdi [1]. Hızlı salınan dalganın etkileri birkaç dalga boyu üzerinde ortalanır ve yavaş değişen arka plan için **etkin enerji-momentum tensörü** elde edilir. “Etkin” sözcüğü önemlidir: Sonuç belirli bir ölçek ayrımına ve ortalamaya dayanır.

## Arka plan, küçük dalga ve iki ölçek

Metriği $g_{\mu\nu}=\bar g_{\mu\nu}+h_{\mu\nu}$ biçiminde ayıralım. $h$ küçük genlikli pertürbasyon, $\bar g$ ise yavaş değişen arka plandır. Dalga boyu $\lambda$, arka plan eğrilik ölçeği $L$ olsun; Isaacson rejiminde $\lambda\ll L$ kabul edilir. Ortalama alma aralığı dalga boyundan büyük, arka plan ölçeğinden küçük seçilmelidir.

Einstein tensörünü pertürbasyon mertebelerine göre açarsak şematik olarak

$$
G[g]=G[\bar g]+G^{(1)}[h]+G^{(2)}[h,h]+\cdots.
$$

Vakum denklemlerinde hızlı birinci mertebe dalga denklemi sağlandıktan sonra, ikinci mertebeden ortalama katkı arka plan denkleminde etkin kaynak olarak yorumlanır:

$$
G_{\mu\nu}[\bar g]\simeq\frac{8\pi G}{c^4}t^{\rm GW}_{\mu\nu},\qquad
t^{\rm GW}_{\mu\nu}\sim-\frac{c^4}{8\pi G}\langle G^{(2)}_{\mu\nu}\rangle.
$$

Bu şematik eşitlikte hangi terimlerin ortalamaya dahil edildiği ve mertebe hesabı önemlidir; yerel olarak keyfî bir koordinatta yazılmış kesin bir enerji tensörü değildir [1].

## Düz arka planda TT formülü

Düz veya uygun yerel arka planda enine–izsiz ayardaki dalga için önde gelen sonuç

$$
t^{\rm GW}_{\mu\nu}=\frac{c^4}{32\pi G}\left\langle\partial_\mu h^{\rm TT}_{ij}\,\partial_\nu h^{\rm TT}_{ij}\right\rangle
$$

olarak yazılır. $x^0=ct$ seçilmiştir; $i,j$ uzaysal indisleri toplar. Ayar dönüşümlerine ilişkin değişmezlik, yüksek frekans yaklaşımının ve uygun ortalamanın belirlediği mertebede anlaşılmalıdır.

$z$ yönünde yayılan yalnızca artı kutuplanmalı $h_{xx}=h_0\cos\omega(t-z/c)$, $h_{yy}=-h_{xx}$ dalgasını alalım. Diğer TT bileşenleri sıfırdır. Zaman türevlerinin karesi toplandığında iki eşit katkı gelir ve bir periyot ortalaması $\langle\sin^2\rangle=1/2$ olur. Bu nedenle

$$
\rho_{\rm GW}=t_{00}=\frac{c^2\omega^2h_0^2}{32\pi G},\qquad F=c\rho_{\rm GW}.
$$

Burada $F$ düz arka planda dalganın yayılma yönündeki ortalama enerji akısıdır. İki kutuplanma varsa katkılar uygun biçimde toplanır. $h_0$ boyutsuz olduğundan $\rho_{\rm GW}$ enerji/hacim boyutundadır.

## Nerede kullanmayalım?

Dalga boyu arka plan ölçeğiyle karşılaştırılabilir olduğunda veya tek bir noktadaki enerji yoğunluğuna ortalama almadan anlam yüklediğimizde bu formülü doğrudan kullanamayız. Uzak ışınsal bölgede Bondi enerjisi ve akısı gibi başka küresel/asimptotik tanımlar da vardır; bunlar aynı soruyu farklı varsayımlarla ele alır.

## Zaman ortalamasını elle yapalım

Düz arka planda ve $c=1$ birimlerinde artı kutuplu bir dalga için $h_{xx}=A\cos\omega(t-z)$ ve $h_{yy}=-h_{xx}$ olsun. Zaman türevinin tüm uzaysal indisler üzerinden karesini toplarsak $2A^2\omega^2\sin^2\omega(t-z)$ elde ederiz. Tam periyotlar boyunca ortalama $\langle\sin^2\rangle=1/2$ olduğundan

$$
t_{00}^{\rm GW}=\frac{A^2\omega^2}{32\pi G}
$$

çıkar. Aynı genlikte frekans iki katına çıkarsa bu ortalama dört katına çıkar. Isaacson'ın 1968'deki ilk makalesi kısa dalgaların yayılımını ve geometrik optik limitini kurar. İkinci makale, arka planı etkileyen karesel terimlerin ortalamasını hesaplar [1, 3]. Örnekte açıkça yaptığımız periyot ortalaması, iki ölçeğin ayrılabildiği daha genel hesabın düz uzaydaki karşılığıdır.

## Enerji yoğunluğundan akıya

Düz uzayda $c=1$ ve düzlem dalga $h_{ij}=h_{ij}(t-z)$ için $\partial_z h_{ij}=-\partial_t h_{ij}$ olur. Dolayısıyla imza $(-,+,+,+)$ ile $t_{0z}=-t_{00}$ ve $t^{0z}=t^{00}$ çıkar. İndisi kaldırmadan önceki eksi işareti enerji akısının eksi $z$ yönünde olduğunu göstermez. Birim zamanda ve birim alanda taşınan enerji $+z$ yönündedir. Ortalama tensörü kullanarak yakın vakum bölgesindeki akıyı hesaplarken, gözlemcinin çerçevesini ve ortalama yapılan periyotları belirtmek gerekir. Burnett 1989'da bu ayırımı, kısa dalga ailesinin zayıf limiti üzerinden matematiksel olarak formüle etti [4].

## Kaynakça

1. R. A. Isaacson, [“Gravitational Radiation in the Limit of High Frequency. II”](https://doi.org/10.1103/PhysRev.166.1272), *Physical Review* **166** (1968), 1272–1280.
2. M. Maggiore, *Gravitational Waves*, cilt 1, Oxford University Press (2008).
3. Isaacson, [Gravitational Radiation in the Limit of High Frequency. I. The Linear Approximation and Geometrical Optics](https://doi.org/10.1103/PhysRev.166.1263) (1968).
4. Burnett, [The high-frequency limit in general relativity](https://doi.org/10.1063/1.528594) (1989).

<a href="/downloads/topic/z-18.md" download="topic-z-18.md">Markdown olarak indir (.md)</a>
