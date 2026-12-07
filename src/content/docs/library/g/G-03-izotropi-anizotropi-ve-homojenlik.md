---
title: "İzotropi, anizotropi ve homojenlik"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "G.03"
groupCode: "G"
prerequisites: ["C.03", "G.01"]
prerequisiteReview: mapped
relatedTopics: ["C.03", "G.01"]
conceptIds: ["anisotropy"]
scope: |
  Geometrik izotropi, homojenlik, küresel simetri ve aralarındaki ayrımlar, madde anizotropisi, radyal ve teğetsel basınç, anizotropik akışkanlar, anizotropi parametresi, gerilmelerin fiziksel kökeni, manyetik alanlar, viskozite, anizotropik TOV, yıldız modelleri, uzayzaman ve madde simetrisi. Küresel simetrinin p_r != p_t olmasına engel olmadığını açıkla. Isı akısız anizotropik akışkan için dört-hız ve birim radyal vektör üzerinden T_mu_nu türetimi, izotropik limit, enerji korunumundan TOV türetimi. Heydarzade çizgisine hazırlık.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="G.03" data-record-type="topic"></div>

## Okuma rehberi

Bir madde dağılımının her noktada aynı olmasıyla, bir noktadan bakıldığında her yönün aynı görünmesi aynı şey değildir. Örneğin küresel bir yıldızın merkezinden dışarıya doğru yoğunluk azalabilir: yıldız küresel simetrik olsa bile homojen değildir. Dahası yıldızın bir noktasında merkeze doğru olan yön ile yüzeye teğet yönler fiziksel olarak farklı olabilir. Bu bölümde bu ayrımı kullanıp yönlü basınç için denge denklemini çıkaracağız [1, 2].

$G=c=1$, $(-,+,+,+)$; $\varepsilon$ enerji yoğunluğu, $p_r$ radyal, $p_t$ teğetsel basınçtır.

## Homojenlik, izotropi ve küresel simetri

**Homojenlik**, ele alınan uzaysal geometride uygun simetrilerin noktaları birbirine taşıması ve incelenen alanların bu simetrilere uygun olmasıdır. **İzotropi**, belirli bir noktada yönlerin uygun dönmeler altında eşdeğerliğidir. Bir skalerin sabit olması tek başına bütün geometrinin homojenliğini kanıtlamaz; bir nokta çevresindeki izotropi de bütün noktalar arasında homojenlik olduğunu tek başına söylemez.

**Küresel simetri**, seçilen merkezin çevresindeki dönmelerin geometrik/madde yapısını korumasıdır. Sabit $r$ üzerindeki noktalar eşdeğer olabilirken, farklı $r$'lerde yoğunluk farklı olabilir. Ayrıca merkez dışındaki bir noktada radyal doğrultu geometrik olarak ayırt edilir; iki teğetsel yön ise dönme simetrisiyle eşdeğerdir. Bu yüzden $p_r\ne p_t$ olması küresel simetriyle çelişmez [2].

![Küresel bir cisimde radyal ve teğetsel basınç yönleri.](/illustrations/basinc-yonleri.svg)

Merkezden seçilen bir noktaya uzanan yön radyal, küre yüzeyine değen yön teğetseldir. Şema basınçların sayısal büyüklüğünü göstermiyor.

Bir küre gördüğümüzde her yöndeki basıncın aynı olduğunu düşünmek kolaydır. Ama bir yıldızın içindeki belirli bir noktayı seçersek merkeze yönelen radyal doğrultu ile yüzeye teğet doğrultular farklı fiziksel görevler üstlenebilir. Küresel simetri bu noktadaki iki teğetsel yönü birbirine bağlar; radyal basıncın da onlara eşit olmasını tek başına zorunlu kılmaz.

