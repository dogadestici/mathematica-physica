---
title: "Alan denklemlerinin ayrılabilirliği ve simetri operatörleri"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "F.08"
groupCode: "F"
prerequisites: ["F.03", "B.07"]
prerequisiteReview: mapped
relatedTopics: ["B.07", "F.03"]
conceptIds: ["separability"]
scope: |
  Diferansiyel operatörler, komütatör, simetri operatörleri, Laplace–Beltrami ve d'Alembert, Klein–Gordon, Hamilton–Jacobi ile dalga denklemleri ilişkisi, Schrödinger ayrılabilirliği, Maxwell ve Dirac ayrılabilirliğine giriş, KY operatörleri, kuantum anomalileri, Teukolsky denklemi, klasik ilk integrallerin kuantum operatörlerine dönüşümü ve sıralama sorunları.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="F.08" data-record-type="topic"></div>

## Okuma rehberi

Bir parçacığın yörüngesini bulmakla o uzayzamanda yayılan bir dalgayı bulmak akraba problemlerdir; ama aynı problem değildir. Parçacık için bir yol, dalga için her noktada değer alan bir fonksiyon ararız. Önce bir dalga denklemini basit bir örnekte değişkenlerine ayıracağız. Sonra simetri operatörlerinin bu işte neden yardımcı olduğunu ve klasik bir korunumu dalga denklemine taşırken nelerin değiştiğini göreceğiz [1, 2].

Bir parçacığın yörüngesi hesaplanabiliyorsa aynı geometrinin üzerindeki her dalga denklemini de çözebilir miyiz? Yanıt otomatik olarak evet değildir. Noktasal parçacığın hareketiyle elektromanyetik veya kütleçekimsel pertürbasyonların alan denklemleri farklı matematiksel nesneler içerir.

