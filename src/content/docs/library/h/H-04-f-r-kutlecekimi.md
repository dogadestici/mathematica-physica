---
title: "f(R) kütleçekimi"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.04"
groupCode: "H"
prerequisites: ["H.01", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "H.01"]
scope: |
  Fonksiyonel genelleştirme, metrik ve Palatini f(R), alan ve iz denklemlerinin türetimi, scalaron, skaler serbestlik derecesi, skaler-tensör eşdeğerliği ve koşulları, Jordan/Einstein çerçeveleri, Starobinsky, sabit eğrilikli çözümler, kara delik/kozmoloji, fiziksel geçerlilik ve kararlılık.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.04" data-record-type="topic"></div>

## Okuma rehberi

Einstein–Hilbert eyleminde $R$ eğrilik skalerini olduğu gibi kullanırız. Onun yerine bir $f(R)$ fonksiyonu yazarsak ne olur? İlk bakışta yalnızca bir harf ekledik; gerçekte metrik denklemlerine yeni bir dinamik skaler kip girebilir. Bu bölümün amacı bunu bir iddia olarak bırakmayıp iz denkleminde görmektir.

1970’lerin sonlarında erken evreni anlamaya çalışan fizikçiler, genel göreliliğin klasik denklemlerini kuantum alanlarının etkileriyle birlikte düşünüyordu. Alexander Starobinsky 1980’de, bu etkilerle ilişkili yüksek eğrilik düzeltmelerinin evrenin erken dönemdeki davranışını nasıl değiştirebileceğini inceledi [1]. Bugün sık kullanılan $R+R^2$ enflasyon modeli bu tarihle ilişkilidir; özgün kuantum düzeltmesi hesabını ders kitaplarındaki basitleştirilmiş eylemle bire bir aynı işlem saymamalıyız.

Sonraki yıllarda araştırmacılar soruyu genişletti: Eğrilik skalerinin karesi yerine daha genel bir $f(R)$ fonksiyonu kullanırsak neler değişir? Bu sadece sembolik bir genelleştirme değildi. Aşağıda göreceğimiz gibi, denklemin izi Einstein kuramında cebirselken doğrusal olmayan seçimlerde yeni bir dinamik denklem içerebilir. Önce o denklemin nereden geldiğini çıkaralım.

## Eylem ve varyasyon

$(-,+,+,+)$, $c=1$ ile ve bağlantının metrikten türetildiği **metrik formülasyonda**

$$
S=\frac1{16\pi G}\int d^4x\sqrt{-g}\,f(R)+S_m[g,\psi]
$$

alalım. $g$ metrik determinantı, $\psi$ madde alanları, $f_R=df/dR$ olsun. Sınırdaki uygun varyasyon koşulları ve sınır terimleri varsayıldığında $\delta\sqrt{-g}=-\frac12\sqrt{-g}g_{\mu\nu}\delta g^{\mu\nu}$ ve $\delta f=f_R\delta R$. $\delta R$ içindeki bağlantı varyasyonunu iki kez parçalı integre ettiğimizde

$$
f_RR_{\mu\nu}-\frac12fg_{\mu\nu}
+(g_{\mu\nu}\Box-\nabla_\mu\nabla_\nu)f_R=8\pi G T_{\mu\nu}
$$

bulunur [2]. $\Box=\nabla_\alpha\nabla^\alpha$. Bu türetimde sınır terimlerinin gerçekten ihmal edilebilir olması için sınır değer problemi uygun kurulmalıdır.

## İzi alalım: yeni kip nerede?

Dört boyutta $g^{\mu\nu}g_{\mu\nu}=4$ olduğundan denklemin izi

$$
3\Box f_R+f_RR-2f=8\pi G T
$$

olur; $T=g^{\mu\nu}T_{\mu\nu}$. Genel görelilikte $f=R-2\Lambda$ ve $f_R=1$: türev terimi kaybolur, $-R+4\Lambda=8\pi GT$ cebirsel ilişkisini buluruz. Oysa doğrusal olmayan $f$ için $f_R$ dinamik olabilir.

