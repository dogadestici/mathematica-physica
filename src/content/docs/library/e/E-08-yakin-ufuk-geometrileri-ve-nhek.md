---
title: "Yakın-ufuk geometrileri ve NHEK"
description: "Kavramlar, örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "E.08"
groupCode: "E"
prerequisites: ["E.03", "D.03"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "E.03"]
scope: |
  Near-horizon limit ve ölçekleme, ekstremal geometriler, NHEK, SL(2,R) × U(1) simetrisi, simetri zenginleşmesi, Killing vektörleri, Casimir değişmezleri, gizli simetrilerin limitteki yapısı, yakın-ufuk dinamiği, süperintegrallenebilirlik soruları, Kerr/CFT'ye giriş. Ek simetrilerin otomatik olarak maksimum sayıda bağımsız integral vermediğini vurgula.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.08" data-record-type="topic"></div>

## Okuma rehberi

Bir haritada bir kentin tamamını, daha ayrıntılı bir haritada ise tek bir sokağı görebiliriz. Fakat ekstremal bir kara deliğin ufkuna “yakından bakmak”, yalnızca resmi büyütmekten biraz daha fazlasıdır: Uzaklık, zaman ve dönme açısını birlikte ölçekler, ardından bir limit alırız. Bu bölümde o işlemin neyi koruduğunu ve hangi yeni geometriyi verdiğini inceleyeceğiz [1, 2].

