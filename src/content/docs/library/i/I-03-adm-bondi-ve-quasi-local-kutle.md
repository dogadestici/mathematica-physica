---
title: "ADM, Bondi ve quasi-local kütle"
description: "ADM ve Bondi kütleleri, asimptotik sınırlar ve yarı yerel enerji kavramı."
contentType: topic
status: ready
topicId: "I.03"
groupCode: "I"
prerequisites: ["D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03"]
scope: |
  Asimptotik düzlük, uzaysal ve null sonsuzluk, ADM enerji/momentum, Hamiltonyen sınır terimleri, Bondi kütlesi ve kütle kaybı, dalgalar, Misner–Sharp ve Brown–York, farklı kütle tanımlarının koşulları ve karşılaştırılması.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="I.03" data-record-type="topic"></div>

## Okuma rehberi

Bir kütleçekim dalgası uzaklara enerji taşıyorsa, onu yayan sistemin kütlesi azalır mı? Bu soru 20. yüzyılın ortasında ciddi bir tartışmaydı: Dalgalar koordinat seçiminden ibaret bir görünüm olabilir miydi, yoksa fiziksel enerji gerçekten taşınabilir miydi? Cevap, enerjiyi nerede ve hangi gözlemci ailesiyle tanımladığımızı dikkatle söylemeyi gerektirdi.

Arnowitt, Deser ve Misner 1960’ların başında genel göreliliğin Hamiltonyen yapısını inceleyerek uygun uzaysal sonsuzda enerji ve momentum tanımladı [1]. Hermann Bondi, M. G. J. van der Burg ve A. W. K. Metzner 1962’de dışarı yayılan kütleçekim dalgalarını ve uzaklara enerji akışını araştırdı [2]. Bu iki çalışma birbirinin rakibi değildi: Farklı sonsuzlara farklı geometrik sorular soruyorlardı.

## İki tür sonsuzluk

**Asimptotik düzlük**, uygun anlamda uzaklarda geometrinin Minkowski uzayzamanına yaklaşmasıdır. Ancak “uzağa gitmek” tek bir işlem değildir. Bir uzaysal kesitte aynı anda uzaklaşmak **uzaysal sonsuza**, dışarı giden ışığı izleyerek uzaklaşmak ise **gelecek ışıksı sonsuza** götürür. İlkinde ADM enerjisi, ikincisinde gecikmiş zamanla değişebilen Bondi kütlesi doğal biçimde ortaya çıkar. Uygun eşleştirme koşulları yoksa iki ifadeyi yalnızca isimleri benziyor diye aynı sayamayız [1, 2].

![Uzaysal ve ışıksı sonsuzda kütle tanımlarının şematik karşılaştırılması.](/illustrations/adm-bondi-enerji.svg)

## ADM enerjisi: uzaysal sınıra bakmak

$G=c=1$ ve asimptotik Kartezyen koordinatlar kullanıp bir uzaysal dilimin metriğini $h_{ij}=\delta_{ij}+\gamma_{ij}$ yazalım. $\gamma_{ij}$ uygun hızla sıfıra giden sapmadır; $i,j=1,2,3$. İlgili düşme ve düzgünlük koşulları altında ADM enerjisi

$$
E_{\rm ADM}=\frac1{16\pi}\lim_{r\to\infty}
\int_{S_r}(\partial_jh_{ij}-\partial_i h_{jj})n^i\,dS
$$

ile verilir. $n^i$ dış birim normal ve $dS$ büyük koordinat küresinin Öklidyen yüzey elemanıdır. Tekrar eden indisler toplanır. Bu formül keyfî koordinatlarda veya keyfî asimptotik davranışta dönüşmeden kullanılacak bir reçete değildir.

Örnek olarak izotropik koordinatlarda Schwarzschild uzaysal metriğinin uzak alan açılımını $h_{ij}=(1+2M/r)\delta_{ij}+O(r^{-2})$ alalım. Burada $\partial_jh_{ij}=2M\partial_i(1/r)$ ve $\partial_i h_{jj}=6M\partial_i(1/r)$. Fark $-4M\partial_i(1/r)=4Mn_i/r^2$ olur. Küre üzerinde integral $16\pi M$ verdiğinden $E_{\rm ADM}=M$ bulunur. $M$ geometrik kütledir.

## Bondi kütlesi: dalga dışarı giderken

$u$ dışarı giden ışık yüzeylerini etiketleyen **gecikmiş zaman**, $M_B(u)$ Bondi kütlesi olsun. Uygun vakum ve normalizasyonlarda Bondi haber tensörü $N_{AB}$ ile

$$
\frac{dM_B}{du}=-\frac1{32\pi}\int_{S^2}N_{AB}N^{AB}\,d\Omega\leq0.
$$

$A,B$ birim iki-kürenin açısal indisleri, $d\Omega$ onun alan elemanıdır. Haber tensörü ilgili radyatif geometrik verinin zaman değişimini ölçer; bu formülde $N_{AB}$ standart Bondi kayma tensörünün $u$ türevidir. Katsayı, farklı kaynakların haber ve kayma normalizasyonuna göre değişebilir. Madde de ışıksı sonsuza enerji taşıyorsa uygun ek akı terimi gerekir. Eksi işareti, radyasyon dışarı giderken sistemin Bondi kütlesinin azalmasını anlatır [2].

## Sonlu bir yüzeyde kütle

Bir küreyi sonsuza götürmek zorunda mıyız? Küresel simetri varsa **Misner–Sharp kütlesi**, alan yarıçapı $R$ kullanılarak

$$
1-\frac{2m_{\rm MS}}{R}=g^{ab}(\partial_aR)(\partial_bR)
$$

ile tanımlanabilir [3]. Bu tanım, küresel simetrinin sağladığı özel geometrik yapıya dayanır. Schwarzschild’de $R=r$ ve $g^{rr}=1-2M/r$ olduğundan $m_{\rm MS}=M$. Brown–York enerjisi ise uygun sınır eylemi ve referans geometrisiyle sonlu bir yüzeye enerji iliştirmenin başka bir yoludur [4]; iki tanım genel olarak aynı olmak zorunda değildir.

2024’te Rignon-Bret ve Speziale ışınımlı uzayzamanların asimptotik yük cebirini inceledi [5]. Bondi kütlesinin tek bir sayıdan daha geniş bir asimptotik simetri yapısına yerleşmesi, bu klasik sorunun hâlâ araştırıldığını gösterir; sonuçlar kullanılan sınır ve yük reçetesine bağlıdır.

## Kaynakça

1. Arnowitt, R., Deser, S. ve Misner, C. W. (1962), [The Dynamics of General Relativity](https://arxiv.org/abs/gr-qc/0405109).
2. Bondi, H., van der Burg, M. G. J. ve Metzner, A. W. K. (1962), [Gravitational waves in general relativity VII](https://doi.org/10.1098/rspa.1962.0161).
3. Misner, C. W. ve Sharp, D. H. (1964), [Relativistic Equations for Adiabatic, Spherically Symmetric Gravitational Collapse](https://doi.org/10.1103/PhysRev.136.B571).
4. Brown, J. D. ve York, J. W. (1993), [Quasilocal energy and conserved charges derived from the gravitational action](https://arxiv.org/abs/gr-qc/9209012).
5. Rignon-Bret, A. ve Speziale, S. (2024), [Centerless BMS charge algebra](https://arxiv.org/abs/2405.01526).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/i-03.md" download="topic-i-03.md">Markdown olarak indir (.md)</a>
