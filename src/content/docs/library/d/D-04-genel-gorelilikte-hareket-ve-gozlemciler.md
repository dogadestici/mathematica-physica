---
title: "Genel görelilikte hareket ve gözlemciler"
description: "Açıklamalar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "D.04"
groupCode: "D"
prerequisites: ["D.01", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["C.04", "D.01"]
scope: |
  Serbest düşme, geodezikler, test parçacığı varsayımı, geodezik Hamiltonian, dört-hız ve dört-ivme, gözlemcinin enerji ölçümü, tetrad ve fiziksel bileşenler, kütleçekimsel kırmızıya kayma, Doppler, etkin potansiyeller, geodezik sapma ve gelgit kuvvetleri. Kütleli ve kütlesiz hareketin ayrı koşulları.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="D.04" data-record-type="topic"></div>

## Okuma rehberi

Bir uzayzamanda metrik verildiğinde bir saatin ne kadar süre işleyeceğini ve serbest bırakılan bir cismin hangi yolu izleyeceğini sorabiliriz. Fakat koordinatlarda görünen hız ile bir gözlemcinin gerçekten ölçtüğü hız aynı şey değildir. Bu bölüm bu ayrımı kurar [1, 2]. İşaret $(-,+,+,+)$, birimler $c=1$ olsun.

Bir asansörün içinde serbestçe düşen iki cisim düşünelim. Kısa bir süre boyunca, küçük bir bölgede, bunların kütleçekimsiz ortamdaymış gibi davrandığını söyleyebiliriz. Fakat daha büyük bir bölgede cisimlerin yolları birbirine yaklaşabilir veya uzaklaşabilir: Dünya’nın merkezine doğru düşen farklı doğrultular tam paralel değildir.

Einstein ve Grossmann’ın kütleçekimde hareketi koordinatlardan bağımsız ifade etme çabası, bu tür sorulara giden tarihsel yolun bir parçasıydı [tarihsel inceleme](https://link.springer.com/article/10.1007/s13194-020-00332-7). Şimdi tek bir test cisminin geodeziğini ele alacağız. “Test” demek, cismin kendi kütleçekim etkisini burada ihmal ettiğimiz anlamına gelir; komşu yolların göreli ivmesini ayrıca incelemek gerekir.

## Serbest hareket ve dört-hız

**Test parçacığı**, kendi kütleçekiminin ve çevre üzerindeki geri etkisinin ihmal edildiği idealizasyonudur. Yüksüz, spinsiz ve başka kuvvet uygulanmayan böyle bir parçacık zamansı geodezik izler. Dünya çizgisi $x^\mu(\tau)$, öz zamanı $\tau$ ve dört-hızı $u^\mu=dx^\mu/d\tau$ olsun. O zaman

$$
g_{\mu\nu}u^\mu u^\nu=-1,\qquad u^\nu\nabla_\nu u^\mu=0.
$$

İkinci eşitlik, hızın yol boyunca paralel taşındığını söyler. Koordinatlarla yazınca $\ddot x^\mu+\Gamma^\mu{}_{\alpha\beta}\dot x^\alpha\dot x^\beta=0$ elde edilir; nokta $\tau$'ya göre türevdir. Kuvvet etkisindeki gözlemci için dört-ivme $a^\mu=u^\nu\nabla_\nu u^\mu$ sıfır olmak zorunda değildir. Normalizasyonun türevi $u_\mu a^\mu=0$ verir.

Işık için öz zaman parametre olamaz. Işıksı geodeziği afin parametre $\lambda$ ve $k^\mu=dx^\mu/d\lambda$ ile yazarız: $k^\mu k_\mu=0$, $k^\nu\nabla_\nu k^\mu=0$. Afin parametrenin ölçeği seçime bağlıdır; fiziksel foton momentumu ayrıca belirlenmelidir.

## Gözlemci ne ölçer?

Geleceğe yönelmiş birim dört-hızı $u$ olan gözlemcinin, dört-momentumu $p$ olan parçacık için ölçtüğü enerji

$$
E_{\rm obs}=-p_\mu u^\mu
$$

olur. Tek bir olayda yapılan bu ölçüm farklı gözlemciler için farklıdır. **Tetrad**, gözlemcinin zaman yönü $e_{(0)}=u$ ve üç dik uzaysal yönünden oluşan, $g(e_{(a)},e_{(b)})=\eta_{ab}$ koşulunu sağlayan yerel bazdır. Bu bazdaki bileşenler, koordinat isimlerinden bağımsız olarak yerel ölçümle ilişkilendirilebilir.

## Kırmızıya kayma

Durağan bir uzayzamanda zaman ötelemesine karşılık gelen Killing alanı $\xi=\partial_t$ ve ışık momentumu $p$ için $-p\cdot\xi$ geodezik boyunca korunur. $g_{tt}<0$ olan bölgede, sabit uzaysal koordinatlarda duran gözlemcinin $u=\xi/\sqrt{-g_{tt}}$ olduğu kabulüyle

$$
\frac{\nu_{\rm alıcı}}{\nu_{\rm kaynak}}=\sqrt{\frac{-g_{tt}(\mathrm{kaynak})}{-g_{tt}(\mathrm{alıcı})}}.
$$

Bu sonuç kaynak ve alıcının bu durağan gözlemciler olması, aynı Killing alanıyla ilişkilendirilmesi ve ışığın aralarında serbest yayılması koşullarına bağlıdır. Hareketli kaynak ya da alıcıda Doppler etkisi de hesaba katılır. Sıklık $\nu$ ve foton enerjisi $E=h\nu$ ile ilişkilidir.

## Yörüngeyi potansiyelle okumak

Schwarzschild dış bölgesinde $f(r)=1-2M/r$, $r>2M$, ekvator düzlemindeki birim kütleli geodezik için korunan enerji $E=f\,dt/d\tau$ ve açısal momentum $L=r^2d\varphi/d\tau$ olsun. Norm koşulundan

$$
\left(\frac{dr}{d\tau}\right)^2+f(r)\left(1+\frac{L^2}{r^2}\right)=E^2
$$

çıkar. İkinci terim **etkin potansiyeldir**: radyal hareketin ancak $E^2$ bu değerden küçük olmadığı yerlerde gerçekleşebileceğini gösterir. Bu grafik gerçek bir kuvvet potansiyelinin bütün anlamlarını otomatik olarak taşımaz; belirli korunan $L$ ve koordinatlar için radyal denklemin yeniden yazılmasıdır.

![Komşu serbest düşme yollarının birbirine yaklaşmasını gösteren şema.](/illustrations/genel-gorelilik-gelgit.svg)

Komşu geodezikler arasındaki $\xi^\mu$ ayrımı, $D^2\xi^\mu/d\tau^2=-R^\mu{}_{\nu\alpha\beta}u^\nu\xi^\alpha u^\beta$ ile gelişir. Burada eğrilik işareti önceki bölümdeki tanımla aynıdır. Bu **geodezik sapma** denklemi gelgit etkisini yerel olarak anlatır; $\xi$ komşu yolları karşılaştıran uygun ayrım alanıdır.

## Hamiltonyen bakış

Kanonik momentum $p_\mu$ ile $H=\tfrac12g^{\mu\nu}p_\mu p_\nu$ seçilirse Hamilton denklemleri afin parametreli geodezikleri verir. Kütleli bir parçacık için $H=-m^2/2$, ışık için $H=0$ kütle-kabuğu koşuludur. Parametre seçimi ile fiziksel momentumun normalizasyonu birbirinden ayrılmalıdır.

Brook ve Stevens’ın [2025 ön baskısı](https://arxiv.org/abs/2504.04674), Kerr geodeziklerinin uzatılabilirliğini farklı uzayzaman bölgelerinde inceliyor. Böylece yerel hareket denklemini bilmenin, yolun küresel olarak ne kadar sürdüğünü cevaplamak için neden tek başına yeterli olmadığını görüyoruz.

## Kaynakça

1. David Tong, [*General Relativity*, §§1 ve 4](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S1.html): geodezikler, gözlemciler ve korunan nicelikler.
2. Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019): geodezik sapma ve Schwarzschild yörüngeleri.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.01 — Özel görelilikten genel göreliliğe](/library/d/d-01-ozel-gorelilikten-genel-gorelilige/)
- [C.04 — Bağlantılar, paralel taşıma ve geodezikler](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/)

<a href="/downloads/topic/d-04.md" download="topic-d-04.md">Markdown olarak indir (.md)</a>
