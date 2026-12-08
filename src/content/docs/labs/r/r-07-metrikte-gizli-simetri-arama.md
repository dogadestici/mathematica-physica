---
title: "Metrikte gizli simetri arama"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.07"
prerequisites: []
relatedTopics: ["F.09"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.07" data-record-type="lab"></div>

## Araştırma sorusu

Bir geometride görünür öteleme veya dönme bulunmasa bile geodezik hareket sırasında ikinci dereceden bir büyüklük sabit kalabilir mi? Carter’ın Kerr’deki ayrılma sonucu böyle bir soruya tarihsel olarak güçlü bir örnektir [1]. Burada yöntemi daha kolay doğrulayabileceğimiz iki boyutlu bir metrikte göstereceğiz; basit örnek, Kerr için yeni bir sonuç değildir.

$U(x)>0$, $V(y)>0$ ve $F=U(x)+V(y)$ olsun. Açık bir koordinat bölgesinde

$$
ds^2=F(dx^2+dy^2),\qquad H=\frac{p_x^2+p_y^2}{2F}.
$$

$H$ afin parametreli geodezik Hamiltonyenidir. Bu tür ayrılabilir metrikler için $I=(Vp_x^2-Up_y^2)/F$ adayını inceleyeceğiz.

## Önce ayrılmayı gör

Hamilton–Jacobi denklemine $S=S_x(x)+S_y(y)-E\lambda$ yazalım:

$$
(S_x')^2+(S_y')^2=2E(U+V).
$$

$x$’e bağlı ve $y$’ye bağlı taraflar birbirinden bağımsız olduğundan $(S_x')^2-2EU=C$ ve $(S_y')^2-2EV=-C$ sabittir. $p_x=S_x'$, $p_y=S_y'$ ve $E=H$ yazarsak

$$
C=p_x^2-2UH=\frac{Vp_x^2-Up_y^2}{F}=I.
$$

Bu, ayrılma ansatzı altındaki çözümden adayı verir. Şimdi korunumu doğrudan ve daha genel biçimde sınayalım.

## Poisson paranteziyle bağımsız kontrol

$\{A,B\}=\partial_xA\partial_{p_x}B+\partial_yA\partial_{p_y}B-\partial_{p_x}A\partial_xB-\partial_{p_y}A\partial_yB$ olsun. $I=p_x^2-2UH$ kullanırsak

$$
\{I,H\}=\{p_x^2,H\}-2\{U,H\}H=2p_x\frac{U'H}{F}-2\frac{U'p_x}{F}H=0.
$$

Burada $\partial_xH=-U'H/F$ kullanıldı. Dolayısıyla $I=K^{ij}p_ip_j$ bir ikinci dereceden Killing tensörüne karşılık gelir; katsayılar $K^{xx}=V/F$, $K^{yy}=-U/F$, $K^{xy}=0$’dır. $\nabla_{(i}K_{jk)}=0$ denklemi aynı korunumu tensör diliyle ifade eder.

## Gerçekten yeni mi?

$U,V$’yi sabit olmayan fonksiyonlar seçtiğimizde $I$, genel noktada $H$’nin sabit katsayılı bir katı değildir. Ancak bundan otomatik olarak bütün olası Killing vektörlerinden oluşturulan tensörlerle indirgenemez olduğu sonucu çıkmaz. İndirgenebilirliği incelemek için önce tüm Killing vektörlerini bulup $g^{ij}$ ve bunların simetrik çarpımlarını sabit katsayılarla karşılaştırmak gerekir. Kısıtlı bir ansatzda çözüm bulunamaması da genel yokluk ispatı değildir.

**Kontrol:** $U=V=1$ ise metrik düz ve $I=(p_x^2-p_y^2)/2$ olur; bu kez integral öteleme Killing vektörlerinin çarpımlarından oluşur. Böylece “ikinci dereceden” olmanın tek başına gizli ve indirgenemez anlamına gelmediğini görürüz.

## Kaynaklar

1. Carter, B. (1968), [Global Structure of the Kerr Family of Gravitational Fields](https://doi.org/10.1103/PhysRev.174.1559).
2. Frolov, V. P., Krtouš, P. ve Kubizňák, D. (2017), [Black holes, hidden symmetries, and complete integrability](https://arxiv.org/abs/1705.05482).

## İlgili ana konu bağlantıları

- [F.09 — Bir uzayzamanın gizli simetrileri nasıl araştırılır?](/library/f/f-09-bir-uzayzamanin-gizli-simetrileri-nasil-arastirilir/)


<a href="/downloads/lab/r-07.md" download="lab-r-07.md">Markdown olarak indir (.md)</a>
