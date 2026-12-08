---
title: "Yüksek eğrilikli kütleçekim ve kuadratik teoriler"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "H.02"
groupCode: "H"
prerequisites: ["H.01", "C.05"]
prerequisiteReview: mapped
relatedTopics: ["C.05", "H.01"]
conceptIds: ["ghost"]
scope: |
  Eğrilik değişmezleri, R^2, Ricci^2, Riemann^2, Weyl^2, genel kuadratik eylem, varyasyonel alan denklemleri, yüksek mertebeli PDE, lineerleştirilmiş spektrum, ek serbestlik dereceleri, massive spin-2, ghost ve tachyon ayrımı, Ostrogradsky ve istisnalar, Einstein çözümleri, kritik kütleçekim. Boyut ve arka plan varsayımlarını yaz.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="H.02" data-record-type="topic"></div>

## Okuma rehberi

Bir eğrinin yalnızca o noktada ne kadar kıvrıldığını değil, bu kıvrılmanın karesini de hesaba katabiliriz. Benzer biçimde Einstein–Hilbert eylemindeki $R$ skalerinin yanına $R^2$ veya başka eğrilik kareleri koymak mümkündür. Fakat bu küçük görünen değişiklik alan denklemlerinin türev mertebesini ve taşınan fiziksel serbestlik derecelerini değiştirebilir.

Einstein eylemindeki eğrilik skalerinin yanına eğriliğin karesini koyarsak ne kazanır, ne kaybederiz? 1970’lerde kuantum kütleçekiminin yüksek enerjili davranışı üzerine çalışan araştırmacılar bu tür daha yüksek türevli terimlerle de ilgilendi. Kenneth Stelle 1977’de kuadratik eğrilik terimleri içeren modellerin yeniden normalize edilebilirliğini inceledi [1].

Fakat bir güçlüğü iyileştirmek her sorunu çözmedi. Daha yüksek türevler, doğrusal kuramın spektrumuna fiziksel yorumu sorunlu ek kipler getirebilir. Dolayısıyla “hesaplanabilir kuantum düzeltmesi” ile “tutarlı ve tamamlanmış kuantum kuramı” aynı iddia değildir. Aşağıda önce eğrilik karelerinin nasıl kurulduğunu, ardından ek skaler ve spin-2 kiplerinin neden ayrı değerlendirildiğini göreceğiz.

## Hangi kareler?

$R_{\mu\nu\rho\sigma}$ Riemann eğrilik tensörü, $R_{\mu\nu}$ Ricci tensörü, $R$ onun izi olsun. Dört boyutta, $c=1$ kullanarak örnek bir eylem

$$
S=\frac{1}{16\pi G}\int d^4x\sqrt{-g}\,
\bigl(R-2\Lambda+\alpha R^2+\beta R_{\mu\nu}R^{\mu\nu}+\gamma R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma}\bigr)+S_m
$$

şeklindedir. $g=\det g_{\mu\nu}$, $S_m$ madde eylemidir; $\alpha,\beta,\gamma$ bu normalizasyonda uzunluğun karesi boyutundadır. İndisler metrikle yükseltilir, tekrar eden indisler üzerinden toplam alınır. Tek tek tensör bileşenlerinin değil, bu tam büzülmelerin yazılması koordinat değişimlerinde skaler bir ifade oluşturur.

Dört boyutta $\mathcal G=R_{\mu\nu\rho\sigma}R^{\mu\nu\rho\sigma}-4R_{\mu\nu}R^{\mu\nu}+R^2$ Gauss–Bonnet birleşimi sınır koşulları uygun olduğunda yerel metrik denklemlerine katkı yapmaz. Bu nedenle üç kuadratik katsayının hepsi yerel dinamik açısından bağımsız değildir. Bu sonuç dört boyut ve sabit katsayı için geçerlidir; sonraki bölümde nedenini göreceğiz.

## Neden daha yüksek türevler çıkıyor?

$R$ metrikte ikinci türevler içerir. $R^2$'yi varyasyonla değiştirdiğimizde $\delta(R^2)=2R\,\delta R$ ortaya çıkar; $\delta R$ içindeki metrik varyasyonunun türevlerini parçalı integrasyonla $R$ üzerine taşıyınca $\nabla_\mu\nabla_\nu R$ elde ederiz. Dolayısıyla metrik açısından genel olarak dördüncü türevler oluşur. Ek sınır terimleri ve sınır verileri varyasyon probleminin kurulmasında ayrıca ele alınmalıdır.

