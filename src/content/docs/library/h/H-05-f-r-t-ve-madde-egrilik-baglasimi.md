---
title: "f(R,T) ve madde-eğrilik bağlaşımı"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.05"
groupCode: "H"
prerequisites: ["H.04", "G.01"]
prerequisiteReview: mapped
relatedTopics: ["G.01", "H.04"]
scope: |
  Enerji-momentum tensörünün izi, R ve T varyasyonu, madde Lagrangian'ı seçimi/belirsizlikleri, Theta_mu_nu kökeni, tam alan denklemleri, değişen madde korunum yasası, ek kuvvet, geodezik olmayan hareketin hangi varsayımlarda oluştuğu, etkin tensör, anizotropik akışkanlar, kozmoloji ve solucan delikleri, fiziksel/matematiksel eleştiriler. f(T) teleparallel gösterimiyle karıştırma.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.05" data-record-type="topic"></div>

## Okuma rehberi

Bir kuramda kütleçekim eyleminin yalnızca eğriliğe değil, maddenin enerji ve basıncına da açıkça bağlı olduğunu düşünelim. Bu fikir, alan denklemlerinde neyin «geometri», neyin «madde» sayılacağını ve madde tensörünün tek başına korunup korunmayacağını etkiler. $f(R,T)$ kuramında $T$ enerji-momentum tensörünün izidir; teleparallel kütleçekimde kullanılan, torsiyondan yapılmış $T$ skaleriyle aynı sembol olsa da aynı nesne değildir.

Genel görelilikte eylemi genellikle geometriye ait bir bölüm ve maddeye ait bir bölüm olarak yazarız. Peki kütleçekim eylemi, eğriliğin yanı sıra maddenin enerji-momentum tensörünün izine de açıkça bağlıysa ne olur? Bu soru, geometri ile maddenin birbirini hangi denklemle etkilediğini yeniden hesaplamayı gerektirir.

