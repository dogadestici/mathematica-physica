# J.05–K.02 kaynak ve doğrulama notları

Araştırma tarihi: 7 Aralık 2026. Aşağıdaki kaynaklar ders metni değil, ders hazırlığı için seçilmiş birincil yayınlardır; araştırma sonuçları ilgili modellerin ve ölçümlerin sınırları içinde aktarılmalıdır.

## J.05 — Kuazinormal modlar

- Tarih: [Vishveshwara (1970), Schwarzschild kara deliğinden kütleçekimsel saçılma](https://www.nature.com/articles/227936a0) ve [Press (1971), titreşen kara delikten dalga dizileri](https://ui.adsabs.harvard.edu/abs/1971ApJ...170L.105P/abstract); modların gelişimini incelemek için [Leaver (1985), Kerr modlarının analitik gösterimi](https://doi.org/10.1098/rspa.1985.0119). Bunlar sıradan kapalı sistemin özfrekanslarıyla aynı sınır-değer problemi değildir.
- İşaret: zaman bağımlılığı $e^{-i\omega t}$ ve $\omega=\omega_R+i\omega_I$ ise sönüm $\omega_I<0$, sönüm süresi $\tau=-1/\omega_I$ gerektirir. Schwarzschild dış bölgesinde $r_*\to-\infty$ ufukta içeri giden $e^{-i\omega(t+r_*)}$; $r_*\to+\infty$ uzakta dışarı giden $e^{-i\omega(t-r_*)}$ seçilir. Kerr ufkunda radyal üs $\omega-m\Omega_H$ içerir. Bu sınır koşulları uzaysal büyümeye yol açabileceğinden normalleştirilebilir normal mod varsayılmamalıdır.
- 2025 gözlemi: [LVK, GW250114 kara delik spektroskopisi](https://arxiv.org/abs/2509.08099), birleşme sonrası verilerde en az iki mod gerektiğini ve daha hızlı sönen bileşenin yaklaşık bir çevrim boyunca istatistiksel anlamlı kaldığını bildirir. Bu, tüm modların bağımsız ve hatasız ölçüldüğü veya Kerr geometrisinin kesin olarak kanıtlandığı anlamına gelmez; önbaskı sürümü ve kullanılan dalga biçimi varsayımları belirtilmelidir.

## J.06 — Kararlılık ve süperradyans

- [Regge–Wheeler (1957)](https://journals.aps.org/pr/abstract/10.1103/PhysRev.108.1063) Schwarzschild pertürbasyonlarına tarihsel giriş sağlar; tek bir parite, mod veya özel sınır koşulundaki sonuç genel doğrusal olmayan kararlılık teoremi olarak sunulmamalıdır.
- Kerr saçılmasında nötr bozonik mod için, $e^{-i\omega t+im\phi}$ ve $\omega>0$ konvansiyonunda yükseltme koşulu $0<\omega<m\Omega_H$'tır. Bu tek başına kararsızlık değildir: tekrar besleme/hapsetme ile kazancın kayıpları yenmesi gerekir. Eşik $\omega=m\Omega_H$'ta ufuk akısı sıfırdır; alan türü ve enerji akısı tanımı açık olmalıdır.
- [Dolan ve diğerleri, 2024](https://doi.org/10.1103/PhysRevD.109.124037), yüklü düzenli kara delik modelinde yüklü skaler alanın süperradyan kararsızlığını inceler. Bu kuramsal sonuç astrofiziksel Kerr kara deliğinde doğrudan gözlem değildir. [Hod (2025)](https://link.springer.com/article/10.1007/JHEP02%282025%29197), belirli yüklü geometriler için büyük-kütle/eikonal rejimde yeter koşul türetir; genelliği o varsayımlarla sınırlıdır.

## J.07 — Kütleçekim dalgaları

- [LIGO/Virgo, GW150914 keşif makalesi (2016)](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.116.061102): olay 14 Eylül 2015'te iki LIGO dedektöründe görüldü; makale 2016'da yayımlandı. [Kaynak parametreleri analizi](https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.116.241102) dedektör yanıtını $h=F_+h_++F_\times h_\times$ olarak verir.
- $(-,+,+,+)$ imzasında $\Box=-c^{-2}\partial_t^2+\nabla^2$; Lorenz ayarında $\Box\bar h_{\mu\nu}=-16\pi G T_{\mu\nu}/c^4$. Vakumda düzlem dalganın TT gösterimi iki bağımsız kutuplanma içerir. TT ayarı ve uzak-bölge varsayımları açıklanmalı; koordinat değişimi fiziksel eğrilikle karıştırılmamalıdır. Kuadrupol formülünde izsiz kütle kuadrupolü ve türevlerin hangi zamana göre alındığı belirtilmelidir.
- 2026 araştırması: [GW250114 birleşme sonrası ufuk izleri, Nature (24 Haziran 2026)](https://www.nature.com/articles/s41586-026-10696-0), seçilen modelde «doğrudan dalga» için gözlemsel kanıt bildirir; bir model-bağımlı çıkarımı ufkun doğrudan fotoğrafı ya da tartışmasız kanıtı diye sunmayın.

## K.01 — Kuantum mekaniğinin matematiksel temelleri

- [Schrödinger (1926), Quantisierung als Eigenwertproblem I](https://doi.org/10.1002/andp.19263840404), tarihsel özdeğer problemi kaynağıdır. $L^2$ uzayında durumların ışınlar, gözlenebilirlerin ise uygun tanım alanlarına sahip öz-eşlenik operatörler olduğu açıkça belirtilmeli; simetrik olmak öz-eşlenik olmayı kendiliğinden garanti etmez. Sürekli spektrumda $|x\rangle$ sıradan normalize Hilbert vektörü değildir.
- $[x,p]=i\hbar$ için ortak uygun tanım alanında $\Delta x\Delta p\ge\hbar/2$; $\Delta$ ölçüm sonucu dağılımının standart sapmasıdır, genel olarak aygıt hatası değildir. Normalize durumda Born olasılıkları toplamı birdir; karma durumda $\rho\ge0$, $\operatorname{tr}\rho=1$.
- [2025 Bell-yerelsizlik kuramsal çalışması](https://www.nature.com/articles/s41467-025-59247-7), farklı gizli değişken varsayımlarını ayrı ayrı inceleyen bir öneridir; belirli varsayımların reddi tüm gerçekçilik veya tüm nedensellik kavramlarının deneysel çürütülmesi diye aktarılmamalıdır.

## K.02 — Relativistik alan denklemleri

- [Dirac (1928), The Quantum Theory of the Electron](https://doi.org/10.1098/rspa.1928.0023), elektron için birinci mertebe relativistik dalga denkleminin tarihsel kaynağıdır. Klein–Gordon ve Dirac denklemlerinin tarihleri ile sonraki antiparçacık yorumunu birbirinden ayırın.
- $(-,+,+,+)$ imzası ve $\{\gamma^\mu,\gamma^\nu\}=2\eta^{\mu\nu}$ seçilirse $\hbar=c=1$ birimlerinde Klein–Gordon denklemi $(\Box-m^2)\phi=0$; uygun Dirac denklemi $(i\gamma^\mu\partial_\mu-m)\psi=0$ biçimindedir. İkinci denklem çarpanlarına ayrıldığında $(\Box+m^2)\psi=0$ çıkar; bu nedenle bu iki formül aynı imza/Clifford seçimiyle **uyuşmaz**. Tutarlı seçim olarak $\{\gamma^\mu,\gamma^\nu\}=-2\eta^{\mu\nu}$ ile $(i\gamma^\mu\partial_\mu-m)\psi=0$ kullanılabilir ve $(\Box-m^2)\psi=0$ elde edilir. Alternatif olarak imzayı $(+,-,-,-)$ seçip standart Clifford ilişkisini kullanın. Çarpımın açık hesabını ders içinde gösterin.
- Klein–Gordon korunmuş akımının zaman bileşeni genel olarak pozitif değildir; tek parçacık olasılık yoğunluğu diye sunulamaz. Eğri uzayzamanda spinörler için tetrad ve spin bağlantısı gerekir; $\partial_\mu$ basitçe skaler kovaryant türevle değiştirilemez.
- [2026 kuramsal hesap: eğri uzayzamanda fermiyon çift üretimi](https://doi.org/10.1103/gb8d-kqc5), iki boyutlu bir modelde alan-kuantizasyonu ve seçilen mod ayrışımıyla vakum uyarılmasını inceler. Bu bir deneysel tespit veya her eğri metrikte parçacık üretimi iddiası değildir.
