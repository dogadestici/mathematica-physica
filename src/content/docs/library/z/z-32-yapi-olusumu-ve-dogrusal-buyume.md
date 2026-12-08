---
title: "Yapı oluşumu ve doğrusal büyüme"
description: "Yapı oluşumu ve doğrusal büyüme"
contentType: topic
status: ready
topicId: "Z.32"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Yapı oluşumu ve doğrusal büyüme konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.32" data-record-type="topic"></div>

## Küçük yoğunluk farkı nasıl büyür?

Erken evrendeki yoğunluk her yerde tam aynı değilse biraz daha yoğun bir bölge çevresindeki maddeyi çekebilir. Fakat bütün süreç “yoğun olan her yer hemen çöker” kadar basit değildir: Evren genişler, basınç hareketi etkiler ve ışınım ile maddenin göreli önemi zamanla değişir.

Jeans'ın 1902'deki kararsızlık analizi, kütleçekim ile basınç arasındaki rekabet için temel bir başlangıçtır. Genişleyen bir evrende büyüme denklemlerinin geliştirilmesi ve kozmik arka plan ölçümleri, bu fikrin modern yapı oluşumu hesabına bağlanmasını sağladı [1]. Burada doğrusal ve Newtoncu yaklaşımın geçerli olduğu ölçeklere odaklanıyoruz.

## Yoğunluk karşıtlığı

Ortalama yoğunluk $\bar\rho(t)$ ve yerel yoğunluk $\rho(t,\mathbf x)$ için

$$
\delta(t,\mathbf x)=\frac{\rho-\bar\rho}{\bar\rho}
$$

tanımlayalım. $|\delta|\ll1$ ise doğrusal yaklaşım kullanılabilir. Örneğin $\delta=0.01$, yoğunluğun ortalamanın yüzde biri üzerinde olduğu anlamına gelir. $\delta\sim1$ olduğunda pertürbasyon çarpımlarını ihmal etmek genel olarak uygun değildir.

Basınçsız, kendi kütleçekimiyle etkileşen maddenin yeterince küçük ama doğrusal ve ufuk-altı ölçeklerdeki büyümesi için

$$
\ddot\delta+2H\dot\delta-4\pi G\bar\rho_m\delta=0.
$$

İkinci terim genişlemenin büyümeyi yavaşlatan katkısıdır; son terim kütleçekimsel kümelenmeyi temsil eder. Bu basit denklem ışınım basıncı, nötrino serbest akışı veya genel göreli tüm büyük ölçek etkilerini kapsamaz [1].

## Madde baskın evrende çözelim

Düz, basınçsız maddeyle dolu Einstein–de Sitter modelinde $a\propto t^{2/3}$, $H=2/(3t)$ ve $4\pi G\bar\rho_m=2/(3t^2)$'dir. $\delta=t^p$ deneyelim. Denklem

$$
p(p-1)+\frac43p-\frac23=0
$$

verir. Kökler $p=2/3$ ve $p=-1$'dir. Dolayısıyla

$$
\delta(t)=A\,t^{2/3}+B\,t^{-1}=A' a+B'a^{-3/2}.
$$

İlk terim büyüyen, ikincisi azalan kiptir. Birinci kip için ölçek faktörü iki katına çıkarsa doğrusal $\delta$ da iki katına çıkar; ama bu büyüme sonsuza kadar aynı denklemle sürdürülemez.

![Madde baskın evrende büyüyen ve azalan kipler](/diagrams/kozmik-buyume.svg)

## Gerçek evrende büyüme

Karanlık enerji genişlemeyi etkilediğinde büyüme genellikle $\delta\propto a$ yasasından yavaşlar. $D(a)$ doğrusal büyüme faktörü ve $f=d\ln D/d\ln a$ büyüme hızıdır. Galaksi kümelenmesi, merceklenme ve kırmızıya kayma uzayı bozulmaları bu büyümeye duyarlıdır. Galaksiler maddenin kusursuz izleyicileri değildir; **galaksi yanlılığı**, gözlem seçimi ve doğrusal olmayan evrim modellenmelidir [1].

## Büyüme denklemi nereden geliyor?

Biraz daha yakından bakalım. Genişlemeyle birlikte hareket eden koordinatlarda $\mathbf v$, maddenin bu ortalama genişlemeye ek hızını göstersin. Doğrusal süreklilik denklemi $\dot\delta+\nabla\!\cdot\mathbf v/a=0$ der: Bir bölgeye net madde akıyorsa yoğunluk karşıtlığı artar. Basınçsız Euler denklemi bu hızı kütleçekim potansiyeline bağlar; Poisson denklemi de potansiyeli yoğunluk fazlasından hesaplar. Süreklilik denkleminin zamana göre türevini alıp diğer iki denklemi yerine koyunca yukarıdaki büyüme denklemi çıkar [1, 2]. Buradaki nokta, büyümenin yalnızca yoğunluğa değil, maddenin hız alanına da bağlı olmasıdır.

