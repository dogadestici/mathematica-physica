---
title: "Kerr 1963: Dönen kütlenin geometrisi"
description: "Kerr’in özgün çözümü, kullanılan koordinatlar ve Einstein vakum denklemleriyle ilişkisi."
contentType: topic
status: ready
topicId: "P.03"
groupCode: "P"
prerequisites: ["E.03"]
prerequisiteReview: mapped
relatedTopics: ["E.03"]
scope: |
  Kerr’in özgün çözümü, kullanılan koordinatlar ve Einstein vakum denklemleriyle ilişkisi.
outline: ["Konu ve araştırma sorusu", "Tarihsel bağlam", "Tanımlar ve türetim", "Uygulama ve sınırlar", "Kaynaklar"]
---

<div data-reading-tools data-record-id="P.03" data-record-type="topic"></div>

## Schwarzschild'den sonra eksik kalan soru

Schwarzschild'in 1916 çözümü, küresel simetrik bir cismin dışındaki vakum geometrisini kesin olarak veriyordu. Fakat gökyüzündeki cisimler genel olarak döner. Dönen bir yıldızın çevresini tam küresel simetriyle anlatamayız; hiç değilse dönme eksenini diğer yönlerden ayırmamız gerekir. Einstein denklemlerinde dönmeyi tam olarak hesaba katan bir çözüm bulmak uzun süre güç kaldı.

Roy Kerr, 1963'te yayımlanan iki sayfalık çalışmasında vakum denklemlerinin cebirsel olarak özel çözümlerinden hareketle böyle bir geometri sundu [1]. Makalenin başlangıç noktası bizim bugün ilk bakışta gördüğümüz kara delik resmi değildi: Kerr, eğrilik tensörünün özel cebirsel yapısından ve belirli ışın demetlerinin özelliklerinden yararlanıyordu. Bulduğu çözümün uzak alanını dönmenin yaklaşık kütleçekimsel etkisiyle karşılaştırarak parametrelerini kütle ve açısal momentumla ilişkilendirdi [1, 2].

Burada özgün keşfi iki sayfadan bütünüyle yeniden türettiğimizi iddia etmeyeceğiz. Onun yerine modern Boyer–Lindquist koordinatlarıyla çözümü kurup üç somut kontrol yapacağız: Schwarzschild limiti, ufuk ve durağan sınır, bir de uzak alanda açısal momentumun ortaya çıkışı. Bu koordinatlar Kerr'in makalede kullandığı gösterimle aynı değildir.

## Önce simetriyi ve gösterimi tanıyalım

Metrik, yakın olaylar arasındaki uzayzaman aralığını veren geometrik nesnedir. **Durağanlık**, metrik katsayılarının seçilen zaman koordinatına açıkça bağlı olmamasıdır. **Eksenel simetri** ise dönme ekseni çevresindeki açı $\phi$ değiştiğinde metrik katsayılarının değişmemesidir. Bunlar her gözlemcinin durabildiği anlamına gelmez; bu ayrım ergobölgede önemli olacak.

$G=c=1$ seçelim. $M>0$ kütle, $J$ açısal momentum ve $a=J/M$ uzunluk boyutunda dönme parametresi olsun. Boyer–Lindquist koordinatlarında

$$
\Sigma=r^2+a^2\cos^2\theta,\qquad
\Delta=r^2-2Mr+a^2
$$

tanımlarıyla Kerr metriği

$$
\begin{aligned}
ds^2={}&-\left(1-\frac{2Mr}{\Sigma}\right)dt^2\\
&-\frac{4Mar\sin^2\theta}{\Sigma}\,dt\,d\phi\\
&+\frac{\Sigma}{\Delta}dr^2+\Sigma\,d\theta^2\\
&+\left(r^2+a^2+\frac{2Ma^2r\sin^2\theta}{\Sigma}\right)
\sin^2\theta\,d\phi^2.
\end{aligned}
$$

Çapraz terimde $ds^2$ ifadesindeki katsayı $2g_{t\phi}$'dir. Dolayısıyla $g_{t\phi}=-2Mar\sin^2\theta/\Sigma$. Bu ayrıntı açısal momentum karşılaştırmasında bir iki kat hatasını önler. $r$, Schwarzschild çözümündeki gibi kürelerin alanından doğrudan tanımlanan yarıçap olarak düşünülmemelidir.

## Birinci kontrol: Dönmeyi kapatmak

$a=0$ seçersek $\Sigma=r^2$, $\Delta=r(r-2M)$ olur ve çapraz terim kaybolur. Geriye

$$
ds^2=-\left(1-\frac{2M}{r}\right)dt^2+
\left(1-\frac{2M}{r}\right)^{-1}dr^2+r^2d\Omega^2
$$

kalır. Bu, Schwarzschild dış metriğidir. İki metriğin bu limitte uyuşması önemli bir tutarlılık kontrolüdür; fakat tek başına $R_{\mu\nu}=0$ vakum denklemlerinin bütün $a$ değerleri için sağlandığını kanıtlamaz. Bunun için Ricci tensörünün hesaplanması gerekir. Kerr'in sonucu vakum denklemlerini sağlar [1, 3].

## İkinci kontrol: Ufuk ile durağan sınır

$g^{rr}=\Delta/\Sigma$ olduğundan $\Delta=0$ koşulunun kökleri

