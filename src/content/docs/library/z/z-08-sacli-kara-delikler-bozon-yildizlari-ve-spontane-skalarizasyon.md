---
title: "Saçlı kara delikler, bozon yıldızları ve spontane skalarizasyon"
description: "Saçlı kara delikler, bozon yıldızları ve spontane skalarizasyon"
contentType: topic
status: ready
topicId: "Z.08"
groupCode: "Z"
prerequisites: []
prerequisiteReview: foundational
relatedTopics: []
scope: |
  Saçlı kara delikler, bozon yıldızları ve spontane skalarizasyon konusunun temel kavramları, tarihsel gelişimi ve ilgili uygulamaları.
outline: ["Tarihsel bağlam", "Tanımlar", "Türetim ve örnekler", "Kaynaklar"]
---

<div data-reading-tools data-record-id="Z.08" data-record-type="topic"></div>

## Kılsızlık hikâyesinin başka bir devamı

Bir önceki teklik bölümünde, belirli varsayımlar altında durağan kara deliğin dış geometrisinin az sayıda parametreyle belirlendiğini gördük. Peki dışarıda yeni bir madde alanına izin verirsek ne olur? Bu kez aynı teoremin varsayımlarını değiştirmiş oluruz. Kara deliğin çevresinde sıfır olmayan ve çözümün bağımsız özellikleriyle ilgili bir alan kalabilir. Bu tür yapılara, bağlama göre, **saçlı kara delik** denir.

“Saç” sözcüğünün tek ve her makalede aynı kullanılan teknik tanımı yoktur. Bazen kütle, açısal momentum ve ölçülebilir yüklerle bütünüyle belirlenmeyen ek alan verisi kastedilir. Bir çözümün saçlı olması, vakum Kerr teklik teoremini çürüttüğü anlamına gelmez; çünkü madde içeriği veya başka varsayımlar değişmiş olabilir [1].

## Önce ufuksuz bir akrabayı tanıyalım: bozon yıldızı

Bozon yıldızı, uygun bir modelde kütleçekimi ile skaler alanın oluşturduğu kompakt, ufuksuz bir çözümdür. Adındaki “yıldız” sıradan bir gaz küresi olduğu anlamına gelmez. Basit bir modelde $\Phi$ kompleks skaler alanı için

$$
\Phi(t,r)=\phi(r)e^{-i\omega t}
$$

ansatzı alınır. $\phi(r)$ radyal profil, $\omega$ ise alanın faz frekansıdır. Alan zamana bağlı görünse de uygun kompleks skaler kuramda enerji-momentum tensörü $\Phi$ ile eşleniğinin çarpımlarından oluştuğundan zaman bağımsız olabilir. Örneğin $|\partial_t\Phi|^2=\omega^2\phi(r)^2$ zaman içermez. Bu açıklama belli ansatz ve kuram içindir; her zamana bağlı alanın metriği durağan yaptığı söylenemez.

Ufkun yokluğu, merkezin düzenliliği ve sonsuzdaki düşüş sınır koşullarını belirlemek çözümün parçasıdır. Bazı dallar kararlı, bazıları kararsız olabilir; yalnızca bir çözüm bulmak onun astrofiziksel olarak oluşacağını kanıtlamaz [2].

## Skalarizasyon nasıl başlar?

Şimdi eğrilikle bağlaşan gerçek bir $\varphi$ skaler alanı düşünelim. Şematik bir eylemde

$$
S=\frac{1}{16\pi}\int d^4x\sqrt{-g}\left[R-\frac12(\nabla\varphi)^2+f(\varphi)\mathcal G\right]
$$

olsun; $\mathcal G=R_{abcd}R^{abcd}-4R_{ab}R^{ab}+R^2$ Gauss–Bonnet değişmezidir. Katsayılar farklı kaynaklarda yeniden tanımlanabilir. Bu seçimle skaler alan denklemi $\Box\varphi+f'(\varphi)\mathcal G=0$'dır. Sabit $\varphi=0$ çözümünün varlığı için örneğin $f'(0)=0$ gerekir.

Küçük $\delta\varphi$ pertürbasyonu için $f'(\varphi)\simeq f''(0)\delta\varphi$ yazılır ve

$$
\left(\Box-\mu_{\rm eff}^2\right)\delta\varphi=0,\qquad \mu_{\rm eff}^2=-f''(0)\mathcal G.
$$

Uygun bölgelerde etkin kütle karesinin negatif olması büyüyen kip olasılığına işaret eder. Bu yerel işaret tek başına küresel kararsızlığın ispatı değildir: potansiyel, sınır koşulları ve tüm özdeğer problemi incelenmelidir. 2018'de skaler–Gauss–Bonnet modellerinde kara delikler ve kompakt yıldızlar için bu mekanizma somut olarak gösterildi [3]. Doğrusal büyümeyi takip eden doğrusal olmayan evrimin hangi son duruma ulaştığı ayrıca hesaplanır.

## İki örneği karıştırmayalım

Bozon yıldızında merkez düzenli ve olay ufku yoktur. Saçlı kara delikte olay ufku ve dışında alan bulunabilir. Farklı çözümlerde alanın türü, bağlaşımı, dönmesi ve kararlılığı değişir; bir model için bulunan özellikleri bütün skaler alan kuramlarına taşıyamayız.

## Kaynakça

1. P. T. Chruściel, J. Lopes Costa ve M. Heusler, [“Stationary Black Holes: Uniqueness and Beyond”](https://doi.org/10.12942/lrr-2012-7), *Living Reviews in Relativity* (2012).
2. S. L. Liebling ve C. Palenzuela, [“Dynamical Boson Stars”](https://doi.org/10.12942/lrr-2012-6), *Living Reviews in Relativity* (2012).
3. D. D. Doneva ve S. S. Yazadjiev, [“New Gauss-Bonnet Black Holes with Curvature-Induced Scalarization”](https://doi.org/10.1103/PhysRevLett.120.131103), *Physical Review Letters* (2018); H. O. Silva ve çalışma arkadaşları, [“Spontaneous Scalarization of Black Holes and Compact Stars”](https://doi.org/10.1103/PhysRevLett.120.131104) (2018).

<a href="/downloads/topic/z-08.md" download="topic-z-08.md">Markdown olarak indir (.md)</a>
