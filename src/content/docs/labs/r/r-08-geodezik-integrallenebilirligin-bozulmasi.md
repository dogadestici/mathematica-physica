---
title: "Geodezik integrallenebilirliğin bozulması"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.08"
prerequisites: []
relatedTopics: ["B.08"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.08" data-record-type="lab"></div>

## Araştırma sorusu

Bir geometriyi biraz değiştirdiğimizde eski bir hareket sabiti yaşamaya devam eder mi? Poincaré, küçük pertürbasyonların bile dinamik sistemlerde uzun vadede zengin davranışlar doğurabileceğini gösteren çalışmalarıyla bu sorunun gelişiminde önemli bir yer tuttu [1]. Ancak bir sabitin bozulması ile kaosun kanıtlanması aynı şey değildir. Bunu basit ve hesaplanabilir bir geodezik modelde göreceğiz.

İki boyutlu, pozitif tanımlı ve $\varepsilon$ gerçek sabit olmak üzere

$$
ds^2=e^{2\varepsilon xy}(dx^2+dy^2),\qquad
H=\frac12e^{-2\varepsilon xy}(p_x^2+p_y^2).
$$

Bu bir oyuncak Riemann geometrisidir; herhangi bir kara deliğin fiziksel modeli olduğunu iddia etmiyoruz. $\varepsilon=0$ iken düz düzlemde $p_x$ ve $p_y$ sabittir.

## Eski integralin değişimini hesapla

Hamilton denklemlerinden

$$
\dot p_y=-\frac{\partial H}{\partial y}=2\varepsilon xH,
\qquad
\dot p_x=2\varepsilon yH.
$$

$H$ afin parametreye açıkça bağlı olmadığı için korunur. $\varepsilon=0$ limitinde her iki momentum yeniden sabit olur. $\varepsilon\ne0$ ve genel $xH\ne0$ için $p_y$ artık korunmaz. Örneğin başlangıçta $x=1$, $y=0$, $p_x=1$, $p_y=0$ ve $\varepsilon=0.1$ ise $H=1/2$ ve $\dot p_y=0.1$ bulunur.

Bu hesap **eski $p_y$ integralinin** bozulduğunu gösterir. Başka bir bağımsız integralin var olmadığını, sistemin integrallenemez olduğunu veya yörüngenin kaotik olduğunu göstermez. Gerçekten yeni bir integral $I=I_0+\varepsilon I_1+\cdots$ aranacaksa $\{I,H\}=0$ koşulu her pertürbasyon mertebesinde çözülmelidir; belirli bir ansatzın başarısızlığı bütün ansatzları dışlamaz.

## Poincaré kesiti nasıl kurulur?

Bir sayısal inceleme için enerji $H=E>0$, örneğin $E=1/2$, seçilir; başlangıç noktaları $H=E$ koşulunu sağlamalıdır. $y=0$ yüzeyinden $\dot y>0$ yönünde her geçişte $(x,p_x)$ kaydedilebilir. Bu metrikte kesitte $p_y=+\sqrt{2E-p_x^2}$ olur; yalnız gerçek köklere izin verilir.

Fakat burada seçtiğimiz düzlem sınırsızdır: örnek yörüngeler yüzeye yalnız bir kez veya hiç dönmeyebilir. Bu durumda kesit üzerinden ada, ergodik bölge veya kaos yorumu yapılamaz. Dönüş üreten uygun sınırlı bir sistem kurulur, yeterince uzun süre hesaplanır ve kesit tanımı, başlangıç koşulları, adım büyüklüğü ve enerji hatası kaydedilir. Sonuçlar farklı adım ve yöntemlerle karşılaştırılır.

**Kontrol:** $H=1/2$ ve $x=1$ başlangıcı için bulunan $\dot p_y=\varepsilon$ değerini doğrudan Hamiltonyenin $y$ türeviyle doğrula. Enerji sabit kalsa bile yanlış entegratör yörüngenin fazını hatalı ilerletebilir; tek başına enerji kontrolü yetmez.

## Kaynaklar

1. Poincaré, H. (1890), [Sur le problème des trois corps et les équations de la dynamique](https://doi.org/10.1007/BF02392513).
2. Strogatz, S. H., [Nonlinear Dynamics and Chaos](https://doi.org/10.1201/9780429492563), faz uzayı ve Poincaré kesitleri.
3. Wang, Y. ve diğerleri (2021), [Construction of Explicit Symplectic Integrators in General Relativity](https://arxiv.org/abs/2102.00373).

## İlgili ana konu bağlantıları

- [B.08 — İntegrallenemezlik, kaos ve KAM teorisi](/library/b/b-08-integrallenemezlik-kaos-ve-kam-teorisi/)


<a href="/downloads/lab/r-08.md" download="lab-r-08.md">Markdown olarak indir (.md)</a>
