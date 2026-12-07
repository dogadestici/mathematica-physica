---
title: "(Anti-)de Sitter, NUT ve yüksek boyutlu geometriler"
description: "Kavramlar, türetimler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "E.07"
groupCode: "E"
prerequisites: ["D.03", "C.09"]
prerequisiteReview: mapped
relatedTopics: ["C.09", "D.03", "F.07"]
scope: |
  Kozmolojik sabit, sabit eğrilik, Minkowski/dS/AdS, AdS sınırı, Schwarzschild–(A)dS, Kerr–(A)dS, Taub–NUT, NUT parametresi ve gravitomanyetik analoji, Misner string, global nedensellik sorunları, Tangherlini ve Myers–Perry, yüksek boyutlu kara delikler, Kerr–NUT–(A)dS genel yapısı. Principal tensor temelli ayrıntılar F.07'de.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.07" data-record-type="topic"></div>

## Okuma rehberi

Şimdiye kadar çoğu kez çok uzakta geometrinin yaklaşık düz olduğunu düşündük. Ama Einstein denklemlerine bir kozmolojik sabit eklenirse boş uzay bile farklı bir eğriliğe sahip olabilir. Üstelik dört uzayzaman boyutu ve küresel dönmeme varsayımları da tek olasılık değildir. Bu bölümde dört fikri birbirinden ayıracağız: kozmolojik sabit, sınırın nedensel yapısı, NUT parametresi ve boyut sayısı [1, 2].

$G=c=1$, imza $(-,+,+,+)$ ve aşağıdaki yerlerde dört boyut kullanıyoruz; farklı boyuta geçtiğimizde bunu açıkça söyleyeceğiz.

