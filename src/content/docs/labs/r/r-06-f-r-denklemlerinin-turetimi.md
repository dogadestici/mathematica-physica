---
title: "f(R) denklemlerinin türetimi"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.06"
prerequisites: []
relatedTopics: ["H.04"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.06" data-record-type="lab"></div>

## Araştırma sorusu

Einstein–Hilbert eyleminde Ricci skaleri $R$ yerine bir $f(R)$ fonksiyonu yazarsak denklemler nasıl değişir? Bu soru, eğriliğin daha genel fonksiyonlarını ele alan kütleçekim modellerine açılır. Starobinsky 1980’de eğrilik kareli bir modelle erken evrenin hızlanan genişlemesine ilişkin bir mekanizma önerdi [1]; bugün $f(R)$ adıyla incelenen modeller bununla sınırlı değildir [2].

Metrik formalizmini seçiyoruz: bağlantı, bağımsız değişken değil, metriğin Levi-Civita bağlantısıdır. Dört boyutta, $c=1$, $\kappa=8\pi G$ ve

$$
S=\frac{1}{2\kappa}\int d^4x\sqrt{-g}\,f(R)+S_m[g,\psi],\qquad F(R)=\frac{df}{dR}.
$$

$T_{\mu\nu}=-(2/\sqrt{-g})\,\delta S_m/\delta g^{\mu\nu}$ tanımını kullanırız. Sınır terimlerini uygun koşullarla ele alıp iç bölgede kompakt destekli varyasyonlar seçelim; tüm sınır-değer probleminin ayrı bir sınır eylemi gerektirebileceğini unutmayalım [3].

## Alan denklemleri

Temel özdeşlikler

$$
\delta\sqrt{-g}=-\frac12\sqrt{-g}\,g_{\mu\nu}\delta g^{\mu\nu},\qquad
\delta R=R_{\mu\nu}\delta g^{\mu\nu}+g_{\mu\nu}\Box\delta g^{\mu\nu}-\nabla_\mu\nabla_\nu\delta g^{\mu\nu}
$$

şeklindedir; burada $\Box=g^{\mu\nu}\nabla_\mu\nabla_\nu$. Son iki terimde parçalı integrasyon yapıp sınır katkılarını yukarıdaki varsayım altında ayırdığımızda

$$
F R_{\mu\nu}-\tfrac12 f g_{\mu\nu}+(g_{\mu\nu}\Box-\nabla_\mu\nabla_\nu)F=\kappa T_{\mu\nu}
$$

elde edilir. $F$ genellikle konuma bağlı olduğundan yeni türevler ortaya çıkar. Bağlantının bağımsız değişken sayıldığı Palatini yaklaşımında aynı varyasyonu yaptığımızı varsayamayız.

## İz ve sabit eğrilik

Denklemi $g^{\mu\nu}$ ile daraltalım. Dört boyutta $g^{\mu\nu}g_{\mu\nu}=4$ olduğu için

$$
FR-2f+3\Box F=\kappa T,\qquad T=g^{\mu\nu}T_{\mu\nu}.
$$

Vakumda $R=R_0$ sabitse $\Box F=0$ ve $F(R_0)R_0-2f(R_0)=0$ gerekli cebirsel koşulunu buluruz. Bu iz koşulu tek başına bütün alan denklemlerinin sağlandığını garanti etmez; metrik ayrıca tam denklemlerde sınanmalıdır.

$f(R)=R-2\Lambda+\alpha R^2$ örneğinde $F=1+2\alpha R$ ve vakum iz koşulu $-R_0+4\Lambda=0$ verir. Dolayısıyla $R_0=4\Lambda$. $F(R_0)\ne0$ ise sabit eğrilikli Einstein metriği $R_{\mu\nu}=R_0g_{\mu\nu}/4$ tam denklemleri de sağlar. Eğer $F(R_0)=0$ ise bu adımda bölme yapılmamalıdır.

**Kontrol:** $\alpha=0$ seçince $G_{\mu\nu}+\Lambda g_{\mu\nu}=\kappa T_{\mu\nu}$ geri gelir. Bu örneğin cebirsel çözümü kararlılık kanıtı değildir; pertürbasyon denklemleri ve parametre koşulları ayrıca incelenir.

## Kaynaklar

1. Starobinsky, A. A. (1980), [A new type of isotropic cosmological models without singularity](https://doi.org/10.1016/0370-2693(80)90670-X).
2. Sotiriou, T. P. ve Faraoni, V. (2010), [f(R) Theories of Gravity](https://arxiv.org/abs/0805.1726).
3. Guarnizo, A., Castañeda, L. ve Tejeiro, J. M. (2010), [Boundary Term in Metric f(R) Gravity](https://arxiv.org/abs/1002.0617).

## İlgili ana konu bağlantıları

- [H.04 — f(R) kütleçekimi](/library/h/h-04-f-r-kutlecekimi/)


<a href="/downloads/lab/r-06.md" download="lab-r-06.md">Markdown olarak indir (.md)</a>
