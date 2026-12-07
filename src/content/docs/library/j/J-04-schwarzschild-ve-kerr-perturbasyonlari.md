---
title: "Schwarzschild ve Kerr pertürbasyonları"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "J.04"
groupCode: "J"
prerequisites: ["E.01", "E.03"]
prerequisiteReview: mapped
relatedTopics: ["E.01", "E.03"]
scope: |
  Küresel/tensörel harmonikler, odd/even parity, Regge–Wheeler, Zerilli, master variables, etkin potansiyeller, isospectrality, spin-weighted spheroidal harmonics, Teukolsky master equation, spin ağırlıkları, Teukolsky–Starobinsky özdeşlikleri, metric reconstruction. Gerekli Frobenius ve Heun yöntemlerini bağlam içinde anlat.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="J.04" data-record-type="topic"></div>

## Okuma rehberi

Schwarzschild veya Kerr metriği, ideal bir kara deliğin tam bir çözümünü verir. Peki üzerine küçük bir darbe geldiğinde ne olur? Geometri eski durumuna yaklaşır mı, küçük bozulma büyür mü ve dışarı hangi dalgalar yayılır? Bu sorular kara deliğin yalnızca “fotoğrafını” değil, değişime verdiği tepkiyi de incelememizi gerektirir.

Tullio Regge ve John Wheeler 1957’de Schwarzschild geometrisinin küçük, küresel olmayan bozulmalarını araştırdı [1]. Soruları temeldi: Küresel bir çözüm ufak bir bozulma karşısında anlamlı kalacak mı? Frank Zerilli 1970’te diğer parite sektörünü ayrıştırarak bu araştırma çizgisini geliştirdi [2]. Kerr dönmeye başladığında küresel simetri kaybolur ve problem zorlaşır. Saul Teukolsky 1973’te Newman–Penrose değişkenlerini kullanarak Kerr üzerinde belirli alanların ayrılmış denklemlerini elde etti [3]. Bir çözümün bulunması ile onun kararlılığının anlaşılması arasındaki mesafe böylece görünür oldu.

## Schwarzschild: harmonikler ve parite

Arka planın küresel simetrisi, açısal bağımlılığı küresel harmoniklere ayırmamızı sağlar. $Y_{\ell m}(\theta,\phi)$ skaler harmonik, $\ell=0,1,2,\ldots$ ve $m=-\ell,\ldots,\ell$ olsun. Metrik pertürbasyonu için bunlardan vektör ve tensör harmonikleri de kurulur. Kürenin antipodal dönüşümünde parçalar davranışlarına göre **çift (polar)** ve **tek (eksenel) parite** sektörlerine ayrılır.

$\ell=0,1$ için ayrı gauge ve parametre değişimi durumları vardır; radyatif kütleçekim sektörüne ait aşağıdaki ana değişkenleri doğrudan $\ell\geq2$ için kullanacağız. Gauge seçimi hesapları sadeleştirir ama fiziksel sonucun yalnızca seçtiğimiz koordinatlardan kaynaklanmadığını ayrıca kontrol etmeliyiz [4].

## Regge–Wheeler denklemi

$G=c=1$, $M>0$, $f(r)=1-2M/r$ ve kaplumbağa koordinatı

$$
r_*=r+2M\ln\left(\frac{r}{2M}-1\right),\qquad r>2M
$$

olsun. Türevi $dr_*/dr=1/f$'dir. Uygun tek-pariteli ana değişken $\Psi_{\rm RW}$, vakum Schwarzschild dış bölgesinde

$$
\left(-\partial_t^2+\partial_{r_*}^2-V_{\rm RW}(r)\right)\Psi_{\rm RW}=0,
\qquad V_{\rm RW}=f\left[\frac{\ell(\ell+1)}{r^2}-\frac{6M}{r^3}\right]
$$

sağlar [1]. Denklem bir boyutlu dalga denklemine benzer; $V_{\rm RW}$ geometrinin oluşturduğu etkin saçılma potansiyelidir, parçacığın klasik mekanikteki potansiyeliyle özdeş bir enerji değildir. $r_*$ ufka yaklaşırken $-\infty$'ye, uzakta $+\infty$'ye gider; bu davranış koordinatın kendisine aittir.

Örnek olarak $\ell=2$ ve $r=3M$ için $f=1/3$ ve

$$
V_{\rm RW}(3M)=\frac13\left(\frac{6}{9M^2}-\frac{6}{27M^2}\right)=\frac{4}{27M^2}.
$$

