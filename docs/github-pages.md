# GitHub Pages yayını

Kullanıcının tercihi: kaynak repository private, web sitesi public. `dogadestici.github.io`, `portfolio` ve `study-guardian` depoları değiştirilmez.

## Gizlilik sınırı

- GitHub'daki `mathematica-physica` repository'si private olur ve kaynak dosyalarını içerir.
- GitHub Pages, private repository'den build alır ve website'yi herkese açık sunar. Bunun için hesap planının private repository Pages yayınını desteklemesi gerekir.
- Plan bu özelliği sunmuyorsa repository public'e çevrilmez; başka yayın yolu seçilmeden durulur.
- `PROJECT.md`, proje durumu, kişisel notlar, tarayıcıdaki çalışma verileri ve ham `.md` indirmeleri Pages çıktısında bulunmaz. Sayfaların HTML/CSS/JS çıktısı ve içerikleri public olur.

## Build ve otomatik yayın

```sh
pnpm build:github-pages
```

Bu komut `/mathematica-physica/` alt yoluna göre build alır, site içi mutlak bağlantıları düzeltir, ham `.md` indirme dosyalarını siler ve `.nojekyll` oluşturur. GitHub Actions workflow'u `main` değişince bu build'i Pages'e yollar.

İlk kurulumda private repository'nin **Settings → Pages → Build and deployment → Source** ayarını **GitHub Actions** yapın. Beklenen URL: `https://dogadestici.github.io/mathematica-physica/`.
