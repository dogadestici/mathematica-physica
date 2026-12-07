---
title: "Schwarzschild uzayzamanı"
description: "Açıklamalar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "E.01"
groupCode: "E"
prerequisites: ["D.03", "D.04"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "D.04"]
conceptIds: ["redshift"]
scope: |
  Tarihsel köken, küresel simetri ve ansatz, vakum Einstein denklemlerinden türetim, Birkhoff teoremi, koordinatlar, olay ufku, eğrilik tekilliği, Eddington–Finkelstein ve Kruskal–Szekeres uzantısı, Penrose diyagramı, timelike/null geodezikler, foton küresi, ISCO, dairesel yörüngeler.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.01" data-record-type="topic"></div>

## Okuma rehberi

Küresel, dönmeyen bir cismin dışındaki boş uzayzamanı düşünelim. En basit vakum çözümü Schwarzschild geometrisidir. Burada “boş”, eğrilik yok demek değildir; bölgenin enerji-momentum tensörünün sıfır olduğunu söyler. Metriği kuracak, ufuktaki koordinat tekilliğiyle $r=0$'daki eğrilik tekilliğinin neden farklı olduğunu görecek ve yörüngeleri hesaplayacağız [1, 2]. $G=c=1$, $M>0$ ve imza $(-,+,+,+)$ kullanıyoruz.

