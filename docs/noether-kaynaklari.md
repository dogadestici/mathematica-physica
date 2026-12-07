# Noether teoremi: kaynak ve kontrol notları

- Emmy Noether, “Invariant Variation Problems” (1918), M. A. Tavel'in İngilizce çevirisi (1971), [arXiv:physics/0503066](https://arxiv.org/abs/physics/0503066). ArXiv'e yüklenme 2005, son sürüm 2018; özgün makale tarihiyle karıştırılmamalı. Birinci teorem sürekli sonlu parametreli varyasyon simetrilerini korunum ilişkileriyle, ikinci teorem keyfî fonksiyonlara bağlı simetrileri diferansiyel özdeşliklerle ilişkilendirir; ikisi ayrılmalı.
- University of Maryland, [Noether ders notu](https://physics.umd.edu/courses/Phys601/agashe/F17/notes/noether.pdf), sabit zamanlı değişimler için Lagrange fonksiyonunun bir toplam zaman türevi kadar değişmesine izin verir ve koordinat, dönme ve zaman ötelemelerine örnek verir. Korumayı hareket denklemleri üzerinde gösterir; enerji için açık zaman bağımlılığının yokluğu gereklidir.
- MIT OpenCourseWare, [*Advanced Classical Mechanics*](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/d9bac33f6c60b304dc0398e99b327102_MIT8_09F14_full.pdf), §1.3–1.4: çevrimsel koordinatlar ve korunmuş kanonik momentum, zamansal simetri ve Hamilton enerjisi.
- MIT OpenCourseWare, [Noether teoremi ve alan kuramı](https://ocw.mit.edu/courses/8-251-string-theory-for-undergraduates-spring-2007/8bcc5630863d39204a0dcc8e3c6a1eba_8251test2review.pdf), sayfa 1: toplam türevli simetri, çözüm üzerinde süreklilik denklemi ve toplam yük için sınır akısı koşulları. Yerel süreklilik denklemi tek başına keyfî sınır akısına rağmen küresel yük korunduğunu söylemez.

## İşaret ve türetim denetimi

Sabit zaman dönüşümü qᶦ→qᶦ+εηᶦ, δL=ε dB/dt ise pᵢ=∂L/∂q̇ᶦ ve hareket denklemleri boyunca d(pᵢηᶦ−B)/dt=0. B=0 şartı gerekli değildir. Örnek L=m q̇²/2, η=t için δL=m q̇=d(mq)/dt; korunum pt−mq, işareti ters alındığında mq−pt'dir (Galilei boost). Bu zamana bağlı simetriye rağmen yük korunur.

Zaman da dönüşürse t′=t+ετ, q′(t′)=q(t)+εξ; birinci mertebede δL+L τ̇=Ḃ şartı altında yük Q=pᵢξᶦ−Hτ−B'dir. δL burada yeni zamandaki toplam değişim, hız değişimi δq̇ᶦ=ξ̇ᶦ−q̇ᶦτ̇ ile hesaplanır. Alternatif sabit zaman varyasyonu ηᶦ=ξᶦ−q̇ᶦτ kullanıldığında eşdeğer yük Q=pᵢηᶦ+Lτ−B olur. τ=1, ξ=0, B=0 için Q=−H; ters işaretle enerji. İşaret seçimi yükün genel olarak sıfır olmayan sabitle çarpılmasını değiştirmez.
