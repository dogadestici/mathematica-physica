---
title: "Kozmolojinin matematiksel temelleri"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "G.05"
groupCode: "G"
prerequisites: ["D.01", "G.01"]
prerequisiteReview: mapped
relatedTopics: ["D.01", "G.01"]
scope: |
  Kozmolojik ilke, homojen/izotropik geometri, FLRW, ölçek faktörü, Friedmann denklemleri, Hubble parametresi, kırmızıya kayma, kozmik zaman, radyasyon/madde egemenliği, karanlık enerji, kozmolojik sabit problemi, kozmolojik ufuklar, enflasyonun yapısı, tekillikler, bounce ve alternatif kozmolojiler.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="G.05" data-record-type="topic"></div>

## Okuma rehberi

Bir üzümlü kekin kabardığını düşünelim. Bir üzümden bakınca diğer bütün üzümler uzaklaşır; bu gözlem, kekin içinde seçilmiş bir merkez olduğunu söylemez. Benzetme yalnızca uzaklıkların değişmesini anlatır: evrenin dışarıdaki bir fırına ihtiyacı olduğu sonucunu çıkaramayız. Amacımız genişlemeyi tanımlamak, ardından Einstein denklemlerinin bu genişlemeye ne söylediğini anlamak.

Einstein 1917’de genel göreliliğin denklemlerini evrenin bütününe uygularken durağan bir evren modeli kurmak istiyordu; bu amaçla kozmolojik sabiti kullandı [1]. Ancak bu, denklemlerin yalnızca durağan çözümlere izin verdiği anlamına gelmiyordu. Alexander Friedmann 1922’de zamanla değişen homojen evren çözümlerini araştırdı [2]. Matematik burada gözlemden önce bir olasılığı açıyordu.

Georges Lemaître 1927’de genişleyen evreni gökadaların uzaklaşmasıyla ilişkilendirdi; Edwin Hubble’ın 1929’da uzaklık ve dikine hız üzerine yayımladığı gözlemler ilişkiye önemli ampirik dayanak sağladı [3, 4]. Bu tarih, bir kişinin tek bir anda bütün genişleyen evren fikrini tamamladığı bir hikâye değildir. Şimdi hangi simetri varsayımlarının ölçek faktörüne götürdüğünü ve verilerin bu modeli nasıl sınadığını göreceğiz.

## Evreni modellemek

**Homojenlik**, aynı kozmik zamanda konumların; **izotropi** ise her noktada yönlerin eşdeğer olmasıdır. Bunlar ortalama büyük ölçekli bir modele ait varsayımlardır; bir gezegenin çevresinin homojen olduğunu söylemez. Bu simetriler altında Friedmann–Lemaître–Robertson–Walker (FLRW) metriği, $c=1$ seçimiyle,

$$
ds^2=-dt^2+a(t)^2\left[\frac{dr^2}{1-kr^2}+r^2d\Omega^2\right]
$$

şeklindedir. $t$ eşlik eden gözlemcilerin kozmik zamanı, $a(t)>0$ ölçek faktörü, $k=0,\pm1$ ise bu normalizasyonda uzaysal eğrilik işaretidir. $d\Omega^2=d\theta^2+\sin^2\theta\,d\phi^2$. Sabit koordinatlarda duran iki yakın gözlemci arasındaki fiziksel uzaklık $a$ ile orantılıdır. **Hubble parametresi** $H=\dot a/a$ bu uzaklığın o andaki göreli değişim hızıdır; birimi ters zamandır.

![Ölçek faktörü artarken eşlik eden gözlemciler arasındaki uzaklık.](/illustrations/kozmik-genisleme.svg)

## Denklemler ne söylüyor?

İdeal akışkanın enerji yoğunluğu $\rho$, basıncı $p$ ve kozmolojik sabit $\Lambda$ olsun. Einstein denklemleri [5]

$$
H^2=\frac{8\pi G}{3}\rho-\frac{k}{a^2}+\frac{\Lambda}{3},\qquad
\frac{\ddot a}{a}=-\frac{4\pi G}{3}(\rho+3p)+\frac{\Lambda}{3}
$$

