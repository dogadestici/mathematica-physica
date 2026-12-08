---
title: "Einstein–Hilbert eylemi ve alan denklemleri"
description: "Einstein–Hilbert eyleminin varyasyonu, sınır terimleri ve Einstein alan denklemleri."
contentType: topic
status: ready
topicId: "D.03"
groupCode: "D"
prerequisites: ["D.01", "D.02", "C.05"]
prerequisiteReview: mapped
relatedTopics: ["C.05", "D.01", "D.02"]
conceptIds: ["off-shell", "on-shell"]
scope: |
  Genel kovaryans, eylem, metrik/ters metrik/determinant varyasyonları, Ricci skalerinin varyasyonu, Palatini özdeşliği, sınır terimleri, Gibbons–Hawking–York terimi ve sınır koşulları, kozmolojik sabit, Einstein denklemlerinin tam türetimi, Bianchi ve madde korunum ilişkisi, Newton limiti, vakum ve madde çözümleri. Standart eylemin ve madde tensörü tanımının işaret konvansiyonlarını belirt.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="D.03" data-record-type="topic"></div>

## Okuma rehberi

Bir önceki bölümde, alanın hangi hareketi yapacağını eylemden bulduk. Şimdi aynı soruyu metriğe soralım: uzayzamanın geometrisi hangi denkleme uyar? Bu bölümde $(-,+,+,+)$ imzası, $c=1$ ve $R^\rho{}_{\sigma\mu\nu}v^\sigma=(\nabla_\mu\nabla_\nu-\nabla_\nu\nabla_\mu)v^\rho$ konvansiyonu kullanılır [1, 2].

