---
title: "Kerr uzayzamanının geometrisi"
description: "Kavramlar, türetimler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "E.03"
groupCode: "E"
prerequisites: ["D.03", "D.04", "C.04"]
prerequisiteReview: mapped
relatedTopics: ["C.04", "D.03", "D.04"]
conceptIds: ["kerr-metric"]
personIds: ["roy-kerr"]
referenceIds: ["kerr-1963", "kerr-biography"]
scope: |
  Roy Kerr ve tarihsel gelişim, durağanlık/statiklik/eksenel simetri, Boyer–Lindquist koordinatları, Kerr metriği, kütle ve açısal momentum, spin parametresi, ufuklar, ergobölge, frame dragging, ZAMO gözlemcileri, halka tekilliği, principal null directions, Schwarzschild limiti, Petrov özellikleri.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="E.03" data-record-type="topic"></div>

## Okuma rehberi

Dönmeyen, küresel simetrik bir kara deliğin dışında yönlerin hepsi eşdeğerdir. Peki cisim dönüyorsa? Bir dönme ekseni ortaya çıkar ve uzayzamanın geometrisi bu yönü diğerlerinden ayırır. Kerr çözümü, dört boyutlu genel görelilikte dönmeyle ilgili bu sorunun temel örneğidir. Roy Kerr çözümünü 1963'te yayımladı [1].

Burada $G=c=1$ ve metrik işareti $(-,+,+,+)$ kullanacağız. $M>0$ kütle, $J$ açısal momentum ve $a=J/M$ dönme parametresidir. $a$ bir açısal hız değildir; bu birimlerde uzunluk boyutundadır. Sıklıkla $a/M=J/M^2$ boyutsuz oranı kullanılır. İlk okumada [Schwarzschild çözümü](/library/e/e-01-schwarzschild-uzayzamani/) iyi bir başlangıçtır.

Schwarzschild çözümü küresel simetri sayesinde büyük bir sadeleştirme sunuyordu. Fakat gökcisimleri genellikle döner: Böyle bir cismin çevresindeki boşluk nasıl anlatılacaktı? Dönme bir ekseni diğer yönlerden ayırdığı için küresel simetri varsayımını olduğu gibi koruyamazdık.

