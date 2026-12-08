---
title: "Bardeen–Carter–Hawking 1973: Kara delik mekaniği"
description: "Dört yasa, ufuk geometrisi ve termodinamik benzetmesinin tarihsel sınırları."
contentType: topic
status: ready
topicId: "P.06"
groupCode: "P"
prerequisites: ["E.10"]
prerequisiteReview: mapped
relatedTopics: ["E.10"]
scope: |
  Dört yasa, ufuk geometrisi ve termodinamik benzetmesinin tarihsel sınırları.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.06" data-record-type="topic"></div>

## Bir kara deliğin yüzeyi neden termodinamiği hatırlattı?

Sıcak bir fincanı masaya bıraktığımızda, ısı akışı ve entropi bize hangi değişimlerin mümkün olduğunu söyler. Kara delikte böyle bir dilin yeri olabilir mi? Klasik genel görelilikte olay ufkundan dışarı ışık kaçamadığı için başlangıçta bu fikir tuhaf görünüyordu: Sıcak bir cisim çevresine ışınım yayar, klasik kara delikse yaymaz.

Buna rağmen 1970'lerin başında bir benzerlik belirginleşti. Hawking'in klasik alan teoremi, uygun koşullar altında olay ufkunun toplam alanının azalmadığını gösteriyordu. Jacob Bekenstein, madde bir kara deliğe düşerken dış dünyanın entropisi azalsa bile toplam termodinamik muhasebenin korunması için kara deliğe alanla ilişkili bir entropi atamayı önerdi [2, 3]. James Bardeen, Brandon Carter ve Stephen Hawking 1973'te bu geometrik ilişkileri **kara delik mekaniğinin dört yasası** halinde düzenlediler [1].

O makaleyi tarihsel bağlamında okumalıyız. 1973'teki klasik mekanik analojisi, Hawking'in sonraki kuantum alan kuramı hesabıyla elde edilen ışınım sonucundan önceydi. 1974–75'te Hawking sıcaklığı hesapladığında, analojinin fiziksel yorumu değişti [4]. Klasik sonuçla yarı klasik kuantum sonucu aynı varsayımlarla kanıtlanmış tek bir teorem değildir.

## Ufuk, alan ve yüzey kütleçekimi

**Olay ufku**, gelecekteki ışınsal sonsuza ulaşabilen olayların geçmişinin sınırıdır; dolayısıyla bütün uzayzamanın geleceğine bağlı küresel bir kavramdır. $A$, belirli bir ufuk kesitinin alanıdır. **Yüzey kütleçekimi** $\kappa$ ise durağan bir Killing ufkunun üreteci $\chi^a$ ile

$$
\chi^b\nabla_b\chi^a=\kappa\chi^a
$$

bağıntısında tanımlanabilir. $\chi^a$'nın normalize edilmesi önemlidir: Asimptotik düz çözümde zaman ötelemesi sonsuzda standart biçimde seçilir. Bu tanım, ufkun her yerinde sıradan bir yüzeye el koyup ivme ölçtüğümüz anlamına gelmez.

## Dört yasanın anlamı

**Sıfırıncı yasa:** Uygun durağan kara delik ve enerji koşulları altında $\kappa$, bağlı bir Killing ufku boyunca sabittir. Dengedeki bir cismin sıcaklığının her yerde aynı olmasını hatırlatır. Durağanlık ve diğer varsayımlar çıkarıldığında bu sabitliği kendiliğinden kabul edemeyiz.

**Birinci yasa:** Yakın duran durağan çözümler arasında, Einstein–Maxwell kuramında ve $G=c=1$ birimlerinde

$$
\delta M=\frac{\kappa}{8\pi}\,\delta A+\Omega_H\,\delta J+\Phi_H\,\delta Q_e
$$

olur. $M$ toplam kütle, $J$ açısal momentum, $Q_e$ elektrik yükü, $\Omega_H$ ufkun açısal hızı ve $\Phi_H$ uygun normalize edilmiş ufuk elektrik potansiyelidir. $\delta$, iki yakın çözüm arasındaki birinci mertebeden değişimdir. Her terim enerji değişimine katkı olarak okunur. Bu formül tek başına keyfî, çok hızlı bir sürecin her anında dengede olduğu anlamına gelmez.

**İkinci yasa:** Klasik alan teoreminde, null enerji koşulu ve gerekli düzenlilik/küresel varsayımlar altında olay ufkunun alanı azalamaz [2]. Bu sonuç olay ufku içindir; her seçilmiş yerel yüzeyin alanına aynı cümleyi uygulayamayız. Kuantum alanların etkileri klasik enerji koşullarını ihlal edebildiği için yarı klasik buharlaşmada alan azalabilir; o durumda genelleştirilmiş entropi ayrıca ele alınır.

**Üçüncü yasa:** Sıfır yüzey kütleçekimine, yani uygun anlamda ekstremal duruma, belirli düzenli fiziksel işlemlerle sonlu sürede ulaşılamayacağı fikridir. 1973 makalesi bunu bir önerme/ilke olarak tartışır; matematiksel ifadelerin geçerliliği süreç ve enerji koşulları gibi varsayımlara bağlıdır [1, 5]. Sınırsız bir “her koşulda imkânsızlık” teoremi diye okumayalım.