$$
r_\pm=M\pm\sqrt{M^2-a^2}
$$

olur. $|a|<M$ durumunda $r_+$ dış, $r_-$ iç ufka karşılık gelir; $|a|=M$ uç durumdur. $|a|>M$ için bu kökler gerçek değildir: Aynı formülü ufku olan bir kara delik gibi yorumlayamayız. Boyer–Lindquist koordinatlarındaki $g_{rr}$ ıraksaması, tek başına ufukta gerçek eğrilik tekilliği olduğu anlamına gelmez; uygun başka koordinatlarla düzenli geçiş incelenir.

Şimdi $\partial_t$ doğrultusunun normunu soralım. $g_{tt}=0$ denkleminin dış kökü

$$
r_{\rm st}(\theta)=M+\sqrt{M^2-a^2\cos^2\theta}
$$

ile verilir. Buna dış **durağan sınır** denir. $r_+<r<r_{\rm st}(\theta)$ arasındaki bölge ergobölgedir. Kutuplarda iki yüzey buluşur; ekvatorda durağan sınır $r=2M$'dir. Ergobölgede sonsuza göre sabit açıda kalmaya çalışan gözlemcinin dünya çizgisi zamansı olamaz. Bu, orada hiçbir gözlemcinin var olamayacağı anlamına gelmez; gözlemci açısal harekete katılmak zorundadır.

![Kerr uzayzamanında dış ufuk ile durağan sınırın şematik karşılaştırması.](/illustrations/kerr-ergobolge.svg)

*Şema: Boyer–Lindquist koordinatlarındaki yüzeylerin karşılaştırmasıdır; sıradan Öklid uzayındaki fiziksel mesafe ölçeği olarak okunmamalıdır.*

## Üçüncü kontrol: Dönme uzak alanda nasıl görünür?

$r\gg M,|a|$ için $\Sigma\simeq r^2$ ve

$$
g_{t\phi}\simeq-\frac{2Ma}{r}\sin^2\theta
=-\frac{2J}{r}\sin^2\theta.
$$

Burada $J=Ma$ kullandık. $g_{tt}\simeq-(1-2M/r)$ kütleye ait ilk uzak alan katkısını verirken, $g_{t\phi}$ açısal momentumun ilk dönme katkısını gösterir. Kerr'in özgün makalesinde parametrelerin fiziksel anlamını anlamak için kullandığı karşılaştırmanın fikri budur; bu kısa asimptotik kontrol, makalenin tüm yaklaşık hesaplarını yeniden üretmez [1].

Fiziksel birimlere dönüldüğünde uzunluk boyutlu parametre $a=J/(Mc)$, boyutsuz dönme parametresi ise $\chi=cJ/(GM^2)$ olur. Kerr kara deliği için $|\chi|\leq1$ koşulu ufuklu aileyi belirtir.

## Matematiksel çözüm ile gökyüzü arasındaki mesafe

Kerr metriği dört boyutlu genel görelilikte yüksüz, asimptotik düz vakum çözümüdür. Gerçek astrofiziksel çevrelerde gaz, manyetik alan, eşlikçi cisim ve başka etkiler bulunabilir. Bu nedenle bir gözlem “tam olarak Kerr geometrisini kanıtladı” diye okunmamalıdır. Kütleçekim dalgası sinyalleri ve olay ufku ölçeğindeki radyo gözlemleri, belirli model ve belirsizlikler altında Kerr ile karşılaştırmalar sağlar [4, 5].

Ayrıntılı yörünge ve gizli simetri tartışması için [Kerr uzayzamanının geometrisi](/library/e/e-03-kerr-uzayzamaninin-geometrisi/) ile [Killing tensörleri ve gizli simetriler](/library/f/f-03-killing-tensorleri-ve-gizli-simetriler/) sayfalarına devam edebilirsiniz.

## Kendiniz kontrol edin

1. $a=0$ limitinde $g_{t\phi}$ neden sıfırdır ve iki durağan sınır hesabı nasıl sadeleşir?
2. $a=M/2$ için $r_+/M$ ve ekvatordaki $r_{\rm st}/M$ değerlerini bulun.
3. $\theta=0$ iken durağan sınırın neden dış ufukla birleştiğini gösterin.

## Kaynakça

1. Kerr, “Gravitational Field of a Spinning Mass as an Example of Algebraically Special Metrics”, *Physical Review Letters* **11**, 237–238 (1963), [DOI](https://doi.org/10.1103/PhysRevLett.11.237).
2. Kerr, “Discovering the Kerr and Kerr–Schild metrics”, [arXiv:0706.1109](https://arxiv.org/abs/0706.1109): keşfin yazar tarafından anlatımı.
3. Frolov, Krtouš ve Kubizňák, “Black holes, hidden symmetries, and complete integrability” (2017), [arXiv:1705.05482](https://arxiv.org/abs/1705.05482).
4. Event Horizon Telescope Collaboration, M87* sonuçları (2019), [DOI](https://doi.org/10.3847/2041-8213/ab0ec7).
5. LIGO Scientific Collaboration ve Virgo Collaboration, GW150914 genel görelilik testleri (2016), [DOI](https://doi.org/10.1103/PhysRevLett.116.221101).

<a href="/downloads/topic/p-03.md" download="topic-p-03.md">Markdown olarak indir (.md)</a>
