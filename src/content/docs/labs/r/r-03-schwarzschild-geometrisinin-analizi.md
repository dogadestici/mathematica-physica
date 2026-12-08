---
title: "Schwarzschild geometrisinin analizi"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.03"
prerequisites: []
relatedTopics: ["E.01"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.03" data-record-type="lab"></div>

## Araştırma sorusu

Schwarzschild çözümünü yalnız bir formül olarak değil, sınanabilir bir geometri olarak inceleyelim. Karl Schwarzschild’in 1916’da yayımlanan çözümü, Einstein denklemlerinin küresel simetrili boşlukta tam olarak çözülebileceğini gösterdi [1]. Ancak bir koordinatta patlayan katsayı ile fiziksel eğrilik tekilliği aynı şey değildir.

$G=c=1$, $M>0$, $r>2M$ ve imza $(-,+,+,+)$ seçelim. $f(r)=1-2M/r$ ile

$$
ds^2=-fdt^2+f^{-1}dr^2+r^2(d\theta^2+\sin^2\theta d\phi^2).
$$

Burada $M$ uzunluk boyutundaki kütle parametresidir. Sıradan birimlerde ufuk yarıçapı $2GM_{\rm fiziksel}/c^2$ olur.

## Vakum ve eğrilik

Önce $g^{tt}=-f^{-1}$, $g^{rr}=f$, $g^{\theta\theta}=r^{-2}$, $g^{\phi\phi}=(r^2\sin^2\theta)^{-1}$ ve $\det g=-r^4\sin^2\theta$ bulunur. Örnek bir bağlantı katsayısı $\Gamma^r{}_{tt}=ff'/2$’dir; $\Gamma^t{}_{tr}=f'/(2f)$ olur. Kutuplardaki determinant sıfırını küresel koordinatların bozulmasından ayrı düşünmek gerekir.

Bu katsayılar eğriliğe konduğunda $R_{\mu\nu}=0$ bulunur; dolayısıyla dış bölgede kozmolojik sabitsiz Einstein denklemlerinde $T_{\mu\nu}=0$’dır. Buna rağmen Riemann tensörü sıfır değildir. Gerçekten

$$
K=R_{\alpha\beta\gamma\delta}R^{\alpha\beta\gamma\delta}=\frac{48M^2}{r^6}.
$$

$r=2M$’de $K=3/(4M^4)$ sonlu, $r\to0$ iken ıraksaktır. Bir skalerin sonlu olması tek başına düzenlilik ispatı değildir; ufukta düzenli koordinatların varlığı ayrıca kontrol edilir [2].

## Bir parçacığın yörüngesi

Zamansal ve eksensel simetriler birim kütleli parçacık için $E=f\dot t$, $L=r^2\dot\phi$ sabitlerini verir. Hareket düzlemini $\theta=\pi/2$ seçip $u^\mu u_\mu=-1$ kullanınca

$$
\dot r^2+V_{\rm eff}(r)=E^2,\qquad V_{\rm eff}=\left(1-\frac{2M}{r}\right)\left(1+\frac{L^2}{r^2}\right).
$$

Nokta öz zamana göre türevdir. Dairesel geodezik için $V'=0$ çözümü $L^2=Mr^2/(r-3M)$ verir; zaman benzeri dairesel yörünge $r>3M$ gerektirir. Ayrıca $V''>0$ koşulu $r>6M$ verir; $r=6M$ sınırda kararlıdır. Bunlar serbest parçacık için sonuçlardır; dış kuvvet uygulanırsa değişir.

**Kontrol:** $r\gg M$ için potansiyel $1-2M/r+L^2/r^2+\cdots$ biçimindedir; sabit terim çıkarılıp ikiye bölündüğünde Newtoncu $-M/r+L^2/(2r^2)$ potansiyeli görülür. $M\to0$ düz uzay limitini verir.

## Ufuktan geçen koordinatla çapraz kontrol

Ufuk yakınında $dv=dt+dr/f$ tanımlayın. $dt=dv-dr/f$ yerine konunca $-fdt^2$ içinden çıkan $-dr^2/f$ terimi dışarıdaki $+dr^2/f$ ile birbirini götürür. Böylece

$$
ds^2=-f\,dv^2+2\,dv\,dr+r^2d\Omega_2^2.
$$

$v,r$ bloğunun determinantı $-1$ olduğu için bu blok $r=2M$'de de terslenebilir. Bu, eğrilik skalerinin sonluluğundan bağımsız bir düzenlilik kontrolüdür. Kruskal daha sonra iki null koordinatla daha geniş Schwarzschild uzantısını verdi [3]. Tek bir içe giden koordinat yamasının kapsadığı bölge ile o uzantının kapsadığı bölgeleri [diyagramda](/library/z/z-01-penrose-diyagramlari-ve-konformal-sikistirma/) karşılaştırın.

## Kaynaklar

1. Schwarzschild, K. (1916), [Orijinal makalenin İngilizce çevirisi](https://arxiv.org/abs/physics/9905030).
2. Carroll, S. M., [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019).

3. Kruskal, [Maximal Extension of Schwarzschild Metric](https://doi.org/10.1103/PhysRev.119.1743) (1960).

## İlgili ana konu bağlantıları

- [E.01 — Schwarzschild uzayzamanı](/library/e/e-01-schwarzschild-uzayzamani/)


<a href="/downloads/lab/r-03.md" download="lab-r-03.md">Markdown olarak indir (.md)</a>
