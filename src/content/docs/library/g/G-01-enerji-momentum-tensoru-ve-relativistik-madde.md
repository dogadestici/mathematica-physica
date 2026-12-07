---
title: "Enerji-momentum tensörü ve relativistik madde"
description: "Tanımlar, örnek hesaplar ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "G.01"
groupCode: "G"
prerequisites: ["D.03", "D.04"]
prerequisiteReview: mapped
relatedTopics: ["D.03", "D.04"]
scope: |
  Enerji ve kütle yoğunluğu, momentum yoğunluğu, enerji akısı, basınç, gerilme ve kayma gerilmesi, süreklilik, Newtonyen ve relativistik akışkanlar, dört-hız, tensörün fiziksel bileşenleri, gözlemciye bağlı ayrıştırma, kovaryant korunum, madde ve eğrilik. Ortonormal çerçevede T_ab = diag(rho,p_r,p_t,p_t) örneğinde indis yerleşimleri ve işaretlerin açıklanması. Fiziksel kavramları sıfırdan kur.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="G.01" data-record-type="topic"></div>

## Okuma rehberi

Bir cismin kütlesini bilmek kütleçekimini anlatmak için her zaman yeterli değildir. Hareket eden madde momentum taşır; sıkıştırılmış gaz basınç uygular; bir ışık demeti enerji aktarır. Genel görelilik bu bilgileri **enerji-momentum tensörü** $T_{\mu\nu}$ içinde toplar [1, 2]. Bu bölümde tabloyu ezberlemek yerine her bileşenin ne ölçtüğünü kuracağız.

$(-,+,+,+)$ işareti ve $c=1$ kullanacağız. $\varepsilon$ bir gözlemcinin yerel ölçtüğü **enerji yoğunluğu**, $p$ basınçtır; ikisi aynı birimdedir. Durgun kütle yoğunluğu ile enerji yoğunluğu eşanlamlı değildir: Yalnızca durgun kütle katkısı varsa SI birimlerinde enerji yoğunluğu $\rho_{\rm kütle}c^2$ olur.

Bir kutunun içindeki basınç, kutunun duvarlarına kuvvet uygular; hareket eden madde ise enerji ve momentum taşır. Genel görelilikte bütün bu nicelikler kütleçekimin kaynağına katkıda bulunur. Bu nedenle yalnızca “ne kadar kütle var?” diye sormak, bir alan veya akışkanın etkisini anlatmak için yetmez.