Roy Kerr 1963’te bu soruyla ilişkili yeni bir [vakum çözümü](https://doi.org/10.1103/PhysRevLett.11.237) yayımladı. Çözüm, eğrilik tensörünün cebirsel özellikleri üzerine çalışırken ortaya çıktı; günümüzde dönen kara delik geometrisinin temel örneğidir. Ancak bir dış vakum geometrisi bulmak, onu doğuran her dönen maddenin iç yapısını da çözmek demek değildir. Birazdan göreceğimiz zaman–açı çapraz terimi, dönme ekseninin geometriye nasıl girdiğini somut biçimde gösterecek.

## Zamana göre değişmemek ve dönmemek

Bir geometrinin **durağan** olması, uygun zaman ötelemesinin metriği değiştirmemesi demektir. Bir geometrinin **statik** olması daha güçlüdür: uygun koşullarda zaman yönü uzaysal dilimlere dik seçilebilir. Kerr durağandır ve dönme ekseni çevresinde simetriktir; $a\ne0$ iken genel olarak statik değildir. Bir şeyin zamana göre değişmemesi, onun dönmediği anlamına gelmez.

Durağanlıkla ilişkili Killing vektörü $\partial_t$, eksenel simetriyle ilişkili olan ise $\partial_\varphi$'dir. **Killing vektörü**, hareketi metriği değiştirmeyen simetri yönünü gösterir. Bu iki simetrinin parçacıklar için verdiği korunmuş enerji ve açısal momentumu sonraki bölümde kullanacağız [2].

## Metriği birlikte okuyalım

Boyer–Lindquist koordinatlarında $\theta$ kutup açısı, $\varphi$ eksen etrafındaki açıdır. İlk olarak iki yardımcı fonksiyon tanımlayalım:

$$
\Sigma=r^2+a^2\cos^2\theta,\qquad \Delta=r^2-2Mr+a^2.
$$

Bunlarla Kerr metriği

$$
\begin{aligned}
ds^2={}&-\left(1-\frac{2Mr}{\Sigma}\right)dt^2-\frac{4Mar\sin^2\theta}{\Sigma}\,dt\,d\varphi
+\frac{\Sigma}{\Delta}\,dr^2+\Sigma\,d\theta^2\\
&+\left(r^2+a^2+\frac{2Ma^2r\sin^2\theta}{\Sigma}\right)\sin^2\theta\,d\varphi^2
\end{aligned}
$$

olur. $dt\,d\varphi$ terimindeki $-4Mar\sin^2\theta/\Sigma$ katsayısı $2g_{t\varphi}$'dir; metrik bileşenini okurken 2'yi unutmamalıyız. Bu çapraz terim zaman ve açısal koordinatların geometride karıştığını gösterir. $a=0$ koyunca $\Sigma=r^2$, $\Delta=r(r-2M)$ olur ve Schwarzschild metriği geri gelir [2].

## Ufuk nerede, ergobölge nerede?

$\Delta=0$ denkleminin kökleri

$$
r_\pm=M\pm\sqrt{M^2-a^2}
$$

şeklindedir. $|a|<M$ için iki farklı kök vardır; $r_+$ dış olay ufkunun Boyer–Lindquist yarıçapıdır. Bu koordinatlarda $g_{rr}=\Sigma/\Delta$ ıraksar; uygun düzenli koordinatlar ufukta kullanılabilir. Gerçek kök bulunmayan $|a|>M$ rejimini sıradan ufuklu Kerr kara deliği olarak adlandırmayacağız.

**Ergobölge**, dış ufukla dış durağan sınır arasındaki bölgedir. Durağan sınır $g_{tt}=0$ ile bulunur:

$$
r_{\rm durağan}(\theta)=M+\sqrt{M^2-a^2\cos^2\theta}.
$$

Kutup ekseninde $\cos^2\theta=1$ olduğundan dış durağan sınır ufukla buluşur. Ekvator düzleminde $\theta=\pi/2$ ve dış sınır $2M$'dir. Bu iki yüzeyi aynı şey sanmamalıyız. Ergobölgede sabit $r,\theta,\varphi$ ile duran bir dünya çizgisi zamansı olamaz; ancak uygun hareketle gözlemciler bulunabilir ve bölgeden dışarı çıkmak mümkündür [2].

![Kerr kara deliğinde ufuk ve dış durağan sınırın eksen kesitindeki şematik karşılaştırması.](/illustrations/kerr-ergobolge.svg)

Şekilde $a=0{,}8M$ seçilmiştir. Dış sınır ekvatorda $2M$, ufuk $r_+=1{,}6M$ değerindedir. Şekil Boyer–Lindquist yarıçaplarını düzlemde görselleştiren bir koordinat şemasıdır; gerçek öz uzaklıkları veya bir gölgenin fotoğrafını göstermez.

## Sürüklenme ve ZAMO

$g_{t\varphi}$, sıfır açısal momentumlu bir gözlemcinin bile koordinatlara göre açısal harekete sahip olabilmesiyle ilişkilidir. Böyle bir **ZAMO**, uygun dış bölgede, $u_\varphi=0$ koşulunu sağlayan yerel gözlemcidir. $u^\mu=u^t(1,0,0,\Omega)$ yazarsak

$$
0=u_\varphi=u^t(g_{t\varphi}+\Omega g_{\varphi\varphi}),\qquad
\Omega_{\rm ZAMO}=-\frac{g_{t\varphi}}{g_{\varphi\varphi}}.
$$

Bu nicelik $d\varphi/dt$ koordinat açısal hızıdır. İsimdeki “sıfır açısal momentum”, koordinat açısal hızın sıfır olduğu anlamına gelmez. Formül $g_{\varphi\varphi}\ne0$ ve böyle bir zamansı gözlemcinin tanımlanabildiği bölgelerde okunmalıdır; eksende koordinat açısı ayrıca sorunludur.

## Halka ve özel ışık yönleri

$\Sigma=0$ ancak $r=0$, $\theta=\pi/2$ için gerçekleşebilir. Dönen çözümün analitik uzantısındaki eğrilik tekilliği bu nedenle halka biçiminde anılır; $r=0$ koordinat ifadesinin her noktasını otomatik olarak tekillik ilan etmek doğru değildir. Kerr'in Weyl eğrilik tensörü **Petrov D tipindedir**: cebirsel sınıflandırmada iki tekrarlı asal null yön bulunur. Bu yönler, eğriliğin yapısıyla uyumlu özel ışık doğrultularıdır; rastgele her null geodezik değildir [2, 3].

Song He ve Yi Li’nin [2024 ön baskısı](https://arxiv.org/abs/2407.11178), bu kez ters soruyu ele alıyor: Bir Killing tensörünü önceden seçersek onunla uyumlu hangi metrikler bulunabilir? Çalışma belirli uzayzaman modellerini inceler; Kerr’in doğrudan gözlemsel testi değildir.

## Kaynakça

1. Roy P. Kerr, [“Gravitational Field of a Spinning Mass as an Example of Algebraically Special Metrics”](https://doi.org/10.1103/PhysRevLett.11.237), *Physical Review Letters* 11 (1963), 237–238.
2. David Tong, [*General Relativity*, §6.3](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S6.html): Kerr metriği, ufuk ve ergobölge.
3. Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019): dönen kara delikler ve geometrik arka plan.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [D.04 — Genel görelilikte hareket ve gözlemciler](/library/d/d-04-genel-gorelilikte-hareket-ve-gozlemciler/)
- [C.04 — Bağlantılar, paralel taşıma ve geodezikler](/library/c/c-04-baglantilar-paralel-tasima-ve-geodezikler/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kaynaklar
- [Gravitational Field of a Spinning Mass as an Example of Algebraically Special Metrics](/sources/#kerr-1963)
- [Roy Patrick Kerr — Biography](/sources/#kerr-biography)

### Araştırmacılar
- [Roy P. Kerr](/people/#roy-kerr)

### Kavramlar
- [Kerr metriği / Kerr metric](/catalogs/glossary/#kerr-metric)

<a href="/downloads/topic/e-03.md" download="topic-e-03.md">Markdown olarak indir (.md)</a>