## Birinci yasayı Kerr ailesinde gerçekten kontrol edelim

Yüksüz, asimptotik düz Kerr kara deliği için $G=c=1$ kullanalım. Dış ufkun yarıçapı $r_+=M+\sqrt{M^2-a^2}$ ve $a=J/M$'dir. Ufuk alanı

$$
A=4\pi(r_+^2+a^2)
$$

olur. $\Delta(r_+)=r_+^2-2Mr_++a^2=0$ eşitliğini kullanınca $A=8\pi Mr_+$ elde edilir. Bu bağıntı ve $J=Ma$ birlikte şu kütle formülünü verir:

$$
M^2=\frac{A}{16\pi}+\frac{4\pi J^2}{A}.
$$

Şimdi $A$ ve $J$ bağımsız değişkenleri üzerinden türev alalım:

$$
2M\,\delta M=\left(\frac1{16\pi}-\frac{4\pi J^2}{A^2}\right)\delta A
+\frac{8\pi J}{A}\,\delta J.
$$

Her iki tarafı $2M$'ye bölelim. $\delta J$ katsayısı $4\pi J/(MA)=a/(r_+^2+a^2)=\Omega_H$ olur. Diğer katsayı da $\kappa/(8\pi)$'dir; burada

$$
\Omega_H=\frac{a}{r_+^2+a^2},\qquad
\kappa=\frac{r_+-r_-}{2(r_+^2+a^2)},\qquad
r_-=M-\sqrt{M^2-a^2}.
$$

Böylece $\delta M=(\kappa/8\pi)\delta A+\Omega_H\delta J$ elde edilir. Bu hesap yüksüz Kerr çözüm ailesindeki bir kontroldür; elektrik yükü terimini türetmez ve genel birinci yasanın bütün geometrik ispatı değildir.

## Analojiden sıcaklık ve entropiye

Hawking'in eğri uzayzamanda kuantum alan hesabı, uygun koşullarda kara deliğe sıcaklık atar. $\kappa$ fiziksel ivme biriminde alınırsa

$$
T_H=\frac{\hbar\kappa}{2\pi k_B c},\qquad
S_{\rm BH}=\frac{k_Bc^3A}{4G\hbar}.
$$

$\hbar$ indirgenmiş Planck sabiti ve $k_B$ Boltzmann sabitidir. Birinci formüldeki $\kappa$'nın normalize edilmesi ve birimleri belirtilmezse $c$ çarpanları kolayca karışır. Bu eşitlikler geometrik yasaları yarı klasik termodinamikle ilişkilendirir; astronomik kara deliklerden Hawking ışınımının doğrudan gözlendiğini göstermez.

![Kerr kara deliğinde ufuk ile ergobölgenin şematik gösterimi.](/illustrations/kerr-ergobolge.svg)

*Birinci yasadaki $A$ olay ufku kesitinin alanıdır; dıştaki durağan sınırın alanı değildir.*

## Gözlem ve açık sorular

Kütleçekim dalgası verileri birleşen kara deliklerin öncesi ve sonrasını model yardımıyla karşılaştırmak için kullanılır. Bu testlerin sonucu ölçüm belirsizliği ve kullanılan varsayımlarla birlikte yorumlanmalıdır; tek bir olay dört yasanın her versiyonunu bağımsız olarak kanıtlamaz. Ufuk geometrisi ve sıcaklık ilişkisi hakkında [kara delik mekaniği ve termodinamiği](/library/e/e-10-kara-delik-mekanigi-ve-termodinamigi/) sayfasına da bakın.

## Kendiniz deneyin

1. $J=0$ için kütle formülünden $A=16\pi M^2$ elde edin.
2. Schwarzschild durumunda $\kappa=1/(4M)$ ve birinci yasa arasında tutarlılığı kontrol edin.
3. Olay ufku alanı ile genelleştirilmiş entropinin neden farklı kavramlar olduğunu açıklayın.

## Kaynakça

1. Bardeen, Carter ve Hawking, “The Four Laws of Black Hole Mechanics”, *Communications in Mathematical Physics* **31**, 161–170 (1973), [özgün makale](https://projecteuclid.org/journals/communications-in-mathematical-physics/volume-31/issue-2/The-four-laws-of-black-hole-mechanics/cmp/1103858973.pdf).
2. Hawking, “Gravitational Radiation from Colliding Black Holes” (1971), [DOI](https://doi.org/10.1103/PhysRevLett.26.1344).
3. Bekenstein, “Black Holes and Entropy” (1973), [DOI](https://doi.org/10.1103/PhysRevD.7.2333).
4. Hawking, “Particle Creation by Black Holes” (1975), [DOI](https://doi.org/10.1007/BF02345020).
5. Israel, “Third law of black-hole dynamics: A formulation and proof” (1986), [DOI](https://doi.org/10.1103/PhysRevLett.57.397).

<a href="/downloads/topic/p-06.md" download="topic-p-06.md">Markdown olarak indir (.md)</a>
