# 0.03 — Notasyon, birimler ve matematiksel okuryazarlık

**Durum:** Değerlendirme için taslak plan ve pilot. Bu belge tamamlanmış ders değildir. Tarih: 6 Aralık 2026.

## Amaç ve kapsam

Okur, kütüphanede kullanılan bir denklemi okurken indislerin hangi aralıkta toplandığını, sembollerin anlamını, varsayımları ve birimleri ayırt edebilmeli. Bu dosya genel göreliliği veya diferansiyel geometriyi baştan sona öğretmez; daha sonraki sayfalarda kullanılacak ortak dili örneklerle kurar. Konunun kapsamı `PROJECT.md` §9 ve 0.03 kaydına dayanır. Kesinleştirilmesi gereken notasyonlar aşağıda **öneri** olarak sunulur.

## Önerilen ayrıntılı plan

1. **Okuma rehberi:** Amaç, temel cebir ve türev hatırlatması, temel/ileri okuma ayrımı; yapay zekâ desteği ve doğrulama durumuna ilişkin açık not.
2. **Notasyon neden önemlidir?** Aynı sembolün farklı bağlamlarda farklı anlamları olabileceği, işaret ve birimlerin fiziksel sonuçları nasıl etkilediği. Tarihsel bir iddia eklenecekse birincil veya güvenilir tarihsel kaynakla doğrulanacak.
3. **İndislerin dili:** İndis aralığı, Einstein toplamı, serbest/kukla indis, iz ve daraltma. Geçersiz indis tekrarlarına örnekler. Koordinat ve çerçeve indisleri arasındaki fark.
4. **Metrik ve işaretler:** Üst/alt indis, indis yükseltme/indirme, metrik imzası ve dört vektör normu. Açık Minkowski örneği; zaman benzeri, ışık benzeri ve uzay benzeri vektörler. Koordinatlarda $x^0=ct$ seçimi açıkça belirtilir.
5. **Simetriler ve yönelim:** Normalize simetrizasyon ve antisimetrizasyon; Levi-Civita sembolü ve tensörü farkı; yönelim, metrik imzası ve Hodge yıldızının bağlama bağlılığı. Hodge yıldızı için boyut, derece ve imzaya bağlı işaret hesaplanmadan evrensel bir işaret iddia edilmez.
6. **Bağlantı ve eğrilik işaretleri — ileri okuma:** Eğriliğin koordinat bazında komütatörden tanımı, Ricci daraltması ve diğer konvansiyonlarla karşılaştırma. Koordinat dışı bazda komütatör düzeltme terimi ve torsiyonlu durumda kapsam ayrıca açıklanır.
7. **Birimler ve boyut analizi:** SI'den $c=1$ ve $G=c=1$ kullanımlarına geçiş; $\hbar=1$ seçiminin ayrıca belirtilmesi. Kütle ile geometrik uzunluk arasındaki $GM/c^2$ dönüşümü; Planck uzunluğunun boyutsal kontrolü ve CODATA değerleri.
8. **Matematiksel okuma alışkanlığı:** $O(\cdot)$ ve $o(\cdot)$, limit değişkeni ve sabit tutulan nicelikler, yerel/küresel ifadeler, koordinat tekilliği ile geometrik tekillik ayrımı, sezgi ile kanıt arasındaki fark.
9. **Araştırmacının kontrol listesi:** Denklem okumadan önce indisler, imza, eğrilik tanımı, birim sistemi, yönelim ve varsayımları belirle. Kaynak farklıysa dönüşümü açıkça yaz.
10. **Kaynakça ve doğrulama:** Kaynakların tam künyesi ve erişim bağlantısı; her örnek için matematik kontrolü; tarihsel iddialar ve literatür kontrolü ayrı kayıtlar. 0.03 bir konvansiyon rehberi olduğu için güncel literatür bölümü ölçülü tutulur; gereksiz araştırma iddiaları eklenmez.

## Ortak konvansiyon önerisi

