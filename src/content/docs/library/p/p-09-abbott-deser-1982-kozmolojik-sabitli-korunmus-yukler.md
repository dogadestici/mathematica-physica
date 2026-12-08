---
title: "Abbott–Deser 1982: Kozmolojik sabitli korunmuş yükler"
description: "Arka plan Killing alanı, lineerleştirilmiş denklemler ve yüzey yükü."
contentType: topic
status: ready
topicId: "P.09"
groupCode: "P"
prerequisites: ["I.04"]
prerequisiteReview: mapped
relatedTopics: ["I.04"]
scope: |
  Arka plan Killing alanı, lineerleştirilmiş denklemler ve yüzey yükü.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.09" data-record-type="topic"></div>

## Enerjiyi hangi boşluğa göre ölçüyoruz?

ADM enerjisinde uzaklarda düz bir uzayı referans alıyorduk. Kozmolojik sabit $\Lambda<0$ olduğunda boşluk dahi eğridir. Uzakta anti-de Sitter (AdS) geometrisine yaklaşan bir kara deliğin enerjisini ölçmek için, referans olarak düz uzay seçersek kara delik olmasa bile arka plan eğriliğini hesaba katmış oluruz. Abbott ve Deser 1982'de tam burada soruyu değiştirdi. Sabit eğrilikli bir vakum ve onun simetrisi verildiğinde pertürbasyonun toplam yükünü aradılar [1].

## Killing alanından korunmuş akıma

Einstein denkleminin sol tarafını $\mathcal E_{ab}(g)=G_{ab}(g)+\Lambda g_{ab}$ diye yazalım. $\bar g$ vakum arka planı, $h=g-\bar g$ sapma ve $\mathcal E^L[h]$ bu sapmada birinci mertebeden terim olsun. $\bar g$ denklemi çözdüğü için, Bianchi özdeşliğinin birinci mertebesi $\bar\nabla_a(\mathcal E^L)^{ab}=0$ verir. Üst indisleri arka plan metriğiyle kaldırıyoruz.

$\xi^a$ arka planın Killing alanı, yani $\bar\nabla_{(a}\xi_{b)}=0$ sağlayan bir simetri üreteci olsun. $j^a=(\mathcal E^L)^{ab}\xi_b$ akımı için çarpım kuralı

$$
\bar\nabla_a j^a =
\underbrace{[\bar\nabla_a(\mathcal E^L)^{ab}]\xi_b}_{0}
+\underbrace{(\mathcal E^L)^{ab}\bar\nabla_{(a}\xi_{b)}}_{0}=0
$$

sonucunu verir. İlk sıfırı özdeşlikten, ikincisini Killing koşulu ve tensörün simetrisinden aldık. Bu adım bize neden arka plan simetrisinin gerektiğini gösterir. Sabit eğrilikli arka planda Abbott ve Deser akımı $j^a=\bar\nabla_b F^{ab}$ biçiminde yazar. Antisimetrik $F^{ab}$, $h$, onun birinci türevi, $\xi$ ve $\bar\nabla\xi$ ile kurulan potansiyeldir. Stokes teoremiyle dilimdeki hacim integrali sınırdaki yüzey integraline dönüşür [1]. Tam Einstein denklemi üzerinde doğrusal kısmı ayırınca madde ve doğrusal olmayan geometrik terimler etkin kaynak olarak sağ tarafta kalır.

## Schwarzschild–AdS örneği

Dört boyutta $\Lambda=-3/\ell^2$ olsun. $\ell$ AdS eğrilik yarıçapıdır. Küresel simetride

$$
ds^2=-f(r)dt^2+f(r)^{-1}dr^2+r^2d\Omega_2^2,\qquad
f(r)=1+\frac{r^2}{\ell^2}-\frac{2GM}{r}.
$$

Saf AdS için $\bar f(r)=1+r^2/\ell^2$ alırız. İki çözüm aynı uzak zaman normalizasyonunu ve alan yarıçapını kullanır. Küresel simetride arka planı çıkaran kütle parametresini Einstein denklemiyle doğrudan okuyabiliriz. $f=\bar f-2Gm(r)/r$ yazınca $G^t{}_t+\Lambda=-2Gm'(r)/r^2$ çıkar. Vakumda $m'=0$, dolayısıyla

$$
m=\frac{r}{2G}[\bar f(r)-f(r)]=M.
$$

Bu, saf AdS referans alınmış standart Abbott–Deser zaman ötelemesi yüküyle aynı kütleyi verir [1]. Küresel simetriden yararlanan bir kontrol hesabı yaptık. Genel bir asimptotik AdS pertürbasyonu için salt $g_{tt}$ farkından bu formülü kullanamayız.

![Abbott–Deser hesabında arka plan ve pertürbasyon.](/illustrations/adt-arkaplan.svg)

## Bu yöntemi nerede kullanabiliriz?

Sınır koşulları hangi pertürbasyonlara izin verildiğini ve yüzey integralinin sonlu olup olmadığını belirler. Arka planı, Killing alanını ya da zaman ölçeğini değiştirirsek yükün fiziksel yorumu da değişebilir. Deser ve Tekin aynı soruyu daha sonra yüksek eğrilik terimli kuramlara taşıdı [2]. Aidiyet önemlidir. Bir kuram için doğru olan yüzey potansiyelini alan denklemlerini yeniden incelemeden başka bir kurama nakledemeyiz. AdS sınırında stres tensörü tanımı da aynı problem için başka bir geometrik yöntem sunar [3].

## Kaynakça

1. Abbott ve Deser, [Stability of Gravity with a Cosmological Constant](https://www.columbia.edu/cu/neurotheory/Larry/AbbottNP82a.pdf) (1982).
2. Deser ve Tekin, [Energy in Generic Higher Curvature Gravity Theories](https://arxiv.org/abs/hep-th/0212292) (2003).
3. Balasubramanian ve Kraus, [A Stress Tensor for Anti-de Sitter Gravity](https://arxiv.org/abs/hep-th/9902121) (1999).

## Bağlantılı okumalar

- [Abbott–Deser ve Abbott–Deser–Tekin yükleri](/library/i/i-04-abbottdeser-ve-abbottdesertekin-yukleri/)

<a href="/downloads/topic/p-09.md" download="topic-p-09.md">Markdown olarak indir (.md)</a>
