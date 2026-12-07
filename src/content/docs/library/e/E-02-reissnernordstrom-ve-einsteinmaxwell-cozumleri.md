---
title: "Reissner–Nordström ve Einstein–Maxwell çözümleri"
description: "Açıklamalar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "E.02"
groupCode: "E"
prerequisites: ["D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03"]
scope: |
  Einstein–Maxwell denklemleri, elektromanyetik enerji-momentum, elektrik yükü ve geometri, iç/dış ufuklar, ekstremal ve overcharged çözüm, Cauchy ufku, mass inflation, yüklü test parçacıkları, Schwarzschild limiti.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.02" data-record-type="topic"></div>

## Okuma rehberi

Elektrik yüklü bir cisim yalnızca kütlesiyle değil, çevresindeki elektromanyetik alanın enerjisiyle de uzayzaman geometrisini etkiler. Reissner–Nordström çözümü, küresel simetrik, dönmeyen ve elektrik yüklü ideal bir durumun Einstein–Maxwell denklemlerindeki karşılığıdır. Uzayzamanın bu örneğinde iki farklı ufkun ortaya çıkabileceğini göreceğiz [1, 2].

Schwarzschild’in çözümü küresel bir kütlenin dışındaki boş uzayzamanı anlatıyordu. Peki cisim elektrik yüklüyse “dışarısı boş” demek hâlâ doğru olur mu? Elektrik yükünün bulunduğu cismin dışında madde bulunmasa bile elektromanyetik alan vardır ve o alanın enerji-momentum tensörü geometriyi etkiler.