1915 sonbaharında Einstein, Merkür’ün günberi kaymasını yeni kütleçekim denklemlerinin yaklaşık çözümüyle hesapladı. Nihai alan denklemlerini kasım sonunda yayımlamasından birkaç hafta sonra, savaş sırasında Doğu Cephesi’nde görev yapan astronom Karl Schwarzschild küresel simetrili bir kütlenin dışındaki alan için tam bir çözüm buldu. [22 Aralık 1915 tarihli mektup taslağı](https://einstein-virtuell.mpiwg-berlin.mpg.de/VEA/SC95647728_MOD129969944_SEQ-1877920857_SL-692553921_en.html), çözümün nasıl ortaya çıktığına bir pencere açıyor. Einstein çalışmayı 13 Ocak 1916’da Prusya Bilimler Akademisi’ne sundu [3]. Schwarzschild birkaç ay sonra, Mayıs 1916’da öldü.

İlginç bir ayrıntı var: Schwarzschild’in [özgün makalesindeki](https://arxiv.org/abs/physics/9905030) radyal koordinat, aşağıda kullanacağımız alan yarıçapı $r$ ile aynı değildir. Orijinal metinde alan yarıçapı, seçtiği radyal değişkenin bir fonksiyonudur. Daha sonraki çalışmalarda, Hilbert ve bağımsız olarak Droste’nin de katkılarıyla başka gösterimler kullanıldı [4]. Bir koordinatın nerede sıfır olduğu ile geometrinin gerçekten nerede tekil olduğu aynı soru değildir.

Asıl güçlük, çözümü bulduktan sonra başladı: Denklemlerde görünen özel yüzey doğanın gerçek bir sınırı mı, yoksa seçtiğimiz koordinatların bir özelliği mi? Einstein 1939’da idealize edilmiş bir madde modelinde Schwarzschild yarıçapına ulaşılamayacağını savunuyordu [5]. Bugünkü kara delik ve olay ufku yorumunu bu erken döneme doğrudan geri taşımamalıyız. Birazdan $r=2M$ yüzeyini yeni koordinatlarla, $r=0$ noktasınıysa eğrilik değişmezleriyle inceleyerek bu soruya kendimiz döneceğiz.

## Küresel simetriden metriğe

$r$, kürelerin alanı $4\pi r^2$ olacak biçimde tanımlanan **alan yarıçapıdır**; mutlaka merkezden ölçülen öz uzaklık değildir. Yerel olarak durağan ve küresel simetrik vakum için önce

$$
ds^2=-e^{2\Phi(r)}dt^2+e^{2\Lambda(r)}dr^2+r^2d\Omega^2,\qquad d\Omega^2=d\vartheta^2+\sin^2\vartheta\,d\varphi^2
$$

yazılır. Vakum denklemleri $R_{\mu\nu}=0$, $\Phi'+\Lambda'=0$ ve $d[r(1-e^{-2\Lambda})]/dr=0$ ilişkilerini verir. Asimptotik düzlüğü ve zamanı sonsuzda normalize etmeyi seçersek integrasyon sabitleriyle

$$
ds^2=-f(r)dt^2+\frac{dr^2}{f(r)}+r^2d\Omega^2,\qquad f(r)=1-\frac{2M}{r}
$$

bulunur. $M$ geometrik kütle parametresidir; fiziksel kütleyle $M=GM_{\rm fiziksel}/c^2$ olarak ilişkilidir. Yukarıdaki durağan koordinatlar özellikle $r>2M$ dış bölgesinde kullanışlıdır.

**Birkhoff teoremi**, küresel simetrik vakum çözümünün uygun bölgelerde yerel olarak Schwarzschild ailesinden olduğunu söyler. Kaynağın her an durağan olduğunu varsaymadan dış vakum bölgesinin yerel yapısı elde edilir; bunun için küresel simetri ve vakum koşulu önemlidir [1].

### Metrik fonksiyonunu nasıl elde ettik?

Yukarıdaki ikinci vakum denklemini $F(r)=e^{-2\Lambda(r)}$ diyerek okuyalım. $d[r(1-F)]/dr=0$ ise köşeli parantez bir sabittir: $r(1-F)=C$. Dolayısıyla $F=1-C/r$. İlk denklem $\Phi+\Lambda$'nın sabit olduğunu söyler. Zaman koordinatının ölçeğini sonsuzda $g_{tt}\to-1$ olacak şekilde seçince $e^{2\Phi}=e^{-2\Lambda}=F$ elde edilir.

Son olarak zayıf alanda $g_{tt}\simeq-(1+2\Phi_N)$ ve Newton potansiyeli $\Phi_N=-M/r$ ile karşılaştırma $C=2M$ verir. Böylece $F=1-2M/r$ çıkar. Bu hesap, vakum denklemlerinin belirtilen iki bileşenini başlangıç kabul eder; onların tensör hesabından türetilişi için [1, 2]'ye bakılabilir. Sıfır kozmolojik sabit ve $r>0$ varsayımları kullanılmıştır.

## Ufuk ve yeni koordinatlar

$r=2M$ yüzeyinde $g_{rr}$ Schwarzschild koordinatlarında ıraksar. Fakat $r_*=r+2M\ln|r/(2M)-1|$ ve içeri yönelmiş null koordinat $v=t+r_*$ ile

$$
ds^2=-\left(1-\frac{2M}{r}\right)dv^2+2\,dv\,dr+r^2d\Omega^2
$$

elde edilir. Bu **içeri yönelmiş Eddington–Finkelstein** ifadesi $r=2M$ üzerinde düzgündür; bu koordinatlar gelecek ufkundan kara delik iç bölgesine geçer. $r=0$ ise farklıdır: $R_{\alpha\beta\gamma\delta}R^{\alpha\beta\gamma\delta}=48M^2/r^6$ orada ıraksar.

Olay ufku, gelecekteki null sonsuzluğa sinyal gönderebilen olaylar bölgesinin sınırıdır; tanımı bütün gelecekteki nedensel yapıya bağlıdır. İdeal Schwarzschild kara deliğinin gelecek olay ufku $r=2M$'dir. Bu yüzey, dışarıdaki bir gözlemcinin koordinatlarında ışığın veya cismin durması gibi bir fiziksel duvar değildir.

### “Koordinatta sonsuz” ile “sonsuz mesafe” aynı mı?

Dışarıdaki sabit bir $r$ konumunda duran gözlemci için $d\tau=\sqrt{1-2M/r}\,dt$ olur. $r$ ufka yaklaşırken bu sabit konumlu gözlemciler ailesinin saat oranı sıfıra yaklaşır; fakat tam ufuk üzerinde sabit $r$ ile duran zamansı bir gözlemci bulunmaz. Üstelik bu duruş serbest düşme değildir: dış bölgede yerinde kalmak için ivme gerekir.

$r_*$ koordinatının logaritmik terimi $r\to2M^+$ iken $-\infty$'ye gider. Eddington–Finkelstein koordinatındaki $v=t+r_*$ bu kötü davranışı uygun biçimde birleştirir. Metrikteki $dv\,dr$ çapraz terimi ilk başta yabancı gelebilir; onun varlığı geometriyi bozmaz, sadece yeni koordinat eksenlerinin birbirine dik seçilmediğini gösterir.

## Kruskal uzantısı ve Penrose diyagramı

Dış bölgede $u=t-r_*$, $U=-e^{-u/(4M)}$ ve $V=e^{v/(4M)}$ seçilirse

$$
ds^2=-\frac{32M^3}{r}e^{-r/(2M)}dU\,dV+r^2d\Omega^2,\qquad UV=\left(1-\frac{r}{2M}\right)e^{r/(2M)}.
$$

$U,V$'nin uygun işaret aralıklarına genişletilmesi ufuklardaki koordinat sorununu giderir ve **maksimal Kruskal uzantısını** verir. Bu matematiksel uzantıda iki dış bölge, bir kara delik ve bir beyaz delik bölgesi vardır. Gerçekçi bir yıldız çöküşünün uzayzamanı bu sonsuz geçmişe uzanan ideal çözümle aynı olmak zorunda değildir [1, 2].

![Maksimal Schwarzschild uzantısının şematik Penrose diyagramı: iki dış bölge, kara delik ve beyaz delik.](/illustrations/schwarzschild-penrose.svg)

Şemada zaman yukarı doğrudur; 45 derecelik çizgiler radyal ışık yönlerini ve ufukları gösterir. Üstteki $r=0$ gelecekteki kara delik tekilliği, alttaki geçmişteki beyaz delik sınırıdır. İki dış bölgeyi gösteren bu çizim, tek bir yıldızın çöküşünün diyagramı değildir. Üst ve alt çizgiler uzayzamanın içinde duran sıradan cisimler olarak düşünülmemelidir.

## Foton küresi ve en iç kararlı yörünge

Ekvator düzleminde, birim kütleli serbest parçacığın enerji ve açısal momentumu $E,L$ için

$$
\dot r^2+V_{\rm eff}(r)=E^2,\qquad V_{\rm eff}=\left(1-\frac{2M}{r}\right)\left(1+\frac{L^2}{r^2}\right).
$$

Dairesel yörünge için $\dot r=0$ ve $V_{\rm eff}'=0$ gerekir. Buradan $L^2=Mr^2/(r-3M)$; kararlılık için ayrıca $V_{\rm eff}''>0$ elde edilir. Sonuç: zamansı dairesel geodezikler $r>3M$ için vardır; $r>6M$ kararlı, $3M<r<6M$ kararsızdır. $r=6M$ sınırı **en iç kararlı dairesel yörüngedir** (ISCO).

Işık için farklı norm koşuluyla $V_{\rm null}=L^2(1-2M/r)/r^2$ bulunur. Türevi sıfırlanınca $r=3M$ çıkar: bu **foton küresi**ndeki dairesel null yörüngeler kararsızdır. Bu yarıçap ufuk yarıçapı $2M$ ile aynı değildir [1].

### $6M$ sonucunu kendimiz sınayalım

Sabit $L$ için türev alırsak

$$
V_{\rm eff}'=\frac{2M}{r^2}-\frac{2L^2}{r^3}+\frac{6ML^2}{r^4}.
$$

Bunu sıfıra eşitleyip $r^4/2$ ile çarptığımızda $Mr^2-L^2r+3ML^2=0$ olur. Buradan $L^2=Mr^2/(r-3M)$ elde edilir; $L^2>0$ için $r>3M$ gereklidir. Şimdi ikinci türevi alıp bu $L^2$ değerini yerine koyarsak

$$
V_{\rm eff}''=\frac{2M(r-6M)}{r^3(r-3M)}
$$

bulunur. Payda $r>3M$ bölgesinde pozitiftir; işareti $r-6M$ belirler. Bu yüzden $6M$ kararlılık sınırıdır. $r=6M$'de ikinci türev sıfır olduğundan onu “kesinlikle kararlı” diye etiketlemek yerine sınırdaki yörünge olarak adlandırıyoruz.

Ufku anlamak, koordinat seçiminin ötesinde küresel bir sorudur. Brook ve Stevens’ın [2025 ön baskısı](https://arxiv.org/abs/2504.04674), bu ayrımı Schwarzschild’de değil Kerr uzayzamanının farklı bölgelerinde ve geodezik eksikliği bağlamında inceliyor.

## Kaynakça

1. David Tong, [*General Relativity*, §6](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S6.html): Schwarzschild çözümü, uzantı ve Penrose diyagramları.
2. Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019): küresel simetri, geodezikler ve Kruskal geometrisi.

3. Schwarzschild, K. (1916), [Kütle noktasının kütleçekim alanı üzerine](https://arxiv.org/abs/physics/9905030), özgün makalenin çevirisi; [22 Aralık 1915 mektup taslağı](https://einstein-virtuell.mpiwg-berlin.mpg.de/VEA/SC95647728_MOD129969944_SEQ-1877920857_SL-692553921_en.html).
4. Gutfreund, H. ve Renn, J., [The First Solutions and the Challenge of Their Interpretation](https://doi.org/10.1515/9781400888689-008).
5. Einstein, A. (1939), [On a Stationary System with Spherical Symmetry Consisting of Many Gravitating Masses](https://doi.org/10.2307/1968902).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [D.04 — Genel görelilikte hareket ve gözlemciler](/library/d/d-04-genel-gorelilikte-hareket-ve-gozlemciler/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kavramlar
- [Redshift / Redshift](/catalogs/glossary/#redshift)

<a href="/downloads/topic/e-01.md" download="topic-e-01.md">Markdown olarak indir (.md)</a>
