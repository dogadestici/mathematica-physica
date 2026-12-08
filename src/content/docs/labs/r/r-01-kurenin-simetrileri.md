---
title: "Kürenin simetrileri"
description: "Kaynaklı hesap ve kontrollerle araştırma laboratuvarı."
contentType: lab
status: ready
labId: "R.01"
prerequisites: []
relatedTopics: ["F.01"]
outline: ["Amaç ve çıktı", "Varsayımlar ve gerekli araçlar", "Hesap planı", "Çapraz kontrol", "Fiziksel yorum", "Kaynaklar ve yeniden üretilebilirlik"]
---

<div data-reading-tools data-record-id="R.01" data-record-type="lab"></div>

## Araştırma sorusu

Bir küreyi döndürdüğümüzde üzerindeki uzaklıklar değişmez. Peki bu basit gözlemden hangi denklemler ve korunmuş nicelikler çıkar? Burada kürenin üç dönme simetrisini açıkça bulacağız. Sophus Lie’nin 19. yüzyılda sürekli dönüşümleri cebirsel olarak incelemesi, sonlu dönmeleri bu dönüşümlerin sonsuz küçük üreteçleriyle ele almamızı mümkün kılan dilin gelişiminde önemliydi [1].

Yarıçapı $a>0$ olan kürede $0<\theta<\pi$, $0\leq\phi<2\pi$ koordinatlarını ve

$$
ds^2=a^2(d\theta^2+\sin^2\theta\,d\phi^2)
$$

metriğini kullanıyoruz. Kutupların dışarıda bırakılması kürenin orada bittiği anlamına gelmez: açısal koordinatlar kutuplarda bozulur.

## Killing denklemini çözmek

Bir $X=X^\theta\partial_\theta+X^\phi\partial_\phi$ vektör alanı metriği koruyorsa $\mathcal L_Xg=0$ veya eşdeğer olarak $\nabla_iX_j+\nabla_jX_i=0$ sağlar. Bileşenleri yazıp ortak $a^2$ çarpanını çıkarınca

$$
\partial_\theta X^\theta=0,\quad
\partial_\phi X^\theta+\sin^2\theta\,\partial_\theta X^\phi=0,\quad
\cot\theta\,X^\theta+\partial_\phi X^\phi=0.
$$

İlk denklem $X^\theta=A(\phi)$ der. İkincisinden $X^\phi=A'(\phi)\cot\theta+B(\phi)$ elde edilir. Üçüncüsüne koyup $\theta$’ya bağlı ve bağımsız terimleri ayırırsak $A''+A=0$, $B'=0$ buluruz. Böylece bağımsız üreteçlerden biri seçilerek

$$
X_1=-\sin\phi\,\partial_\theta-\cot\theta\cos\phi\,\partial_\phi,\quad
X_2=\cos\phi\,\partial_\theta-\cot\theta\sin\phi\,\partial_\phi,\quad
X_3=\partial_\phi.
$$

$\cot\theta$’nın kutupta görünmesi vektör alanlarının geometrik olarak tekil olduğu anlamına gelmez; Kartezyen gömme koordinatlarında bunlar sıradan dönme alanlarıdır.

## Cebir ve hareket

$[X,Y]f=X(Yf)-Y(Xf)$ tanımıyla doğrudan hesap $[X_3,X_1]=-X_2$, $[X_3,X_2]=X_1$ ve $[X_1,X_2]=-X_3$ verir. İşaretler seçtiğimiz üreteç ve Lie parantezi yönüne bağlıdır; cebir dönme cebiridir.

Geodezik Hamiltonyeni $H=\frac{1}{2a^2}(p_\theta^2+p_\phi^2/\sin^2\theta)$ ve $J_i=X_i^jp_j$ olsun. Killing denklemi $\{J_i,H\}=0$ sonucunu verir: $J_i$ geodezik boyunca sabittir. Örneğin $J_3=p_\phi$, metriğin $\phi$’den bağımsızlığının doğrudan sonucudur. Ayrıca $J_1^2+J_2^2+J_3^2=2a^2H$. Üç $J_i$ ile $H$ bu nedenle tümüyle bağımsız değildir.

**Kontrol:** Yukarıdaki üç vektörü Killing denklemlerinde yerine koy; ardından $\theta=\pi/2$, $\phi=0$ noktasında teğet yönlerin gerçekten küreye teğet olduğunu gömme koordinatlarıyla karşılaştır. Tek bir noktadaki kontrol tüm kürede ispat yerine geçmez.

## Gömme koordinatlarıyla yeniden üretim

$X=a\sin\theta\cos\phi$, $Y=a\sin\theta\sin\phi$, $Z=a\cos\theta$ yazın. Eksen çevresindeki dönmenin hızı $(-Y,X,0)$ olduğundan $X_3=\partial_\phi$ elde edilir. Bu hızın konumla skaler çarpımı $-XY+XY=0$ verir. Böylece kürenin her noktasında teğet olduğunu ve kutuplarda sıfıra gittiğini görürüz. Diğer iki eksen çevresindeki hızları da aynı şekilde bulun. Sonra $\theta=\pi/2$, $\phi=0$ noktasında hangi alanın sıfırlandığını karşılaştırın. Bu sonuç, yörünge boyunca $J_i$'nin neden dönme eksenine göre açısal momentum bileşeni olduğunu somutlaştırır.

## Kaynaklar

1. Olver, P. J., [Applications of Lie Groups to Differential Equations](https://doi.org/10.1007/978-1-4612-4350-2).
2. Tong, D., [General Relativity ders notları](https://www.damtp.cam.ac.uk/user/tong/gr.html), Killing vektörleri ve simetriler.

3. Killing, [Die nicht-euklidischen Raumformen in analytischer Behandlung](https://archive.org/details/dienichteuklidis00killuoft) (1892).

## İlgili ana konu bağlantıları

- [F.01 — Killing vektörleri](/library/f/f-01-killing-vektorleri/)


<a href="/downloads/lab/r-01.md" download="lab-r-01.md">Markdown olarak indir (.md)</a>
