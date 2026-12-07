---
title: "Enerji koşulları ve egzotik madde"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "G.04"
groupCode: "G"
prerequisites: ["G.01", "G.03", "D.07"]
prerequisiteReview: mapped
relatedTopics: ["D.07", "G.01", "G.03"]
scope: |
  Enerji koşullarının motivasyonu, NEC/WEC/SEC/DEC ve averaged koşullar, timelike/null gözlemciler, mükemmel/anizotropik akışkan koşulları, Raychaudhuri ve odaklanma, egzotik madde, kuantum ihlalleri, etkin enerji-momentum tensörü, modifiye teorilerde fiziksel kaynak ile geometriden aktarılan etkin kaynak ayrımı.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="G.04" data-record-type="topic"></div>

## Okuma rehberi

Bir terazinin gösterdiği kütlenin pozitif olması bize yeterli mi? Genel görelilikte madde yalnızca yoğunluğuyla değil, basınç ve gerilmeleriyle de uzayzamanın eğriliğine katkıda bulunur. Bu yüzden «enerji pozitiftir» sözünü, farklı gözlemcilerin ne ölçeceğini belirterek dikkatle yeniden kurmalıyız. Bu bölümde $(-,+,+,+)$ işaretini ve $G=c=1$ birimlerini kullanacağız. $T_{ab}$ enerji-momentum tensörüdür; indislerde toplam alınır.