1912–13’te Einstein ile Grossmann, kütleçekimi metrikle ilişkilendiren denklemleri ararken iki talebi birlikte karşılamaya çalışıyordu: Denklemler fiziksel hareketi açıklamalı ve koordinat seçimi karşısında anlamlı kalmalıydı. İlk *Entwurf* önerisi, 1915’te Einstein’ın ulaştığı nihai denklemler değildi [tarihsel inceleme](https://physicstoday.aip.org/features/arch-and-scaffold-how-einstein-found-his-field-equations).

Aynı dönemde David Hilbert de kütleçekim ve madde için bir varyasyon ilkesi üzerinde çalışıyordu. Bu karmaşık tarihsel süreci tek cümlelik bir öncelik yarışına indirmeden, burada matematiksel soruyu ele alalım: Eğrilik skalerini içeren eylemi metriğe göre değiştirince hangi denklem çıkar? Varyasyonda oluşan sınır terimlerinin nasıl ele alınacağı da sorunun parçasıdır; [Gibbons ve Hawking’in 1977 çalışması](https://doi.org/10.1103/PhysRevD.15.2752) bu sınır yapısıyla ilgili önemli bir kaynaktır.

## Geometrinin eylemi

$g=\det(g_{\mu\nu})$, $R$ Ricci skaleri, $G$ Newton sabiti, $\Lambda$ kozmolojik sabit ve $S_m$ madde eylemi olsun. Einstein–Hilbert eyleminin hacim kısmı

$$
S=\frac{1}{16\pi G}\int_M (R-2\Lambda)\sqrt{-g}\,d^4x+S_m
$$

şeklindedir. $\sqrt{-g}\,d^4x$ koordinat dönüşümleri altında uygun değişen hacim elemanıdır. Eylemin koordinatlardan bağımsız yazılması **genel kovaryansın** bir ifadesidir; tek başına bu özellik Einstein denklemlerini zorunlu kılmaz.

## Hangi nicelikleri değiştiriyoruz?

Bağımsız değişken olarak ters metrik $g^{\mu\nu}$ seçelim. $g^{\mu\alpha}g_{\alpha\nu}=\delta^\mu{}_\nu$ eşitliğini değiştirince ve determinant özdeşliğini kullanınca

$$
\delta g_{\mu\nu}=-g_{\mu\alpha}g_{\nu\beta}\delta g^{\alpha\beta},\qquad
\delta\sqrt{-g}=-\frac12\sqrt{-g}\,g_{\mu\nu}\delta g^{\mu\nu}
$$

bulunur. İlk formül, metriği ve tersini bağımsız değiştirmediğimizi hatırlatır. Ayrıca $R=g^{\mu\nu}R_{\mu\nu}$ olduğundan $\delta R=R_{\mu\nu}\delta g^{\mu\nu}+g^{\mu\nu}\delta R_{\mu\nu}$.

**Palatini özdeşliği**, Levi-Civita bağlantısının varyasyonu için

$$
\delta R_{\mu\nu}=\nabla_\alpha\delta\Gamma^\alpha{}_{\mu\nu}-\nabla_\nu\delta\Gamma^\alpha{}_{\mu\alpha}
$$

şeklindedir. $\delta\Gamma$ iki bağlantının farkının sonsuz küçük karşılığı olduğu için tensör gibi dönüşür. Metrik uyumluluğuyla son iki terim toplam ıraksama olur; integrali sınır terimidir. Hacim içindeki katkı böylece

$$
\delta S_g=\frac{1}{16\pi G}\int_M\sqrt{-g}\,(R_{\mu\nu}-\tfrac12Rg_{\mu\nu}+\Lambda g_{\mu\nu})\delta g^{\mu\nu}\,d^4x+\text{sınır terimi}
$$

olur. Burada $-2\Lambda$'nın varyasyonu, hacim elemanından gelen $+\Lambda g_{\mu\nu}$ katkısını üretir.

## Sınır neden önemli?

Sınırdaki metrik sabit tutulsa bile Einstein–Hilbert eyleminin varyasyonu normal türevler içerebilir. Zamansı veya uzaysı düzgün bir sınırda uygun işaretli Gibbons–Hawking–York sınır terimi, sabit indüklenmiş metrik için bu katkıyı iptal eder. İşaret; normalin yönüne, normuna ve dış eğrilik tanımına bağlıdır. Işıksı sınırlar ve köşeler ayrıca ele alınır. Alternatif olarak, hacim içindeki denklemi bulmak için sınırdan uzakta sıfır olan varyasyonlar kullanılabilir [1, 3].

## Madde ve Einstein denklemi

Madde alanları sabit tutulurken enerji-momentum tensörünü

$$
T_{\mu\nu}=-\frac{2}{\sqrt{-g}}\frac{\delta S_m}{\delta g^{\mu\nu}}
$$

ile tanımlayalım. Toplam eylemin her yerel metrik değişiminde durağan olması

$$
G_{\mu\nu}+\Lambda g_{\mu\nu}=8\pi G\,T_{\mu\nu},\qquad G_{\mu\nu}=R_{\mu\nu}-\tfrac12Rg_{\mu\nu}
$$

sonucunu verir. $c$ geri konursa sağ tarafın katsayısı $8\pi G/c^4$ olur. **Büzülmüş Bianchi özdeşliği** $\nabla^\mu G_{\mu\nu}=0$ ve metrik uyumluluğu, denklem sağlandığında $\nabla^\mu T_{\mu\nu}=0$ gerektirir. Bu yerel korunumdur; genel bir eğri uzayzamanda otomatik olarak küresel, koordinattan bağımsız toplam enerji tanımı vermez.

## Bir kontrol: Newton sınırı ve vakum

$\Lambda=0$, zayıf durağan alan ve yavaş madde varsayalım. $g_{00}\simeq-(1+2\Phi/c^2)$ ve $T_{00}\simeq\rho c^2$ ile denklemlerin uygun izi ve $00$ bileşeni $\nabla^2\Phi=4\pi G\rho$ verir. Burada $\rho$ kütle yoğunluğudur. Bu eşleşme katsayıyı sınar; güçlü alanlar için bu yaklaşım kullanılamaz [1].

$T_{\mu\nu}=0$ ve $\Lambda=0$ ise $R_{\mu\nu}=0$ olur. Ancak bu, tüm Riemann eğriliğinin sıfır olması demek değildir: madde dışındaki bir kara delik geometrisi buna örnektir.

Einstein denklemlerinin yalnız türetilmesi değil, çözüme başlangıç verisi hazırlanması da aktif bir hesap problemidir. Mendes ve ortaklarının [2025 ön baskısı](https://arxiv.org/abs/2509.07291), kara delik çiftleri için kısıt denklemlerini sayısal olarak ele alıyor; bu çalışma sınır teriminin kendisine ilişkin yeni bir türetim iddiası değildir.

## Kaynakça

1. David Tong, [*General Relativity*, §4](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html): eylem, varyasyon, madde ve Einstein denklemleri.
2. Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019): konvansiyonlar, eğrilik ve kütleçekimi.
3. G. W. Gibbons ve S. W. Hawking, [“Action Integrals and Partition Functions in Quantum Gravity”](https://doi.org/10.1103/PhysRevD.15.2752), *Physical Review D* 15 (1977): sınır terimi.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.01 — Özel görelilikten genel göreliliğe](/library/d/d-01-ozel-gorelilikten-genel-gorelilige/)
- [D.02 — Klasik alan teorisi](/library/d/d-02-klasik-alan-teorisi/)
- [C.05 — Eğrilik tensörleri](/library/c/c-05-egrilik-tensorleri/)

## Kaynaklar, araştırmacılar ve kavramlar

### Kavramlar
- [Off-shell / Off-shell](/catalogs/glossary/#off-shell)
- [On-shell / On-shell](/catalogs/glossary/#on-shell)

<a href="/downloads/topic/d-03.md" download="topic-d-03.md">Markdown olarak indir (.md)</a>
