---
title: "Kuantum alan teorisinin yapısı"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "K.03"
groupCode: "K"
prerequisites: ["K.01", "K.02"]
prerequisiteReview: mapped
relatedTopics: ["K.01", "K.02"]
scope: |
  Alan kuantizasyonu, kanonik yöntem, yaratma/yok etme operatörleri, Fock uzayı, vakum ve parçacık, propagator, yol integrali, Feynman diyagramı, etkileşimler, renormalizasyon ve RG, gauge teorileri, Yang–Mills, gauge fixing, BRST. Bütün QFT eğitimini ikame etmez, kütleçekimle ilişkili yöntemleri kurar.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="K.03" data-record-type="topic"></div>

## Okuma rehberi

Bir kemanın teli farklı biçimlerde titreşebilir. Her titreşim biçiminin kendi frekansı vardır; ses, bütün bu hareketlerin birlikte oluşturduğu bir olgudur. Kuantum alan teorisinde de alanın farklı titreşim biçimlerini inceleriz. Benzetme burada sona ermez ama dikkat ister: Bir alanın kuantum durumunu, yalnızca klasik bir telin daha küçük titreşimi gibi düşünmek yeterli değildir.

1927’de Paul Dirac, ışınımın atom tarafından yayılması ve soğurulmasını kuantum kuramıyla ele aldı [1]. Soru somuttu: Bir atom ışık yaydığında, ışınım alanındaki kuantumların sayısı nasıl değişir? Klasik elektromanyetik alanın titreşim biçimlerini kuantum olarak ele almak, fotonların yaratılması ve soğurulmasını hesaplamanın yolunu açtı. Bu tek makale bugünkü kuantum alan teorisinin tamamı değildi; ama değişken parçacık sayısını açıklayan önemli bir adımdı.

Sonra daha zor bir problem çıktı. Etkileşim hesaplarında sonsuz görünen ifadeler, ölçülebilir sonlu sonuçlarla nasıl bağdaştırılacaktı? 1940’ların sonunda Tomonaga, Schwinger ve Feynman’ın farklı yaklaşımları, kuantum elektrodinamiğinde yeniden normalize edilmiş hesapların geliştirilmesinde temel rol oynadı [2]. Bu tarih “sonsuzları silip geçtik” hikâyesi değildir: Bir hesap düzeni, ölçümle belirlenen parametreler ve kuramın hangi ölçeklerde geçerli olduğu birlikte ele alınır.

## Bir titreşim biçiminden başlayalım

Önce tek bir harmonik osilatörü kuantumlaştıracağız. $\hat a$ yok etme, $\hat a^\dagger$ yaratma operatörü olsun:

$$
[\hat a,\hat a^\dagger]=1,\qquad
\hat H=\hbar\omega\left(\hat a^\dagger\hat a+\frac12\right).
$$

$\hat N=\hat a^\dagger\hat a$ sayı operatörü, $\omega$ açısal frekanstır. Normalize sayı durumları için

$$
\hat a|n\rangle=\sqrt n\,|n-1\rangle,\quad
\hat a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle.
$$

Vakum $\hat a|0\rangle=0$ koşulunu sağlayan en düşük enerji durumudur. Alan teorisindeki serbest alanı, uygun sınır koşullarında çok sayıda böyle modun birlikte ele alınmasıyla kurabiliriz. Bu, etkileşimli bütün kuramların her koşulda bağımsız osilatörlerden oluştuğu anlamına gelmez.

## Alan ve Fock uzayı

Düz uzayda serbest gerçek skaler alanı sonlu hacimli bir kutuda periyodik sınır koşullarıyla düşünelim. Her izinli $\mathbf k$ için $\omega_{\mathbf k}=\sqrt{|\mathbf k|^2+m^2}$; burada $c=\hbar=1$. Alan, uygun normalizasyonda $\hat a_{\mathbf k}$ ve $\hat a_{\mathbf k}^\dagger$ ile modların toplamı olarak açılır. Her modun sayı durumları birlikte ele alındığında **Fock uzayı** elde edilir: vakum, bir parçacıklı, iki parçacıklı ve daha yüksek parçacık sayılı sektörlerin toplamı.

Sürekli uzayda kuantum alanı matematiksel olarak genellikle operatör değerli bir dağılımdır: Noktadaki ifadeler uygun test fonksiyonlarıyla integrallenerek tanımlanır. Sonsuz modun sıfır-noktası enerjisi toplamı da ayrıca düzenleme ve yeniden normalizasyon gerektirir. Fermiyonik modlarda komütatörler yerine uygun antikomütatörler kullanılır.

