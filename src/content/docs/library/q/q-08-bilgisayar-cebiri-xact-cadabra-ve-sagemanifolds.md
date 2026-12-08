---
title: "Bilgisayar cebiri: xAct, Cadabra ve SageManifolds"
description: "Ücretsiz SageManifolds ve Cadabra ile xAct/Mathematica ilişkisi; kurulum, sürüm, konvansiyon ve doğrulama."
contentType: topic
status: ready
topicId: "Q.08"
groupCode: "Q"
prerequisites: ["L.04", "C.03"]
prerequisiteReview: mapped
relatedTopics: ["L.04", "C.03"]
scope: |
  Ücretsiz SageManifolds ve Cadabra ile xAct/Mathematica ilişkisi; kurulum, sürüm, konvansiyon ve doğrulama.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Q.08" data-record-type="topic"></div>

## Bilgisayar neyi hesaplar, neyi bilmez?

Bir metrik verildiğinde bağlantı ve eğrilik bileşenleri belirli kurallarla hesaplanabilir. İşlem çok uzadığında bilgisayar cebiri hataları azaltmaya yardımcı olur. Fakat program, seçtiğimiz metriğin doğru fiziksel modeli temsil edip etmediğini kendiliğinden bilmez. Yanlış bir varsayımı yalnızca çok hızlı biçimde sürdürebilir.

Genel amaçlı sembolik sistemlerin gelişmesini, diferansiyel geometriye ve tensör indislerine özgü paketler izledi. xAct, Mathematica üzerinde soyut tensör işlemleri için geliştirilmiş ücretsiz paketler topluluğudur; çalışması için ayrıca Mathematica gerekir. **SageMath/SageManifolds** ve **Cadabra** ise ücretsiz ve açık kaynaklı seçeneklerdir [1–3]. Bu bölümde ücretli yazılım gerektirmeyen SageMath örneğini kullanacağız.

## Önce hesabı elle yapalım

Düzlemi kutupsal koordinatlarla yazalım:

$$
ds^2=dr^2+r^2d\phi^2,\qquad r>0.
$$

$g_{rr}=1$, $g_{\phi\phi}=r^2$ ve ters metrikte $g^{\phi\phi}=1/r^2$'dir. Levi-Civita bağlantısının

$$
\Gamma^i{}_{jk}=\frac12g^{i\ell}(\partial_jg_{k\ell}+\partial_kg_{j\ell}-\partial_\ell g_{jk})
$$

formülünden $\Gamma^r{}_{\phi\phi}=-r$ ve $\Gamma^\phi{}_{r\phi}=\Gamma^\phi{}_{\phi r}=1/r$ çıkar. Bağlantı bileşenleri sıfır değildir; buna rağmen düzlemin eğriliği sıfırdır. Bu örnek, koordinat etkisini fiziksel eğrilikle karıştırmamamız için çok iyi bir sınamadır.

## Aynı hesabı SageMath ile kurmak

Aşağıdaki kod SageMath ortamında çalıştırılmak üzere yazılmıştır; sıradan Python yorumlayıcısında Sage kurulu değilse çalışmaz. $r>0$ koşulu, kutupsal koordinat tekilliğini çalışma alanından çıkarır.

```python
from sage.all import *
M = Manifold(2, 'M', structure='Riemannian')
X = M.chart(r'r:(0,+oo) ph:(0,2*pi):\phi')
r, ph = X[:]
g = M.metric()
g[0, 0] = 1
g[1, 1] = r**2
nabla = g.connection()
print(nabla.coef()[0, 1, 1])  # -r
print(nabla.coef()[1, 0, 1])  # 1/r
print(g.ricci_scalar().expr()) # 0
```

Sonuçların hangi çerçevede yazıldığını kontrol edin; $\phi$ koordinatı ayrıca seçilen açı aralığının sınırlarında tek bir küresel çizelge değildir. Sürüm farklılıkları çıktı biçimini değiştirebilir. Bu kod örneği SageManifolds'un metrik ve bağlantı arayüzünü izler [1].

## Üç araç ve üç kontrol

SageManifolds, koordinat çizelgeleri, metrik ve eğrilik hesapları için uygundur. Cadabra özellikle alan teorisindeki indis ve cebirsel özdeşliklerde uzmanlaşır [2]. xAct'ın xTensor paketi soyut indislerle çalışır; hesaplamada kullanılan yazılım ortamının lisans koşulları ayrıca değerlendirilmelidir [3].

Bir sonucu yayımlamadan önce en az üç şeyi kontrol edin: (1) metrik imzası ve Riemann tensörünün işaret konvansiyonu; (2) varsayımlar, koordinat aralığı ve tekil noktalar; (3) bilinen limitler ve sıfır eğrilikli kutupsal düzlem gibi bağımsız örnekler. Bir ifadenin ekranda görünmesi tek başına ispat değildir. Sürümü, kodu ve giriş varsayımlarını kaydetmek hesabın yeniden üretilebilmesini sağlar.

## Kaynakça

1. SageManifolds, [resmî örnekler ve öğreticiler](https://sagemanifolds.obspm.fr/examples.html).
2. Cadabra, [belgeler ve örnekler](https://cadabra.science/documentation.html).
3. xAct, [resmî proje sayfası](https://xact.es/).

<a href="/downloads/topic/q-08.md" download="topic-q-08.md">Markdown olarak indir (.md)</a>