James Clerk Maxwell 1865’te elektromanyetik alanın dinamiğini incelerken alanın enerji ve kuvvetle ilişkisini ele aldı ([özgün makale](https://doi.org/10.1098/rstl.1865.0008)). Bugünkü relativistik enerji-momentum tensörünün bütün biçimini doğrudan o makaleye atfetmiyoruz. Fakat alanın da fiziksel enerji ve gerilme taşıyabildiği düşüncesi, farklı madde türlerini ortak bir tensör diliyle ele alma sorusuna giden tarihsel yollardan biridir.

## Enerji yoğunluğu, akı ve gerilme

Bir kutunun birim hacmindeki enerji, enerji yoğunluğudur. Bir yüzeyden birim zamanda geçen enerji, **enerji akısıdır**. Momentum yoğunluğu, birim hacimdeki momentum; gerilme ise yönlere göre momentumun yüzeyden taşınmasıyla ilgilidir. Basınç, uygun yerel çerçevede gerilmenin yüzeye dik bileşenidir. Kayma gerilmesi, yüzeye teğetsel momentum aktarımıdır. Aynı fiziksel durumu farklı hızlarla gözleyenler, enerji ve momentumun değerlerini farklı bulabilir.

Bir gözlemcinin geleceğe yönelmiş birim dört-hızı $u^\mu$ için $u_\mu u^\mu=-1$. O gözlemcinin ölçtüğü enerji yoğunluğu

$$
\varepsilon=T_{\mu\nu}u^\mu u^\nu
$$

ile tanımlanır. Bu bir skaler olsa da $u$ seçimine bağlıdır; başka gözlemci başka enerji yoğunluğu ölçebilir. Gözlemcinin yerel uzayına izdüşüm $h_{\mu\nu}=g_{\mu\nu}+u_\mu u_\nu$ ile yapılır. $h_{\mu\nu}u^\nu=0$ eşitliği, zaman yönünün çıkarıldığını gösterir.

## Akışkanla ilk örnek

**Mükemmel akışkan**, kendi yerel durgun çerçevesinde ısı akısı ve kayma gerilmesi olmayan, basıncı her yönde eşit ideal modeldir. Tensörü

$$
T^{\mu\nu}=(\varepsilon+p)u^\mu u^\nu+pg^{\mu\nu}
=\varepsilon u^\mu u^\nu+ph^{\mu\nu}
$$

olur. Yerel ortonormal durgun çerçevede $u^{\hat a}=(1,0,0,0)$ ve $g_{\hat a\hat b}=\operatorname{diag}(-1,1,1,1)$ olduğundan

$$
T_{\hat a\hat b}=\operatorname{diag}(\varepsilon,p,p,p),\qquad
T^{\hat a}{}_{\hat b}=\operatorname{diag}(-\varepsilon,p,p,p).
$$

İkinci tabloda ilk işaretin değişmesinin nedeni bir zaman indisini $g^{\hat0\hat0}=-1$ ile yükseltmemizdir; enerji yoğunluğunun fiziksel olarak negatife döndüğü anlamına gelmez. Yerel ortonormal çerçeve, o olayda metrik ve ölçüm eksenleri Minkowski biçiminde seçilmiş bazdır.

## Basınç yönlere bağlıysa

Bir merkez seçilebilen küresel düzende radyal basınç $p_r$, iki eşdeğer teğetsel yöndeki basınç $p_t$ farklı olabilir. Durgun ortonormal çerçevede

$$
T_{\hat a\hat b}=\operatorname{diag}(\varepsilon,p_r,p_t,p_t),\qquad
T^{\hat a}{}_{\hat b}=\operatorname{diag}(-\varepsilon,p_r,p_t,p_t).
$$

Örneğin $\varepsilon=10$, $p_r=2$, $p_t=1$ seçimi uygun birimlerle radyal ve teğetsel gerilmeleri ayırır. Bu sayılar tek başına denge hâlindeki gerçek bir yıldız çözümü vermez; enerji koşulları, durum denklemi ve Einstein denklemleri ayrıca kontrol edilir.

![Yerel bir madde elemanında radyal ve teğetsel yönler.](/illustrations/basinc-yonleri.svg)

Şema merkeze göre yönleri gösterir; ok uzunlukları belirli ölçülmüş basınç değerleri değildir.

## Genel gözlemci ayrıştırması

Simetrik $T_{\mu\nu}$, bir $u$ gözlemcisine göre enerji yoğunluğu, uzaysal enerji akısı $q_\mu$, ortalama basınç $p$ ve izsiz uzaysal gerilme $\pi_{\mu\nu}$ olarak ayrılabilir:

$$
T_{\mu\nu}=\varepsilon u_\mu u_\nu+p h_{\mu\nu}
+u_\mu q_\nu+u_\nu q_\mu+\pi_{\mu\nu}.
$$

Burada $q_\mu u^\mu=0$, $\pi_{\mu\nu}u^\nu=0$ ve $\pi^\mu{}_{\mu}=0$. Bu ayrım hangi gözlemcinin seçildiğine bağlıdır. Mükemmel akışkanın **kendi** durgun çerçevesinde $q=0$ ve $\pi=0$ olması, hareketli başka bir gözlemcinin akı ölçmeyeceği anlamına gelmez.

## Korunum ne söylüyor?

Kütleçekimle tutarlı madde denklemleri için $\nabla_\mu T^{\mu\nu}=0$ yerel enerji-momentum korunumu verir. Düz uzayda $\partial_\mu T^{\mu\nu}=0$ biçimi enerji ve momentum için süreklilik denklemlerine ayrılır. Eğri uzayda bağlantı terimleri, koordinat hacmi ve baz değişiminin etkisini taşır. Yerel korunum tek başına her eğri uzayzamanda tek bir küresel toplam enerji tanımı kurmaz [1].

Bu ayrıştırma güncel çalışmalarda da bir hesap aracıdır. L. M. Becerra ve çalışma arkadaşlarının [2025 ön baskısı](https://arxiv.org/abs/2512.19825), yönlere bağlı gerilmeleri farklı nötron yıldızı modellerine yerleştirip kararlılıklarını karşılaştırıyor. Burada enerji-momentum tensörünün hangi bileşenlerinin seçildiği, yalnız bir gösterim tercihi değil, modelin vereceği sonucu değiştiren fiziksel bir varsayımdır.

## Kaynakça

1. David Tong, [*General Relativity*, §4](https://www.damtp.cam.ac.uk/user/tong/gr/grhtml/S4.html): enerji-momentum, gözlemciler ve mükemmel akışkan.
2. Sean Carroll, [*Lecture Notes on General Relativity*](https://arxiv.org/abs/gr-qc/9712019): yerel ölçümler, enerji-momentum ve korunum.

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [D.03 — Einstein–Hilbert eylemi ve alan denklemleri](/library/d/d-03-einsteinhilbert-eylemi-ve-alan-denklemleri/)
- [D.04 — Genel görelilikte hareket ve gözlemciler](/library/d/d-04-genel-gorelilikte-hareket-ve-gozlemciler/)

<a href="/downloads/topic/g-01.md" download="topic-g-01.md">Markdown olarak indir (.md)</a>
