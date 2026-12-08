---
title: "Kütleçekim yüklerinin hesabı"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.09"
prerequisites: []
relatedTopics: ["I.02", "I.04"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.09" data-record-type="lab"></div>

## Araştırma sorusu

Bir uzayzamanın “toplam kütlesi” nasıl hesaplanır? Genel görelilikte kütleçekim enerjisi için keyfî koordinatlarda basit bir yerel yoğunluk seçmek sorunludur; buna karşılık uygun simetri ve sınır koşullarında yüzey integralleri tanımlanabilir. Komar 1959’da Killing simetrilerinden böyle korunum yasaları kurdu [1]. Daha sonra Abbott ve Deser, kozmolojik sabitli arka planlar etrafındaki pertürbasyonlar için yükleri inceledi [2]; Deser ve Tekin bunu belirli yüksek eğrilikli kuramlara genişletti [3].

## Komar kütlesi: Schwarzschild örneği

$G=c=1$, imza $(-,+,+,+)$ ve $M>0$ seçelim. Statik, asimptotik düz Schwarzschild dış bölgesinde $\xi=\partial_t$ vektörünü sonsuzda $\xi^2\to-1$ olacak şekilde normalize ederiz. $S_r$, sabit $t$ ve $r$ küresidir. Uygun yönelimle Komar kütlesi

$$
M_K=-\frac{1}{8\pi}\int_{S_r}\nabla^\mu\xi^\nu\,dS_{\mu\nu}
$$

olarak tanımlansın; burada $dS_{\mu\nu}=(n_\mu u_\nu-n_\nu u_\mu)dA$, $u$ geleceğe yönelmiş birim zaman normali, $n$ dışa yönelmiş birim uzay normalidir. Antisimetrik yüzey elemanı ve katsayı kaynaklara göre farklı tanımlanabildiğinden bunları birlikte belirtmek gerekir.

$f=1-2M/r$ için $u^\mu=f^{-1/2}\delta^\mu_t$, $n^\mu=f^{1/2}\delta^\mu_r$, $dA=r^2\sin\theta\,d\theta d\phi$ ve $\nabla^r\xi^t=f'/2=M/r^2$’dir. Bu konvansiyonda integrand $\nabla^\mu\xi^\nu dS_{\mu\nu}=-f' dA$ olur; dolayısıyla

$$
M_K=\frac{f'}{8\pi}\int_{S_r}dA=\frac{f'r^2}{2}=M.
$$

Sonuç herhangi bir $r>2M$ küresi için aynıdır; aradaki bölge vakumdur. $\xi$’yi sabit bir katsayıyla yeniden ölçeklemek yükü de ölçekler: sonsuzdaki normalizasyon fiziksel karşılaştırma için önemlidir.

## Arka plan seçimi neden önemli?

Abbott–Deser yaklaşımında $g_{\mu\nu}=\bar g_{\mu\nu}+h_{\mu\nu}$ yazılır; $\bar g$ seçilen arka plan, $h$ uygun asimptotik koşulları sağlayan farktır. Yük, arka planın Killing vektörü ve doğrusal düzenlenmiş alan denklemlerinden kurulan yüzey integraliyle tanımlanır. ADT uzantısında kuramın alan denklemleri ve bağlaşım sabitleri de ifadeye girer. Aynı metrik için farklı kuramları veya farklı referans arka planları seçip formülleri doğrudan eşitlemek doğru değildir [2, 3].

Düz arka planlı Einstein kuramında, zamanda öteleme için Abbott–Deser yükü uygun asimptotik koşullarda ADM kütlesine indirgenir. Schwarzschild dış geometrisini $t=\text{const.}$ kesitinde asimptotik Kartezyen koordinatlarla yazınca, $r\to\infty$ için uzaysal metrik farkı $h_{ij}=2M x_i x_j/r^3+O(r^{-2})$ olur. Bu durumda

$$
M_{\rm ADM}=\frac1{16\pi}\lim_{r\to\infty}\int_{S_r}(\partial_jh_{ij}-\partial_i h_{jj})n^i\,dA.
$$

Önde gelen terimlerde $h_{jj}=2M/r$, $\partial_jh_{ij}=2Mx_i/r^3$ ve $\partial_i h_{jj}=-2Mx_i/r^3$; böylece integral $16\pi M$ verir. Yani bu belirli Einstein–düz arka plan örneğinde $M_{\rm AD}=M_{\rm ADM}=M$, Komar sonucuyla uyumludur. Daha genel ADT kuramlarında ek terimleri bu hesaba eklemek gerekir.

**Kontroller:** $M=0$ için düz arka planın Komar kütlesi sıfırdır. Schwarzschild’de $f'=2M/r^2$ ifadesinin yüzey alanıyla çarpılması $r$ bağımsızlığını gösterir. Kozmolojik sabitli örnekte hacim katkıları ve uygun arka plan çıkarımı dikkate alınmadan aynı ara yarıçap sonucunu varsaymayalım. Burada yüksek eğrilikli bir modelin ADT integralini hesaplamadık; o kuramın doğrusal alan denklemleriyle ayrıca çalışmak gerekir.

## Kaynaklar

1. Komar, A. (1959), [Covariant Conservation Laws in General Relativity](https://doi.org/10.1103/PhysRev.113.934).
2. Abbott, L. F. ve Deser, S. (1982), [Stability of Gravity with a Cosmological Constant](https://doi.org/10.1016/0550-3213(82)90049-9).
3. Deser, S. ve Tekin, B. (2003), [Energy in Generic Higher Curvature Gravity Theories](https://arxiv.org/abs/hep-th/0212292).

## İlgili ana konu bağlantıları

- [I.02 — Komar yükleri](/library/i/i-02-komar-yukleri/)
- [I.04 — Abbott–Deser ve Abbott–Deser–Tekin yükleri](/library/i/i-04-abbottdeser-ve-abbottdesertekin-yukleri/)


<a href="/downloads/lab/r-09.md" download="lab-r-09.md">Markdown olarak indir (.md)</a>