Örneğin $f=R+\alpha R^2$, $T=0$ seçelim. Yerine koyduğumuzda $6\alpha\Box R-R=0$. $\alpha>0$ için düz uzay çevresinde $m^2=1/(6\alpha)$ kütle karesine sahip skaler kip ortaya çıkar. $\alpha=0$ limitinde bu hesabı $\alpha$'ya bölerek kullanamayız: o noktada ek denklemin yapısı değişir.

## Sabit eğrilik ve çerçeveler

Boşlukta $R=R_0$ sabitse $\Box f_R=0$ ve $f_R(R_0)R_0-2f(R_0)=0$. $f=R+\alpha R^2-2\Lambda$ için bu koşul $R_0=4\Lambda$ verir. Ancak sabit eğrilik izi sağlaması, her sabit skaler eğrilikli metriğin bütün tensörel alan denklemlerini sağladığı anlamına gelmez; diğer bileşenler de kontrol edilmelidir.

$f_{RR}\ne0$ olan bir bölgede yardımcı $\chi$ alanı tanımlayarak $\phi=f_R(\chi)$ ve $V(\phi)=\chi\phi-f(\chi)$ yazılabilir. Böylece eylemin kütleçekim kısmı $\phi R-V(\phi)$ olur. $\chi$ varyasyonu $f_{RR}(R-\chi)=0$ verir; tersinirlik varsayımıyla $\chi=R$ elde edilir. Buna skaler–tensör eşdeğerliği denir. Uygun pozitif $\phi$ bölgesinde konformal metrik dönüşümüyle Einstein çerçevesine geçilebilir; madde bağlaşımı da dönüşür. Sıfır veya işaret değiştiren $\phi$ için aynı dönüşüm sorgusuz uygulanamaz.

## Metrik ve Palatini farkı

Palatini yaklaşımında metrik ve bağlantı bağımsız değişkenlerdir. Bağlantı eylemdeki eğriliği tanımlar; madde bağlantıya doğrudan bağlanmıyorsa elde edilen denklemler metrik formülasyondan farklıdır. Özellikle iz ilişkisi genellikle $f_R\mathcal R-2f=8\pi GT$ biçiminde cebirseldir; $\mathcal R$ bağımsız bağlantının eğrilik skaleridir [2]. Bu nedenle iki formülasyona aynı dinamik skaler kipleri otomatik olarak atfetmeyelim.

Kumar ve çalışma arkadaşları 2025’te [5], geç zaman kozmolojisine ait belirli $f(R)$ parametrizasyonlarını gözlemlerle karşılaştırdı. Model ve veri seçimine bağlı bu sonuçları, erken evrende kullanılan $R+R^2$ modeliyle veya bütün $f(R)$ ailesiyle özdeşleştirmemeliyiz.

## Kaynakça

1. Starobinsky, A. A. (1980), [A new type of isotropic cosmological models without singularity](https://doi.org/10.1016/0370-2693(80)90670-X).
2. Sotiriou, T. P. ve Faraoni, V. (2010), [f(R) theories of gravity](https://arxiv.org/abs/0805.1726).
3. De Felice, A. ve Tsujikawa, S. (2010), [f(R) theories](https://arxiv.org/abs/1002.4928).
4. Planck Collaboration (2020), [Planck 2018 results X: Constraints on inflation](https://arxiv.org/abs/1807.06211).

5. Kumar ve ark. (2025), [Joint Analysis of Constraints on f(R) Parametrization from Recent Cosmological Observations](https://arxiv.org/abs/2504.04118).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [H.01 — Genel göreliliğin sınırları ve alternatif teorilerin doğuşu](/library/h/h-01-genel-goreliligin-sinirlari-ve-alternatif-teorilerin-dogusu/)
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/h-04.md" download="topic-h-04.md">Markdown olarak indir (.md)</a>
