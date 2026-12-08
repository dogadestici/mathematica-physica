---
title: "Holografi, AdS/CFT ve Kerr/CFT"
description: "Tarihsel bağlam, açıklamalı örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "K.06"
groupCode: "K"
prerequisites: ["D.03", "K.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "K.03"]
scope: |
  Holografik ilke, AdS, konformal alan teorisi, ölçek ve konformal simetri, bulk/boundary, holografik sözlük, holografik renormalizasyon, kara delik termodinamiği, entanglement entropy, Ryu–Takayanagi, Kerr/CFT, merkezi yük, Cardy, holografide integrallenebilirlik, araştırma durumu.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="K.06" data-record-type="topic"></div>

## Okuma rehberi

Bir kara deliğe madde attığımızı düşünelim. Madde yalnızca enerji taşımıyor; düzeni ve mikroskobik durumları hakkında da bilgi taşıyor. Kara delik termodinamiği, entropinin hacimle değil ufuk alanıyla orantılı olduğunu söyler. Peki üç boyutlu bir bölgenin fiziği, daha düşük boyutlu bir sınır üzerindeki bilgilerle anlatılabilir mi? Holografik ilkenin çıkışındaki güçlü sorulardan biri budur.

Jacob Bekenstein 1970’lerde kara delik alanı ve entropisi arasındaki ilişkiyi savundu; Stephen Hawking’in kuantum alanı hesabı kara deliğe sıcaklık atfedilmesini destekledi. Gerard ’t Hooft ve Leonard Susskind 1990’larda alan ölçeklemesinin daha genel bir holografik ilkeye işaret edebileceğini tartıştı [1]. Bu fikir, “evrenin gerçekten iki boyutlu bir görüntü olduğunu gözledik” şeklinde okunmamalıydı: Henüz belirli kuramların nasıl eşleştirileceğini araştıran kuramsal bir öneriydi.

Juan Maldacena 1997’de, bazı sicim kuramı düzeneklerini incelerken aynı sisteme iki farklı sınırlama üzerinden bakılabileceğini önerdi [2]. Bir tarafta anti-de Sitter geometrisi içeren bir kütleçekim kuramı, öte tarafta daha düşük boyutlu konformal alan teorisi vardı. Buradaki **ikilik**, iki ayrı gösterimin aynı fiziksel nicelikleri uygun sözlükle betimlemesi önerisidir; her uzayzamanın sınırında keyfî bir alan teorisinin otomatik bulunduğu iddiası değildir.

## AdS nedir, sınır nerededir?

Anti-de Sitter uzayı (AdS), negatif kozmolojik sabitle ilişkili, sabit negatif eğrilikli idealize bir uzayzamandır. $d+1$ boyuttaki AdS’nin bir koordinat bölgesinde

$$
ds^2=\frac{L^2}{z^2}\left(dz^2+\eta_{ab}\,dx^a dx^b\right),\qquad z>0
$$

yazılabilir. $L$ eğrilik yarıçapı, $z$ radyal koordinat, $\eta_{ab}$ $d$ boyutlu Minkowski metriğidir. Bu **Poincaré yaması** bütün küresel AdS uzayzamanıyla aynı koordinat bölgesi değildir. $z\to0$ konformal sınıra yaklaşır; toplam çarpanın ıraksaması, sınır metriğini uygun konformal temsil seçmeden doğrudan sıradan bir iç nokta gibi okuyamayacağımızı gösterir.

$z\mapsto\lambda z$, $x^a\mapsto\lambda x^a$ dönüşümünde bu metrik değişmez. Sınırdaki ölçek dönüşümüyle bağlantının basit bir ipucu buradadır. **Konformal alan teorisi** (CFT), uygun anlamda ölçek ve daha geniş konformal simetrilere sahip bir alan teorisidir; her ölçek değişmez kuramın bütün ek koşullar olmadan otomatik olarak aynı CFT yapısına sahip olduğunu varsaymayalım.

![AdS iç bölgesi ile sınır alan teorisi arasında sözlük fikri.](/illustrations/holografi-sinir.svg)

## Sözlük: aynı soruyu iki dilde sormak

En çok incelenen örnekte AdS$_5\times S^5$ üzerinde belirli bir sicim kuramı, dört boyutlu $\mathcal N=4$ süpersimetrik Yang–Mills teorisiyle ilişkilendirilir [2, 3]. “İç bölge” (*bulk*) ile “sınır” farklı boyutlarda olsa da tek bir fiziksel yapının farklı betimleri olarak düşünülür. Sınırda bir operatöre bağlanan kaynak, iç bölgedeki karşılık gelen alanın sınır davranışıyla eşleştirilir. Sözlüğün ayrıntıları kurama, sınırlara ve normalizasyona bağlıdır.

İkiliğin güçlü yanı şudur: Bir tarafta doğrudan hesap zor olduğunda, uygun bir parametre rejiminde karşı tarafta hesap kolaylaşabilir. Fakat yalnız klasik Einstein geometrisiyle çalışmak, sicim ve kuantum düzeltmelerinin bastırılabildiği özel limitler gerektirir. Bu yaklaşımı bütün gerçek kara deliklerin çözüldüğü anlamına getirmeyelim.

## Dolanıklık ve yüzey alanı

Sınır teorisinde bir $A$ bölgesinin dolanıklık entropisini soralım. Ryu ve Takayanagi 2006’da belirli statik holografik durumlarda bunun iç bölgedeki uygun yüzey alanıyla ilişkisini önerdi [4]:

$$
S_A=\frac{\operatorname{Alan}(\gamma_A)}{4G_N\hbar}
$$

($c=k_B=1$). $\gamma_A$, sınırı $\partial A$'ya bağlanan ve $A$ ile uygun homoloji koşulunu sağlayan yüzeydir; önde gelen klasik kütleçekim yaklaşımında ilgili minimum alan seçilir. Bu yüzey fiziksel bir zar değildir. Dinamik geometrilerde ve kuantum düzeltmelerinde daha genel reçeteler gerekir; formül burada her durumda eksiksiz bir sonuç olarak sunulmuyor.

## Kerr/CFT: dönen kara deliğe başka bir bakış

Bardeen ve Horowitz 1999’da ekstremal Kerr’in yakın ufuk geometrisini inceledi. Guica, Hartman, Song ve Strominger 2008’de, belirli sınır koşullarıyla bu geometrinin asimptotik simetrilerinden bir iki boyutlu CFT yorumu önerdi [5]. $G=c=\hbar=1$ konvansiyonunda ekstremal Kerr için elde edilen $c_L=12J$ ve $T_L=1/(2\pi)$ değerlerini kanonik Cardy ifadesine koyarsak

$$
S_{\rm CFT}=\frac{\pi^2}{3}c_LT_L=2\pi J.
$$

Ekstremal Kerr’de $J=M^2$ ve ufuk alanı $A=8\pi J$ olduğundan $A/4=2\pi J$: İfadeler uyuşur. $J$ açısal momentumdur; eşleşme seçilen sınır koşulları ve Cardy formülünün uygulanabilirliği altında bir kontrol sağlar. Tek başına genel, ekstremal olmayan bütün kara delikler için kanıtlanmış tam bir mikroskobik ikilik vermez.

Jain ve Järvinen’in 2026’da yayımlanan çalışması [6], belirli AdS kara delik modellerinde büyük boyut sayısı yaklaşımıyla dolanıklık entropisini inceler. Bu sınırlı modelin sonuçları bütün kara delik entropilerinin çözüldüğü anlamına gelmez; alan–entropi ilişkisinin araştırmada nasıl kullanıldığına bir örnektir.

## Kaynakça

1. Susskind, L. (1995), [The World as a Hologram](https://arxiv.org/abs/hep-th/9409089).
2. Maldacena, J. (1998; 1997 ön baskısı), [The Large N Limit of Superconformal Field Theories and Supergravity](https://arxiv.org/abs/hep-th/9711200).
3. Witten, E. (1998), [Anti-de Sitter Space and Holography](https://arxiv.org/abs/hep-th/9802150).
4. Ryu, S. ve Takayanagi, T. (2006), [Holographic Derivation of Entanglement Entropy from AdS/CFT](https://arxiv.org/abs/hep-th/0603001).
5. Guica, M., Hartman, T., Song, W. ve Strominger, A. (2009; 2008 ön baskısı), [The Kerr/CFT Correspondence](https://arxiv.org/abs/0809.4266).
6. Jain, P. ve Järvinen, M. (2026), [An analytic approach for holographic entanglement entropy at (quantum) criticality](https://arxiv.org/abs/2509.25360).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [K.03 — Kuantum alan teorisinin yapısı](/library/k/k-03-kuantum-alan-teorisinin-yapisi/)

<a href="/downloads/topic/k-06.md" download="topic-k-06.md">Markdown olarak indir (.md)</a>
