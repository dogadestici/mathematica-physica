---
title: "de Sitter uzayı, dS kuantum kütleçekimi ve swampland tartışması"
description: "de Sitter uzayı, dS kuantum kütleçekimi ve swampland tartışması"
contentType: topic
status: ready
topicId: "Z.40"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  de Sitter uzayı, dS kuantum kütleçekimi ve swampland tartışması konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.40" data-record-type="topic"></div>

## Sabit hızla genişleyen bir evren

Willem de Sitter 1917'de Einstein denklemlerinin pozitif kozmolojik sabitli bir çözümünü buldu. Çözüm maddeyle dolu bir evrenin tek örneği değil, pozitif vakum enerjisinin oluşturduğu idealize bir geometridir. Bugün erken şişme ve geç dönem hızlanma tartışmalarında de Sitter uzayı sık sık karşılaştırma noktası olarak kullanılır.

Düz kozmolojik yama içinde $c=1$ ile

$$
ds^2=-dt^2+e^{2Ht}d\mathbf x^2,\qquad H^2=\frac{\Lambda}{3},\quad\Lambda>0.
$$

Burada $a(t)=e^{Ht}$ ve $H$ sabittir. Bu koordinatlar de Sitter uzayının tamamını değil, belirli bir yamasını örter. Metrikteki üstel büyüme, farklı koordinatlarla yazıldığında farklı görünebilir; geometri koordinat seçiminden bağımsızdır.

## Ufuk ve sıcaklık

Düz yamada $t$ anındaki eşlik eden bir gözlemci için olay ufkunun fiziksel uzaklığı

$$
R_{\rm event}=a(t)\int_t^\infty\frac{dt'}{a(t')}=\frac1H
$$

olur. Birimler geri konduğunda uygun zamanda ölçülen Hubble parametresi için $R_{\rm event}=c/H$'dir. Bu hesap tam de Sitter ve seçilen gözlemci içindir; genel zamanla değişen bir kozmolojide olay ufku uzaklığı otomatik olarak $c/H(t)$ değildir.

Gibbons ve Hawking, de Sitter ufkunun kuantum alanı için termal özelliklerini gösterdi [1]. Uygun sabit gözlemci ve kuantum hâlinde sıcaklık $c=\hbar=k_B=1$ ile $T=H/(2\pi)$ olarak ifade edilir. Bu sonuç belirli gözlemci ve hâl tanımına bağlıdır; her genişleyen evrenin aynı sıcaklığa sahip olduğu söylenemez.

## Kuantum kütleçekiminde neden zor?

Asimptotik düz veya AdS uzayzamanlarında kullanılan bazı sınır ve gözlenebilir araçlarının de Sitter'e nasıl uyarlanacağı açık bir araştırma konusudur. Pozitif kozmolojik sabitli, uzun ömürlü veya kararlı çözümlerin sicim kuramı içindeki kontrollü kuruluşu da tartışmalıdır. Bir yaklaşımın zor olması, matematiksel olarak imkânsız olduğunun ispatı değildir.

## Swampland önerisi

**Swampland**, düşük enerjide görünüşte tutarlı olmakla birlikte tam bir kuantum kütleçekimiyle bağdaşamayabileceği düşünülen etkin kuramlar için kullanılan addır. Obied, Ooguri, Spodyneiko ve Vafa 2018'de pozitif potansiyel için şematik bir eğim sınırı önerdiler [2]:

$$
M_{\rm Pl}|\nabla V|\geq c_*V,\qquad V>0,\quad c_*>0.
$$

$M_{\rm Pl}$ indirgenmiş Planck kütlesi, $c_*$ önerilen pozitif sabit ve norm alan uzayı metriğiyle alınır. Tam pozitif de Sitter ekstremumunda $\nabla V=0$, $V>0$ olduğundan bu basit öneriyle çelişki ortaya çıkar. Fakat öneri **kanıtlanmış genel bir teorem değildir**: farklılaştırılmış sürümleri, karşı örnek tartışmaları ve kuramsal kontrol koşulları araştırılmaktadır [2, 3].

Gözlenen geç dönem hızlanmayı tam de Sitter ile özdeşleştirmek de ayrıca varsayım gerektirir. Dinamik karanlık enerji, metastabil çözümler ve farklı kuramsal yapılar arasındaki karşılaştırma hem matematiksel tutarlılığa hem gözlemsel verilere bağlıdır.

## Kaynakça

1. G. W. Gibbons ve S. W. Hawking, [“Cosmological event horizons, thermodynamics, and particle creation”](https://doi.org/10.1103/PhysRevD.15.2738), *Physical Review D* **15** (1977).
2. G. Obied, H. Ooguri, L. Spodyneiko ve C. Vafa, [“De Sitter Space and the Swampland”](https://arxiv.org/abs/1806.08362) (2018).
3. E. Palti, [“The Swampland: Introduction and Review”](https://arxiv.org/abs/1903.06239), *Fortschritte der Physik* **67** (2019).

<a href="/downloads/topic/z-40.md" download="topic-z-40.md">Markdown olarak indir (.md)</a>