Tiberiu Harko ve çalışma arkadaşları 2011’de bu tür $f(R,T)$ kuramlarını inceledi ([özgün makale](https://arxiv.org/abs/1104.2669)). Buradaki $T$, enerji-momentum tensörünün izidir; teleparallel kuramlarda aynı harfle gösterilebilen torsiyon skaleri değildir. Özellikle madde eyleminin seçimi önem kazanır. Önce izin metrik değişiminde neden iki ayrı katkı verdiğini, sonra madde korunumuna ilişkin sonucu çıkaracağız.

## Eylemdeki yeni bağımlılık

$(-,+,+,+)$, $c=1$ ve metrik varyasyonu ile

$$
S=\frac1{16\pi G}\int d^4x\sqrt{-g}\,f(R,T)
+\int d^4x\sqrt{-g}\,L_m
$$

olsun. $L_m$ madde Lagrange yoğunluğu, $T_{\mu\nu}=-2\delta(\sqrt{-g}L_m)/(\sqrt{-g}\,\delta g^{\mu\nu})$ ve $T=g^{\mu\nu}T_{\mu\nu}$. $f_R=\partial f/\partial R$, $f_T=\partial f/\partial T$ tanımlayalım. $T$ metrik değişince iki nedenle değişir: hem açık $g^{\mu\nu}$ hem de $T_{\mu\nu}$ değişir. Dolayısıyla

$$
\delta T=(T_{\mu\nu}+\Theta_{\mu\nu})\delta g^{\mu\nu},\qquad
\Theta_{\mu\nu}=g^{\alpha\beta}\frac{\delta T_{\alpha\beta}}{\delta g^{\mu\nu}}.
$$

$\Theta_{\mu\nu}$ yeni bir keyfî kaynak değil, seçilen madde eyleminin metrik varyasyonundan gelen terimdir. Madde alanları varyasyon sırasında uygun biçimde sabit tutulur. $L_m$ ve içerdiği değişkenler belirtilmeden bu tensörü hesaplayamayız.

## Alan denklemleri

Sınır terimleri uygun yönetilirse [1]

$$
f_RR_{\mu\nu}-\frac12 f g_{\mu\nu}
+(g_{\mu\nu}\Box-\nabla_\mu\nabla_\nu)f_R
=8\pi G T_{\mu\nu}-f_T(T_{\mu\nu}+\Theta_{\mu\nu}).
$$

$f(R,T)=R$ için $f_R=1$, $f_T=0$ ve Einstein denklemi geri gelir. Bu basit limit, her uzun hesapta yapabileceğimiz ilk kontroldür.

## Korunum neden değişebiliyor?

Kovaryant türevi alan denkleminin iki tarafına uygulayalım. $\nabla^\mu$ metrikle uyumlu kovaryant türev, $\Box=\nabla_\mu\nabla^\mu$ olsun. Bianchi özdeşliği ve skaler türevlerin komütatörünü kullanınca

$$
8\pi G\nabla^\mu T_{\mu\nu}
=\nabla^\mu\!\left[f_T(T_{\mu\nu}+\Theta_{\mu\nu})\right]-\frac12 f_T\nabla_\nu T
$$

elde edilir. Bu eşitlikte $\nabla T$ hem sağdaki $\Theta$ içinde hem $T_{\mu\nu}$ içinde gizli olarak bulunabilir; belirli madde modeli çözülmeden bunu yalnız bıraktığımızı varsaymıyoruz. $f_T=0$ ise minimal bağlı madde için sıradan $\nabla^\mu T_{\mu\nu}=0$ sonucuna döneriz.

Bir mükemmel akışkanda bu denklemin dört-hıza dik izdüşümü ivmeyle ilişkili ek terimler verebilir. Ancak her $f(R,T)$ modelinde bütün parçacıkların zorunlu olarak aynı ek kuvveti hissettiği sonucu çıkmaz: madde eylemi, basınç, bağlaşım ve hangi test cisminin ele alındığı belirleyicidir.

## Somut bir özel model

$f(R,T)=R+2\lambda T$ seçelim; $\lambda$ sabit olsun. $f_R=1$, $f_T=2\lambda$ koyunca

$$
G_{\mu\nu}=8\pi G T_{\mu\nu}+\lambda T g_{\mu\nu}
-2\lambda(T_{\mu\nu}+\Theta_{\mu\nu}).
$$

$\lambda=0$ limiti genel göreliliktir. $\lambda\ne0$ iken $\Theta$ bilinmeden örneğin bir yıldızın basıncını hesaplayamayız. Mükemmel akışkan için literatürde farklı $L_m$ seçimleri kullanılır; sıradan genel görelilikte aynı görünen seçimler açık madde bağlaşımında farklı sonuçlara yol açabilir. Bu sebeple seçimi gizlemek yerine bütün varyasyonu belirli bir madde modeliyle tutarlı yürütmeliyiz [1, 2].

## Bir modeli nasıl değerlendirelim?

Maddeye enerji alışverişi varmış gibi görünmesi toplam kuramın kovaryansla tutarsız olduğu anlamına gelmez; fakat sıradan madde tensörünün korunumu ayrıca incelenmelidir. Kozmolojik uyum, yıldız yapısı ve yerel deneyler aynı parametre seçimiyle sınanmalıdır. 2023’te yayımlanan bir analiz, skaler–tensör biçimindeki belirli $f(R,T)$ modellerini kozmolojik verilerle karşılaştırdı [3]. Bu, tüm $f(R,T)$ fonksiyonlarının gözlemsel olarak doğrulandığı anlamına gelmez.

Asghari ve Sheykhi 2024’te [4], belirli bir $f(R,T)$ modeli için kozmolojik yapı büyümesini inceledi. Karşılaştırma, seçtikleri model ve verilere özgüdür; bir kuram ailesinin tamamını doğrulamaz.

## Kaynakça

1. Harko, T., Lobo, F. S. N., Nojiri, S. ve Odintsov, S. D. (2011), [f(R,T) gravity](https://arxiv.org/abs/1104.2669).
2. Harko, T. ve Lobo, F. S. N. (2010), [f(R,L_m) gravity](https://arxiv.org/abs/1008.4193): madde Lagrangian'ına açık bağlaşım için ilişkili ama farklı bir kuram.
3. [Observational constraints and cosmological implications of scalar–tensor f(R,T) gravity](https://academic.oup.com/mnras/article/526/3/4192/7313617) (2023).

4. Asghari, M. ve Sheykhi, A. (2024), [Growth of cosmic perturbations in the modified f(R,T) gravity](https://arxiv.org/abs/2405.11840).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [H.04 — f(R) kütleçekimi](/library/h/h-04-f-r-kutlecekimi/)
- [G.01 — Enerji-momentum tensörü ve relativistik madde](/library/g/g-01-enerji-momentum-tensoru-ve-relativistik-madde/)

<a href="/downloads/topic/h-05.md" download="topic-h-05.md">Markdown olarak indir (.md)</a>