Bir çözüme yeni bir parametre eklemek bazen yalnızca daha uzun bir formül üretmez; uzayzamanın küresel yapısını değiştirebilir. NUT geometrisinde görülen ek parametre, dönme veya elektrik yüküyle karıştırılmaması gereken böyle bir örnektir. Charles Misner’ın [1963 çalışması](https://doi.org/10.1063/1.1724310) bu geometrinin küresel yorumunu incelemede önemli bir adım oldu.

Başka bir kapı da boyut sayısını değiştirmekle açılır. Daha yüksek boyutlarda dönme düzlemleri ve ufuk geometrileri dört boyuttakinden farklı davranabilir [yüksek boyutlu kara delik derlemesi](https://arxiv.org/abs/0801.3471). Kozmolojik sabit de asimptotik yapıyı değiştirir. Bu farklı genellemeleri tek bir “daha genel Kerr” başlığı altında eşitlemeden, her birinin hangi fiziksel ve geometrik varsayımları değiştirdiğine bakacağız.

## Boş uzay neden eğri olabilir?

Madde yokken ve $\Lambda$ kozmolojik sabiti varken Einstein denklemi

$$
R_{\mu\nu}-\tfrac12R g_{\mu\nu}+\Lambda g_{\mu\nu}=0
$$

olur. Dört boyutta iki tarafı $g^{\mu\nu}$ ile büzerek $R-2R+4\Lambda=0$, yani $R=4\Lambda$ buluruz. Bunu yerine koyunca $R_{\mu\nu}=\Lambda g_{\mu\nu}$ çıkar. Burada dikkat: Bu eşitlik bütün vakum çözümlerinin **sabit eğrilikli** olduğu anlamına gelmez; kara delik gibi Weyl eğriliği taşıyan çözümler de vardır.

Özel olarak maksimal simetrili çözümlerde eğrilik her noktada aynı türdendir: $\Lambda=0$ için Minkowski, $\Lambda>0$ için de Sitter (dS), $\Lambda<0$ için anti-de Sitter (AdS) elde edilir. Dört boyutta pozitif uzunluk $\ell$ ile $\Lambda=+3/\ell^2$ veya $\Lambda=-3/\ell^2$ yazılır [1].

## Sınırı görmek: dS ve AdS

Küresel simetrik bir gösterimde $d\Omega^2=d\theta^2+\sin^2\theta\,d\varphi^2$ ile

$$
ds^2=-f(r)dt^2+\frac{dr^2}{f(r)}+r^2d\Omega^2,\qquad
f(r)=1-\frac{2M}{r}-\frac{\Lambda r^2}{3}.
$$

Bu Schwarzschild–(anti-)de Sitter ailesidir. $M=0$ ile uygun statik koordinat bölgesinde saf dS veya AdS'ye döneriz. $\Lambda>0$ iken $f$'nin pozitif kökleri uygun parametrelerde bir kara delik ve bir kozmolojik ufka karşılık gelebilir; köklerin sayısı parametrelere bağlıdır. $\Lambda<0$ ve $M=0$ için $f=1+r^2/\ell^2$ pozitiftir.

AdS'de uzaysal sonsuzluğa yaklaşan ışığın nedensel yapısı Minkowski'dekinden farklıdır: konformal sınır zamansıdır. Bu nedenle sınır koşullarını belirtmeden dalgaların başlangıç verilerinden nasıl evrileceğini tam olarak söylemek genellikle mümkün olmaz. dS'nin küresel konformal sınırları ise uzaysıdır. Bunlar metrikte görünen bir koordinat katsayısına değil, uygun konformal tamamlamanın nedensel yapısına ilişkin ifadelerdir [1].

![Minkowski, de Sitter ve anti-de Sitter sınırlarının nedensel türlerini karşılaştıran şema.](/illustrations/kozmolojik-sinirlar.svg)

Şema sınırların nedensel türlerini karşılaştırır; tam Penrose diyagramı veya her koordinat yamasının resmi değildir. AdS için zamanın periyodik olduğu özgün hiperboloidi değil, kapalı zamansı eğrilerden kaçınmak üzere yaygın kullanılan evrensel örtüyü düşünüyoruz.

## NUT parametresi bize ne ekler?

Taub–NUT ailesi $M$'ye ek bir $n$ parametresi içerir. Basit bir yerel biçimde

$$
ds^2=-F(r)(dt+2n\cos\theta\,d\varphi)^2+\frac{dr^2}{F(r)}+(r^2+n^2)d\Omega^2,
\quad F(r)=\frac{r^2-2Mr-n^2}{r^2+n^2}.
$$

Burada $\Lambda=0$ ve gösterilen işaret seçimi kullanılmıştır. $n=0$ ile Schwarzschild biçimine dönülür. $dt\,d\varphi$ karışımı bazı yönlerden manyetik tek kutup potansiyelini andırdığı için NUT parametresi sıkça **gravitomanyetik** benzetmesiyle anlatılır; bu, onun sıradan elektromanyetik manyetik yük olduğu anlamına gelmez.

$\varphi$ açısı kutuplarda iyi tanımlanmadığından potansiyeldeki eksen sorununu farklı koordinat yamalarıyla incelemek gerekir. **Misner dizisi** denen yapı, bu yerel yamaların küresel birleştirilmesiyle ilgilidir. Zamanın belirli biçimde periyodikleştirilmesi bazı koordinat dizisi sorunlarını giderirken kapalı zamansı eğriler gibi nedensellik sorunları doğurabilir. Hangi küresel uzayzamanın seçildiğini belirtmeden “sorun yoktur” veya “her NUT çözümü aynı nedenselliğe sahiptir” denemez [2].

## Boyutu değiştirelim

Dört boyutlu Schwarzschild'in $D\ge4$ uzayzaman boyutundaki dönmeyen genellemesi Schwarzschild–Tangherlini çözümüdür:

$$
ds^2=-\left[1-\left(\frac{r_0}{r}\right)^{D-3}\right]dt^2+
\frac{dr^2}{1-(r_0/r)^{D-3}}+r^2d\Omega_{D-2}^2.
$$

$d\Omega_{D-2}^2$, $(D-2)$ boyutlu birim kürenin metriğidir; $r_0>0$ ufuk yarıçapını belirleyen parametredir. $D=4$ ve $r_0=2M$ koyunca bildiğimiz $1-2M/r$ fonksiyonu çıkar. $D=5$ için $1-(r_0/r)^2$ elde edilir: boyut değişince radyal düşüşün kuvveti de değişir. Fiziksel kütle ile $r_0$ arasındaki katsayı boyuta ve kürenin alanına bağlıdır [3].

Dönen yüksek boyutlu vakum çözümlerinin önemli ailesi Myers–Perry'dir. Üçten fazla uzay boyutunda birbirinden bağımsız dönme düzlemleri olabildiği için birden fazla açısal momentum parametresi bulunabilir; dört boyuttaki tek $a$ parametresini olduğu gibi taşımak yeterli değildir [3]. Kerr–NUT–(A)dS ailesi dönme, kozmolojik sabit ve belirli NUT parametrelerini daha genel bir çerçevede birleştirir. Uygun varsayımlar altında asal konformal Killing–Yano tensörü, geodeziklerin ayrılabilirliğini açıklayan gizli simetriler üretir; ilgili yapının ayrıntılarını [gizli simetriler bölümünde](/library/f/f-07-kerrnut-a-ds-geometrileri-ve-geometrik-integrallenebilirlik/) ayrıca incelemek gerekir [4].

Gray ve Kubizňák’ın [2024 çalışması](https://arxiv.org/abs/2401.03553), Kerr–NUT–AdS geometrilerinde alan pertürbasyonları için simetri operatörlerini inceliyor. Bu, aşağıdaki geometrileri bir dalga problemi bağlamında ele alan araştırma örneğidir.

## Kaynakça

1. David Tong, [*General Relativity*, §§4 ve 6](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S6.html): kozmolojik sabit ve kara delik çözümleri.
2. Charles W. Misner, [“The Flatter Regions of Newman, Unti, and Tamburino's Generalized Schwarzschild Space”](https://doi.org/10.1063/1.1724310), *Journal of Mathematical Physics* 4 (1963), 924–938.
3. Roberto Emparan ve Harvey S. Reall, [“Black Holes in Higher Dimensions”](https://arxiv.org/abs/0801.3471): Tangherlini ve Myers–Perry çözümleri.
4. Pavel Krtouš, Valeri P. Frolov ve David Kubizňák, [“Hidden Symmetries of Higher Dimensional Black Holes and Uniqueness of the Kerr–NUT–(A)dS spacetime”](https://arxiv.org/abs/0804.4705).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [C.09 — Lorentz geometrisi ve nedensellik](/library/c/c-09-lorentz-geometrisi-ve-nedensellik/)
### İlgili konular
- [F.07 — Kerr–NUT–(A)dS geometrileri ve geometrik integrallenebilirlik](/library/f/f-07-kerrnut-a-ds-geometrileri-ve-geometrik-integrallenebilirlik/)

<a href="/downloads/topic/e-07.md" download="topic-e-07.md">Markdown olarak indir (.md)</a>
