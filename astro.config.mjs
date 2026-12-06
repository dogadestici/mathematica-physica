import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';

const isGitHubPagesBuild = process.env.MP_GITHUB_PAGES === '1';

export default defineConfig({
	...(isGitHubPagesBuild ? {
		site: 'https://dogadestici.github.io',
		base: '/mathematica-physica',
	} : {}),
	markdown: {
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [[rehypeKatex, { strict: 'warn' }]],
		}),
	},
	integrations: [
		starlight({
			title: 'Mathematica Physica',
			description: 'Matematiksel fizik için akademik çalışma kütüphanesi.',
			sidebar: [
				{ label: 'Kütüphane', link: '/library/' },
				...[
					['Bilim tarihi ve başlangıç', '0'], ['Analitik ve geometrik mekanik', 'a'],
					['İntegrallenebilirlik ve süperintegrallenebilirlik', 'b'], ['Diferansiyel geometri ve topoloji', 'c'],
					['Genel görelilik ve klasik alan teorisi', 'd'], ['Kara delikler ve kesin uzayzamanlar', 'e'],
					['Geometrik simetriler ve ayrılabilirlik', 'f'], ['Madde, kozmoloji ve solucan delikleri', 'g'],
					['Alternatif ve yüksek eğrilikli kütleçekim', 'h'], ['Korunum yasaları ve kütleçekim yükleri', 'i'],
					['Pertürbasyonlar, kararlılık ve dalgalar', 'j'], ['Kuantum teorileri ve modern matematiksel fizik', 'k'],
					['Araştırma yöntemleri ve akademik kültür', 'l'],
				].map(([label, directory]) => ({ label, items: [{ autogenerate: { directory: `library/${directory}` } }], collapsed: true })),
				{ label: 'Araştırma laboratuvarları', items: [{ autogenerate: { directory: 'labs/r' } }], collapsed: true },
				{ label: 'Kataloglar', items: [{ autogenerate: { directory: 'catalogs' } }], collapsed: true },
				{ label: 'Kaynaklar ve araştırma', link: '/research/' },
				{ label: 'Kişisel çalışma alanı', link: '/workspace/' },
			],
			components: {
				Header: './src/components/Header.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
			},
			defaultLocale: 'root',
			locales: {
				root: { label: 'Türkçe', lang: 'tr' },
				en: { label: 'English' },
			},
			customCss: ['./src/styles/math.css', './src/styles/site.css'],
		}),
		mdx(),
	],
});