Başlangıç koşulları iki kipin katsayılarını belirler. Örneğin büyüyen kipte $a$ üç katına çıkarken $\delta=0.01$ değeri $0.03$ olur; hâlâ doğrusal rejimdeyiz. Aynı kuralı $\delta=3$ bulunana kadar uygulamak ise haklı değildir: O aşamada ihmal ettiğimiz doğrusal olmayan terimler önem kazanır.

## Basınç ve ölçek neden önemlidir?

Basınçlı bir akışkanda, uygun basitleştirmeler altında ve Fourier dalga sayısı $k$ için denkleme $c_s^2k^2\delta/a^2$ terimi eklenir. Burada $c_s$ ses hızı, $a/k$ ise dalga boyuyla orantılı fiziksel ölçektir. Basınç küçük ölçeklerde sıkışmaya karşı koyarken kütleçekim kümelenmeyi destekler. Bu iki katkının eşitlendiği sınır, **Jeans ölçeğini** tanımlar. Gerçek erken evrende fotonlar, baryonlar ve karanlık maddenin her biri ayrı denklemler gerektirdiği için tek akışkanlı örnek yalnızca başlangıçtır [1].

Gözlemde doğrudan $\delta$ alanının tamamını görmeyiz: Galaksi konumları ve merceklenme gibi ölçülerden istatistiksel sonuçlar çıkarırız. Örneğin güç tayfı, yoğunluk dalgalanmalarının değişik dalga sayılarındaki dağılımını özetler. Bununla hesaplanan $\sigma_8$, belirli bir yumuşatma ölçeğindeki dalgalanma genliğidir; büyüme hızıyla birlikte raporlanan $f\sigma_8$ ise doğrudan bir galaksinin hızı değil, model ve gözlem çıkarımıyla ilişkilendirilen bir büyüklüktür [1].

## Gökada kataloğu hangi büyüme niceliğine duyarlı?

$D(a)$ doğrusal büyüme genliği olsun. $f=d\ln D/d\ln a$ anlık logaritmik büyüme hızıdır. Madde baskın modelde $D\propto a$ olduğundan $f=1$ elde edilir. Gökada tayflarında ölçülen kırmızıya kaymayı yalnızca uzaklığa çevirirsek, görüş doğrultusundaki özgül hızlar konum haritasını bozar. Kaiser 1987'de bu bozulmanın doğrusal ölçekte nasıl yön bağımlılığı ürettiğini gösterdi [3]. Düzlem paralel yaklaşımda kırmızıya kayma uzayındaki güç tayfı $P_s(k,\mu)=(b+f\mu^2)^2P_m(k)$ biçimindedir. $b$ doğrusal gökada yanlılığı, $P_m$ madde güç tayfı ve $\mu$ Fourier dalga vektörüyle görüş doğrultusu arasındaki açının kosinüsüdür. $\mu=0$ yönünde hız terimi kaybolur. Görüş doğrultusunda $\mu=1$ olur ve güçte büyüme bilgisi görünür. Gerçek bir analiz bu bilgiyi genlik ve yanlılık belirsizlikleriyle birlikte çıkarır.

## Madde çağının dışına çıkınca denklem nasıl değişir?

Basınçsız maddenin baskın olduğu küçük ölçeklerde, bileşenlerin diğer pertürbasyonlarını ihmal edebildiğimizde, $N=\ln a$ değişkeni ile büyüme denklemi $D_{NN}+(2+d\ln H/dN)D_N-\tfrac32\Omega_m(a)D=0$ olur. İkinci terimdeki $2$ genişlemeden, $d\ln H/dN$ ise zaman türevinin dönüşümünden gelir. Einstein–de Sitter örneğinde $\Omega_m=1$ ve $d\ln H/dN=-3/2$. $D\propto e^{sN}$ koyarsak $s^2+s/2-3/2=0$, yani $s=1$ veya $s=-3/2$ buluruz. $\Lambda$ önem kazandığında katsayılar değişir ve aynı kuvvet yasasını kullanamayız. Heath 1977'de farklı genişleme geçmişlerine karşılık gelen büyüme çözümlerini karşılaştırdı [4].

## Kaynakça

1. D. Huterer, [“Growth of Cosmic Structure: Probing Dark Energy Beyond Expansion”](https://arxiv.org/abs/2212.05003), *Astronomy and Astrophysics Review* **31** (2023).
2. P. J. E. Peebles, *The Large-Scale Structure of the Universe*, Princeton University Press (1980).
3. Kaiser, [Clustering in real space and in redshift space](https://doi.org/10.1093/mnras/227.1.1) (1987).
4. Heath, [The growth of density perturbations in zero pressure Friedmann–Lemaître universes](https://doi.org/10.1093/mnras/179.3.351) (1977).

<a href="/downloads/topic/z-32.md" download="topic-z-32.md">Markdown olarak indir (.md)</a>
