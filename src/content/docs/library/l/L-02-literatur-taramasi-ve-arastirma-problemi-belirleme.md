---
title: "Literatür taraması ve araştırma problemi belirleme"
description: "Tarihsel bağlam, açıklamalı örnekler ve kaynaklarla matematiksel fizik dersi."
contentType: topic
status: ready
topicId: "L.02"
groupCode: "L"
prerequisites: ["L.01"]
prerequisiteReview: mapped
relatedTopics: ["L.01"]
scope: |
  arXiv, INSPIRE HEP, Google Scholar, MathSciNet, zbMATH, anahtar kelime, ileri/geri atıf taraması, review'dan özgün makaleye, benzer adların ayrılması, araştırma boşluğu ve kaynak destekli açık soru, özgünlük taraması, çalışılabilir problem, araştırma riskleri, hoca önerisini bilinçli değerlendirme. Kerr–NUT/Chern–Simons karşılaştırması örneği.
outline: ["Okuma rehberi", "Temel kavramlar", "Örnek ve hesap", "Kaynakça"]
---

<div data-reading-tools data-record-id="L.02" data-record-type="topic"></div>

## Okuma rehberi

Bir araştırma fikri buldunuz: “Dönen kara deliklerde gizli simetriyi inceleyeyim.” Güzel bir başlangıç, ama henüz araştırma problemi değil. Hangi kuram? Hangi metrik? Parçacık hareketi mi, skaler alan mı? Bilinen sonuçlarla yeni soru tam olarak nerede ayrılıyor? Literatür taraması, bu soruları daraltmak ve fikri sınanabilir bir işe dönüştürmek için yapılır.

Kerr çözümü 1963’te yayımlandı; Carter 1968’de bu geometride Hamilton–Jacobi denkleminin ayrılmasını ve ek bir sabiti inceledi [1, 2]. Bunu bilmeden “Kerr’de ek sabit var mı?” diye başlamak, zaten cevaplanmış bir soruyu yeniden bulmaya yol açabilir. Ama aynı kaynaklar daha incelikli sorular açar: Belirli bir değişiklik altında hangi geometrik yapı korunuyor? Önemli olan, yeni kelime eklemek değil, önce bilinen sonucun tam varsayımlarını öğrenmektir.

## İlk adım: soruyu parçalayın

Başlangıç fikrini şu alanlara ayırın:

| Alan | Örnek |
| --- | --- |
| Kuram | Dört boyutlu Einstein vakumu veya açıkça tanımlanmış başka bir kuram |
| Geometri | Kerr; gerekiyorsa seçilmiş bir pertürbasyon ailesi |
| Nesne | İkinci dereceden Killing tensörü veya skaler dalga operatörü |
| Soru | Verilen pertürbasyon mertebesinde uygun bir korunum yasası sürüyor mu? |
| Kontrol | Pertürbasyon sıfıra giderken bilinen Kerr sonucu geri geliyor mu? |

Bu tablo bir araştırma boşluğu bulduğunuzu kanıtlamaz. Yalnızca aramayı yönetilebilir hâle getirir ve hangi kelimelerin birbirine karıştırılmaması gerektiğini gösterir.

## Nerede ve nasıl aramalı?

