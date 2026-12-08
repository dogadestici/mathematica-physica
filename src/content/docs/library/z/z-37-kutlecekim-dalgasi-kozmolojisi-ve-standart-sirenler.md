---
title: "Kütleçekim dalgası kozmolojisi ve standart sirenler"
description: "Kütleçekim dalgası kozmolojisi ve standart sirenler"
contentType: topic
status: ready
topicId: "Z.37"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kütleçekim dalgası kozmolojisi ve standart sirenler konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.37" data-record-type="topic"></div>

## Birleşen yıldızlar nasıl uzaklık cetveline dönüşür?

Bir ambulansın sireninden kaynağın nasıl hareket ettiğine dair bilgi alırız. İkili nötron yıldızı veya kara deliklerin kütleçekim dalgası da frekansı ve genliği zamanla değişen bir “cıvıltı” oluşturur. Genel göreliliğin dalga biçimi modeli doğruysa, sinyalin faz evrimi ve genliği kaynağın **ışınım uzaklığını** belirlemeye yardım eder. Bernard Schutz 1986'da bu fikrin kozmolojide kullanılabileceğini önerdi [1]; bu yüzden kaynaklara **standart siren** denir.

2017'de GW170817 olayı ve onunla ilişkilendirilen elektromanyetik karşılığın gözlenmesi, bu yöntemin bir Hubble sabiti ölçümünde uygulanmasını sağladı [2]. Bu ölçümün önemi farklı bir yöntem sunmasıdır; tek olayın bütün belirsizlikleri ortadan kaldırması değildir.

## Faz kütleyi, genlik uzaklığı nasıl sınar?

Bileşen kütleleri $m_1,m_2$ için **chirp kütlesi**

$$
\mathcal M=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}
$$

olarak tanımlanır. Gözlenen kırmızıya kaymış değer $\mathcal M_z=(1+z)\mathcal M$'dir. Dairesel, yavaş ve önde gelen mertebedeki sinyalin karakteristik genliği şematik olarak

$$
h\sim\frac{G^{5/3}\mathcal M_z^{5/3}(\pi f)^{2/3}}{c^4d_L}\times(\text{yönelim etkeni})
$$

ile ölçeklenir. $f$ gözlenen dalga frekansı, $d_L$ ışınım uzaklığıdır. Kesin genlikte iki kutuplanma, gökyüzü konumu ve dedektör anten yanıtı vardır. Bu yüzden uzaklık ile yörünge eğimi arasında dejenerasyon oluşabilir; genlikten tek başına benzersiz uzaklık okunmaz.

![Standart sirende dalga uzaklığı ve gökada kırmızıya kayması](/diagrams/standart-siren.svg)

## Kırmızıya kayma nereden gelir?

Elektromanyetik karşılık ve ev sahibi gökada belirlenebilirse gökadanın tayfından kırmızıya kayma ölçülebilir. Küçük $z$ için yaklaşık

$$
d_L\simeq\frac{cz}{H_0}
$$

olduğundan $H_0\simeq cz/d_L$ ile basit bir tahmin yapılabilir. Örneğin yalnızca ölçek görmek için $z=0.01$ ve $d_L=40\ \mathrm{Mpc}$ alınırsa $c\simeq300000\ \mathrm{km/s}$ ile $H_0\simeq75\ \mathrm{km\,s^{-1}\,Mpc^{-1}}$ çıkar. Yakın gökadalarda **özel hızlar** bu yaklaşık hesabı kayda değer biçimde etkiler; örnek bir gerçek olayın sonucu değildir.

Karşılığı belirlenmeyen **karanlık sirenlerde** olası ev sahibi galaksiler ve katalogun eksikliği istatistiksel olarak hesaba katılır. Her galaksinin kesin kaynak olduğunu varsaymak yerine olasılıkları ağırlıklandırırız.

## Ölçümün sınırları

Dalga biçimi kalibrasyonu, kaynak yönelimi, ev sahibi belirleme, özel hızlar ve gözlem seçimi uzaklık–kırmızıya kayma çıkarımını etkiler. Çok sayıda olay bazı istatistiksel hataları azaltabilir, ancak ortak sistematikler otomatik olarak yok olmaz. Standart siren kozmolojisi bu nedenle başka yöntemlerden bağımsız varsayımlara sahip olsa da “varsayımsız” bir ölçüm değildir.

## Tek bir standart sirenin sayıları

2017 GW170817 analizinde ev sahibi gökada bilgisi ile dalgadan çıkarılan uzaklık birleştirildi. İlk çalışma $H_0=70.0^{+12.0}_{-8.0}\,\mathrm{km\,s^{-1}\,Mpc^{-1}}$ sonucunu, yüzde 68 güvenilirlik aralığıyla verdi [2]. Asimetrik aralık, ölçümün tek başına bir nokta değerinden ibaret olmadığını gösterir. Daha sonra Mooley ve arkadaşlarının radyo gözlemleri püskürmenin görünür hareketini ölçtü. Hotokezaka ve arkadaşları bu bilgiyi kullanarak izleme açısını ve uzaklığı birlikte daha sıkı sınırladı [4, 5]. Bu tarihsel sıra, iki ayrı gözlenebilirin niçin işe yaradığını anlatır. Dalgadan gelen bilgiler genlik, eğim ve uzaklığı birbirine bağlar. Radyo görüntüleri ise püskürmenin geometrisi hakkında ek veri sağlar.

## Kaynakça

1. B. F. Schutz, [“Determining the Hubble constant from gravitational wave observations”](https://doi.org/10.1038/323310a0), *Nature* **323** (1986).
2. LIGO Scientific Collaboration ve Virgo Collaboration ve çalışma arkadaşları, [“A gravitational-wave standard siren measurement of the Hubble constant”](https://arxiv.org/abs/1710.05835), *Nature* **551** (2017).
3. M. Maggiore, *Gravitational Waves*, cilt 1, Oxford University Press (2008).
4. Mooley ve arkadaşları, [Superluminal motion of a relativistic jet in the neutron-star merger GW170817](https://doi.org/10.1038/s41586-018-0486-3) (2018).
5. Hotokezaka ve arkadaşları, [A Hubble constant measurement from superluminal motion of the jet in GW170817](https://arxiv.org/abs/1806.10596) (2019).

<a href="/downloads/topic/z-37.md" download="topic-z-37.md">Markdown olarak indir (.md)</a>