Kerr kütlesi $M>0$, dönme parametresi $a=J/M$ olsun. $G=c=1$ ve $(-,+,+,+)$ kullanıyoruz. [Ekstremal Kerr'de](/library/e/e-06-ekstremal-ve-overspinning-uzayzamanlar/) $a=M$ ve iç/dış ufuk yarıçapları $r=M$'de birleşir. Açısal yönü $a>0$ olacak şekilde seçiyoruz.

Bir kara deliğin ufkuna yaklaşmak, bir haritadaki bir noktayı büyütmekten daha incelikli olabilir. Özellikle ekstremal Kerr’de iç ve dış ufuk birleşirken mesafe ve zaman ölçekleri farklı davranır. James Bardeen ve Gary Horowitz 1999’da şu soruyu sordular: Ufkun yakınını uygun biçimde büyüttüğümüzde kendi başına nasıl bir geometri ortaya çıkar [1]?

Buldukları yakın-ufuk geometrisi, başlangıçtaki Kerr ifadesinde açıkça görülmeyen ek simetrilere sahipti. Bu simetriler yaklaşık on yıl sonra başka bir soruda da işe yaradı: Kara deliğin kuantum durumları, daha düşük boyutlu bir kuramla ilişkilendirilebilir miydi? Guica, Hartman, Song ve Strominger 2008’de belirli sınır koşullarıyla Kerr/CFT önerisini ortaya koydu [4]. Bu bir öneridir; entropi hesabındaki eşleşme, her koşulda bütün bir ikiliğin kanıtlandığı anlamına gelmez. Önce geometrik limitin kendisini kuralım.

## Yakın bölgeyi nasıl ayırırız?

Boyer–Lindquist koordinatları $(t,r,\theta,\varphi)$ ve küçük, pozitif, boyutsuz $\varepsilon$ ile yeni koordinatlar kuralım:

$$
r=M(1+\varepsilon R),\qquad
 t=\frac{2M}{\varepsilon}T,\qquad
\varphi=\Phi+\frac{T}{\varepsilon}.
$$

Sonra $T,R,\theta,\Phi$ sabit tutularak $\varepsilon\to0$ alınır. $R$ sonlu kalırken $r-M=\varepsilon MR$ küçülür: ufkun yakınındaki bir bölge seçilir. Ama aynı anda $t$ ve $\varphi$ da değişmektedir. Son eşitlikte $\Phi=\varphi-t/(2M)$, ekstremal ufkun açısal hızıyla birlikte dönen açıdır. Bu birlikte dönme, çok hızlı görünen açısal hareketin ortak kısmını ayırır.

Her sıfırdan farklı $\varepsilon$ için bu dönüşüm uygun bölgede bir koordinat değişimidir. **Limit**, bu koordinatlarla yazılmış bir metrik ailesinin geometrik sınırıdır; başlangıçtaki metrik üzerinde yalnızca farklı isimler kullanmakla aynı işlem değildir. Farklı ölçeklemeler farklı sınırlar verebilir; ekstremale yakın Kerr'de elde edilen near-NHEK ile tam ekstremal Kerr'deki NHEK daima özdeş sayılmaz [2].

![Ekstremal ufuk yakınındaki bölgede ölçeklemenin şematik gösterimi.](/illustrations/nhek-olcekleme.svg)

Şema $r-M=\varepsilon MR$ ilişkisinin nasıl okunduğunu gösterir; ufkun gerçek uzaysal şeklini veya öz uzaklığı resmetmez.

## Elde edilen NHEK metriği

Kerr metriğini bu koordinatlarla yazıp limiti alırsak, $R>0$ yamasında **yakın-ufuk ekstremal Kerr** ya da NHEK metriği bulunur [1]:

$$
\begin{aligned}
ds^2=2M^2\Gamma(\theta)\bigg[&-R^2dT^2+\frac{dR^2}{R^2}+d\theta^2\\
&+\Lambda(\theta)^2(d\Phi+R\,dT)^2\bigg],
\end{aligned}
$$

$$
\Gamma(\theta)=\frac{1+\cos^2\theta}{2},\qquad
\Lambda(\theta)=\frac{2\sin\theta}{1+\cos^2\theta}.
$$

Büyük köşeli parantez içindeki $-R^2dT^2+dR^2/R^2$ ifadesi iki boyutlu anti-de Sitter geometrisinin bir yamasına benzer. Fakat tüm dört boyutlu metrik doğrudan $AdS_2\times S^2$ çarpımı değildir: $d\Phi+R\,dT$ terimi açıyı zaman ve yarıçapa bağlar; katsayılar da $\theta$'ya bağlıdır. $R=0$'daki bu özel koordinat ifadesinin davranışı, geometrinin orada zorunlu olarak eğrilik tekilliği taşıdığını göstermez.

## Yeni simetriyi görelim

NHEK metrik katsayıları $T$ ve $\Phi$'ye açıkça bağlı değildir; bu yüzden $\partial_T$ ve $\partial_\Phi$ Killing vektörleridir. Ayrıca

$$
T\mapsto bT,\qquad R\mapsto R/b,\qquad \Phi\mapsto\Phi\quad(b>0)
$$

dönüşümü metriği korur. Gerçekten $R^2dT^2$, $dR^2/R^2$ ve $R\,dT$ ayrı ayrı değişmez kalır. Bu dönüşümün sonsuz küçük üreteci $T\partial_T-R\partial_R$'dir. Yerel simetri cebiri daha büyük olup $\mathfrak{sl}(2,\mathbb R)\oplus\mathfrak u(1)$ biçimindedir; küresel grup ve mevcut akışların kapsamı seçilen yama ve özdeşleştirmelere bağlıdır [1].

## Simetri artınca kaç sabit çıkar?

Bir Killing vektörü $\xi$, afin parametreli geodezikte $p_\mu\xi^\mu$ sabitini verir. Fakat dört vektör yazabilmek, onlarla kurulan bütün sabitlerin fonksiyonel olarak bağımsız olduğu veya birbirleriyle Poisson parantezlerinin sıfırlandığı anlamına gelmez. Örneğin $SL(2,\mathbb R)$ üreteçlerinden ikinci dereceden bir **Casimir** birleşimi oluşturulabilir; Casimir, cebirin üreteçleriyle Poisson parantezi sıfır olan özel bir fonksiyondur. Tam ifadesi üreteçlerin normalizasyonuna bağlıdır.

Bir sistemin integrallenebilir veya süperintegrallenebilir olduğunu iddia etmek için faz uzayının boyutu, seçilen enerji/kütle kabuğu ve integrallerin bağımsızlığı ayrıca incelenir. Genel Kerr'deki gizli simetri tensörü limitte daha basit simetri üreteçleriyle ifade edilebilir; buradan otomatik olarak mümkün olan en yüksek sayıda bağımsız integral çıktığı sonucu alınmaz [3].

## NHEK ne işe yarar?

Yakın ufuktaki yörüngeleri ve dalgaları, tam Kerr denklemlerine göre daha simetrik bir arka planda incelemeye yarar. Kerr/CFT yaklaşımı, uygun sınır koşulları altında bu yakın-ufuk simetrilerini iki boyutlu bir konformal kuramla ilişkilendirir. Bu ilişki, sınır koşulları ve kuantum yorumu gerektiren bir araştırma çerçevesidir; klasik NHEK metriğini yazmak tek başına holografik eşdeğerliğin bütün ayrıntılarını kanıtlamaz [4].

Rakić, Rangamani ve Turiaci’nin [2024 çalışması](https://arxiv.org/abs/2310.04532), ekstremale yakın Kerr kara deliklerinin düşük sıcaklık termodinamiğini kuantum kütleçekimi yaklaşımında inceliyor. Sonuçlar kullanılan yaklaşım ve sınır koşullarıyla birlikte değerlendirilmelidir.

## Kaynakça

1. James M. Bardeen ve Gary T. Horowitz, [“The Extreme Kerr Throat Geometry: A Vacuum Analog of AdS₂ × S²”](https://arxiv.org/abs/hep-th/9905099), *Physical Review D* 60 (1999), 104030.
2. Samuel E. Gralla, Alexandru Lupsasca ve Andrew Strominger, [“Near-horizon Kerr magnetosphere”](https://arxiv.org/abs/1602.01833): ölçekleme ve yakın-ufuk geometrisi.
3. Valeri P. Frolov, Pavel Krtouš ve David Kubizňák, [“Black holes, hidden symmetries, and complete integrability”](https://arxiv.org/abs/1705.05482).
4. Monica Guica, Thomas Hartman, Wei Song ve Andrew Strominger, [“The Kerr/CFT Correspondence”](https://arxiv.org/abs/0809.4266).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [E.03 — Kerr uzayzamanının geometrisi](/library/e/e-03-kerr-uzayzamaninin-geometrisi/)
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)

<a href="/downloads/topic/e-08.md" download="topic-e-08.md">Markdown olarak indir (.md)</a>