Komşu iki ışık demeti veya serbest düşen gözlemci birbirine yaklaşır mı? Geometri buna yanıt verirken maddenin nasıl davrandığına ilişkin varsayımlara da ihtiyaç duyabilir. Raychaudhuri’nin [1955 çalışmasında](https://doi.org/10.1103/PhysRev.98.1123) bu soru genişleme, kayma, dönme ve eğrilik arasındaki bir denklemle ifade edildi.

Penrose ve Hawking’in daha sonraki tekillik teoremlerinde, belirli geometrik ve küresel varsayımların yanı sıra maddenin hangi enerji eşitsizliklerini sağladığı önem kazandı. Bu eşitsizliklere enerji koşulları diyoruz. Bunlar doğanın her koşulda uyduğu kesin yasalar olarak değil, belirli sonuçların dayandığı varsayımlar olarak okunmalıdır. Şimdi farklı gözlemcilerin ölçtüğü yoğunluk ve akış üzerinden dört koşulu ayıracağız.

## Bir gözlemci ne ölçer?

Bir gözlemcinin birim zamansı dört-hızı $u^a$ olsun: $u^au_a=-1$. Gözlemcinin ölçtüğü enerji yoğunluğu $T_{ab}u^au^b$'dir. Sıfırdan farklı $k^a$ vektörü $k^ak_a=0$ sağlıyorsa **ışıksı**dır; ışığın yerel yayılma yönünü temsil edebilir. Koşullardaki «her» sözcüğünü atlamayalım: tek bir gözlemci için kontrol yeterli değildir.

* **Zayıf enerji koşulu (WEC):** Her zamansı $u$ için $T_{ab}u^au^b\geq0$.
* **Işıksı enerji koşulu (NEC):** Her ışıksı $k$ için $T_{ab}k^ak^b\geq0$. WEC süreklilik altında NEC’i gerektirir.
* **Baskın enerji koşulu (DEC):** WEC sağlanır ve geleceğe yönelmiş her zamansı $u$ için $-T^a{}_bu^b$ geleceğe yönelmiş nedensel, yani zamansı veya ışıksı olur. Bu vektör gözlemcinin ölçtüğü enerji akışıdır.
* **Güçlü enerji koşulu (SEC):** Her zamansı $u$ için $(T_{ab}-\frac12 Tg_{ab})u^au^b\geq0$; burada $T=g^{ab}T_{ab}$ izdir. Adı yanıltmasın: SEC, WEC’yi genel olarak gerektirmez.

## Somut hesap: basınç da işin içinde

Isı akısı bulunmayan ve yerel ortonormal bazda $T_{ab}=\operatorname{diag}(\rho,p_1,p_2,p_3)$ olan bir madde düşünelim. Burada $\rho$ yerel enerji yoğunluğu, $p_i$ üç asal basınçtır. Birim zamansı vektörün bileşenleri $u^{\hat a}=\gamma(1,v_1,v_2,v_3)$ ve $\sum v_i^2<1$ ise

$$
T_{ab}u^au^b=\gamma^2\left(\rho+\sum_i p_i v_i^2\right).
$$

Önce $v_i=0$ seçmek $\rho\geq0$ gerektirir. Sonra hızı herhangi bir asal yönde ışık hızına yaklaştırmak $\rho+p_i\geq0$ sonucunu verir. Tersi de doğrudur: bu eşitsizliklerle ifade $\rho(1-\sum v_i^2)+\sum(\rho+p_i)v_i^2$ biçiminde yazılır ve negatif olamaz. Dolayısıyla bu tensör için WEC tam olarak $\rho\geq0$ ve her $i$ için $\rho+p_i\geq0$ demektir. Aynı bazda NEC, $\rho+p_i\geq0$; DEC, $\rho\geq |p_i|$; SEC ise $\rho+p_i\geq0$ ve $\rho+\sum_i p_i\geq0$ koşullarına denktir [3].

Basınçlar eşitse $p_i=p$: pozitif $\rho_\Lambda$ ve $p_\Lambda=-\rho_\Lambda$ olan kozmolojik sabit NEC, WEC ve DEC’yi sınır değerinde sağlar; fakat $\rho+3p=-2\rho<0$ olduğundan SEC’yi ihlal eder. Bu, tek başına teorinin tutarsız olduğu anlamına gelmez.

## Odaklanma ve sınırlar

Burgaçsız zamansı bir geodezik demet için Raychaudhuri denklemi $d\theta/d\tau=-\theta^2/3-\sigma_{ab}\sigma^{ab}-R_{ab}u^au^b$ biçimindedir. $\theta$ genişleme, $\sigma$ kayma, $\tau$ öz zamandır. Einstein denklemlerinde $\Lambda=0$ ve SEC varsayılırsa son eğrilik terimi de odaklanma yönünde çalışır. Ancak sonuç için geodeziklik, burgaç ve ilgili küresel varsayımlar da önemlidir; tek bir eşitsizlikten tekillik çıkaramayız.

Yerel NEC ihlali yapan kaynaklara bu bağlamda **egzotik** denir; bu, yeni bir parçacığın gözlendiği anlamına gelmez. Kuantum alanlarında yeniden normalize edilmiş yerel enerji yoğunluğu negatif olabilir. Zamana veya ışıksı bir jeodezik boyunca uygun ağırlıkla ortalama alan eşitsizlikler, yerel koşullardan farklıdır ve ancak belirtilen kuram ve durum varsayımları altında geçerlidir [4]. Değiştirilmiş kütleçekimde geometri terimlerini denklemin sağ tarafına taşıyarak tanımlanan etkin tensör, gerçek madde tensörüyle otomatik olarak aynı değildir.

2024’te Fliss ve çalışma arkadaşları ortalanmış ışıksı enerji koşulunun etkin alan kuramındaki kapsamını inceledi [5]. Vardıkları sınır, kullanılan kuramsal varsayımlarla birlikte okunmalıdır.

## Kendini dene

$\rho=2$, $(p_1,p_2,p_3)=(-3,1,1)$ için $\rho+p_1=-1$ olduğundan NEC bozulur. Peki $\rho=2$, $p_i=-1$ için? NEC ve WEC sağlanır; $\rho+3p=-1$ olduğundan SEC sağlanmaz. Bu iki örnek koşulların birbirinden farklı sorular sorduğunu gösterir.

## Kaynakça

1. Raychaudhuri, A. K. (1955), [Relativistic Cosmology. I](https://doi.org/10.1103/PhysRev.98.1123).
2. Penrose, R. (1965), [Gravitational Collapse and Space-Time Singularities](https://doi.org/10.1103/PhysRevLett.14.57).
3. Martín-Moruno, P. ve Visser, M., [Classical and semi-classical energy conditions](https://arxiv.org/abs/1702.05915), 2017.
4. Fewster, C. J. ve Roman, T. A., [Null energy conditions in quantum field theory](https://arxiv.org/abs/gr-qc/0209036), 2003. Bu çalışma ortalama koşulların kapsamına örnektir.

5. Fliss ve ark. (2024), [Non-minimal coupling, negative null energy, and effective field theory](https://doi.org/10.21468/SciPostPhys.16.5.119).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [G.01 — Enerji-momentum tensörü ve relativistik madde](/library/g/g-01-enerji-momentum-tensoru-ve-relativistik-madde/)
- [G.03 — İzotropi, anizotropi ve homojenlik](/library/g/g-03-izotropi-anizotropi-ve-homojenlik/)
- [D.07 — Raychaudhuri denklemi ve geodezik kongrüanslar](/library/d/d-07-raychaudhuri-denklemi-ve-geodezik-kongruanslar/)

<a href="/downloads/topic/g-04.md" download="topic-g-04.md">Markdown olarak indir (.md)</a>
