---
title: "Relativistik alan denklemleri"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "K.02"
groupCode: "K"
prerequisites: ["C.07"]
prerequisiteReview: mapped
relatedTopics: ["C.07"]
scope: |
  Relativistik enerji-momentum, Klein–Gordon, Dirac, Clifford cebiri, gamma matrisleri, spinör temsilleri, Weyl/Majorana, Maxwell, Proca, Fierz–Pauli, spin-0, spin-1/2, spin-1 ve spin-2 alanları, eğri uzayzamanda alanlar, spin bağlantısı ve kovaryant Dirac operatörü.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="K.02" data-record-type="topic"></div>

## Okuma rehberi

Kuantum mekaniğinde enerjiyi $i\hbar\partial_t$, momentumu $-i\hbar\nabla$ işlemleriyle ilişkilendiririz. Özel görelilik ise enerji ve momentumun hangi bağıntıyı sağlaması gerektiğini söyler. Peki bu iki fikri aynı denklemde birleştirdiğimizde nasıl alan denklemleri ortaya çıkar?

1926’da relativistik enerji bağıntısından türeyen ve bugün Klein–Gordon denklemi denilen ikinci mertebe skaler dalga denklemi çeşitli araştırmacıların çalışmalarıyla ortaya çıktı. Paul Dirac 1928’de farklı bir soru sordu: Hem zamanda hem uzayda birinci mertebeden, görelilikle uyumlu bir elektron denklemi kurulabilir mi [1]? Bu isteğin bedeli, dalga fonksiyonunun tek sayı yerine birden fazla bileşen taşıması ve katsayıların sıradan sayılar yerine matris olmasıydı.

Dirac denkleminin negatif enerjili çözümlerinin fiziksel yorumu hemen bugünkü biçimine kavuşmadı. Antiparçacık düşüncesi ve kuantum alan kuramı sonraki gelişmelerle netleşti; 1932’de Anderson’ın pozitron gözlemi bu tarihin deneysel bir dönüm noktasıdır [2]. Tarihsel denklemi bugünkü alan kuramının bütün yorumlarıyla aynı anda ortaya çıkmış gibi okumayalım.

## Klein–Gordon denklemi

$(-,+,+,+)$ imzası ve $c=\hbar=1$ seçelim. $\Box=-\partial_t^2+\nabla^2$ ile kütlesi $m$ olan bir skaler alan için

$$
(\Box-m^2)\phi=0.
$$

$\phi=e^{-iEt+i\mathbf p\cdot\mathbf x}$ deneme çözümünü koyarsak $\Box\phi=(E^2-\mathbf p^2)\phi$ ve

$$
E^2=\mathbf p^2+m^2
$$

bulunur. Bu bağıntının $E=\pm\sqrt{\mathbf p^2+m^2}$ çözümleri vardır. Relativistik tek parçacık yorumundaki olasılık yoğunluğu güçlükleri, kuantum alan kuramında alan ve parçacık–antiparçacık yapısı üzerinden yeniden ele alınır; negatif dalın varlığını doğrudan “negatif olasılık” diye adlandırmak yeterli değildir.

## Dirac’ın karekök sorusu

Şimdi $\{\gamma^\mu,\gamma^\nu\}=-2\eta^{\mu\nu}I$ konvansiyonunu seçelim; $\{A,B\}=AB+BA$, $I$ birim matristir. Bu seçimin $(-,+,+,+)$ imzayla birlikte yazıldığına dikkat edelim. Dirac denklemi

$$
(i\gamma^\mu\partial_\mu-m)\psi=0
$$

olsun. Soldan $(i\gamma^\nu\partial_\nu+m)$ uygularsak, sabit düz uzay matrisleri ve birbirleriyle komütatif türevler için

$$
(i\gamma^\nu\partial_\nu+m)(i\gamma^\mu\partial_\mu-m)\psi
=(\Box-m^2)\psi=0.
$$

Antisimetrik matris birleşimi simetrik $\partial_\mu\partial_\nu$ ile büzülünce kaybolur. Böylece Dirac denkleminin her bileşeni uygun Klein–Gordon denklemini sağlar; tersi genel olarak doğru değildir, çünkü birinci mertebe denklem bileşenler arasında ek ilişki getirir. $\psi$ bir spinördür; Lorentz dönüşümünde sıradan dört-vektör gibi dönüşmez.

## Spin ve farklı alanlar

Klein–Gordon denklemi skaler alan için temel bir örnektir. Dirac denklemi kütleli spin-$1/2$ alanı, Maxwell denklemleri kütlesiz spin-1 elektromanyetik alanı; uygun Proca denklemi kütleli spin-1 alanı açıklar. Fierz–Pauli kuramı düz uzayda serbest kütleli spin-2 alanın ayrı bir örneğidir. Spin yalnız dalga fonksiyonundaki indis sayısı okunarak belirlenmez; Lorentz/Poincaré dönüşümleri ve kısıtlar da önemlidir.

Kütlesiz spinörleri sol ve sağ **Weyl** bileşenlerine ayırabiliriz. **Majorana** koşulu ise uygun boyut ve gösterimde bir spinörü yük eşleniğiyle ilişkilendiren başka bir koşuldur. Weyl ve Majorana sözcükleri her bağlamda birbirinin eşanlamlısı değildir. Eğri uzayzamanda spinör yazmak için yerel tetrad ve spin bağlantısı seçilir; sıradan türevin yerine uygun spinör kovaryant türevi geçer. Bağlantının varlığı, küresel bir spin yapısının her manifold üzerinde otomatik bulunduğu anlamına gelmez.

![Klein–Gordon ve Dirac denklemlerinin enerji–momentum bağıntısına bağlanması.](/illustrations/relativistik-alanlar.svg)

## Bugünkü bağlantı

Relativistik alanlar yalnız düz uzayda kullanılmaz: Kara delik çevresindeki skaler ve spinör alanların saçılması, genel görelilik ile kuantum alan kuramı arasındaki sınırın da araştırılmasıdır. Alkhateeb, Edwards ve Caudano 2026’da iki boyutlu eğri uzayzaman modellerinde fermiyon çift üretimini hesaplamalı kuantum alan kuramıyla inceledi [3]. Bu, seçilen model ve vakum tanımlarıyla sınırlı kuramsal bir hesaplamadır; her eğri uzayzamanda parçacık üretildiğinin deneysel kanıtı değildir.

## Kaynakça

1. Dirac, P. A. M. (1928), [The Quantum Theory of the Electron](https://doi.org/10.1098/rspa.1928.0023).
2. Anderson, C. D. (1933), [The Positive Electron](https://doi.org/10.1103/PhysRev.43.491).
3. Alkhateeb, M., Edwards, J. P. ve Caudano, Y. (2026), [Computational quantum field theory for fermion pair creation in two-dimensional curved spacetimes](https://doi.org/10.1103/gb8d-kqc5).
4. Tong, D., [Quantum Field Theory lecture notes](https://www.damtp.cam.ac.uk/user/tong/qft.html), Klein–Gordon ve Dirac alanları.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [C.07 — Lie grupları ve Lie cebirleri](/library/c/c-07-lie-gruplari-ve-lie-cebirleri/)

<a href="/downloads/topic/k-02.md" download="topic-k-02.md">Markdown olarak indir (.md)</a>
