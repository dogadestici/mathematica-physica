---
title: "Kepler'in süperintegrallenebilirliği"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.02"
prerequisites: []
relatedTopics: ["B.04", "B.05"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.02" data-record-type="lab"></div>

## Araştırma sorusu

Gezegenin yörüngesi neden yalnız enerjisi ve açısal momentumuyla değil, elipsin uzaydaki yönüyle de belirlenir? Kepler probleminde bu yönü gösteren ek korunmuş vektör vardır. Newton’un ters kare yasasından başlayan problemde Laplace ve Lenz ile ilişkilendirilen bu nicelik, sonradan gizli simetri tartışmalarının merkezi örneklerinden biri oldu [1, 2].

Parçacık kütlesi $m>0$, çekim katsayısı $k>0$ ve $r=|\mathbf r|>0$ için

$$
H=\frac{\mathbf p^2}{2m}-\frac{k}{r},\qquad
\mathbf L=\mathbf r\times\mathbf p,\qquad
\mathbf A=\mathbf p\times\mathbf L-mk\frac{\mathbf r}{r}.
$$

$\mathbf A$ Laplace–Runge–Lenz vektörüdür. Hareket denklemleri $\dot{\mathbf r}=\mathbf p/m$ ve $\dot{\mathbf p}=-k\mathbf r/r^3$ biçimindedir.

## Önce korunumu görelim

Kuvvet merkeze yöneldiği için $\dot{\mathbf L}=\mathbf r\times\dot{\mathbf p}=0$. Diğer yandan $\dot{\mathbf p}\times\mathbf L=mk\,d(\mathbf r/r)/dt$ olduğundan $\dot{\mathbf A}=0$. Bu eşitlik, üçlü vektör çarpımı açılarak doğrudan sınanabilir. Enerji de Hamiltonyen zamana açıkça bağlı olmadığı için korunur.

$\mathbf A\cdot\mathbf L=0$; yani $\mathbf A$ yörünge düzlemindedir. Skaler çarpım alırsak

$$
\mathbf A\cdot\mathbf r=L^2-mkr.
$$

$\mathbf A$ ile $\mathbf r$ arasındaki açı $\varphi$ olduğunda $e=|\mathbf A|/(mk)$ tanımıyla

$$
r(\varphi)=\frac{L^2/(mk)}{1+e\cos\varphi},\qquad
A^2=m^2k^2+2mHL^2.
$$

İlk denklem $L\ne0$ için konik kesittir. $H<0$ ve $0\le e<1$ bağlı elipslere karşılık gelir; $e=0$ dairesel özel durumdur ve bu durumda yön vektörü sıfırdır.

## Kaç bağımsız integral var?

Üç uzaysal serbestlik derecesi için faz uzayı altı boyutludur. $H$, $L_i$ ve $A_i$ toplam yedi bileşen gibi görünür, fakat yukarıdaki iki özdeşlik bunlara kısıt getirir. Genel ve tekil olmayan bölgelerde beş bağımsız integral vardır: üç serbestlik derecesi için en çok $2n-1=5$. Bu nedenle sistem **maksimal süperintegrallenebilirdir**. $L=0$ gibi özel durumlarda bağımsızlık ayrıca incelenmelidir.

Kanonik Poisson paranteziyle $\{L_i,L_j\}=\epsilon_{ijk}L_k$, $\{L_i,A_j\}=\epsilon_{ijk}A_k$ ve $\{A_i,A_j\}=-2mH\epsilon_{ijk}L_k$ elde edilir. Tüm korunumların birbiriyle parantezinin sıfır olması gerekmez; süperintegrallenebilirliği involüsyondaki bir küme ile karıştırmayalım.

**Kontrol:** $m=k=1$, $\mathbf r=(1,0,0)$, $\mathbf p=(0,1,0)$ için $H=-1/2$, $\mathbf L=(0,0,1)$ ve $\mathbf A=0$: birim yarıçaplı dairesel çözüm beklenir. Burada varsayımlar yalnız Newtoncu, iki cisimli ve ek pertürbasyonsuz model içindir.

## Çembersel olmayan bir başlangıç koşulu

Önceki kontrolde yalnızca başlangıç momentumunu $\mathbf p=(0,1/2,0)$ yapalım. $H=-7/8$, $\mathbf L=(0,0,1/2)$ ve $\mathbf A=(-3/4,0,0)$ buluruz. Dışmerkezlik $e=3/4$ ve yarı odak parametresi $L^2/(mk)=1/4$ olur. $\mathbf r$ ile $\mathbf A$ ilk anda zıt olduğundan $\varphi=\pi$ ve $r=(1/4)/(1-3/4)=1$. Başlangıç noktası elipsin en uzak noktasıdır. En yakın mesafe ise $r_{\min}=(1/4)/(1+3/4)=1/7$ çıkar. Sayısal bir yörünge ürettiğinizde bu iki yarıçapı ve integrallerin kalıntılarını aynı anda kontrol edin. Fradkin'in klasik merkezi potansiyeller üzerine çalışması, Kepler'deki ek değişmezleri daha geniş bir dinamik simetri problemi içinde ele alır [3].

## Kaynaklar

1. Goldstein, H. (1975), [More on the prehistory of the Laplace or Runge–Lenz vector](https://doi.org/10.1119/1.10020).
2. Miller, W., Post, S. ve Winternitz, P. (2013), [Classical and Quantum Superintegrability with Applications](https://arxiv.org/abs/1309.2694).

3. Fradkin, [Existence of the Dynamic Symmetries O₄ and SU₃ for All Classical Central Potential Problems](https://doi.org/10.1143/PTP.37.798) (1967).

## İlgili ana konu bağlantıları

- [B.04 — Süperintegrallenebilirlik](/library/b/b-04-superintegrallenebilirlik/)
- [B.05 — Kepler problemi, Runge–Lenz vektörü ve gizli simetriler](/library/b/b-05-kepler-problemi-rungelenz-vektoru-ve-gizli-simetriler/)


<a href="/downloads/lab/r-02.md" download="lab-r-02.md">Markdown olarak indir (.md)</a>