“Parçacık”, serbest alanın belirli moduna ait kuantum uyarımıdır. Etkileşimde parçacık sayısı korunmak zorunda değildir. Ayrıca farklı gözlemci ve arka planlar için pozitif frekans seçimi değişebilir; bu nedenle parçacık tanımının eğri uzayzamandaki inceliklerini bir sonraki bölümde göreceğiz.

![Alan modları, vakum ve parçacık uyarımları arasındaki ilişki.](/illustrations/qft-modlari.svg)

## Yayılma ve etkileşim

Bir **propagatör**, alan korelasyonlarını ve belirli sınır koşullarıyla uyarımın yayılmasını hesapta düzenleyen iki-noktalı nesnedir. Örneğin Feynman propagatörü zaman-sıralı vakum beklentisiyle tanımlanır:

$$
\Delta_F(x-y)=\langle0|\mathrm T\,\hat\phi(x)\hat\phi(y)|0\rangle.
$$

$\mathrm T$ zaman sıralamasını gösterir; farklı kaynaklarda propagatöre $i$ çarpanı eklenebilir. Onu tek bir parçacığın ölçülmüş yörüngesi olarak okumamalıyız. Etkileşim terimi örneğin $\lambda\phi^4/4!$ olan modelde, küçük bağlaşım için saçılma genlikleri kuvvet serisiyle düzenlenebilir. Feynman diyagramları bu terimlerin bookkeeping, yani hesap organizasyonu için çizimleridir; çizgilerin her biri doğrudan fotoğraflanmış parçacık yolları değildir [3].

## Yeniden normalizasyon ve ölçek

Döngü integrallerinde ortaya çıkan ıraksamalar önce bir **düzenleyiciyle** kontrol edilir. Eylemdeki parametrelerle ölçülebilir büyüklükler arasında tutarlı bir ilişki kurulduğunda, seçilen kuram ve mertebede sonlu tahminler elde edilir. **Yeniden normalizasyon grubu**, parametrelerin ölçek değiştiğinde nasıl dönüştüğünü inceler. Bir bağlaşımın ölçekle değişmesi, doğa yasalarının keyfî olduğu anlamına gelmez; ölçümün hangi enerji ölçeğinde yapıldığını açıkça izlememizi sağlar [3].

Gauge kuramlarında aynı fiziksel durum birden fazla alan gösterimiyle ifade edilebilir. Örneğin Yang–Mills alanlarında bu tekrarların kuantum hesabında düzenlenmesi için gauge sabitleme ve uygun koşullarda BRST simetrisi kullanılır. Bu bölüm bütün kuantum alan teorisinin yerini almaz; bu kavramları, ileride kütleçekim ve eğri uzayzamandaki alanları konuşmak için tanıtıyor.

## Güncel araştırmaya bir bağlantı

Ingoldby ve çalışma arkadaşları 2025 ön baskılarında, iki uzayzaman boyutlu $\phi^4$ modelindeki saçılmayı kuantum bilgisayarda incelemek için bir yöntem önerdi ve başlangıç durumunun hazırlanmasını iyon tuzaklı bir cihazda gösterdi [4]. Bu çalışma, 3+1 boyutlu Standart Model’in tümüyle çözüldüğü anlamına gelmez; seçilen model, durum uzayının kesilmesi ve devre kapasitesi sonucu sınırlar.

## Kaynakça

1. Dirac, P. A. M. (1927), [The Quantum Theory of the Emission and Absorption of Radiation](https://doi.org/10.1098/rspa.1927.0039).
2. Tomonaga, S. (1946), [On a Relativistically Invariant Formulation of the Quantum Theory of Wave Fields](https://doi.org/10.1143/PTP.1.27); Feynman, R. P. (1949), [Space-Time Approach to Quantum Electrodynamics](https://doi.org/10.1103/PhysRev.76.769).
3. Tong, D., [Quantum Field Theory lecture notes](https://www.damtp.cam.ac.uk/user/tong/qft.html).
4. Ingoldby, J. ve ark. (2025 ön baskısı), [Real-Time Scattering on Quantum Computers via Hamiltonian Truncation](https://arxiv.org/abs/2505.03878).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [K.01 — Kuantum mekaniğinin matematiksel temelleri](/library/k/k-01-kuantum-mekaniginin-matematiksel-temelleri/)
- [K.02 — Relativistik alan denklemleri](/library/k/k-02-relativistik-alan-denklemleri/)

<a href="/downloads/topic/k-03.md" download="topic-k-03.md">Markdown olarak indir (.md)</a>
