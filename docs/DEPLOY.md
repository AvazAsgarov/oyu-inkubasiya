# Saytı yayımlamaq

Sayt Vercel-də https://oyu-inkubasiya.vercel.app ünvanındadır. Yayımlamaq üçün Vercel-dəki layihəyə giriş lazımdır. GitHub-a giriş kifayət etmir. Mühit dəyişəni və ya gizli açar lazım deyil.

Yığılma ayarları [vercel.json](../vercel.json) faylındadır və Vercel-in saytındakı köhnə ayarları əvəz edir.

## Yeni dizaynı ilk dəfə yayımlamaq

Vercel indi əl ilə yazılmış köhnə saytı göstərir.

1. `redesign` branch-ini pull request ilə `main` branch-inə birləşdirin.
2. Vercel layihəsinə girişi olan şəxs aşağıdakı iki yoldan birini seçir: [kompüterdən yayımlamaq](#kompüterdən-yayımlamaq) və ya [GitHub-ı qoşmaq](#github-ı-vercel-ə-qoşmaq). İkincisi daha rahatdır: sonra heç kim əmr işlətmir.
3. Vercel-də **Settings**, **Build and Deployment**, **Node.js Version** 24.x olsun.
4. [Yoxlayın](#yayımlayandan-sonra-yoxlamaq). Xarabdırsa, [geri qaytarın](#geri-qaytarmaq).

## Kompüterdən yayımlamaq

İlk dəfə bu kompüterdə:

```bash
git clone https://github.com/AvazAsgarov/oyu-inkubasiya.git
cd oyu-inkubasiya
npx vercel login
npx vercel link
```

`link` hansı layihəyə qoşulmağı soruşur. `oyu-inkubasiya.vercel.app` ünvanı olan **mövcud** layihəni seçin. Yeni layihə yaratsanız, sayt başqa ünvanda açılar, köhnə ünvan dəyişməz. Layihə siyahıda yoxdursa, hesabınızın ona girişi yoxdur, sahibindən istəyin.

Hər yayımlamada:

```bash
git switch main
git pull
git status
npm ci
npm run typecheck
npm run build
npm run check:site
npx vercel --prod
```

`git status` "nothing to commit, working tree clean" yazmalıdır. Vercel GitHub-dakı kodu yox, kompüterinizdəki qovluğu göndərir, yarımçıq dəyişiklik də sayta düşə bilər.

Canlı sayta toxunmadan baxmaq üçün `npx vercel` işlədin. O, ayrıca sınaq linki verir.

## GitHub-ı Vercel-ə qoşmaq

Qoşandan sonra `main` branch-inə düşən hər dəyişiklik özü yayımlanır, hər pull request üçün sınaq linki yaranır. Brauzerdə işləyənlər öz dəyişikliyini birləşmədən əvvəl bu linkdə görür.

1. Vercel-də layihəni açın, **Settings**, sonra **Git** seçin.
2. **Connected Git Repository** hissəsində köhnə repozitoriya varsa, **Disconnect** basın.
3. GitHub-ı seçin və `AvazAsgarov/oyu-inkubasiya` repozitoriyasını qoşun. Siyahıda görünmürsə, Vercel-in GitHub tətbiqinə bu repozitoriya üçün icazə verilməlidir. İcazəni repozitoriyanın sahibi verir.
4. **Settings**, **Environments**, **Production** hissəsində branch-in `main` olduğunu yoxlayın.
5. Kiçik bir dəyişikliyi `main` branch-inə birləşdirin və **Deployments** siyahısında göründüyünə baxın. Qoşmaq özü köhnə kodu yenidən yayımlamır.

Bilməli olduqlarınız:

- Fork-dan gələn pull request üçün sınaq linkinə Vercel layihəsinin üzvü icazə verir.
- Repozitoriya gizli (private) edilərsə və Vercel-in Hobby planı işlədilirsə, yalnız Vercel hesabının sahibinin commit-ləri yayımlanır.

Ətraflı: [Vercel və Git](https://vercel.com/docs/git).

## Yayımlayandan sonra yoxlamaq

Səhifələri gizli pəncərədə açın:

- [ ] [Ana səhifə](https://oyu-inkubasiya.vercel.app) və [ingiliscəsi](https://oyu-inkubasiya.vercel.app/en) açılır, etdiyiniz dəyişiklik görünür.
- [ ] İdeya yazanda lampa yanır, "Kopyalayın və yazın" Instagram yazışmasını açır.
- [ ] [Nəticələr](https://oyu-inkubasiya.vercel.app/nailiyyetler), [startaplar](https://oyu-inkubasiya.vercel.app/startaplar), [tələbələr](https://oyu-inkubasiya.vercel.app/telebeler) və [bloq](https://oyu-inkubasiya.vercel.app/bloq) açılır, şəkillər görünür.
- [ ] Bloqda axtarış və bölmələr işləyir.
- [ ] Dil düyməsi eyni səhifənin o biri dilini açır.
- [ ] Köhnə link işləyir: https://oyu-inkubasiya.vercel.app/#p-DhSrCnHIoXw paylaşımın səhifəsini açır.
- [ ] [Olmayan ünvan](https://oyu-inkubasiya.vercel.app/yoxdur) 404 səhifəsini göstərir.
- [ ] Telefonda menyu işləyir, səhifə yana sürüşmür.
- [ ] Brauzerin konsolunda xəta yoxdur. "Lampanın içinə baxan adam" yazısı normaldır.
- [ ] Linki mesajda göndərəndə şəkil və başlıq görünür.

## Geri qaytarmaq

Yeni versiya xarabdırsa, əvvəl köhnəni qaytarın, səbəbi sonra axtarın.

1. Vercel-də layihənin əsas səhifəsində **Production Deployment** hissəsində **Instant Rollback** basın.
2. Əvvəlki versiyanı seçin, **Continue**, sonra **Confirm Rollback** basın.

Terminaldan da olar, ünvanı **Deployments** siyahısından götürün:

```bash
npx vercel rollback <deployment-url>
```

Hobby planında yalnız bir əvvəlki versiyaya qayıtmaq olur.

Sonra xətanı kodda düzəldin və ya dəyişikliyi pull request ilə geri götürün (GitHub-da birləşmiş pull request-də **Revert** düyməsi).

**Vacib:** geri qaytarandan sonra Vercel yeni versiyaları əsas ünvana özü çıxarmır. Düzəliş hazır olanda layihənin əsas səhifəsində **Manage** basın, yeni versiyanı seçin və **Confirm** ilə təsdiqləyin. Terminalda:

```bash
npx vercel promote <deployment-url>
```

Ətraflı: [Vercel, Instant Rollback](https://vercel.com/docs/instant-rollback).

## Ünvan dəyişərsə

Saytın öz domeni olarsa, `oyu-inkubasiya.vercel.app` yazısını repozitoriyada axtarın. O, `astro.config.mjs`, `scripts/check.mjs`, `src/data/site.json` və bu sənədlərdə var. Köhnə ünvanı Vercel-də yenisinə yönləndirin ki, paylaşılmış linklər işləsin.