Bunu basit bir modelde açıkça görelim: $f(R)=R+\alpha R^2$ için boşluktaki iz denklemi

$$
6\alpha\Box R-R=0,\qquad \Box=g^{\mu\nu}\nabla_\mu\nabla_\nu
$$

olur. $\alpha>0$ ise $(\Box-m_0^2)R=0$ ve $m_0^2=1/(6\alpha)$. Burada $R$ yalnızca cebirsel bir kısıt değildir; düz arka plan çevresinde ek skaler kip olarak yayılır. Bu sonuç işaret ve normalizasyon seçimine bağlıdır; $f(R)$ örneği genel kuadratik teorideki tüm kipleri içermez.

## Ghost ile takyon aynı şey değil

Düz Minkowski arka planı çevresindeki genel yerel kuadratik modelde, katsayılara bağlı olarak kütlesiz spin-2 graviton, kütleli skaler ve ek kütleli spin-2 kutup bulunabilir. Genel klasik kuadratik kuramın alışılmış kuantum yorumunda bu ek spin-2 kutbun kalıntısı yanlış işaretlidir: buna **ghost** denir [1, 2]. Buna karşılık **takyon**, uygun uzaysal Fourier kiplerinde büyüyen çözümlerle ilişkili negatif kütle karesini anlatır. Bir kip ghost olmadan takyonik veya takyon olmadan ghost olabilir; bunları eşitlemeyelim.

Ostrogradsky sonucu, dejenere olmayan belirli yüksek türevli mekanik sistemlerde Hamiltonyenin alttan sınırsızlığıyla ilgilidir [3]. Ancak kısıtlı ya da dejenere bir kuramda sonucu uygulamadan önce varsayımları kontrol etmeliyiz. Bir etkili kuramın geçerlilik sınırının dışındaki kutbu yorumlarken de ayrıca dikkat gerekir.

## Bir çözümü kontrol etmek

Dört boyutta $\Lambda=0$ ve $R_{\mu\nu}=0$ olan Ricci-düz bir metrik için $R=0$ ve Ricci tensörünün türevleri sıfırdır. Yukarıdaki sabit katsayılı modelde Gauss–Bonnet özdeşliği kullanılırsa bu metrik yerel boşluk denklemlerini sağlar. Bu, aynı çözümün kararlı olduğunu ya da tüm başlangıç verilerinin onun yakınında kaldığını kanıtlamaz.

2025’te yayımlanan bir çalışma [5], belirli kuadratik kütleçekim kara deliklerinin eksenel pariteli, radyal olmayan pertürbasyonlarına sayısal olarak baktı. Bulunan kararlılık kanıtı ele alınan pertürbasyon sınıfıyla sınırlıdır; her türlü pertürbasyona ve tüm parametrelere genellenemez.

## Kaynakça

1. Stelle, K. S. (1977), [Renormalization of Higher-Derivative Quantum Gravity](https://doi.org/10.1103/PhysRevD.16.953).
2. Salvio, A. (2018), [Quadratic Gravity](https://arxiv.org/abs/1804.09944).
3. Woodard, R. P. (2015), [Ostrogradsky's theorem on Hamiltonian instability](https://arxiv.org/abs/1506.02210).
4. Starobinsky, A. A. (1980), [A new type of isotropic cosmological models without singularity](https://doi.org/10.1016/0370-2693(80)90670-X).

5. Antoniou, G., Gualtieri, L. ve Pani, P. (2025), [Gravitational quasinormal modes of black holes in quadratic gravity](https://doi.org/10.1103/PhysRevD.111.064059).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [H.01 — Genel göreliliğin sınırları ve alternatif teorilerin doğuşu](/library/h/h-01-genel-goreliligin-sinirlari-ve-alternatif-teorilerin-dogusu/)
- [C.05 — Eğrilik tensörleri](/library/c/c-05-egrilik-tensorleri/)

<a href="/downloads/topic/h-02.md" download="topic-h-02.md">Markdown olarak indir (.md)</a>
