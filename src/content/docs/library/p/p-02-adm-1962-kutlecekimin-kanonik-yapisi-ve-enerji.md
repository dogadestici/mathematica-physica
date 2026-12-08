---
title: "ADM 1962: Kütleçekimin kanonik yapısı ve enerji"
description: "ADM ayrışımı, kısıtlar ve asimptotik enerji tanımı."
contentType: topic
status: ready
topicId: "P.02"
groupCode: "P"
prerequisites: ["I.03", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["I.03", "D.03"]
scope: |
  ADM ayrışımı, kısıtlar ve asimptotik enerji tanımı.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.02" data-record-type="topic"></div>

## Kütleçekimin enerjisi nerede?

Bir yayı sıkıştırdığımızda enerji yayda depolanır. Elektrik alanı için de uzayın her noktasına bir enerji yoğunluğu atamaya alışığız. Kütleçekimde aynı soruyu sorduğumuzda işler değişir: Genel görelilikte serbest düşen bir gözlemcinin çevresinde, uygun koordinatlarla kütleçekimin bazı etkilerini yerel olarak ortadan kaldırabiliriz. Bu nedenle alanın enerjisini her noktada, koordinatlardan bağımsız ve sıradan bir tensör yoğunluğu gibi tanımlamak kolay değildir.

Fakat bu, bir yıldız sisteminin toplam enerjisi hakkında konuşamayacağımız anlamına gelmez. Soruyu sistemin tamamı için ve uzayın çok uzağındaki geometrisini kullanarak yeniden sorabiliriz. Richard Arnowitt, Stanley Deser ve Charles Misner'ın 1950'lerin sonundan itibaren geliştirdiği kanonik yaklaşımın önemli sonuçlarından biri budur. Üçlünün 1962'de Louis Witten'ın derlediği kitapta yayımlanan **The Dynamics of General Relativity** bölümü, bu çalışmaları bir araya getirir [1].

Bu sayfada iki işi yapacağız: Önce uzayzamanın zamanla değişen uzay dilimleri olarak nasıl yazıldığını göreceğiz; sonra Schwarzschild geometrisinin bir diliminde ADM enerjisini adım adım hesaplayacağız. Einstein'ın denklemlerini bütünüyle yeniden türetmek yerine hesabın hangi varsayımlara dayandığını açık edeceğiz.

## Uzayzamanı dilimlemek: Üç artı bir

Bir ekmek somununu dilimlediğimizi düşünelim. Tek bir dilim bütün somun değildir; ama uygun biçimde sıralanmış dilimler somunu anlatmamıza yardımcı olur. Benzer biçimde, uygun bir uzayzamanda $t=\text{sabıt}$ ile gösterdiğimiz üç boyutlu uzaysı yüzeyler seçebiliriz. Bu, fiziksel evrenin tek bir zorunlu biçimde dilimlendiği anlamına gelmez.

Uzaysı dilimin iç geometrisini $h_{ij}$ belirler. İki komşu dilim arasındaki uygun zaman aralığını **lapse** $N$, uzaysal koordinatların dilimler arasında nasıl kaydığını **shift** $N^i$ betimler. $c=1$ ve $(-,+,+,+)$ işaret düzeniyle metrik

$$
ds^2=-N^2dt^2+h_{ij}(dx^i+N^i dt)(dx^j+N^j dt)
$$

olur. İndisler $i,j=1,2,3$ uzaysal yönlerdir. Lapse ve shift ölçümün dışında bırakılacak önemsiz süsler değildir; zaman koordinatı ve uzaysal etiketleme seçimimizi kodlarlar.

![Uzayzamanın uzaysı dilimlere ayrılmasının şeması.](/illustrations/adm-dilimler.svg)

*Şema: Dilimler arasındaki ayrılma ile dilim boyunca kayma farklı geometrik bilgilerdir. Çizim yalnızca dilimleme fikrini gösterir.*

## Hangi veriler serbestçe seçilebilir?

Bir dilimin geometrisi $h_{ij}$ ile verilir. Dilimin uzayzaman içine nasıl yerleştiğini ise **dış eğrilik** $K_{ij}$ anlatır. Normal yönün yönelimi ve işaret seçimi belirtilmek kaydıyla, bir yaygın tanım

$$
K_{ij}=\frac{1}{2N}\left(-\partial_t h_{ij}+D_iN_j+D_jN_i\right)
$$

şeklindedir. $D_i$, $h_{ij}$ ile uyumlu uzaysal kovaryant türevdir. İzini $K=h^{ij}K_{ij}$ diye yazıyoruz. $K_{ij}$, dilimin kendi iç eğrilik tensörüyle aynı şey değildir; bir yüzeyin çevresindeki uzaya nasıl yerleştiğine ilişkin veridir.

Bu veriler keyfî olamaz. Vakumda, $R^{(3)}$ dilimin iç skaler eğriliği olmak üzere,

$$
R^{(3)}+K^2-K_{ij}K^{ij}=0,\qquad
D_j(K^{ij}-h^{ij}K)=0
$$

koşulları sağlanmalıdır. Bunlar sırasıyla **Hamiltonyen kısıtı** ve **momentum kısıtları**dır. İlkini skaler bir koşul, diğerini üç yönlü koşullar olarak okuyabiliriz. Madde varsa sağ taraflara enerji ve momentum yoğunlukları eklenir. Kısıtlar tek başına zaman evrimini vermez; başlangıç verilerinin Einstein denklemleriyle uyumlu olmasını sağlar [1, 2].

Kanonik dilde $h_{ij}$ konum değişkenlerine, uygun biçimde tanımlanan $\pi^{ij}$ ise eşlenik momentumlara benzer. Sınır terimlerini ayrı yazdığımızda Hamiltonyenin yığın kısmı $N\mathcal H+N^i\mathcal H_i$ ile kısıtlardan kurulur. Çözümler üzerinde kısıtlar sıfır olsa da sınır terimi kalabilir. Dolayısıyla “Hamiltonyen kısıtları sıfır, öyleyse toplam enerji sıfır” çıkarımı yanlıştır.

## ADM enerjisi: Sonsuzdaki yüzey hesabı

**Asimptotik düz** bir uzaysal dilimde, uzakta uygun Kartezyen koordinatlarda $h_{ij}=\delta_{ij}+O(1/r)$ olsun. Uygun türev ve düşüş koşulları altında ADM enerjisi, $G=c=1$ birimlerinde,

$$
E_{\rm ADM}=\frac{1}{16\pi}\lim_{r\to\infty}
\oint_{S_r}(\partial_jh_{ij}-\partial_i h_{jj})n^i\,dS
$$

olarak tanımlanır [1, 3]. $S_r$ büyük bir koordinat küresi, $n^i$ dışa dönük birim normal ve $dS$ onun düz arka plan alan elemanıdır. Tekrarlanan indisler toplanır. Bu bir uzak sınır integralidir; rasgele sonlu bir kürenin içindeki enerji yoğunluğunun doğrudan ölçümü değildir. Genel bir dilimde uzaysal momentum da vardır; enerji ve momentumdan durağan kütleye geçerken bunları ayırmak gerekir.

## Hesap: Schwarzschild için sonuç neden $M$?

Schwarzschild çözümünün zaman simetrili dış dilimini **izotropik yarıçap** $\rho$ ile yazalım:

$$
h_{ij}=\psi^4\delta_{ij},\qquad \psi=1+\frac{m}{2\rho},\qquad m=\frac{GM}{c^2}.
$$

Alan yarıçapı $r=\rho(1+m/(2\rho))^2$'dir. Bu dilimde dış eğrilik sıfırdır: $K_{ij}=0$. $m$ uzunluk boyutundadır; aşağıdaki ara hesapta $G=c=1$ alıyoruz. Önemli nokta $\rho\to\infty$ ucundaki geometridir; koordinatın diğer ucuna dair yorum hesabın sınır tanımına eklenmez.

Şimdi integrandın iki terimini ayrı hesaplayalım. $h_{ij}=\psi^4\delta_{ij}$ olduğundan

$$
\partial_jh_{ij}=\partial_i(\psi^4),\qquad
h_{jj}=3\psi^4,\qquad
\partial_ih_{jj}=3\partial_i(\psi^4).
$$

Fark $-2\partial_i(\psi^4)=-8\psi^3\partial_i\psi$ eder. Radyal türev $\partial_\rho\psi=-m/(2\rho^2)$ olduğundan dış normale izdüşüm

$$
(\partial_jh_{ij}-\partial_i h_{jj})n^i
=\frac{4m\psi^3}{\rho^2}
$$

çıkar. Kürenin alanı $4\pi\rho^2$ ve sonsuzda $\psi\to1$ olduğuna göre

$$
E_{\rm ADM}=\frac{1}{16\pi}\lim_{\rho\to\infty}
\frac{4m\psi^3}{\rho^2}(4\pi\rho^2)=m.
$$

Burada $m$ geometrik birimlerde hem uzunluk hem enerji parametresidir. Fiziksel birimlere dönünce $E_{\rm ADM}=Mc^2$ buluruz. Sonucun $M$ olması sürpriz gibi görünmeyebilir; fakat asıl başarı, kütlenin metrikteki uzak alan davranışından sınır integraliyle elde edilmesidir.

## Sınırlar ve bugünkü kullanım

ADM enerjisi uzaysal sonsuzda tanımlanır; ışıkla uzaklara taşınan enerjinin sonlu gecikmeli zamanlardaki bilançosu için Bondi enerjisi kullanılır. Bu ikisini aynı yüzeyde ölçülen aynı nicelik saymamalıyız. Pozitif enerji teoremi de her geometride tanım gereği pozitiflik söylemez: Asimptotik koşullar ve uygun enerji koşulları gibi varsayımlar altında bir sonuç verir [4].

ADM ayrışımı bugün kütleçekim dalgası üreten ikili kara deliklerin sayısal hesaplarında başlangıç verilerini ve evrimi kurmanın temel dillerinden biridir [5]. Gözlenen dalga sinyali ile onu hesaplamakta kullanılan koordinat dilimlemesi aynı şey değildir. Daha fazla bağlam için [ADM, Bondi ve quasi-local kütle](/library/i/i-03-adm-bondi-ve-quasi-local-kutle/) ve [Einstein–Hilbert eylemi](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/) sayfalarına bakabilirsiniz.

## Kendiniz kontrol edin

1. $h_{ij}=\delta_{ij}$ için yüzey integrali neden sıfırdır?
2. $\psi^4=1+2m/\rho+O(\rho^{-2})$ açılımıyla integrali tekrar hesaplayın.
3. Bir başlangıç diliminde kısıt denklemlerini sağlamak neden tek başına tam evrim çözümünü yazmak değildir?

## Kaynakça

1. Arnowitt, Deser ve Misner, “The Dynamics of General Relativity”, *Gravitation: An Introduction to Current Research* (1962); [yazarların arşiv kopyası](https://arxiv.org/abs/gr-qc/0405109).
2. Gourgoulhon, *3+1 Formalism and Bases of Numerical Relativity*, [arXiv:gr-qc/0703035](https://arxiv.org/abs/gr-qc/0703035).
3. Szabados, “Quasi-Local Energy-Momentum and Angular Momentum in General Relativity” (2009), [DOI](https://doi.org/10.12942/lrr-2009-4).
4. Witten, “A New Proof of the Positive Energy Theorem” (1981), [DOI](https://doi.org/10.1007/BF01208277).
5. Pretorius, “Evolution of Binary Black Hole Spacetimes” (2005), [DOI](https://doi.org/10.1103/PhysRevLett.95.121101).

<a href="/downloads/topic/p-02.md" download="topic-p-02.md">Markdown olarak indir (.md)</a>