- Lorentz imzası $(-,+,+,+)$; aksi belirtilmedikçe uzayzaman boyutu dört. Yunan indisleri uzayzaman koordinatları için $0,1,2,3$; Latin indislerinin uzaysal veya çerçeve anlamı her sayfada belirtilir. Ortonormal çerçeve indisleri şapka ile gösterilir.
- Koordinat bazında, ilgili alanların yeterince düzgün olduğu varsayımıyla, $[\nabla_\mu,\nabla_\nu]V^\rho=R^\rho{}_{\sigma\mu\nu}V^\sigma$ ve $R_{\sigma\nu}=R^\rho{}_{\sigma\rho\nu}$. Bir koordinat dışı bazda $R(X,Y)Z=\nabla_X\nabla_YZ-\nabla_Y\nabla_XZ-\nabla_{[X,Y]}Z$; komütatör terimi atlanmaz. Eğrilik tanımı Carroll'un (3.71) ve Ricci daraltması (3.90) ile karşılaştırıldı.
- $G_{\mu\nu}=R_{\mu\nu}-\tfrac12 Rg_{\mu\nu}$. $G_{\mu\nu}+\Lambda g_{\mu\nu}=(8\pi G/c^4)T_{\mu\nu}$ ifadesinde $T_{\mu\nu}$ enerji-momentum tensörü olarak alınır; $c=1$ kullanıldığında $c^{-4}$ açıkça kaldırılır. Farklı tensör/birim tanımları ayrı açıklanır.
- Simetrizasyon $A_{(\mu\nu)}=\tfrac12(A_{\mu\nu}+A_{\nu\mu})$, antisimetrizasyon $A_{[\mu\nu]}=\tfrac12(A_{\mu\nu}-A_{\nu\mu})$.
- Simplektik işaretler: $\omega=\sum_i dq^i\wedge dp_i$, $\iota_{X_H}\omega=dH$, $\{f,g\}=\sum_i(\partial_{q^i}f\,\partial_{p_i}g-\partial_{p_i}f\,\partial_{q^i}g)$. Bunlardan $X_H(f)=\{f,H\}$ elde edilir. Bunlar öneridir; kaynaklar farklı seçim kullanabilir.

## Pilot metin — indis yükseltme ve bir norm

Düz uzayzamanda $x^\mu=(ct,x,y,z)$ koordinatlarını ve $\eta_{\mu\nu}=\operatorname{diag}(-1,1,1,1)$ metriğini seçelim. Burada $\mu,\nu=0,1,2,3$ ve $c$ boşluktaki ışık hızıdır. Bir $V^\mu=(V^0,V^1,V^2,V^3)$ vektörünün alt indisli bileşenleri $V_\mu=\eta_{\mu\nu}V^\nu$ ile tanımlanır. Tekrarlanan $\nu$ indisi üzerinden toplandığı için

$$
V_0=-V^0,\qquad V_1=V^1,\qquad V_2=V^2,\qquad V_3=V^3.
$$

Dolayısıyla

$$
V_\mu V^\mu=-(V^0)^2+(V^1)^2+(V^2)^2+(V^3)^2.
$$

Örneğin $V^\mu=(2,1,0,0)$ için $V_\mu V^\mu=-3$ bulunur. Bu işaret seçimiyle sıfırdan farklı ve normu negatif olan vektör **zaman benzeri** (timelike) olarak adlandırılır. Normun işareti seçilen imza ile ifade edilir; farklı imza kullanan bir kaynakla karşılaştırırken karşılık gelen değişiklik belirtilmelidir.

## Kontrol kaydı

- **Matematik — pilot:** Diyagonal metrikle indis indirme dört bileşen için ayrı açıldı; $-4+1=-3$ aritmetiği ve zaman benzeri işareti, açıklanan $(-,+,+,+)$ konvansiyonu altında kontrol edildi. Bu kontrol yalnızca yukarıdaki örneği kapsar.
- **Matematik — eğrilik konvansiyonu:** Carroll, 3.71 ve 3.90'da geometrik eğrilik ve Ricci daraltması ile karşılaştırıldı. Torsiyonlu bir bağlantıda bileşenlerle komütatörün ilişkisi ayrıca türetilecek; bu pilotta bu konuda tamamlanmış kontrol iddia edilmiyor.
- **Kaynak — NIST:** 2022 CODATA tablosunda $\ell_\mathrm P=\sqrt{\hbar G/c^3}$ ve $1.616\,255(18)\times10^{-35}\,\mathrm m$ doğrulandı. Belirsizlik son basamaklarda parantezle gösterilir; tam metinde birim ve yıl açıkça yazılacak.
- **Kaynak/tarih — pilot:** Pilot tarihsel iddia içermiyor. Carroll referansı tam ders metnindeki indis, tensör ve eğrilik açıklamaları için başlangıç kaynağıdır; sayfa-bazlı tüm kaynak eşleştirmeleri henüz yapılmadı.
- **Açık:** Taslak kapsam, önerilen işaretler ve ilk tam dosya sırası kullanıcıyla değerlendirilecek. Hodge işareti, birim dönüşümleri, tüm kaynaklar ve tam metin henüz doğrulanmadı. Otomatik kontroller bilimsel doğrulamayı yerine getirmez.

## Kaynaklar

1. Sean M. Carroll, *Lecture Notes on General Relativity*, 1997, arXiv:gr-qc/9712019, özellikle §1–3 ve (3.71), (3.90). https://arxiv.org/abs/gr-qc/9712019
2. P. J. Mohr ve diğerleri, *CODATA recommended values of the fundamental physical constants: 2022*, Reviews of Modern Physics **97**, 025002 (2025), tablo XXXIII. https://physics.nist.gov/cuu/pdf/RevModPhys.97.025002.pdf