verir. Burada $\rho$ kütle/enerji yoğunluğu $c=1$ birimlerindedir. İlk denklem genişleme hızının içerik ve eğrilikle ilişkisini, ikincisi ivmeyi anlatır. Yerel enerji korunumu ise

$$
\dot\rho+3H(\rho+p)=0
$$

şeklindedir. Bunu birim eşlik eden hacim $V\propto a^3$ için $d(\rho V)=-p\,dV$ ifadesinden görebiliriz: $\dot V/V=3H$. Basınç sıfırsa $d\ln\rho=-3d\ln a$, dolayısıyla $\rho\propto a^{-3}$. Işınım için $p=\rho/3$ ve aynı işlem $\rho\propto a^{-4}$ verir; fazladan $a^{-1}$ fotonların kırmızıya kaymasıyla ilişkilidir.

## Bir çözümü kendimiz bulalım

Düz ($k=0$), basınçsız, $\Lambda=0$ ve genişleyen bir evren alalım. $\rho=\rho_0(a/a_0)^{-3}$ olduğundan $\dot a/a=C a^{-3/2}$, yani $\dot a=C a^{-1/2}$; $C>0$ sabittir. İntegral $a^{3/2}\propto t-t_B$ verir. Başlangıç zamanı $t_B=0$ seçilirse $a\propto t^{2/3}$ ve $H=2/(3t)$. Bu sonuç tüm evren tarihi için değil, yalnızca seçtiğimiz madde ve eğrilik varsayımları altında geçerlidir.

Işığın dalga boyunun gözlem ve yayılma anları arasındaki oranı $1+z=a(t_0)/a(t_e)$'dir. Buradaki $z$ kırmızıya kayma; $t_e$ yayılma, $t_0$ gözlem zamanıdır. Bu ilişki ile ışık yolları ve model denklemleri birlikte kullanılarak uzaklıklar hesaplanır. Gözlenen $z$'yi tek başına sıradan özel görelilik Doppler hızı gibi yorumlamak her uzaklıkta doğru değildir.

## Gözlem neyi sınar?

Planck işbirliğinin 2018 kozmolojik parametre analizi, kozmik mikrodalga arka planını belirli bir $\Lambda$CDM modeliyle karşılaştırır [6]. 2024 DESI işbirliği ise baryon akustik salınımları üzerinden genişleme tarihini sınadı [7]. Bu sonuçlar, parametrelerin kullanılan modele ve başka verilerle kurulan birleşime bağlı olduğunu hatırlatır; bir uyum veya gerilim kendi başına yeni bir fiziksel mekanizmanın keşfi değildir.

## Kaynakça

1. Einstein, A. (1917), [Cosmological Considerations in the General Theory of Relativity](https://einsteinpapers.press.princeton.edu/vol6-trans/433).
2. Friedmann, A. (1922), [Über die Krümmung des Raumes](https://doi.org/10.1007/BF01332580).
3. Lemaître, G. (1927; İngilizce çeviri 1931), [A homogeneous Universe of constant mass and increasing radius](https://doi.org/10.1093/mnras/91.5.483).
4. Hubble, E. (1929), [A relation between distance and radial velocity among extra-galactic nebulae](https://doi.org/10.1073/pnas.15.3.168).
5. Carroll, S., [Lecture Notes on General Relativity](https://arxiv.org/abs/gr-qc/9712019), kozmoloji bölümü.
6. Planck Collaboration (2020), [Planck 2018 results VI: Cosmological parameters](https://arxiv.org/abs/1807.06209).
7. DESI Collaboration (2024), [DESI 2024 VI: Cosmological Constraints from the Measurements of Baryon Acoustic Oscillations](https://arxiv.org/abs/2404.03002).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.01 — Özel görelilikten genel göreliliğe](/library/d/d-01-ozel-gorelilikten-genel-gorelilige/)
- [G.01 — Enerji-momentum tensörü ve relativistik madde](/library/g/g-01-enerji-momentum-tensoru-ve-relativistik-madde/)

<a href="/downloads/topic/g-05.md" download="topic-g-05.md">Markdown olarak indir (.md)</a>
