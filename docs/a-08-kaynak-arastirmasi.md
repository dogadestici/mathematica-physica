# Geometrik indirgeme ve momentum map — kaynak notu

## Kullanılan kaynaklar ve dayanakları

- Jerrold E. Marsden ve Alan Weinstein, “Reduction of Symplectic Manifolds with Symmetry,” *Reports on Mathematical Physics* 5(1), 121–130 (1974), [DOI](https://doi.org/10.1016/0034-4877(74)90021-4), [açık makale kopyası](https://www.mathtube.org/sites/default/files/slides/IntroMarsdenSymmetry_2011-07-20_Weinstein.pdf). Özgün makalenin özeti, simetrili sistemlerden simplektik manifold kurma yöntemini ve dönme simetrili sistemlerle genel görelilik dâhil uygulamaları belirtir.
- Jerrold E. Marsden, *Lectures on Geometric Methods in Mathematical Physics*, CBMS-NSF Regional Conference Series in Applied Mathematics 37, SIAM (1981), [yazarın Caltech arşivindeki PDF](https://www.cds.caltech.edu/~marsden/volume/LGMMP/lgmmp.pdf). “Symmetry and Reduction” dersinde Tanım 3.2 (basılı s. 29) momentum haritasını (dJ_\xi=\iota_{\xi_P}\omega) ile tanımlar; s. 29–30 eşdeğişimlilik, korunum ve kotanjant kaldırma formülünü açıklar. Teorem 3.3 (basılı s. 31), serbest ve proper bölüm altında (\pi_\mu^*\omega_\mu=i_\mu^*\omega) bağıntısını verir. Aynı yerde (\mu=0) ya da abelyen grup için (G_\mu=G), (\mathrm{SO}(3)) ve (\mu\ne0) için (G_\mu\cong S^1) açıklanır.
- Jerrold E. Marsden ve Tudor S. Ratiu, “Reduction of Poisson Manifolds,” *Letters in Mathematical Physics* 11(2), 161–169 (1986), DOI [10.1007/BF00398428](https://doi.org/10.1007/BF00398428), [Caltech yazar arşivi](https://authors.library.caltech.edu/records/11f7n-ry376). Özette Poisson indirgemesinin, simplektik indirgeme teoremlerini ve Lie–Poisson indirgemesini içeren kapsamı belirtilir.
- Reyer Sjamaar ve Eugene Lerman, “Stratified Symplectic Spaces and Reduction,” *Annals of Mathematics* 134(2), 375–422 (1991), DOI [10.2307/2944350](https://doi.org/10.2307/2944350), [açık yazar nüshası](https://people.maths.ox.ac.uk/beem/papers/symplectic_stratified_spaces.pdf). Özet, düzenli değer ve serbest etki altında bölümün simplektik manifold olduğunu; bu varsayımlar kaldırılınca uygun proper momentum haritası için indirgenmiş uzayın simplektik katmanlardan oluştuğunu belirtir.
- James M. Arms, Richard H. Cushman ve Mark J. Gotay, “A Universal Reduction Procedure for Hamiltonian Group Actions,” *The Geometry of Hamiltonian Systems*, MSRI Publications 22, 33–51 (1991), [yazarların açık makale nüshası](https://www.pims.math.ca/~gotay/ACG.pdf). §2'deki Theorem 1 ve (2)–(5) denklemleri Poisson yapısını singular indirgenmiş uzaylara taşır; §3'teki Theorems 2–3 proper grup eylemi koşullarını açıklar.
- Robert I. McLachlan, Klas Modin ve Olivier Verdier, “Symmetry Reduction for Central Force Problems,” *European Journal of Physics* 37(5), 055003 (2016), DOI [10.1088/0143-0807/37/5/055003](https://doi.org/10.1088/0143-0807/37/5/055003), [açık arXiv metni](https://arxiv.org/abs/1512.04631). §3 ve §3.1 merkezî kuvvette (\mathrm{SO}(3)) etkisini, (J=q\times p) açısal momentum haritasını, yörünge uzayını ve yeniden kurmayı ele alır. Metindeki radyal Hamiltonyen, bu invariantların (r=|q|), (p_r=(q\cdot p)/r) ve (\ell^2=|q\times p|^2) cinsinden yazılmasından çıkar.
- Sahand Tokasi ve Peter Pickl, “Symplectic Reduction of Classical Mechanics on Shape Space,” *Foundations of Physics* 52, 106 (2022), DOI [10.1007/s10701-022-00613-6](https://doi.org/10.1007/s10701-022-00613-6), [açık erişimli yayınevi metni](https://link.springer.com/article/10.1007/s10701-022-00613-6). §3 momentum haritası ve indirgeme işlemini; §4 dönme simetrisine göre indirgemeyi; §5 benzerlik grubu ve şekil uzayı uygulamasını ele alır. Bu çalışma yakın dönem uygulama örneği olarak anılır, alanın güncel ve eksiksiz literatür taraması olarak sunulmaz.

## İşaret ve hesap kontrolü

Sayfadaki konvansiyonlar (\theta=\sum_i p_i\,dq^i), (\omega=-d\theta=\sum_i dq^i\wedge dp_i), (\iota_{X_H}\omega=dH) ve soldan (G)-etkisidir. Bu seçimde momentum haritası (dJ_\xi=\iota_{\xi_P}\omega) ve eşdeğişimlilik (J(gz)=\operatorname{Ad}_{g^{-1}}^*J(z)) olur. Marsden'in ders notundaki tanım aynı iç-çarpım sırasını kullanır.

Merkezî kuvvette (\xi_Q(q)=\xi\times q) için

\[
\langle J(q,p),\xi\rangle=p\cdot(\xi\times q)=\xi\cdot(q\times p),
\]

dolayısıyla (J=q\times p). Ayrıca (\dot q=p/m) ve (\dot p=-V'(r)q/r) olduğundan

\[
\frac{d}{dt}(q\times p)=\frac{p}{m}\times p+q\times\left(-V'(r)\frac{q}{r}\right)=0.
\]

Sabit (\ell=|q\times p|\) ve (p_r=q\cdot p/r) için

\[
|p|^2=p_r^2+\frac{\ell^2}{r^2},\qquad
H_\mu=\frac{p_r^2}{2m}+\frac{\ell^2}{2mr^2}+V(r).
\]

Her terim enerji boyutundadır. (\mu\ne0) düzeyinde (G_\mu\cong\mathrm{SO}(2)); sıfır momentum düzeyi ve (q,p)'nin kollinear olduğu noktalar genel olarak serbest bölüm varsayımına girmez. Bu nedenle düzenli Marsden–Weinstein teoremi sıfır düzeyine otomatik uygulanmaz.
