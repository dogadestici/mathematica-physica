# Mathematica Physica

Astro ve Starlight tabanlı yerel akademik kütüphane altyapısı. Proje kapsamı, akademik standartlar ve yol haritası için [PROJECT.md](./PROJECT.md) dosyasını okuyun.

## Gereksinimler

- Node.js 22.23.4 veya üzeri
- pnpm 11

## Başlatma

```sh
pnpm install
pnpm check
pnpm dev
```

Yerel geliştirme sunucusu `http://localhost:4321` adresinde açılır.
Not: Pagefind arama denemelerini geliştirme sunucusunda değil, aşağıdaki derlenmiş önizlemede yapın; Starlight geliştirme modunda aramayı kapatır.

## Derleme ve önizleme

```sh
pnpm check
pnpm build
pnpm preview
```

Derlenmiş önizlemede arama, kaynak, kronoloji ve indirme davranışını inceleyin. Konu sayfalarında Markdown indirme bağlantısı; araştırma dizinleri ana sayfadaki “Kaynaklar, tarihçe ve kavram bağlantıları” bağlantısında yer alır. Kişisel ilerleme, notlar ve yer imleri `/workspace/` (English: `/en/workspace/`) sayfasında bulunur; bunlar bu tarayıcıda saklanır. Başka cihaza geçmek için bu sayfadan JSON yedeği indirip içe aktarın.

## İnternet yayını ve çevrimdışı okuma

GitHub Pages için kaynak repository'si private tutulur, site public yayınlanır. `pnpm build:github-pages` GitHub Pages alt yolu `/mathematica-physica/` ile derler ve ham Markdown indirmelerini çıktıya almaz. GitHub Actions, repository'den Pages'e otomatik yayın yapar. GitHub ayarlarında Pages kaynağını **GitHub Actions** olarak seçin. Site adresi `https://dogadestici.github.io/mathematica-physica/` olur. Ayrıntılar için [GitHub Pages yönergesine](docs/github-pages.md) bakın.

## Proje kayıtları

- [Durum](./STATUS.md)
- [Kararlar](./DECISIONS.md)
- [Değişiklik günlüğü](./CHANGELOG.md)