Richard Bowers ve Edison Liang 1974’te tam bu ayrımın sonuçlarını [inceledi](https://adsabs.harvard.edu/pdf/1974ApJ...188..657B): Radyal ve teğetsel gerilmeler farklıysa genel görelilikte bir yıldızın denge hesabı nasıl değişir? Anizotropi kavramını ilk kez onların bulduğunu söylemiyoruz; söz konusu çalışma, bu farkı relativistik yıldız modellerinde açıkça araştıran tarihsel örneklerden biridir. Birazdan gerilmeleri tensöre yerleştirecek ve basınç farkının denge denklemine nasıl girdiğini göreceğiz.

Bunu düşünürken bir kürenin yüzeyindeki bir noktayı seçelim. Küreyi kendi merkezi çevresinde döndürmek o noktadaki radyal yönü yeni noktadaki radyal yöne taşır; radyali teğetsel bir yöne çevirmesi gerekmez. Dolayısıyla simetri, iki teğetsel basıncı birbirine eşitlerken radyal basıncı onlardan ayrı bırakabilir. Şimdi bu fikri bir tensöre dönüştürelim.

## Tensörü sıfırdan kuralım

$u^\mu$ akışkanın birim zamansı dört-hızı, $s^\mu$ ise ona dik birim radyal vektör olsun:

$$
u_\mu u^\mu=-1,\quad s_\mu s^\mu=1,\quad u_\mu s^\mu=0.
$$

$h_{\mu\nu}=g_{\mu\nu}+u_\mu u_\nu$ yerel uzaya, $h_{\mu\nu}-s_\mu s_\nu$ iki teğetsel yöne izdüşürür. Isı akısı bulunmayan anizotropik tensör bu nedenle

$$
T_{\mu\nu}=\varepsilon u_\mu u_\nu+p_r s_\mu s_\nu
+p_t(h_{\mu\nu}-s_\mu s_\nu)
$$

olarak yazılır. $p_r=p_t=p$ koyunca $T_{\mu\nu}=\varepsilon u_\mu u_\nu+ph_{\mu\nu}$, yani mükemmel akışkan elde edilir. Yerel ortonormal bazda bu tensör $\operatorname{diag}(\varepsilon,p_r,p_t,p_t)$'dir. Anizotropi farkını burada $\Delta=p_t-p_r$ seçiyoruz; bazı kaynaklar bunun ters işaretini kullanır.

## Dengeden anizotropik TOV'a

Durağan, küresel simetrik bir bölgede

$$
ds^2=-e^{2\Phi(r)}dt^2+\frac{dr^2}{1-2m(r)/r}+r^2d\Omega^2
$$

olsun. $r$ alan yarıçapı, $m(r)$ kütle fonksiyonu ve $\Phi(r)$ metrik potansiyelidir. Akışkan bu koordinatlarda duruyor; ısı akısı yok, $\Lambda=0$ ve $r>2m(r)$ olan düzenli statik bölgede çalışıyoruz. Einstein denklemlerinin uygun bileşenleri

$$
m'=4\pi r^2\varepsilon,\qquad
\Phi'=\frac{m+4\pi r^3p_r}{r(r-2m)}
$$

verir. Şimdi $\nabla_\mu T^\mu{}_r=0$ radyal korunum denklemine bakalım. Bunu açıkça görelim: karışık tensör için $\nabla_\mu T^\mu{}_r=\partial_\mu T^\mu{}_r+\Gamma^\mu{}_{\mu\lambda}T^\lambda{}_r-\Gamma^\lambda{}_{\mu r}T^\mu{}_{\lambda}$. Durağan diyagonal tensörde ilk terim $p_r'$ olur. İkinci ve üçüncü terimlerde radyal bağlantı katkıları birbirini götürür; $\Gamma^t{}_{tr}=\Phi'$ ve $\Gamma^\theta{}_{\theta r}=\Gamma^\varphi{}_{\varphi r}=1/r$ kalır. Zaman yönünden $(\varepsilon+p_r)\Phi'$, iki açısal yönden toplam $2(p_r-p_t)/r$ gelir. Sonuç

$$
p_r'+(\varepsilon+p_r)\Phi'+\frac{2}{r}(p_r-p_t)=0.
$$

$\Phi'$ yerine yukarıdaki ifadeyi koyup $p_r'$'yü yalnız bırakırsak

$$
\frac{dp_r}{dr}=-\frac{(\varepsilon+p_r)(m+4\pi r^3p_r)}{r(r-2m)}
+\frac{2(p_t-p_r)}{r}
$$

elde edilir: bu **anizotropik TOV denklemi**dir. İlk terim izotropik TOV'daki çekim/dengelenme terimidir; ikinci terimin işareti $\Delta$ seçimimizle pozitiftir. $p_t=p_r$ olduğunda önceki bölümdeki izotropik denkleme geri döneriz [2]. Bu denklem tek başına yıldız modeli oluşturmaz: durum denklemi, anizotropi modeli, düzenli merkez ve uygun yüzey eşleştirmesi gerekir.

## Merkez ve fiziksel yorum

$2\Delta/r$ terimi nedeniyle $r\to0$ davranışı dikkatle incelenmelidir. Düzenli ve düzgün küresel simetrik bir merkezde seçkin radyal yön bulunmadığından basınçlar merkezde eşit olmalıdır; düzgün modellerde farkın merkeze yaklaşırken uygun hızla sıfıra gitmesi gerekir. Bu şartı yalnızca $r=0$ noktasına değer atayarak geçiştiremeyiz.

Yönlü gerilmeler manyetik alan, viskozite veya başka madde yapılarından kaynaklanabilir; belirli bir manyetik alan yönü bütün bir yıldızda küresel simetriyi bozabilir. Dolayısıyla “manyetik alan var” demek, yukarıdaki küresel simetrik tensörün otomatik olarak geçerli olduğunu göstermez. Geometri ve madde simetrileri model içinde birlikte kontrol edilmelidir.

Bu soru hâlâ araştırılıyor. Örneğin L. M. Becerra ve çalışma arkadaşları [2025 tarihli ön baskılarında](https://arxiv.org/abs/2512.19825), çeşitli anizotropi modelleri ve durum denklemleriyle kurulan nötron yıldızlarının kararlılığını sayısal olarak karşılaştırdı. Bazı modellerde kararsızlık sınırı, basitçe en büyük kütlenin bulunduğu noktaya denk gelmiyor. Bu, bütün nötron yıldızlarının anizotropik olduğunun gözlemsel kanıtı değildir; seçilen madde ve anizotropi modelleri altında hangi sonuçların değişebileceğini gösteren bir araştırma örneğidir.

## Kaynakça

1. Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019): simetri, akışkan ve küresel metrikler.
2. José D. V. Arbañil ve M. Malheiro, [“Radial stability of anisotropic strange quark stars”](https://arxiv.org/abs/1607.03984): yönlü basınçlar ve anizotropik denge denklemleri.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [C.03 — Tensörler ve metrik geometrisi](/library/c/c-03-tensorler-ve-metrik-geometrisi/)
- [G.01 — Enerji-momentum tensörü ve relativistik madde](/library/g/g-01-enerji-momentum-tensoru-ve-relativistik-madde/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kavramlar
- [Anizotropi / Anisotropy](/catalogs/glossary/#anisotropy)

<a href="/downloads/topic/g-03.md" download="topic-g-03.md">Markdown olarak indir (.md)</a>
