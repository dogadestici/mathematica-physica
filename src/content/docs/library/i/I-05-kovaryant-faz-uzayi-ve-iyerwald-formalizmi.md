---
title: "Kovaryant faz uzayı ve Iyer–Wald formalizmi"
description: "Tarihsel bağlam, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "I.05"
groupCode: "I"
prerequisites: ["D.03", "C.06"]
prerequisiteReview: mapped
relatedTopics: ["C.06", "D.03"]
scope: |
  Alan ve çözüm uzayı, Lagrangian formu, eylemin varyasyonu, simplektik potansiyel ve akım, presimplektik form, difeomorfizmadan Noether akımı/yükü, Hamiltonyen üreteçler, yüzey yükü, yük integrallenebilirliği, sınır koşulları, gauge, Wald entropisi, birinci yasanın geometrik türetimi. Yük integrallenebilirliği ile Liouville integrallenebilirliği farklıdır.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="I.05" data-record-type="topic"></div>

## Okuma rehberi

Bir parçacığın faz uzayını konum ve momentum noktalarıyla kurabiliyoruz. Bir alan kuramında ise tek bir anlık sayı çifti yerine bütün uzayzamana yayılmış alanlar vardır. Peki faz uzayı, bir alanın **bütün çözümlerini** noktalar olarak düşünürsek nasıl görünür? Kovaryant faz uzayı yöntemi, korunum yasalarını ve yüzey yüklerini bu sorudan hareketle kurar.

Emmy Noether 1918’de eylem simetrileriyle korunum bağıntıları arasındaki ilişkiyi gösterdi [1]. Fakat genel görelilikte koordinat dönüşümleri ayar özgürlüğü içerdiği ve sınırlar önemli olduğu için, bu ilişkinin kara delik kütlesine veya entropisine nasıl dönüştüğü ayrıca açıklanmalıydı. Robert Wald 1993’te belirli koşullar altında kara delik entropisini ufuktaki Noether yüküyle ilişkilendirdi [2]. Vivek Iyer ve Wald 1994’te simplektik akımın ve yük varyasyonunun kovaryant yapısını ayrıntılandırdı [3]. Bu hikâyede sonuç tek bir “simetri var, enerji vardır” cümlesinden çıkmaz: Eylem, çözüm ve sınır koşulları birlikte kullanılır.

## Çözümlerden oluşan uzay

$\phi$ ile metrik ve varsa madde alanlarının tümünü, $\mathbf L$ ile $n$ boyutlu uzayzamanda Lagrange $n$-formunu gösterelim. Bir alan değişimi için

$$
\delta\mathbf L=\mathbf E(\phi)\,\delta\phi+d\boldsymbol\theta(\phi,\delta\phi).
$$

$\mathbf E=0$ hareket denklemlerini, $\boldsymbol\theta$ ise sınırdan gelen **simplektik potansiyel** $(n-1)$-formunu gösterir. Buradaki $d$ uzayzaman üzerindeki dış türev, $\delta$ ise alanlar uzayındaki değişimdir. İkisini aynı işlem sanmamalıyız. $\delta\phi$ bir çözümden komşu çözüme geçiyorsa doğrusal hâle getirilmiş alan denklemlerini sağlar.

Birbirinden bağımsız, komütatif iki varyasyon için simplektik akım

$$
\boldsymbol\omega(\phi;\delta_1\phi,\delta_2\phi)
=\delta_1\boldsymbol\theta(\phi,\delta_2\phi)
-\delta_2\boldsymbol\theta(\phi,\delta_1\phi)
$$

olarak kurulur. Arka plan alan denklemlerini ve iki varyasyon çizgisel denklemleri sağladığında $d\boldsymbol\omega=0$. Bunu görmek için $\delta_1\delta_2\mathbf L-\delta_2\delta_1\mathbf L=0$ eşitliğine ilk varyasyon formülünü uygulamak yeterlidir; denklemlere orantılı terimler varsayımlar altında kaybolur. Bir uzaysal kesit $\Sigma$ üzerinde $\Omega_\Sigma=\int_\Sigma\boldsymbol\omega$ tanımlanır. Ayar yönleri sıfır doğrultular oluşturabileceğinden buna genellikle **presimplektik** yapı denir; sınır katkıları ayrıca kontrol edilir.

![Eylem varyasyonundan simplektik akıma ve sınır yüküne giden yol.](/illustrations/iyer-wald-akis.svg)

