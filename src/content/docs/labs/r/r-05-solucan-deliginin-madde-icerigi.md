---
title: "Solucan deliğinin madde içeriği"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.05"
prerequisites: []
relatedTopics: ["G.07"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.05" data-record-type="lab"></div>

## Araştırma sorusu

Bir solucan deliği geometrisi çizebiliriz; ama Einstein denklemleri bu geometriyi hangi maddeyle ilişkilendirir? Morris ve Thorne 1988’de geçilebilir bir solucan deliğini, geometrisini ve onu destekleyecek madde koşullarını birlikte ele alan bir model olarak tartıştı [1]. Geometrinin yazılabilmesi, böyle bir cismin doğada var olduğunun gösterilmesi değildir.

$G=c=1$, imza $(-,+,+,+)$ ve Einstein denklemi $G_{\mu\nu}=8\pi T_{\mu\nu}$ seçelim. Statik, küresel simetrik metriği

$$
ds^2=-e^{2\Phi(r)}dt^2+\frac{dr^2}{1-b(r)/r}+r^2d\Omega^2
$$

olarak alalım. $\Phi$ kırmızıya kayma, $b$ şekil fonksiyonudur. Boğaz $r=r_0$’da $b(r_0)=r_0$ ile tanımlanır. $\Phi$’nin sonlu kalması bu statik ansatzda bir ufuk oluşmasını önlemek için kullanılan koşuldur.

![Solucan deliği boğazı ve iki uzak bölgenin şeması.](/illustrations/laboratuvar-solucan.svg)

## Maddeden ne istiyoruz?

Yerel ortonormal gözlemci çerçevesinde $T_{\hat\mu\hat\nu}=\operatorname{diag}(\rho,p_r,p_t,p_t)$ yazalım. $\rho$ enerji yoğunluğu, $p_r$ radyal, $p_t$ teğetsel basınçtır. Einstein denklemleri

$$
8\pi\rho=\frac{b'}{r^2},\qquad
8\pi p_r=-\frac{b}{r^3}+2\left(1-\frac br\right)\frac{\Phi'}r
$$

verir. Özgün kaynakta kullanılan radyal gerilme $\tau=-p_r$’dir; işaretleri karşılaştırırken buna dikkat edelim. Sıfır kırmızıya kayma örneğini seçersek $\Phi=0$ ve

$$
8\pi p_t=\frac{b-rb'}{2r^3}.
$$

## Tam bir örnek

$b(r)=r_0^2/r$ alalım. $r\ge r_0$ için $b/r\le1$, boğazda eşitlik vardır; $b'(r_0)=-1<1$ boğazın açılma koşulunu sağlar. Yerine koyarsak

$$
\rho=-\frac{r_0^2}{8\pi r^4},\quad
p_r=-\frac{r_0^2}{8\pi r^4},\quad
p_t=\frac{r_0^2}{8\pi r^4}.
$$

Işık benzeri enerji koşulu (NEC), her ışık benzeri $k^{\hat\mu}$ için $T_{\hat\mu\hat\nu}k^{\hat\mu}k^{\hat\nu}\ge0$ der. Radyal $k^{\hat\mu}=(1,1,0,0)$ seçilirse $\rho+p_r=-r_0^2/(4\pi r^4)<0$: bu örnekte NEC ihlal edilir. Tek bir uygun ışık benzeri yönün negatif sonuç vermesi ihlali göstermek için yeterlidir.

**Kontrol:** $b/r=r_0^2/r^2\to0$ uzak bölgede; ayrıca $\rho+p_t=0$. Uygun radyal uzaklık $\ell=\pm\sqrt{r^2-r_0^2}$ ile $r^2=\ell^2+r_0^2$ yazıldığında iki asimptotik bölge $\ell\to\pm\infty$ olarak görülür. Bu sonuç seçilmiş statik klasik Einstein modeline aittir; her alternatif kuramdaki madde yorumuna otomatik taşınmaz.

## Kaynaklar

1. Morris, M. S. ve Thorne, K. S. (1988), [Wormholes in spacetime and their use for interstellar travel](https://doi.org/10.1119/1.15620).
2. Lobo, F. S. N. (2007), [Exotic solutions in General Relativity: traversable wormholes and warp drive spacetimes](https://arxiv.org/abs/0710.4474).

## İlgili ana konu bağlantıları

- [G.07 — Solucan delikleri](/library/g/g-07-solucan-delikleri/)


<a href="/downloads/lab/r-05.md" download="lab-r-05.md">Markdown olarak indir (.md)</a>