Kerr geometrisinde Carter’ın parçacık hareketiyle ilgili çalışmalarından sonra, Teukolsky’nin pertürbasyon denklemleri üzerine çalışmaları alanların ayrılabilirliğini araştırmada önemli bir basamak oldu. Daha yakın bir örnekte Frolov ve çalışma arkadaşları 2018’de belirli principal tensör kabul eden geometrilerde Maxwell denklemlerinin ayrılmasını inceledi ([çalışma](https://arxiv.org/abs/1803.02485)). Bu sonuç her alan türü ve her sınır koşulu için genel bir garanti değildir; şimdi simetri operatörünün hangi denkleme nasıl etki ettiğini açıkça yazacağız.

## Operatör ve komütatör

Bir **diferansiyel operatör**, bir fonksiyona türev ve katsayılar aracılığıyla yeni bir fonksiyon karşılık getirir. Örneğin $A=\partial_x$ ve $B=x$ (fonksiyonu $x$ ile çarpma işlemi) olsun. Her düzgün $f$ için

$$
[A,B]f=A(Bf)-B(Af)=\partial_x(xf)-x\partial_xf=f.
$$

$[A,B]=AB-BA$'ya **komütatör** denir. Bu örnekte işlem sırası önemlidir. Bir $L\Phi=0$ dalga denklemi ve $[L,S]=0$ sağlayan $S$ operatörü için $L(S\Phi)=S(L\Phi)=0$: $S$, bir çözümü yine çözüme taşır. Bu, simetri operatörünün güçlü ve kolay sınanabilir bir örneğidir. Daha genel durumlarda $[L,S]=AL$ gibi ilişkiler de çözümleri çözümlere taşıyabilir; bunları tam komütasyonla karıştırmayız.

## Ayırmayı elle yapalım

Düz, bir uzay ve bir zaman boyutunda $c=1$ ile dalga denklemi $(-\partial_t^2+\partial_x^2)\Phi=0$ olsun. $\Phi=T(t)X(x)$ deneyelim. Sıfırdan farklı oldukları bölgede yerine koyup $TX$'e böldüğümüzde

$$
-\frac{T''}{T}+\frac{X''}{X}=0,\qquad
\frac{T''}{T}=\frac{X''}{X}=-\omega^2
$$

elde ederiz. Sol oran yalnız $t$'ye, sağ oran yalnız $x$'e bağlıdır; bağımsız değişkenler için eşit kalmaları sabit olmalarını gerektirir. Böylece $T''+\omega^2T=0$ ve $X''+\omega^2X=0$ ayrı denklemlerine ulaşırız. Burada $\omega$ ayrılma sabitidir. Tek bir çarpım her başlangıç verisini karşılamayabilir; uygun modların toplamı veya integrali ve sınır koşulları gerekir.

## Eğri uzayda dalga denklemi

Metrik $g_{\mu\nu}$ ve $g=\det g_{\mu\nu}$ için bir skalerin d'Alembert operatörü

$$
\Box_g\Phi=\nabla_\mu\nabla^\mu\Phi
=\frac{1}{\sqrt{|g|}}\partial_\mu\!\left(\sqrt{|g|}\,g^{\mu\nu}\partial_\nu\Phi\right)
$$

şeklindedir. Pozitif tanımlı metrikte karşılık gelen operatöre Laplace–Beltrami denir. $(-,+,+,+)$ imzası ve $c=\hbar=1$ ile serbest skaler alanın Klein–Gordon denklemi $(\Box_g-m^2)\Phi=0$'dır. $m$ alanın kütle parametresidir. Geometrideki katsayılar değişkenleri birbirine bağlayabilir; bir çarpım varsayımının işe yarayıp yaramadığı yerine koyularak gösterilmelidir [1].

![Düzlemde bir çarpım çözümünün zaman ve uzay parçaları.](/illustrations/dalga-ayirma.svg)

Şekildeki iki sinüs, yukarıdaki basit düz uzay örneğinin parçalarıdır; gerçek bir Kerr dalgasının grafiği olarak sunulmuyor.

## Parçacık ile dalga arasındaki köprü

Bir alanı kısa dalga boyu yaklaşımında $\Phi=A(x)e^{iS(x)/\epsilon}$ olarak yazalım; $\epsilon$ küçük bir ölçek parametresi, $S$ fazdır. Dalga operatöründe en yüksek $1/\epsilon$ mertebesi, skalerin fazı için $g^{\mu\nu}\partial_\mu S\partial_\nu S=0$ eikonal denklemini verir. Bu, ışık ışınlarının null Hamilton–Jacobi denklemiyle ilişkilidir. Kütle terimi farklı bir ölçeklemede tutulursa kütleli Hamilton–Jacobi denklemi elde edilir; aynı $\epsilon$ hesabında sabit $m$ terimi otomatik olarak en yüksek mertebede değildir. Köprü, iki tam problemin aynı olduğu anlamına gelmez [1].

## Gizli simetri ve sıralama sorunu

Klasik $K^{\mu\nu}p_\mu p_\nu$ integralinin dalga üzerindeki doğal adaylarından biri

$$
\widehat K\Phi=\nabla_\mu(K^{\mu\nu}\nabla_\nu\Phi)
$$

operatörüdür. Ancak türevler değişken katsayılarla farklı sıralarda yerleştirildiğinde alt mertebe terimleri farklı olur. $K$'nın Killing tensörü olması, keyfî bir geometride ve keyfî dalga operatörü için $[\Box_g,\widehat K]=0$ sonucunu tek başına garanti etmez. Eğrilikle ilişkili ek koşullar veya düzeltmeler gerekebilir; bu başarısızlık bazen **kuantum anomalisi** diye anılır. Öte yandan Kerr–NUT–(A)dS gibi özel geometrilerde uygun simetri operatörleri ve ayrılabilirlik sonuçları vardır [1].

Schrödinger denkleminde de potansiyelin biçimi ve sınır koşulları ayrılmayı etkiler. Maxwell ve Dirac alanları skalerden farklı olarak sırasıyla vektör/gauge ve spinor yapısı taşır; yalnızca skaler denklemi ayırmış olmak bunları otomatik çözmez. Kerr üzerindeki Teukolsky yaklaşımında belirli alan ve kütleçekim pertürbasyonu bileşenleri, uygun arka plan ve tetrad seçimiyle ayrılabilir denklemlere indirgenir [2].

Gray ve Kubizňák’ın [2024 çalışması](https://arxiv.org/abs/2401.03553), Kerr–NUT–AdS üzerinde skaler, vektör ve tensör pertürbasyonları için simetri operatörlerini inceliyor. Kullanılan alan, geometri ve sınır koşulları belirtilmeden her alanın aynı biçimde ayrıldığı söylenemez.

## Kaynakça

1. Valeri P. Frolov, Pavel Krtouš ve David Kubizňák, [“Black holes, hidden symmetries, and complete integrability”](https://arxiv.org/abs/1705.05482): klasik ve dalga denklemleri, Killing operatörleri.
2. Barry Wardell ve Chris Kavanagh, [“Separable electromagnetic perturbations of rotating black holes”](https://arxiv.org/abs/2011.03548): Kerr üzerinde elektromanyetik ayrılabilirlik.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [F.03 — Killing tensörleri ve gizli simetriler](/library/f/f-03-killing-tensorleri-ve-gizli-simetriler/)
- [B.07 — Stäckel sistemleri ve ayrılabilirlik teorisi](/library/b/b-07-stackel-sistemleri-ve-ayrilabilirlik-teorisi/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kavramlar
- [Separability / Separability](/catalogs/glossary/#separability)

<a href="/downloads/topic/f-08.md" download="topic-f-08.md">Markdown olarak indir (.md)</a>