## Difeomorfizma ve Noether yükü

$\xi$ bir vektör alanı, $\mathcal L_\xi\phi$ alanların Lie türevi ve $\iota_\xi$ iç çarpım olsun. Difeomorfizma kovaryant bir Lagrange için Noether akımı

$$
\mathbf J_\xi=\boldsymbol\theta(\phi,\mathcal L_\xi\phi)-\iota_\xi\mathbf L
$$

olarak tanımlanır. Hareket denklemleri sağlandığında $d\mathbf J_\xi=0$; uygun yerel koşullarda $\mathbf J_\xi=d\mathbf Q_\xi$ yazılabilir. $\mathbf Q_\xi$ bir $(n-2)$-formudur ve yüzey yüküyle ilişkilidir. Yerel olarak kapalı bir formun küresel olarak tek değerli bir potansiyele sahip olduğu her topolojide otomatik değildir; sınır ve küresel koşullar ayrıca incelenir.

Sabit, alanlara bağlı olmayan $\xi$ ve uygun sınır koşulları için çözüm uzayındaki Hamiltonyen üretecin varyasyonu

$$
\delta H_\xi=\int_{\partial\Sigma}
\left(\delta\mathbf Q_\xi-\iota_\xi\boldsymbol\theta\right)
$$

biçimindedir [3]. Bu, doğrudan $H_\xi$'nin her zaman var olduğu anlamına gelmez: Sağ tarafın çözüm uzayında bir fonksiyonun tam varyasyonu olması gerekir. Buna **yükün integrallenebilirliği** denir; mekanikteki Liouville integrallenebilirliğiyle farklı bir sorudur. Alan-bağımlı $\xi$, sınır akısı veya potansiyel belirsizlikleri ek terimler gerektirebilir.

## Kara delik birinci yasası nasıl çıkıyor?

Durağan, eksenel simetrili bir kara deliğin ufuk üreteci $\chi=\partial_t+\Omega_H\partial_\phi$ olsun. $\Omega_H$ ufkun açısal hızı, $\kappa$ yüzey kütleçekimi ve $A$ ufuk alanıdır. Uygun sonsuzluk ve düzenli çatallanma yüzeyi varsayımlarıyla, Einstein kütleçekiminde ve $G=c=1$ birimlerinde sınır yüklerinin eşitliği

$$
\delta M=\frac{\kappa}{8\pi}\,\delta A+\Omega_H\,\delta J
$$

sonucunu verir. Ek elektromanyetik veya başka yükler varsa onların iş terimleri de eklenir. Bu klasik birinci yasadır. Kuantum sıcaklık ve entropi yorumunu ayrıca eklemek gerekir. Genel difeomorfizma değişmez kuramlarda Wald entropisi, Lagrange’ın eğrilik bağımlılığı ve ufuktaki Noether yükü kullanılarak tanımlanır; her kuramda otomatik olarak $A/4$ değildir [2, 3].

## Bugün hangi sorular araştırılıyor?

Sınırdan radyasyon geçiyorsa simplektik akı sıfır olmayabilir ve yükün zaman evrimi veya integrallenebilirliği yeniden ele alınmalıdır. Rignon-Bret ve Speziale 2024’te belirli sınır reçeteleriyle BMS yük cebirini inceledi [4]. Bu çalışma, kara delik entropisinin tüm dinamik durumlarda tek ve tartışmasız tanımını verdiği anlamına gelmez; hangi sınır koşullarının ve yük seçiminin kullanıldığını okumalıyız.

## Kaynakça

1. Noether, E. (1918; İngilizce çeviri), [Invariant Variation Problems](https://arxiv.org/abs/physics/0503066).
2. Wald, R. M. (1993), [Black Hole Entropy is Noether Charge](https://arxiv.org/abs/gr-qc/9307038).
3. Iyer, V. ve Wald, R. M. (1994), [Some Properties of Noether Charge and a Proposal for Dynamical Black Hole Entropy](https://arxiv.org/abs/gr-qc/9403028).
4. Rignon-Bret, A. ve Speziale, S. (2024), [Centerless BMS charge algebra](https://arxiv.org/abs/2405.01526).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [C.06 — Diferansiyel formlar ve Cartan formalizmi](/library/c/c-06-diferansiyel-formlar-ve-cartan-formalizmi/)

<a href="/downloads/topic/i-05.md" download="topic-i-05.md">Markdown olarak indir (.md)</a>
