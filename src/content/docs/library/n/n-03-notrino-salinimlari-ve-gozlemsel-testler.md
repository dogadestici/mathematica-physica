---
title: "Nötrino salınımları ve gözlemsel testler"
description: "Karışım, vakum ve madde salınımları, deneysel ölçümler ve kaynak-dedektör ölçekleri."
contentType: topic
status: ready
topicId: "N.03"
groupCode: "N"
prerequisites: ["K.01", "K.02"]
prerequisiteReview: mapped
relatedTopics: ["K.01", "K.02"]
scope: |
  Karışım, vakum ve madde salınımları, deneysel ölçümler ve kaynak-dedektör ölçekleri.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="N.03" data-record-type="topic"></div>

## Güneş'ten beklenen nötrinolar nereye gitti?

Güneş'teki nükleer tepkimeler elektron nötrinoları üretir. Raymond Davis Jr. ve çalışma arkadaşlarının Homestake deneyinde ölçülen elektron nötrinosu sayısı, Güneş modellerinden beklenenden düşüktü. Uzun süre iki olasılık birlikte incelendi: Güneş'in içini yanlış mı hesaplıyorduk, yoksa nötrinolar yol boyunca farklı bir biçime mi dönüşüyordu?

Bruno Pontecorvo nötrino dönüşümü fikrini geliştirdi; Ziro Maki, Masami Nakagawa ve Shoichi Sakata karışımın matematiksel biçimlerine katkı yaptı. 1998'de Super-Kamiokande atmosferik müon nötrinolarında geliş yönüne bağlı bir eksiklik bildirdi [1]. 2002'de Sudbury Nötrino Gözlemevi (SNO), elektron nötrinosuna duyarlı ve toplam etkin nötrino akısına duyarlı tepkimeleri karşılaştırarak Güneş'ten gelen akıda tat değişimine güçlü kanıt sundu [2].

## Tat ile kütle aynı şey mi?

Elektron, müon ve tau nötrinosu **tat durumları**, zayıf etkileşimde nasıl üretildikleri ve saptandıklarıyla tanımlanır. Yayılma için uygun kütle durumlarıysa farklı kütlelerle ilişkilidir. Bir tat durumu birden çok kütle durumunun kuantum üst üste binmesi olabilir. Bu bileşenlerin fazları yol boyunca farklı değişirse, sonraki etkileşimde farklı bir tat ölçme olasılığı değişir.

İki tatlı basit bir vakum modelinde

$$
|\nu_\alpha\rangle=\cos\theta|\nu_1\rangle+\sin\theta|\nu_2\rangle,
$$

$$
|\nu_\beta\rangle=-\sin\theta|\nu_1\rangle+\cos\theta|\nu_2\rangle.
$$

$\theta$ karışım açısıdır. Yüksek enerjide $E_i\simeq E+m_i^2c^4/(2E)$ yaklaşımı faz farkını belirler. Ortak faz ölçüm olasılığında kaybolur; geriye kütle kareleri farkı $\Delta m^2=m_2^2-m_1^2$ kalır. Olasılık

$$
P_{\alpha\to\beta}=\sin^2(2\theta)\sin^2\!\left(1.267\frac{\Delta m^2[\mathrm{eV^2}]L[\mathrm{km}]}{E[\mathrm{GeV}]}\right)
$$

olur. Bu sayısal biçimde kütleler eV/$c^2$ biriminde ifade edilir ve $L$ yol, $E$ enerjidir. $\theta=0$ ise tatlar karışmaz; $L=0$ iken dönüşüm olasılığı sıfırdır. Bu kontroller formülün işleyişini gösterir.

## Atmosfer ve Güneş farklı deneylerdir

Atmosferik nötrinolar kozmik ışın sağanaklarında oluşur. Dedektöre yukarıdan gelenlerle Dünya'nın içinden geçenlerin aldığı yollar çok farklıdır. Super-Kamiokande, müon benzeri olayların bu yol uzunluğuna bağlı dağılımını karşılaştırdı [1]. SNO ise ağır sudaki farklı etkileşim kanallarıyla elektron nötrinoları ve tüm etkin tatların toplamına farklı duyarlılık sağladı [2]. İki deneyin ham verisi aynı değildir; ortak yorum tat dönüşümüdür.

Güneş içindeki madde, elektron nötrinolarının yayılımına farklı bir etkin katkı verir. **Mikheyev–Smirnov–Wolfenstein (MSW) etkisi**, madde yoğunluğunun karışımı ve dönüşüm olasılığını değiştirmesini anlatır. Yukarıdaki vakum formülü bu etkiyi içermez; değişen yoğunluklu Güneş için yayılım denklemi uygun madde profiliyle çözülmelidir.

## Salınımlar neyi ölçmez?

Salınım verileri kütle kareleri farklarına ve karışım parametrelerine duyarlıdır; tek başına bütün nötrino kütlelerinin mutlak değerini, nötrinonun Majorana olup olmadığını veya her deneyde başlangıç tat oranını belirlemez. Astrofiziksel nötrinolar çok uzun mesafelerde çoğu zaman salınım fazları ortalanmış olarak yorumlanır. Ölçülen tat oranları kaynak ve dedektör modelleriyle karşılaştırılır; tek bir olaydan kaynak tat oranı kesin çıkarılmaz.

## Kaynakça

1. Super-Kamiokande Collaboration, [“Evidence for oscillation of atmospheric neutrinos”](https://arxiv.org/abs/hep-ex/9807003), *Physical Review Letters* **81** (1998).
2. SNO Collaboration, [“Direct Evidence for Neutrino Flavor Transformation from Neutral-Current Interactions”](https://arxiv.org/abs/nucl-ex/0204008), *Physical Review Letters* **89** (2002).
3. Particle Data Group, [“Neutrino Masses, Mixing, and Oscillations”](https://pdg.lbl.gov/2024/reviews/rpp2024-rev-neutrino-mixing.pdf), derleme (2024).

<a href="/downloads/topic/n-03.md" download="topic-n-03.md">Markdown olarak indir (.md)</a>
