---
title: "Kara delik bilgi paradoksu, Page eğrisi ve adalar"
description: "Kara delik bilgi paradoksu, Page eğrisi ve adalar"
contentType: topic
status: ready
topicId: "Z.42"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Kara delik bilgi paradoksu, Page eğrisi ve adalar konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.42" data-record-type="topic"></div>

## Buharlaşan bir kara delikten bilgi çıkar mı?

Bir kitap yanarsa içeriğini pratikte geri toplamak imkânsız olabilir; ama standart kuantum mekaniğinde yalıtılmış bütün sistemin evrimi üniterse bilgi ilke olarak tam duruma dağılmıştır. Kara delik için soru daha zorlaşır. Hawking'in 1970'lerdeki yarı-klasik hesabı, kara deliğin yaklaşık termal ışınım yayabileceğini gösterdi. Kara delik tamamen buharlaşır ve geride yalnızca başlangıç durumundan bağımsız termal bir ışınım kalırsa, başlangıçtaki saf durumun ne olduğu sorusu ortaya çıkar [1].

**Bilgi paradoksu**, bir tek denklemde gizlenmiş basit bir çelişki değil; yarı-klasik yaklaşımın, üniter kuantum evriminin ve kara delik geometrisine ilişkin varsayımların birlikte nasıl yorumlanacağı problemidir. Bugün AdS/CFT, kuantum bilgi kuramı ve basitleştirilmiş kütleçekim modelleri bu soruya farklı pencereler açar.

## Entropi: hangi sistemi ölçüyoruz?

Toplam durum saf olsa bile bir alt sistem, geri kalanla dolaşık olduğu için karışık görünebilir. Işınımın yoğunluk matrisi $\rho_R$ için von Neumann entropisi

$$
S(R)=-\operatorname{Tr}(\rho_R\ln\rho_R)
$$

ile tanımlanır. Bu, kara deliğin geometrik Bekenstein–Hawking entropisi $S_{\rm BH}=A/(4G\hbar)$ ile aynı nicelik değildir; burada $c=k_B=1$ kullanılmıştır. Işınım ile kalan kara delik arasındaki dolaşıklık anlatılırken iki entropinin ilişkisi incelenir.

Don Page'in 1990'lardaki rastgele saf durum analizleri, üniter buharlaşma için beklenen entropi davranışını anlamada etkili oldu [2]. Başlangıçta ışınım az olduğundan $S(R)$ artabilir. Eğer bütün sistem başlangıçta safsa ve geride başka dolaşık kalıntı bırakmadan tamamen üniter buharlaşırsa, son ışınımın entropisi tekrar sıfıra yaklaşmalıdır. Bu yükselip azalan beklenti **Page eğrisi** diye anılır. Dönüşün gerçekleştiği yaklaşık zaman Page zamanıdır; kesin biçim modele ve tanımlanan sisteme bağlıdır.

![Işınım entropisi için şematik Page eğrisi](/diagrams/page-egrisi.svg)

Eğri, kara deliğin sıcaklığının veya kütlesinin zaman grafiği değildir. Ayrıca başlangıçta karma bir sistem veya geride kalan bir alt sistem varsa son entropinin sıfır olması bu şekilde çıkarılamaz.

## Adalar formülü ne yapıyor?

Bazı kütleçekim modellerinde ışınım bölgesinin entropisi hesaplanırken, geometrinin içindeki uygun bir $I$ bölgesinin de hesaba katıldığı **ada reçetesi** kullanılır. Şematik biçimde

$$
S(R)=\min_{I}\,\operatorname{ext}_{I}\left[\frac{\operatorname{Area}(\partial I)}{4G\hbar}+S_{\rm bulk}(R\cup I)\right].
$$

$\partial I$ aday adanın sınırı, $S_{\rm bulk}$ seçilen kuantum alanlarının birleşik bölgedeki entropisi, $\operatorname{ext}$ uygun kuantum ekstremal yüzey koşulu ve $\min$ adaylar arasında en küçük geçerli sonucu seçme işlemidir. Formül bağlam, renormalizasyon ve aday yüzey tanımları belirtilmeden tek başına hesaplanabilir değildir. Boş ada da aday olabilir [3].

Erken zamanlarda boş ada baskınken, uygun modellerde daha sonra boş olmayan bir ada katkısı baskın hâle gelerek Page benzeri bir eğri verebilir. Replica yöntemi ve **replica solucan delikleri**, belirli yol integrali hesaplarında bu reçeteyi anlamak için kullanılır [3, 4]. Bunları gözlenmiş uzay tünelleri gibi yorumlamamalıyız.

## Sonuç ne kadar genel?

Ada hesapları bazı çözülebilir veya holografik modellerde ışınım entropisinin üniter beklentiyle nasıl uyumlu olabileceğine dair güçlü sonuçlardır. Bunlar, astrofiziksel dört boyutlu bir kara deliğin bütün mikroskobik bilgisinin hangi somut mekanizmayla çıktığını her durumda tamamlanmış biçimde göstermez. Kullanılan kütleçekim kuramı, banyo sistemi, sınır koşulları ve ortalama alma yorumu önemlidir.

## Kaynakça

1. S. W. Hawking, [“Breakdown of predictability in gravitational collapse”](https://doi.org/10.1103/PhysRevD.14.2460), *Physical Review D* **14** (1976).
2. D. N. Page, [“Information in black hole radiation”](https://doi.org/10.1103/PhysRevLett.71.3743), *Physical Review Letters* **71** (1993).
3. A. Almheiri ve çalışma arkadaşları, [“The entropy of Hawking radiation”](https://arxiv.org/abs/2006.06872), *Reviews of Modern Physics* **93** (2021).
4. G. Penington ve çalışma arkadaşları, [“Replica wormholes and the black hole interior”](https://arxiv.org/abs/1911.11977), *Journal of High Energy Physics* (2022).

<a href="/downloads/topic/z-42.md" download="topic-z-42.md">Markdown olarak indir (.md)</a>
