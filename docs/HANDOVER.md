# Layihəni təhvil almaq

Son yeniləmə: 31 dekabr 2026. Vəziyyət dəyişəndə bu səhifəni də yeniləyin.

## Layihə nədir

Odlar Yurdu Universitetinin Startap və İnkubasiya Mərkəzinin saytı. Tələbə burada başqa tələbələrin nəticələrini görür, proqram seçir və ideyası ilə mərkəzə yazır. Tərəfdaş mərkəzin nə etdiyini görür.

Sayt Astro ilə qurulan hazır HTML səhifələrdir. Məzmun `src/data/` qovluğundakı JSON fayllarındadır. Verilənlər bazası və admin paneli yoxdur: hər dəyişiklik pull request ilə edilir və sayt yenidən yayımlanır.

## Bugünkü vəziyyət

- Yeni dizayn (2.0.0) 31 dekabr 2026-da `main` branch-inə birləşib.
- https://oyu-inkubasiya.vercel.app hələ köhnə saytı göstərir. Vercel layihəsinə girişi olan şəxs yeni versiyanı yayımlamalı və ya bu repozitoriyanı Vercel-ə qoşmalıdır: [DEPLOY.md](DEPLOY.md).
- Repozitoriya bütün tarixçəsi ilə `1brah1m0f/oyu-inkubasiya` ünvanından `AvazAsgarov/oyu-inkubasiya` ünvanına köçürülüb. İş yalnız yenisində davam edir.
- CI hər pull request-də tipləri, yığılmanı, linkləri, şəkillərin ölçüsünü və iki dilin dolu olmasını yoxlayır. Görünüşü və faktların doğruluğunu yoxlamır.
- Sahələrin çoxunun sahibi yoxdur: [CONTRIBUTING.md](../CONTRIBUTING.md#sahələr).

## Verilmiş qərarlar

| Qərar | Səbəb və nəticə |
| --- | --- |
| Əl ilə yazılan HTML və Python skriptləri əvəzinə Astro | Əvvəl eyni yazı bir neçə HTML faylında təkrarlanırdı, ingiliscə səhifələri Python skriptləri yaradırdı. İndi hər fakt bir yerdədir, iki dildə saxlanır, səhvi yoxlama tapır. Ziyarətçi yenə hazır HTML alır, Astro onun brauzerinə yüklənmir |
| Python skriptlərini C++ və ya Rust ilə yazmamaq | Skriptlər yalnız sayt yığılanda işləyirdi. Ziyarətçi üçün qazanc 0 millisaniyə olardı. Sürət şəkillərin ölçüsündən və səhifədəki koddan asılıdır, bunları `check:site` yoxlayır |
| Sayt nəticələr dəftəridir, bir sətri boşdur | Mərkəzin ən güclü tərəfi real nəticələrdir. Hər bölmə "növbəti sətir sizindir" fikrinə xidmət edir: [DESIGN.md](DESIGN.md) |
| Yazılan ideya heç yerə göndərilmir | Serverə və şəxsi məlumat saxlamağa ehtiyac yoxdur. Tələbə ideyanı özü Instagram-da göndərir |
| Hər paylaşımın öz səhifəsi var | Paylaşmaq və axtarışda tapmaq olur. Köhnə `/#p-...` linkləri yeni səhifəyə aparır |
| Saytda yalnız təsdiqlənmiş fakt olur | Bir uydurma rəqəm bütün nəticələrə inamı itirər. Şübhəlilər aşağıdakı siyahıdadır |
| Paylaşımı olmayan tərəfdaş "Bizimlə əməkdaşlıq edənlər" siyahısındadır | Nə etdiyi bilinmir, ona görə yalnız adı və loqosu göstərilir |

Dizayn qərarları [DESIGN.md](DESIGN.md), texniki qərarlar [ARCHITECTURE.md](ARCHITECTURE.md#decisions) sənədindədir.

## Mərkəzin təsdiqləməli olduğu faktlar

Bunları mərkəzdən soruşun. Cavab gələndə saytı düzəldin, sətri buradan silin və pull request-də kimin təsdiqlədiyini yazın.

| Nə | Sual | Harada |
| --- | --- | --- |
| HealthTech & Future of Healthcare, 2-ci yer | Açıq sübut varmı (paylaşım, sertifikat)? | `results.json`, `healthtech-future-of-healthcare-baku-ideathon` |
| İnsanyönümlü Şəhərlər Hakatonu, 3-cü yer | Eyni | `results.json`, `human-centered-cities-hackathon` |
| Replit AI & Dev Hackathon Baku, 3-cü yer | Eyni | `results.json`, `replit-ai-dev-hackathon-baku-3` |
| Farm2Tour Hackathon, 2-ci yer | Eyni | `results.json`, `farm2tour-hackathon` |
| RC Code, 2-ci yer | Eyni | `results.json`, `rc-code-programming-contest` |
| JOSEPHCUP 2025, 3-cü yer | Eyni. İndi yalnız LinkedIn profili göstərilir | `results.json`, `josephcup-2025-vex-v5-robotics-championship` |
| SAF 2024 CubeSAT, 2-ci yer | Eyni. İndi yalnız LinkedIn profili göstərilir | `results.json`, `saf-2024-cubesat` |
| MegaMorph, GameDev Bootcamp-da 4-cü yer və 3000 AZN | Yalnız şəkildəki çekdən məlumdur. Doğrudurmu? | `results.json` (`journey`), `studios.json` |
| Şanxaydakı Pocket Gamer Connects sammiti | İyulda, yoxsa avqustda olub? İndi biri iyul, o biri avqust yazır | `students.json` (`leyla`), `milestones.json` |
| Digital Azerbaijan, NAIC, AKTA, Azerbaijan Startup Community, MegaSec, RCT | Tərəfdaş kimi nə ediblər? | `partners.json` |
| "30+ təlim, seminar və görüş" | Say haradan götürülüb, hələ doğrudurmu? | `programs.json`, `milestones.json` |
| Tərəfdaşlar üçün rəsmi e-poçt | Hansı ünvan? İndi düymə Instagram-ı açır | `partners.json`, [addımlar](CONTENT.md#tərəfdaşlar-üçün-e-poçt) |
| Saytdakı tələbələr | Hər biri şəklinin və məlumatının göstərilməsinə razıdırmı? | `students.json`, `results.json` |
| GameDev Bootcamp 2026, Maysa Dəryayeva | Bir paylaşım 3-cü yer yazır, şəkildəki çekdə 4-cü yerdir. Hansı düzdür? | `posts.json`, `DYwaJrTiPHz` |
| Maysa Dəryayeva | Adı "Maysa", yoxsa "Məysə" yazılır? Paylaşımlarda hər ikisi var | `posts.json`, `students.json`, `results.json` |
| İngiliscə tələbə mətnləri | "he" və "she" düzgün seçilibmi? | `students.json` |
| Midnight Bazar oyunu | Adı "Bazar", yoxsa "Bazaar" yazılır? | `studios.json` |
| Luhive, Openly və CanYouHack | Mərkəzin startaplarıdır, yoxsa ayrıca məhsullardır? Sayt "mərkəzin ətrafında böyüyən komandalar" deyir | `startups.json` |

## Nə çatmır

| Nə | Kimdən asılıdır |
| --- | --- |
| Yeni versiyanı yayımlamaq | Vercel layihəsinin sahibi |
| Sahələrə sahib tapmaq | Hamı |
| Real iPhone-da (Safari) və Firefox-da yoxlama. Siyahı: [DEPLOY.md](DEPLOY.md#yayımlayandan-sonra-yoxlamaq) | Dizayn və kod |
| Lisenziya. `LICENSE` faylı yoxdur | Kodun müəllifləri |
| 2027-ci ilin aprelindən sonra ana səhifədəki böyük elanı dəyişmək: [addımlar](CONTENT.md#növbəti-böyük-tədbir) | Məzmun |

## Haradan başlamaq

1. Canlı sayta və [README](../README.md) şəkillərinə baxın.
2. [CONTRIBUTING.md](../CONTRIBUTING.md#sahələr) cədvəlindən bir sahə seçin və adınızı yazın.
3. Kiçik bir iş görün: [docs/CONTENT.md](CONTENT.md) üzrə bir paylaşım əlavə edin və ya bir faktı təsdiqləyin.
4. Kod yazacaqsınızsa, saytı [işə salın](../README.md#kompüterdə-işə-salmaq) və [ARCHITECTURE.md](ARCHITECTURE.md) sənədini oxuyun.
