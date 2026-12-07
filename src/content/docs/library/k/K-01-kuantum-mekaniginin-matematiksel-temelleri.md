---
title: "Kuantum mekaniğinin matematiksel temelleri"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "K.01"
groupCode: "K"
prerequisites: ["A.04", "C.07"]
prerequisiteReview: mapped
relatedTopics: ["A.04", "C.07"]
scope: |
  Klasik/kuantum durum uzayı, Hilbert uzayı, gözlenebilir ve operatörler, özdeğerler, self-adjoint/unbounded operatörler ve tanım kümeleri, spektral teorem, komütatör, belirsizlik, Schrödinger denklemi, Heisenberg/Schrödinger resimleri, üniter temsiller, kuantum integrallenebilirliği ve süperintegrallenebilirliği, dejenerasyon ve gizli simetri.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="K.01" data-record-type="topic"></div>

## Okuma rehberi

Bir klasik parçacığı betimlerken konumunu ve momentumunu aynı anda bir faz uzayı noktasıyla temsil ederiz. Kuantum mekaniğinde ise durum, olası ölçüm sonuçlarının olasılıklarını belirleyen farklı bir matematiksel yapı ile temsil edilir. Bu bölümde önce bu yapıyı tanımlayacak, sonra bir parçacığın kutudaki enerji düzeylerini birlikte hesaplayacağız.

1925’te Werner Heisenberg atomların gözlenebilir tayf çizgilerini açıklamaya çalışırken yeni bir hesap düzeni önerdi; Max Born ve Pascual Jordan bu düzenin matrislerle ilişkisini geliştirdi [1]. 1926’da Erwin Schrödinger başka bir yoldan dalga mekaniğini kurdu. Başlangıçta iki yaklaşımın birbirinden çok farklı görünmesi şaşırtıcı değildi: Biri matrislerden, diğeri dalga fonksiyonlarından yola çıkıyordu. Fakat uygun koşullarda aynı fiziksel kuramın farklı matematiksel ifadeleri oldukları anlaşıldı [2].

Max Born da 1926’da dalga fonksiyonunun karesini olasılıkla ilişkilendiren yorumu önerdi [3]. Bu tarih sırası önemlidir: Bir diferansiyel denklem yazmakla onun ölçüm sonuçları hakkında ne söylediğini açıklamak aynı adım değildir.

## Durum, iç çarpım ve ölçüm

Bir **Hilbert uzayı**, iç çarpımı bulunan ve bu iç çarpımın verdiği norma göre tam olan karmaşık vektör uzayıdır. Tamlık, birbirine giderek yaklaşan uygun dizilerin limitinin yine uzayda bulunması demektir. Durum için normalize edilmiş $|\psi\rangle$ seçersek $\langle\psi|\psi\rangle=1$. Birbirinden yalnızca genel bir fazla ayrılan $|\psi\rangle$ ve $e^{i\alpha}|\psi\rangle$ aynı saf fiziksel durumu temsil eder.

Bir boyutta konum gösteriminde $\psi(x)=\langle x|\psi\rangle$ kullanılır ve uygun durumlar için

$$
\int_{-\infty}^{\infty}|\psi(x)|^2\,dx=1.
$$

$|\psi(x)|^2dx$, uygun konum ölçümünde $x$ yakınındaki küçük aralıkta sonuç elde etme olasılığıdır. Kesin konum özdurumları sıradan normalize edilebilir Hilbert uzayı vektörleri değil, uygun genişletilmiş çerçevede kullanılan genelleştirilmiş durumlardır.

## Gözlenebilir ve operatörün tanım kümesi

Bir gözlenebilir, uygun matematiksel koşullarda **öz-eşlenik** bir operatörle temsil edilir. Öz-eşleniklik, yalnız sembolik olarak $\hat A=\hat A^\dagger$ yazmak değildir: Operatörün ve eşleniğinin tanım kümelerinin de uyuşması gerekir. Özellikle konum, momentum ve Hamiltonyen gibi sınırsız operatörlerde sınır koşulları ve tanım kümesi önemlidir. Spektral teorem, ayrık veya sürekli olabilen ölçüm sonuçlarını ve olasılıklarını düzenler [4].

