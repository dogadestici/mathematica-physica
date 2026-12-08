---
title: "Spinörler ve Clifford cebirleri"
description: "Clifford bağıntıları, spinör temsilleri ve eğri uzayzamanda spin bağlantısı."
contentType: topic
status: ready
topicId: "Q.06"
groupCode: "Q"
prerequisites: ["C.07", "K.02"]
prerequisiteReview: mapped
relatedTopics: ["C.07", "K.02"]
scope: |
  Clifford bağıntıları, spinör temsilleri ve eğri uzayzamanda spin bağlantısı.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Q.06" data-record-type="topic"></div>

## Bir dönüşten sonra neden eksi işareti?

Bir oku kendi çevresinde tam tur döndürürseniz eski yönüne döner. Kuantum mekaniğinde spin yarımlı bir durumun dönüşümü ise daha şaşırtıcıdır: $2\pi$ dönmede durum vektörü eksi işareti alır; ancak $4\pi$ dönmeden sonra başlangıçtaki haline döner. Eksi işareti tek başına genel faz olarak ölçülemez; karşılaştırılan yollar arasında göreli faza dönüştüğünde deneysel sonuçlara etki edebilir. Bu nedenle spinörü yalnızca “küçük bir ok” olarak düşünmek yanıltır.

Spinörlerin matematiksel tarihi 20. yüzyıl başındaki geometri çalışmalarına uzanır. Pauli 1927'de elektron spinini iki bileşenli matrislerle betimledi; Dirac 1928'de görelilikle uyumlu, uzay ve zamanda birinci mertebeden bir elektron denklemi ararken daha geniş bir matris yapısına ulaştı [1]. Clifford cebiri bu yapıların ortak dilidir.

## Clifford cebiri nedir?

$V$ bir gerçek vektör uzayı, $g$ onun üzerinde simetrik bir metrik olsun. Burada kullanacağımız işaret seçimiyle **Clifford cebiri**, vektörlerin çarpımı için

$$
vw+wv=2g(v,w)\mathbf 1
$$

bağıntısını sağlayan birleşmeli cebirdir. Burada $vw$ sıradan skaler çarpım değildir; toplama ve çarpma işlemleri olan daha geniş cebirdeki çarpımdır. Farklı kaynaklar sağ tarafa eksi işareti koyabilir. Matrislerle yapılan bir gösterime cebirin **temsili** denir.

Öklid düzleminde Pauli matrisleriyle somut bir örnek verelim:

$$
\sigma_1=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
\sigma_2=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad
\sigma_3=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$

Doğrudan çarpma $\sigma_i\sigma_j+\sigma_j\sigma_i=2\delta_{ij}I$ sonucunu verir. Dolayısıyla iki vektör için $e_1\mapsto\sigma_1$, $e_2\mapsto\sigma_2$ seçimi Öklid işaretli bağıntıyı sağlar. Bu matrislerin çarptığı iki bileşenli kompleks sütun bir spinör gösterimi için örnektir.

## Dönüşü hesaplayalım

$z$ ekseni çevresindeki $\theta$ dönmesini spin yarım temsilinde

$$
U(\theta)=e^{-i\theta\sigma_3/2}=\begin{pmatrix}e^{-i\theta/2}&0\\0&e^{i\theta/2}\end{pmatrix}
$$

ile gösterelim. $\theta=2\pi$ için $U=-I$, $\theta=4\pi$ için $U=I$. Bunun geometrik kaynağı, spin grubunun uygun dönme grubunu iki katlı örtmesidir. Spinör dönüşümü vektör dönüşümünden farklı bir temsildir; “vektörün gizli bir türü” değildir [1].

## Dirac denklemi ve eğri uzayzaman

Bu bölümde Minkowski imzasını $\eta=\mathrm{diag}(+,-,-,-)$ seçelim. Gamma matrisleri $\{\gamma^a,\gamma^b\}=2\eta^{ab}I$ sağlar. $\hbar=c=1$ birimlerinde düz uzaydaki Dirac denklemi $(i\gamma^a\partial_a-m)\psi=0$'dır. Eşleniğiyle çarpıldığında, türevlerin değişmesi ve Clifford bağıntısı sayesinde her bileşen $(\Box+m^2)\psi=0$ denklemini sağlar. Bu, Dirac denkleminin görelilikteki enerji–momentum bağıntısıyla uyumluluğunun kontrolüdür.

Eğri uzayzamanda **tetrad** $e_a{}^\mu$ her noktada yerel ortonormal çerçeveyi koordinatlara bağlar: $g^{\mu\nu}=e_a{}^\mu e_b{}^\nu\eta^{ab}$. $\gamma^\mu(x)=e_a{}^\mu\gamma^a$ ve

$$
\nabla_\mu\psi=\partial_\mu\psi+\frac14\omega_{\mu ab}\gamma^a\gamma^b\psi
$$

alınır; burada $\omega_{\mu ab}=-\omega_{\mu ba}$ seçilen konvansiyondaki spin bağlantısıdır. İşaret ve indis yerleri bağlantı tanımına göre değişebilir. Bir spinör alanını bütün manifold üzerinde tanımlamak ayrıca uygun bir **spin yapısı** gerektirebilir; her yerel tetradın varlığı bunun küresel olarak otomatik olduğu anlamına gelmez.

## Spinörün işaretini deneyde nasıl fark ederiz?

Spin-$1/2$ için birim vektör $\mathbf n$ ekseni çevresinde dönüşüm $U(\theta)=\cos(\theta/2)I-i\sin(\theta/2)\mathbf n\cdot\boldsymbol\sigma$ olsun. $\boldsymbol\sigma$ Pauli matrisleridir. $(\mathbf n\cdot\boldsymbol\sigma)^2=I$ özdeşliği, üstel serinin çift kuvvetlerini kosinüse, tek kuvvetlerini sinüse toplar. $\theta=2\pi$ için $U=-I$, $\theta=4\pi$ için $U=I$ bulunur.

Bir parçacığın bütün durumuna aynı eksi işaretini koyarsak tek bir ölçüm olasılığı değişmez. İki yoldan geçen genlikleri birleştirdiğimizde ise bir kolun işaretini değiştirmek $\lvert A+B\rvert^2$ yerine $\lvert A-B\rvert^2$ verir. Böylece göreli faz saçaklarda görülebilir. Rauch ve arkadaşları bu tür bir dönüşümün etkisini nötron girişimölçümüyle sınadı [3]. Deney, spinör dönüşümünün göreli fazını ölçer.

## Kaynakça

1. D. Tong, [*Quantum Field Theory*, Dirac denklemi ve Lorentz dönüşümleri](https://www.damtp.cam.ac.uk/user/tong/qft/qfthtml/S4.html).
2. P. A. M. Dirac, “The Quantum Theory of the Electron”, *Proceedings of the Royal Society A* **117** (1928), [doi:10.1098/rspa.1928.0023](https://doi.org/10.1098/rspa.1928.0023).
3. Rauch ve arkadaşları, [Verification of coherent spinor rotation of fermions](https://doi.org/10.1016/0375-9601(75)90798-7) (1975).

<a href="/downloads/topic/q-06.md" download="topic-q-06.md">Markdown olarak indir (.md)</a>