Hans Reissner ve Gunnar Nordström’ün 1916–1918 dönemindeki ayrı çalışmaları, yüklü küresel çözümün gelişimine katkıda bulundu [tarihsel inceleme](https://arxiv.org/abs/1410.6626). Bu ideal modelde elektrik yükünü serbest bir parametre olarak kullanmak, astronomik bir kara deliğin o büyüklükte yüklü olduğunun gözlendiği anlamına gelmez. Önce alanın denklemlere nasıl girdiğini, sonra yük sıfıra gittiğinde Schwarzschild sonucuna nasıl döndüğümüzü inceleyelim.

## Alan denklemleri ve çözüm

Bu bölümde $G=c=4\pi\epsilon_0=1$ kullanıyoruz; $M$ ve $Q$ geometrik birimlerde kütle ve elektrik yükü parametreleridir. $F=dA$ elektromanyetik alan iki-formu, $T_{\mu\nu}$ onun enerji-momentum tensörü olsun. Yüklü kaynağın dışındaki bölgede

$$
G_{\mu\nu}=8\pi T_{\mu\nu},\qquad \nabla_\mu F^{\mu\nu}=0,\qquad \nabla_{[\alpha}F_{\beta\gamma]}=0,
$$

$$
T_{\mu\nu}=\frac{1}{4\pi}\left(F_{\mu\alpha}F_\nu{}^\alpha-\frac14g_{\mu\nu}F_{\alpha\beta}F^{\alpha\beta}\right).
$$

Kaynağın dışında elektrik akımı sıfır olsa da elektrik alanı ve onun enerji yoğunluğu sıfır değildir. Bu yüzden Reissner–Nordström dış bölgesi **elektrovakumdur**, Einstein denklemleri açısından gerçek vakum değildir.

Küresel simetri altında $A=-Q\,dt/r$ için $F=dA$ ve metrik

$$
ds^2=-f(r)dt^2+\frac{dr^2}{f(r)}+r^2d\Omega^2,\qquad f(r)=1-\frac{2M}{r}+\frac{Q^2}{r^2}
$$

çözümü verir. Alanın kendisi gauge dönüşümlerinden etkilenmez; potansiyelin bu özel ifadesi her koordinat yamasında en uygun seçim olmayabilir. $Q=0$ alındığında $r>0$ için Schwarzschild metriği geri gelir [1].

### Elektrik alanı neden geometriye katılır?

Elektromanyetik alanın enerji taşıdığını daha tanıdık bir örnekten biliyoruz: ışık bir yüzeye enerji ve momentum aktarabilir. Statik elektrik alanı da enerjiye sahiptir. Einstein denklemindeki kaynak, yalnızca bir cismin durgun kütlesi değil, enerji yoğunluğu, momentum akısı ve gerilmeleri birlikte taşıyan $T_{\mu\nu}$ tensörüdür. Bu nedenle merkezdeki yüklü cisimden uzaklaşıp maddeden arınmış bir bölgeye geçsek bile, orada elektrik alanı kaldıkça sağ taraf sıfır olmaz.

$F_{\mu\nu}$ antisimetriye sahiptir: $F_{\mu\nu}=-F_{\nu\mu}$. Dolayısıyla aynı indisin iki kez seçildiği bileşenler sıfırdır. Tensördeki iki $F$ çarpımı, alanın işareti değiştirildiğinde değişmez; bu nedenle metriğin $Q^2$ içermesi hem pozitif hem negatif yük için aynı geometrik biçimi verir. Elbette yükün işareti, başka bir yüklü parçacığa etki eden kuvvet açısından önemlidir [1].

## İki ufuk, tek ufuk veya hiçbiri

$f(r)=0$ denklemi

$$
r_\pm=M\pm\sqrt{M^2-Q^2}
$$

köklerini verir. $M>0$ ve $0<|Q|<M$ ise $r_+$ dış olay ufku, $r_-$ ideal çözümde iç Cauchy ufkudur. $|Q|=M$ **ekstremal** durumda iki kök $r=M$'de birleşir. $|Q|>M$ için gerçek pozitif ufuk kökü yoktur; ideal çözümün $r=0$ eğrilik tekilliği bu bakımdan çıplaktır. $Q=0$ sınırında $r_-=0$ ayrı, düzgün bir iç ufuk sayılmaz.

![Yük değiştikçe Reissner–Nordström fonksiyonunun kökleri.](/illustrations/rn-ufuklar.svg)

Grafikte $M=1$ alınmıştır; yatay eksen $r/M$, dikey eksen $f(r)$'dir. Yatay sıfır çizgisiyle kesişimler ufuk köklerini gösterir. Grafiğin sonlu aralığı bütün küresel nedensel yapının yerini tutmaz.

### Kökleri sayılarla inceleyelim

$M=1$ ve $Q=0{,}8$ seçelim. O zaman $M^2-Q^2=0{,}36$ ve karekök $0{,}6$'dır. Dolayısıyla dış ufuk $r_+=1{,}6$, iç ufuk $r_-=0{,}4$ olur. Bunu doğrudan

$$
r^2f(r)=r^2-2r+0{,}64=(r-1{,}6)(r-0{,}4)
$$

çarpanlarına ayırarak da görebiliriz. $Q=1$ seçilirse iki kök $r=1$'de birleşir ve $f=(1-1/r)^2$ olur: grafik sıfır çizgisine yalnızca değer, onu kesmez. $Q=1{,}2$ için diskriminant negatiftir ve sıfır kesişimi yoktur. Bunlar aynı $M$ değeri için üç farklı ideal çözümdür; bir cismin kendiliğinden bu durumlar arasında geçtiği anlamına gelmez.

Grafiğin dikey eksenindeki $f$ negatif olduğunda bu, “mesafe negatiftir” anlamına gelmez. Dış ve iç ufuk arasında Schwarzschild benzeri koordinatların $t$ ve $r$ yönlerine ilişkin nedensel karakteri değişir. Uygun koordinatlarla ufuklar incelenir; $f=0$ noktasındaki $1/f$ ifadesinin ıraksamasını tek başına fiziksel tekillik saymayız.

## İç ufuk ve kararlılık

İdeal, tam simetrik çözümün iç Cauchy ufku, dışarıdan gelen küçük pertürbasyonların etkisiyle hassaslaşabilir. **Kütle şişmesi** (mass inflation), iç bölgedeki uygun karşılıklı ışınım akılarının etkisiyle belirli yerel kütle fonksiyonlarının büyüdüğü bir mekanizmadır [2, 3]. Bunun uzantının varlığına etkisi hangi madde modelinin, başlangıç verilerinin ve metrik düzenliliğinin seçildiğine bağlıdır. “İç ufuk tamamen düzenlidir” veya “her anlamda kesinlikle uzatılamaz” demek bu ayrıntıları atlar.

## Yüklü parçacığın hareketi

Elektrik yükü $q$ ve kütlesi $m$ olan test parçacığı yalnızca metrik geodeziğini izlemez; elektromanyetik Lorentz kuvveti de etkir:

$$
m u^\nu\nabla_\nu u^\mu=qF^\mu{}_{\nu}u^\nu.
$$

Burada $u$ birim zamansı dört-hızdır. Test yaklaşımı parçacığın kendi alanına ve geometriye geri etkisini ihmal eder. $q=0$ olduğunda sağ taraf sıfırlanır ve serbest geodezik denklemi geri gelir. Enerji veya momentum için formül yazarken mekanik momentum ile $p_\mu=mu_\mu+qA_\mu$ kanonik momentumunu ayırmak gerekir; potansiyel gauge değiştirirken kanonik ifadenin kendisi de değişebilir.

### Bir işaret kontrolü

Alan denklemindeki $qF^\mu{}_{\nu}u^\nu$ kuvveti, hızla diktir. Gerçekten, $u_\mu F^\mu{}_{\nu}u^\nu=F_{\mu\nu}u^\mu u^\nu$ büzülmesinde $F$ antisimetrik, $u^\mu u^\nu$ ise simetriktir; dolayısıyla sonuç sıfırdır. Bu nedenle Lorentz kuvveti $u_\mu u^\mu=-1$ normalizasyonuyla uyumludur. Kuvvetin sıfır olması için $q=0$ yeterlidir; ama özel alan ve hız seçimlerinde $q\ne0$ iken de belirli bir olayda kuvvet sıfır çıkabilir.

İç ufkun pertürbasyonlara duyarlılığı hâlâ inceleniyor. Nihar Ranjan Ghosh ve Malay K. Nandy’nin [2024 ön baskısı](https://arxiv.org/abs/2401.11220), belirli kütleli skaler alanlı modelde iç ufuk çevresindeki kütle fonksiyonunun davranışını ele alıyor. Bu sonuç seçilen modele aittir; bütün yüklü kara delikler için koşulsuz bir hüküm değildir.

## Kaynakça

1. David Tong, [*General Relativity*, §6](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S6.html): Einstein–Maxwell çözümü, ufuklar ve nedensel uzantı.
2. Eric Poisson ve Werner Israel, [“Internal structure of black holes”](https://doi.org/10.1103/PhysRevD.41.1796), *Physical Review D* 41 (1990): iç ufuk ve kütle şişmesi.
3. Mihalis Dafermos, [“The interior of charged black holes and the problem of uniqueness in general relativity”](https://arxiv.org/abs/gr-qc/0307013): dinamik yüklü modeller ve Cauchy ufkunun düzenliliği.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/e-02.md" download="topic-e-02.md">Markdown olarak indir (.md)</a>
