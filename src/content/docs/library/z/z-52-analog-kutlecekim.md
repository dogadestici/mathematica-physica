---
title: "Analog kütleçekim"
description: "Analog kütleçekim"
contentType: topic
status: ready
topicId: "Z.52"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Analog kütleçekim konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.52" data-record-type="topic"></div>

## Bir nehir ses için ufuk oluşturabilir mi?

Bir nehirde kıyıya doğru yüzdüğünüzü düşünün. Suyun akışı yüzme hızınızdan güçlüyse, ne kadar çabalasanız da kıyıya göre akıntıyla sürüklenirsiniz. Şimdi yüzücü yerine ses dalgasını koyalım. Akış bazı bölgelerde ses hızını aşarsa, o bölgeden dışarı doğru giden ses bile laboratuvara göre içeri sürüklenebilir. Sesin kaçamadığı sınır bir **akustik ufuk** örneğidir.

Stephen Hawking'in 1974–75'te kara deliklerin kuantum alanları nedeniyle ışıma yapabileceğini göstermesinden sonra, bu öngörünün nasıl sınanacağı büyük bir soruydu. Astrofiziksel kara delikler için beklenen sıcaklık son derece küçüktür. William Unruh 1981'de hareketli bir akışkanın ses dalgaları için benzer bir ufuk oluşturabileceğini göstererek farklı bir deney yolu açtı [1]. Buradaki benzerlik, gerçek bir kara deliği laboratuvarda üretmekten çok, belirli dalga denklemlerinin ortak yapısını kullanmaktır.

## Ses ışınlarının yönü

Bir boyutta akış hızı $v(x)$ ve yerel ses hızı $c_s(x)>0$ olsun. Akışkana göre sağa ve sola ilerleyen uzun dalga boylu ses paketlerinin laboratuvar koordinatlarındaki yaklaşık hızları

$$
\frac{dx}{dt}=v(x)\pm c_s(x)
$$

olur. Örneğin akış sola doğru $v=-2c_s$ ise sağa gitmeye çalışan kip için bile $dx/dt=-c_s<0$ çıkar: Dalga laboratuvara göre sola sürüklenir. $v=-c_s$ sınırında bu sağa giden karakteristiğin hızı sıfırdır; uygun durağan ve tek yönlü akışta bu nokta akustik ufuktur.

![Sesaltı ve sesüstü akış arasındaki akustik ufuk](/diagrams/akustik-ufuk.svg)

Bu sonuç dalganın ses hızının uygun koşullarda tanımlandığı hidrodinamik, uzun dalga boyu yaklaşımına dayanır. Gerçek ortamlarda dağılım bağıntısı yüksek frekansta değişebilir ve sinyalin hangi hızla taşındığı ayrıca incelenmelidir.

## Etkin metrik nereden gelir?

İdeal, barotropik ve girdapsız bir akışkanın küçük hız potansiyeli pertürbasyonları için dalga denklemi, uygun bir **etkin akustik metrik** üzerindeki skaler alan denklemine dönüştürülebilir [2]. Yoğunluk $\rho$, hız $\mathbf v$ ve ses hızı $c_s$ kullanıldığında bu metriğin biçimi, dört boyutlu örnekte bir konformal çarpanla

$$
ds_{\rm ac}^2\propto-\bigl(c_s^2-v^2\bigr)dt^2-2\mathbf v\cdot d\mathbf x\,dt+d\mathbf x^2
$$

olarak yazılabilir. Buradaki metrik ses uyarımlarının yayılımını kodlar. Akışkanın oluşturduğu gerçek kütleçekim alanının bu metrik olduğunu veya etkin metriğin Einstein denklemlerini sağladığını söylemiyoruz. Benzetmenin gücü de sınırı da buradadır: Belirli dalga hareketleri ortaktır, dinamiklerin tamamı değil.

## Hawking benzeri ışıma ve deney

Uygun durağan ufuk yakınında, kuantum dalgalanmaları için yaklaşık termal bir tayf beklenebilir. Basit bir boyutsal gösterimde sıcaklık, ufuk yakınında $c_s+v$ hızının uzaysal değişimiyle orantılıdır:

$$
T_{\rm H}\simeq\frac{\hbar}{2\pi k_{\rm B}}\left|\frac{d(c_s+v)}{dx}\right|_{\rm ufuk}.
$$

Bu ifade tek boyutlu durağan akış ve uygun ufuk/ses dalgası varsayımları altında okunmalıdır; her laboratuvar düzeni için değişmeden kullanılacak bir yasa değildir [1, 2]. Sıcaklık tayfın bir özelliğidir; ortamın gündelik termometreyle ölçülen sıcaklığıyla otomatik olarak aynı değildir.

Bose–Einstein yoğunlaşıklarında akustik ufuklar oluşturularak ışıma ve ufkun iki yanındaki korelasyonlar araştırıldı. Örneğin Steinhauer 2016'da belirli bir düzenekte Hawking benzeri kuantum ışıması ve korelasyonlar bildirdi [3]. Çıkarımlar ölçüm yöntemine, ortama ve kullanılan varsayımlara bağlıdır. Böyle bir gözlem, belirli bir analog mekanizmayı sınar; astrofiziksel kara delikten Hawking ışımasının doğrudan gözlendiğini göstermez.

## Kaynakça

1. W. G. Unruh, [“Experimental Black-Hole Evaporation?”](https://doi.org/10.1103/PhysRevLett.46.1351), *Physical Review Letters* **46** (1981).
2. C. Barceló, S. Liberati ve M. Visser, [“Analogue Gravity”](https://arxiv.org/abs/gr-qc/0505065), *Living Reviews in Relativity* **14** (2011).
3. J. Steinhauer, [“Observation of quantum Hawking radiation and its entanglement in an analogue black hole”](https://arxiv.org/abs/1510.00621), *Nature Physics* **12** (2016).

<a href="/downloads/topic/z-52.md" download="topic-z-52.md">Markdown olarak indir (.md)</a>