Bir boyutta uygun düzgün dalga fonksiyonları üzerinde

$$
(\hat x\psi)(x)=x\psi(x),\qquad
(\hat p\psi)(x)=-i\hbar\frac{d\psi}{dx},\qquad
[\hat x,\hat p]\psi=i\hbar\psi.
$$

Son eşitliği uygun ortak tanım kümesinde anlayalım. İki işlemin sırası farklı sonuç verdiği için genel olarak $\Delta x\,\Delta p\geq\hbar/2$ belirsizlik bağıntısı elde edilir. Bu, bir deneyin yalnızca kötü tasarlanmış olmasına dair iddia değildir; durumdaki iki dağılımın standart sapmalarına ilişkin matematiksel bir sonuçtur.

## Kutudaki parçacığı çözelim

$0<x<L$ aralığında potansiyeli sıfır, dışında sonsuz kabul edilen ideal kutuda dalga fonksiyonu $\psi(0)=\psi(L)=0$ koşullarını sağlar. Durağan Schrödinger denklemi

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}=E\psi
$$

ve sınır koşulları

$$
\psi_n(x)=\sqrt{\frac2L}\sin\!\left(\frac{n\pi x}{L}\right),\qquad
E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},\quad n=1,2,\ldots
$$

sonucunu verir. $n=0$ yalnız sıfır fonksiyonunu verdiği için fiziksel normalize durum değildir. Ayrık enerji değerleri, sınır koşullarının izin verdiği özfonksiyonlarla ilişkilidir; her kuantum sisteminin enerji tayfı bütünüyle ayrık değildir.

![Kutudaki ilk üç enerji düzeyi ve dalga fonksiyonları için şematik çizim.](/illustrations/kuantum-kutu.svg)

## Zaman, simetri ve araştırma

Schrödinger resminde durum $i\hbar\partial_t|\psi\rangle=\hat H|\psi\rangle$ ile evrilir; öz-eşlenik ve zamandan bağımsız uygun Hamiltonyen için evrim üniterdir. Heisenberg resminde uygun koşullarda aynı fiziksel tahminler operatörlerin zaman evrimiyle ifade edilir. Hidrojen atomundaki enerji dejenerasyonu ve Runge–Lenz yapısı, klasik gizli simetri ile kuantum tayfı arasında bağlantı örneğidir; kuantum operatör sıralaması ve tanım kümeleri ayrıca kontrol edilmelidir.

2025’te Vieira, Ramanathan ve Cabello, Bell eşitsizliklerinin yorumunda farklı gizli değişken varsayımlarının nasıl sınanabileceğini kuramsal olarak inceledi [5]. Bu çalışma belirli varsayımlarla önerilen sınamalara ilişkindir; “gerçekliğin bütün biçimleri deneyle çürütüldü” anlamına gelmez.

## Kaynakça

1. Heisenberg, W. (1925), [Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen](https://doi.org/10.1007/BF01328377).
2. Schrödinger, E. (1926), [Quantisierung als Eigenwertproblem](https://doi.org/10.1002/andp.19263840404).
3. Born, M. (1926), [Zur Quantenmechanik der Stoßvorgänge](https://doi.org/10.1007/BF01397477).
4. Hall, B. C., [Quantum Theory for Mathematicians](https://doi.org/10.1007/978-1-4614-7116-5).
5. Vieira, C., Ramanathan, R. ve Cabello, A. (2025), [Test of the physical significance of Bell non-locality](https://www.nature.com/articles/s41467-025-59247-7).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [A.04 — Hamilton formalizmi](/library/a/a-04-hamilton-formalizmi/)
- [C.07 — Lie grupları ve Lie cebirleri](/library/c/c-07-lie-gruplari-ve-lie-cebirleri/)

<a href="/downloads/topic/k-01.md" download="topic-k-01.md">Markdown olarak indir (.md)</a>
