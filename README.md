# OYU Startap və İnkubasiya Mərkəzi

[![CI](https://github.com/AvazAsgarov/oyu-inkubasiya/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/AvazAsgarov/oyu-inkubasiya/actions/workflows/ci.yml)

Odlar Yurdu Universitetinin Startap və İnkubasiya Mərkəzinin saytı: tələbələrin nəticələri, proqramlar, startaplar və bloq, azərbaycanca və ingiliscə.

**Sayt: https://oyu-inkubasiya.vercel.app**

*In English: the website of the Startup and Incubation Center at Odlar Yurdu University in Baku. It is a static Astro site in Azerbaijani and English, and all content is in JSON files. Documents for people are in Azerbaijani, documents about the code are in English: start with [AGENTS.md](AGENTS.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).*

![Ana səhifənin başı: mavi fonda ideya yazmaq üçün boş sətir, lampa və hakaton qaliblərinin şəkli](docs/images/home.webp)

| Nəticələr | Telefonda |
| --- | --- |
| <img src="docs/images/results.webp" alt="Tələbələrin nəticələri: hər sətirdə yer, yarış, komanda və tarix" width="620"> | <img src="docs/images/phone.webp" alt="Ana səhifənin telefonda görünüşü" width="180"> |

## Saytda nə var

- **Növbəti sətir sizindir.** Sayt tələbələrin nəticələr dəftəridir və onun bir sətri boşdur. Ziyarətçi ora ideyasını yazır, mərkəzin loqosundakı lampa yanır. İdeya heç yerə göndərilmir.
- **Yalnız real nəticələr.** Hər nəticənin tarixi, adları və varsa, bloqdakı paylaşımı göstərilir.
- **İki dil.** Hər yazı bir yerdə, iki dildə saxlanır. Birinin tərcüməsi unudulsa, yoxlama xəbər verir.
- **Bloq.** Instagram paylaşımlarının hər birinin öz səhifəsi var, axtarış və bölmələr işləyir.
- **Yüngül sayt.** Səhifələr hazır HTML-dir. Verilənlər bazası, API, izləmə və mühit dəyişəni yoxdur.
- **Hərəkəti azaltmaq.** Cihazda bu seçim açıqdırsa, animasiyalar dayanır, məzmun tam qalır.

Bir də səhifədə klaviaturada `işıq` yazın.

## Kompüterdə işə salmaq

Yalnız məzmun dəyişmək üçün bu lazım deyil: hər şeyi [GitHub saytında](docs/CONTENT.md#heç-nə-quraşdırmadan-github-saytında) etmək olar.

[Node.js](https://nodejs.org) 24 lazımdır (ən azı 22.23.4).

```bash
git clone https://github.com/AvazAsgarov/oyu-inkubasiya.git
cd oyu-inkubasiya
npm install
npm run dev
```

Sonra brauzerdə http://localhost:4321 ünvanını açın.

## Nəyi harada dəyişmək olar

Şəkillər `src/assets/` qovluğundadır, addımlar isə [docs/CONTENT.md](docs/CONTENT.md) sənədində.

| Nə | Harada |
| --- | --- |
| Nəticələr | `src/data/results.json` |
| Tələbələr | `src/data/students.json` |
| Bloqdakı paylaşımlar | `src/data/posts.json` |
| Startaplar | `src/data/startups.json` |
| Oyun studiyaları və oyunlar | `src/data/studios.json` |
| Tərəfdaşlar və onlar üçün e-poçt | `src/data/partners.json` |
| Keçdiyimiz yol və növbəti böyük tədbir | `src/data/milestones.json` |
| Proqramlar | `src/data/programs.json` |
| Qoşulma addımları | `src/data/steps.json` |
| Menyu, başlıq, əlaqə, sonluq və başqa yazılar | `src/data/site.json` |
| Rənglər və ümumi üslub | `src/styles/global.css` |
| Ana səhifədə bölmələrin sırası | `src/views/Home.astro` |

## Sənədlər

| Sənəd | Nə üçün |
| --- | --- |
| [docs/HANDOVER.md](docs/HANDOVER.md) | Layihəyə yeni qoşulanlar: vəziyyət, qərarlar, təsdiqlənməli faktlar |
| [docs/CONTENT.md](docs/CONTENT.md) | Nəticə, tələbə, paylaşım və başqa məzmunu əlavə etmək, hazır nümunələr |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Birlikdə işləmək: sahələr, issue, pull request, konflikt, buraxılış |
| [docs/DEPLOY.md](docs/DEPLOY.md) | Saytı yayımlamaq və geri qaytarmaq |
| [docs/DESIGN.md](docs/DESIGN.md) | Dizayn qaydaları (ingiliscə) |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Kodun quruluşu (ingiliscə) |
| [AGENTS.md](AGENTS.md) | AI alətləri üçün qaydalar (ingiliscə). [CLAUDE.md](CLAUDE.md) də bu fayla baxır |
| [CHANGELOG.md](CHANGELOG.md) | Versiyalarda nə dəyişib |
| [.github/SECURITY.md](.github/SECURITY.md) | Təhlükəsizlik problemini bildirmək |

Kod yazmırsınız, amma saytda səhv görmüsünüz və ya xəbəriniz var? [Issue açın](https://github.com/AvazAsgarov/oyu-inkubasiya/issues/new/choose).

## Yayımlamaq

Sayt Vercel-dədir. Vercel layihəsinə girişi olan şəxs `main` branch-indən yayımlayır:

```bash
npx vercel --prod
```

İlk dəfədirsə, əvvəl [docs/DEPLOY.md](docs/DEPLOY.md) sənədini oxuyun.

## Müəlliflər və hüquqlar

- Kod: [1brah1m0f](https://github.com/1brah1m0f) ilk versiyanı, [AvazAsgarov](https://github.com/AvazAsgarov) yeni dizaynı yazıb.
- Şrift: Hanken Grotesk, SIL Open Font License 1.1.
- Şəkillər, loqolar və Instagram mətnləri öz sahiblərinə məxsusdur.

Layihənin lisenziyası hələ yoxdur. Kodu, şəkli və ya mətni başqa yerdə istifadə etmək üçün sahibindən icazə alın.
