---
title: "Solucan deliği pertürbasyonları"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.10"
prerequisites: []
relatedTopics: ["G.08", "J.05"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.10" data-record-type="lab"></div>

## Araştırma sorusu

Bir solucan deliğine küçük bir dalga gönderirsek ne olur? Önce daha sınırlı bir soru soralım: Geometriyi sabit tutup üzerinde kütlesiz bir **test skaler alanı** yayalım. Bu yaklaşım alanın geometriye geri etkisini ihmal eder; dolayısıyla tüm madde ve metrik pertürbasyonlarının kararlılığını tek başına belirlemez.

Ellis’in 1973’te ele aldığı türden, ultrastatik ve iki asimptotik bölgesi olan örneği [1] $G=c=1$, $a>0$ ve $-\infty<x<\infty$ için

$$
ds^2=-dt^2+dx^2+(x^2+a^2)d\Omega^2
$$

olarak yazalım. $x$ boğazdan geçen uygun radyal koordinat, $a$ boğaz yarıçapıdır. $x=0$ boğazı, $x\to\pm\infty$ iki ayrı uzak bölgeyi gösterir.

## Dalga denklemini ayıralım

Asgari bağlaşmış kütlesiz alan $\Box\Phi=0$ sağlar. $R(x)=\sqrt{x^2+a^2}$ ve küresel harmonikler $\Delta_{S^2}Y_{\ell m}=-\ell(\ell+1)Y_{\ell m}$ ile

$$
\Phi(t,x,\theta,\phi)=\frac{\psi_\ell(t,x)}{R(x)}Y_{\ell m}(\theta,\phi)
$$

ansatzını kullanalım. $\ell=0,1,2,\ldots$ ve $m=-\ell,\ldots,\ell$’dir. $\sqrt{-g}=R^2\sin\theta$ ile dalga operatörüne koyup radyal birinci türevleri sadeleştirince

$$
\left[-\partial_t^2+\partial_x^2-V_\ell(x)\right]\psi_\ell=0,\quad
V_\ell=\frac{\ell(\ell+1)}{x^2+a^2}+\frac{a^2}{(x^2+a^2)^2}.
$$

İkinci terim $R''/R=a^2/(x^2+a^2)^2$’den gelir. Örneğin $\ell=0$ için boğazda $V_0(0)=1/a^2$, uzaklarda $V_0\to0$’dır. $a$ bir uzunluk olduğundan potansiyelin boyutu uzunluğun ters karesidir [2].

![Sıfır açısal momentumlu test skaler alanının boyutsuz potansiyeli.](/illustrations/laboratuvar-potansiyel.svg)

## Sınır koşulları ve neyi gösterdikleri

$\psi=e^{-i\omega t}u(x)$ yazınca $u''+[\omega^2-V_\ell]u=0$ bulunur. Saçılma probleminde bir taraftan gelen dalga ve iki taraftaki yansıyan/iletilen dalgalar seçilir. Quasinormal mod problemi ise $e^{-i\omega t}$ konvansiyonuyla iki uçta dışarı giden koşulları kullanır: $x\to+\infty$ için $u\sim e^{+i\omega x}$, $x\to-\infty$ için $u\sim e^{-i\omega x}$. Bunlar iki tarafın dış yönlerinin ters olmasının sonucudur; karmaşık $\omega$ için koşulların analitik yorumu önemlidir.

Potansiyel $V_\ell\ge0$’dır. Uygun sonlu enerjili başlangıç verileriyle test alanının korunan enerjisi

$$
E_\psi=\frac12\int_{-\infty}^{\infty}\left[(\partial_t\psi)^2+(\partial_x\psi)^2+V_\ell\psi^2\right]dx
$$

olup sınır akısı sıfırsa zamandan bağımsız ve negatife inmez. Bu gözlem, seçilen test alanı problemine ilişkindir. Solucan deliğini destekleyen alan ile metrik birlikte pertürbe edildiğinde farklı denklemler ve kararsızlıklar ortaya çıkabilir; tüm sistem için kararlılık sonucu çıkarmayalım [3].

**Kontrol:** Potansiyel $x\mapsto-x$ altında değişmez ve iki uçta sıfıra yaklaşır. $\ell=0$ için $R''/R$’yi elle türevleyerek sonuçtaki katsayıyı doğrula; alanın asgari bağlaşımı değiştirilirse potansiyel de değişir.

## Kaynaklar

1. Ellis, H. G. (1973), [Ether flow through a drainhole: a particle model in general relativity](https://doi.org/10.1063/1.1666161).
2. [Transmission of low-energy scalar waves through a traversable wormhole](https://arxiv.org/abs/2010.15023) (2020), test skaler saçılması.
3. González, J. A., Guzmán, F. S. ve Sarbach, O. (2009), [Instability of wormholes supported by a ghost scalar field](https://arxiv.org/abs/0806.0608).

## İlgili ana konu bağlantıları

- [G.08 — Dinamik, dönen ve modifiye kütleçekimde solucan delikleri](/library/g/g-08-dinamik-donen-ve-modifiye-kutlecekimde-solucan-delikleri/)
- [J.05 — Quasinormal modlar ve kara delik spektroskopisi](/library/j/j-05-quasinormal-modlar-ve-kara-delik-spektroskopisi/)


<a href="/downloads/lab/r-10.md" download="lab-r-10.md">Markdown olarak indir (.md)</a>