[arXiv](https://arxiv.org/) ön baskılara, sürümlere ve birçok açık metne erişim sağlar. [INSPIRE HEP](https://inspirehep.net/) yüksek enerji fiziği ve ilişkili alanlarda yayın, yazar ve atıf kayıtlarını bir araya getirir. [Google Scholar](https://scholar.google.com/) farklı disiplinlerden geniş bir tarama için kullanılabilir; sonuçları yayıncı ve özgün makaleyle doğrulamak gerekir. [zbMATH Open](https://zbmath.org/) ve [MathSciNet](https://mathscinet.ams.org/) matematik literatürü ve incelemeleri için yararlıdır; MathSciNet’in bazı içerikleri kurumsal erişim gerektirebilir.

Önce bir derlemeyle terimleri öğrenin; ardından derlemenin dayandığı özgün makaleye gidin. **Geriye atıf taraması**, bir çalışmanın kaynakçasından daha eski makalelere gitmektir. **İleriye atıf taraması**, o çalışmaya daha sonra atıf yapanları incelemektir. Veritabanı atıf sayıları eksik veya yinelenmiş olabilir; sayıyı tek başına bilimsel doğruluk ölçüsü yapmayın.

![Bir derlemeden özgün kaynağa ve sonraki çalışmalara ilerleyen literatür taraması.](/illustrations/literatur-yolu.svg)

## Bir örnek: Kerr ile Chern–Simons’u karıştırmadan

“Kerr” bir geometrinin adıdır; “Chern–Simons” ise bağlama göre farklı kuramlarda kullanılan bir terimi ifade edebilir. Önce araştırılan kuramın eylemini ve alan içeriğini belirleyin. Dört boyutlu dinamik Chern–Simons modelinde ek skaler alan ve değişen alan denklemleri vardır; Einstein vakumundaki Kerr’in bütün gizli simetrilerinin yeni modelde aynen sürmesi otomatik değildir [3]. Öte yandan bir ön baskıda yalnız belirli yavaş-dönme veya küçük-bağlaşım mertebesi incelenmiş olabilir. Bu sınırları not etmeden “konu çözülmüş” veya “kimse bakmamış” demek güvenilir değildir.

Nashed ve Bamba’nın [2023 çalışması](https://arxiv.org/abs/2308.06487), dinamik Chern–Simons kütleçekiminde yavaş dönme ve NUT parametresi içeren bir modeli belirli yaklaşık mertebede inceler. Bu nedenle “Kerr–NUT ve Chern–Simons hiç çalışılmadı” demek yanlıştır; makalenin sınırları ve sonraki çalışmalar ayrıca araştırılmalıdır.

Araştırma sorusu daha somut hâle gelebilir: “Belirli bir yaklaşık metrikte, belirtilen mertebeye kadar ikinci dereceden bir tensör ansatzı Killing tensörü denklemini sağlıyor mu?” Önce metrik ve mertebe, sonra ansatz, bağımsızlık ve hata terimleri belirlenir. Böyle bir ansatz içinde çözüm çıkmaması bütün olası tensörlerin bulunmadığını kanıtlamaz.

## Araştırma boşluğu nasıl savunulur?

Önce son derlemeleri ve yakın tarihli makaleleri bulun; ardından ilgili özgün sonucu, kullanılan varsayımları ve daha sonra yapılan genellemeleri bir zaman çizelgesine yazın. Benzer adları olan yazarları kurum, ORCID veya yayın geçmişiyle ayırın. Arama gününü, anahtar kelimeleri ve erişemediğiniz kaynakları kaydedin. Soruya en yakın karşı örneği özellikle arayın.

Örneğin Gray ve Kubizňák’ın 2024 çalışması [4], belirli Kerr–NUT–AdS geometrilerinde skaler alanlar için simetri operatörlerini ele alır. Bu çalışma, yukarıdaki varsayımsal Chern–Simons sorusunun otomatik cevabı değildir; ama “hangi geometri, hangi alan denklemi ve hangi simetri?” ayrımını pratiğe dökmek için bir başlangıç kaynağıdır. Bir danışmanın önerisini değerlendirirken de aynı tablo kullanılabilir: Beklenen çıktı, gerekli ön bilgi ve yapılabilir kapsam açıkça yazılır.

## Kaynakça

1. Kerr, R. P. (1963), [Gravitational Field of a Spinning Mass](https://doi.org/10.1103/PhysRevLett.11.237).
2. Carter, B. (1968), [Global Structure of the Kerr Family of Gravitational Fields](https://doi.org/10.1103/PhysRev.174.1559).
3. Alexander, S. ve Yunes, N. (2009), [Chern–Simons Modified General Relativity](https://arxiv.org/abs/0907.2562).
4. Gray, F. ve Kubizňák, D. (2024), [Homogeneous Symmetry Operators in Kerr–NUT–AdS Spacetimes](https://arxiv.org/abs/2401.03553).
5. arXiv, [Search help](https://info.arxiv.org/help/search/index.html); INSPIRE, [Search guide](https://help.inspirehep.net/knowledge-base/inspire-paper-search/).

## Ön koşullar ve konu bağlantıları

### Önerilen ön koşullar
- [L.01 — Matematiksel fizik makalesi nasıl okunur?](/library/l/l-01-matematiksel-fizik-makalesi-nasil-okunur/)

<a href="/downloads/topic/l-02.md" download="topic-l-02.md">Markdown olarak indir (.md)</a>