Potansiyelin pozitif olması tek başına her türlü doğrusal veya doğrusal olmayan pertürbasyona karşı kapsamlı bir kararlılık teoremi değildir; sınır koşulları ve ele alınan sektör belirtilmelidir.

![Schwarzschild etkin potansiyelinin sıfıra yaklaşan uçları ve saçılma bölgesi.](/illustrations/regge-wheeler-potansiyeli.svg)

## Zerilli ve iki sektör

Çift-pariteli vakum pertürbasyonları uygun gauge-değişmez ana değişkenle Zerilli denklemine indirgenir [2, 4]. $\lambda=(\ell-1)(\ell+2)/2$ alırsak kullanılan bir normalizasyonda

$$
V_Z=\frac{2f\,[\lambda^2(\lambda+1)r^3+3\lambda^2Mr^2+9\lambda M^2r+9M^3]}
{r^3(\lambda r+3M)^2}.
$$

Tek ve çift parite denklemlerinin potansiyelleri aynı görünmez; fakat dört boyutlu Schwarzschild vakumunda uygun dönüşüm ve sınır koşulları altında karşılık gelen kuazinormal mod tayfları ilişkilidir. Bu **izotayflılık** sonucu keyfî maddeye, sınıra veya değiştirilmiş kurama sorgusuz genellenmez [4].

## Kerr ve Teukolsky

Kerr’de tam küresel simetri yerine durağanlık ve eksenel simetri vardır. Teukolsky, uygun Newman–Penrose Weyl veya alan bileşenleri için ayrılabilen bir ana denklem elde etti [3]. Yaygın bir ayrıştırma

$$
\Psi_s=e^{-i\omega t}e^{im\phi}\,{}_sS_{\ell m}(\theta;a\omega)\,R_s(r)
$$

şeklindedir. $s$ spin ağırlığı, $\omega$ frekans, $m$ eksenel indis, $a$ Kerr dönme parametresi; ${}_sS_{\ell m}$ spin ağırlıklı sferoidal harmoniktir. Kütleçekim pertürbasyonunda uygun tetrad ve ölçeklemeyle $s=\pm2$ kullanılır. Bu biçim ayrılabilirliği ifade eder; radyal ve açısal denklemlerin ve sınır koşullarının ayrıca çözülmesi gerekir.

Denklemlerin düzenli tekil noktaları çevresinde **Frobenius açılımı** kullanılabilir: Çözüm bir kuvvet $z^p$ ile seri çarpımı olarak aranır ve indis denklemi $p$'yi belirler. Kerr radyal denklemi uygun değişkenlerde Heun türü özel fonksiyonlarla da ilişkilidir; hangi denklem ve limitin kullanıldığı belirtilmeden tek bir evrensel Heun formülü yoktur.

2025’te Antoniou, Gualtieri ve Pani belirli kuadratik kütleçekim kara deliklerinde eksenel pertürbasyonların modlarını hesapladı [5]. Bu çalışma Einstein teorisindeki Schwarzschild sonucunun her değiştirilmiş kuramda aynı kaldığını göstermez; tam tersine farklı teorilerde kararlılığın yeniden sınanması gerektiğini örnekler.

## Kaynakça

1. Regge, T. ve Wheeler, J. A. (1957), [Stability of a Schwarzschild Singularity](https://doi.org/10.1103/PhysRev.108.1063).
2. Zerilli, F. J. (1970), [Effective Potential for Even-Parity Regge-Wheeler Gravitational Perturbation Equations](https://doi.org/10.1103/PhysRevLett.24.737).
3. Teukolsky, S. A. (1973), [Perturbations of a rotating black hole](https://doi.org/10.1086/152444).
4. Martel, K. ve Poisson, E. (2005), [Gravitational perturbations of the Schwarzschild spacetime](https://arxiv.org/abs/gr-qc/0502028).
5. Antoniou, G., Gualtieri, L. ve Pani, P. (2025), [Gravitational quasinormal modes of black holes in quadratic gravity](https://arxiv.org/abs/2412.15037).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [E.01 — Schwarzschild uzayzamanı](/library/e/e-01-schwarzschild-uzayzamani/)
- [E.03 — Kerr uzayzamanının geometrisi](/library/e/e-03-kerr-uzayzamaninin-geometrisi/)

<a href="/downloads/topic/j-04.md" download="topic-j-04.md">Markdown olarak indir (.md)</a>
