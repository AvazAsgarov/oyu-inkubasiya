# Məzmunu dəyişmək

Bu sənəd nəticə, tələbə, paylaşım, startap və ya tərəfdaş əlavə etmək istəyənlər üçündür. Kod yazmağı bilmək lazım deyil: hazır nümunəni kopyalayır, öz məlumatınızı yazırsınız.

Saytın məzmunu `src/data/` qovluğundakı JSON fayllarında, şəkillər `src/assets/` qovluğundadır. Hər yazı iki dildə saxlanır: `az` və `en`.

**Yalnız təsdiqlənmiş məlumat yazın.** Yer, tarix, mükafat və ad paylaşımda, sertifikatda və ya təşkilatçının mesajında olmalıdır. Bilmədiyinizi təxmin etməyin.

| Başlamazdan əvvəl | Nümunələr | Sonra |
| --- | --- | --- |
| [Heç nə quraşdırmadan: GitHub saytında](#heç-nə-quraşdırmadan-github-saytında) | [Yeni nəticə](#yeni-nəticə) | [Tərcümə](#tərcümə) |
| [JSON faylının qaydaları](#json-faylının-qaydaları) | [Yeni tələbə](#yeni-tələbə) | [Yazını dəyişmək](#yazını-dəyişmək) |
| [Şəkillər](#şəkillər) | [Yeni paylaşım](#yeni-paylaşım) | [Silmək](#silmək) |
| | [Yeni startap](#yeni-startap) | [Xəta çıxanda](#xəta-çıxanda) |
| | [Yeni oyun](#yeni-oyun) | |
| | [Yeni tərəfdaş](#yeni-tərəfdaş) | |
| | [Tərəfdaşlar üçün e-poçt](#tərəfdaşlar-üçün-e-poçt) | |
| | [Yolda yeni addım](#yolda-yeni-addım) | |
| | [Növbəti böyük tədbir](#növbəti-böyük-tədbir) | |
| | [Yeni proqram](#yeni-proqram) | |

## Heç nə quraşdırmadan: GitHub saytında

Bunun üçün yalnız GitHub hesabı və brauzer lazımdır.

**0. Yazmaq icazəsi.** Repozitoriyaya yazmaq icazəniz varsa, birinci addıma keçin. Yoxdursa, [@AvazAsgarov](https://github.com/AvazAsgarov) sizi əlavə etsin. Gözləmək istəmirsinizsə, repozitoriyanın səhifəsində **Fork** basın və bütün addımları öz fork-unuzda edin.

**1. Branch açın.** Branch sizin ayrıca nüsxənizdir, orada nə etsəniz də, sayt dəyişmir.

1. [Repozitoriyanı](https://github.com/AvazAsgarov/oyu-inkubasiya) açın. Sol yuxarıda `main` yazılan düyməni basın.
2. Yeni ad yazın, məsələn `content/result-hackathon-2027`. **Create branch ... from main** seçin.
3. Düymədə indi sizin branch-in adı yazılmalıdır. Hər addımda buna baxın.

**2. Şəkli yükləyin.** Şəkil yoxdursa, bu addımı buraxın.

1. Şəkli [qaydalara](#şəkillər) uyğun hazırlayın.
2. `src`, `assets`, sonra lazım olan qovluğu açın, məsələn `results`.
3. **Add file**, **Upload files** basın və faylı pəncərəyə sürüşdürün.
4. Aşağıda **Commit directly to the ... branch** seçili olsun. **Commit changes** basın.

**3. JSON faylını dəyişin.**

1. `src/data/` qovluğunda faylı açın və qələm düyməsini (**Edit this file**) basın.
2. Bu sənəddəki nümunəni göstərilən yerə yapışdırın və öz məlumatınızı yazın.
3. **Commit changes...** basın. Qısa mesajı ingiliscə yazın: `Add HackTech 2027 result`. Branch dəyişməsin, **Commit changes** basın.

**4. Pull request açın.**

1. Repozitoriyanın səhifəsində sarı zolaqda **Compare & pull request** görünür, onu basın. Görünmürsə: **Pull requests**, **New pull request**, `base: main`, `compare:` sizin branch.
2. Formanı doldurun və **Create pull request** basın.
3. Aşağıda yoxlama (CI) başlayır. Yaşıl olsa, baxılmağa hazırdır. Qırmızı olsa, [Xəta çıxanda](#xəta-çıxanda) hissəsinə baxın, faylı həmin branch-də düzəldin. Pull request özü yenilənir, yenisini açmayın.
4. Başqa bir nəfər baxıb təsdiqləyir və birləşdirir. Sayt yayımlanandan sonra dəyişiklik görünür.

Bir neçə faylı birlikdə dəyişmək üçün branch-in səhifəsində klaviaturada `.` (nöqtə) basın. Brauzerdə redaktor açılır. Orada səhv yazılmış JSON qırmızı xətlə göstərilir. Bitirəndə soldakı **Source Control** hissəsində mesaj yazın və **Commit & Push** basın.

Kompüterdə işləmək istəyirsinizsə: [CONTRIBUTING.md](../CONTRIBUTING.md#addımlar).

## JSON faylının qaydaları

- Hər ad və hər yazı düz qoşa dırnaq arasındadır: `"text"`.
- Yazının içində dırnaq lazımdırsa, `“` və `”` işlədin: `"“Echo Frame” oyunu"`. İngiliscə apostrof `’` işarəsidir: `"center’s"`.
- Yazıların arasında vergül var, sonuncudan sonra yoxdur.
- Dırnaqsız yazılanlar: rəqəm (`1`), `true`, `false` və `null` (yoxdur).
- Yazının içində Enter basmayın. Yeni sətir `\n`, yeni abzas `\n\n` kimi yazılır.
- `"az"` və `"en"` ikisi də doldurulmalıdır.

Aşağıdakı nümunələr `},` ilə bitir. Ona görə onları siyahının əvvəlinə və ya iki yazının arasına qoymaq olar. Siyahının ən sonuna qoysanız, sizin yazınızdan əvvəlki `}` işarəsinə vergül əlavə edin, öz son vergülünüzü silin.

`id` qısa addır və ünvanda görünür (`/telebeler#leyla`). Kiçik ingilis hərfləri, rəqəm və defis olsun, təkrarlanmasın. Paylaşılmış `id`-ni sonra dəyişməyin, köhnə link işləməz.

## Şəkillər

**Razılıq.** Şəkildəki adamdan əvvəlcə soruşun: şəkli və adı açıq saytda görünəcək, repozitoriya da hamıya açıqdır. Razılıq yazılı olsun (mesaj kifayətdir). Şəkil sonra silinsə də, Git tarixçəsində qalır, ona görə razılığı **yükləməzdən əvvəl** alın. Fotoqrafın və loqonun sahibinin icazəsi də lazımdır.

| Nə | Qovluq (`src/assets/`) | Nisbət | Tövsiyə olunan ölçü, piksel |
| --- | --- | --- | --- |
| Nəticə | `results/` | 4:3, üfüqi | 1200 × 900 |
| Tələbə | `students/` | 5:6, şaquli portret | 780 × 936 |
| Paylaşım | `posts/` | Instagram-dakı kimi | eni 1080, ən azı 540 |
| Startapın ekranı | `startups/` | üfüqi | 1374 × 858 |
| Startapın loqosu | `startups/` | kvadrat və ya enli | kvadrat 240 × 240, enli loqonun hündürlüyü ən azı 120 |
| Oyun | `games/` | 4:3 | 1000 × 750 |
| Tərəfdaşın loqosu | `partners/` | kənarları kəsilmiş | eni 880 |
| Yolda addım | `milestones/` | 4:3 | 1000 × 750 |
| Proqram | `programs/` | 4:3 | 1200 × 900 |

- Format `.webp` olsun. `.jpg` və `.png` də işləyir. `.jpeg`, `.JPG`, `.heic` və `.svg` işləmir.
- Fayl 300 KB-dan kiçik olsun. Sayt telefon üçün kiçik nüsxələri özü hazırlayır.
- Faylın adı kiçik ingilis hərfləri ilə, boşluqsuz: `hacktech-2027.webp`. Hərfin böyüklüyü JSON-da da eyni olmalıdır.
- Kiçik şəkli böyütməyin, bulanıq görünür. Filtr və yazı əlavə etməyin.
- Başqa nisbətdə şəklin kənarları kəsilir, üz ortada olsun.

Ölçünü və formatı brauzerdə dəyişmək üçün [Squoosh](https://squoosh.app): şəkli açın, **Resize** seçin, enini yazın, format kimi **WebP**, keyfiyyət 80, sonra yükləyin.

JSON-da şəklin yolu `src/assets/` qovluğundan sonrakı hissədir: `"results/hacktech-2027.webp"`. `alt` şəkli görməyənlər üçündür: kim və harada olduğunu yazın.

Yüklənən, amma JSON-da adı çəkilməyən şəkil yoxlamada xəta verir.

## Yeni nəticə

Fayl: `src/data/results.json`. `"items": [` sətrindən dərhal sonra yapışdırın. Ən yeni nəticə yuxarıda durur, eyni ilin nəticələri bir yerdə olmalıdır.

```json
    {
      "id": "hacktech-2027",
      "date": { "az": "yanvar 2027", "en": "January 2027", "iso": "2027-01" },
      "contest": { "az": "HackTech hakatonu", "en": "HackTech Hackathon" },
      "place": 1,
      "result": { "az": "1-ci yer", "en": "1st place" },
      "note": { "az": "20 komanda arasında", "en": "out of 20 teams" },
      "team": "Komandanın adı",
      "people": ["Ad Soyad", "Ad Soyad"],
      "countsAsWin": true,
      "text": {
        "az": "Komanda nə hazırladı, bir-iki cümlə ilə.",
        "en": "What the team made, in one or two sentences."
      },
      "details": [
        {
          "label": { "az": "Təşkilatçı", "en": "Organizer" },
          "value": { "az": "Təşkilatçının adı", "en": "Name of the organizer" }
        },
        {
          "label": { "az": "Mükafat", "en": "Prize" },
          "value": { "az": "1000 AZN", "en": "1,000 AZN" }
        }
      ],
      "post": null,
      "link": null,
      "image": {
        "src": "results/hacktech-2027.webp",
        "alt": { "az": "Komanda səhnədə çeklə", "en": "The team on stage with a cheque" }
      }
    },
```

| Sahə | Mənası |
| --- | --- |
| `date.iso` | İl-ay: `2027-01`. Ay bilinmirsə, yalnız il: `2027` |
| `place` | Tutduğu yer, rəqəmlə. Yer yoxdursa (nominasiya, növbəti tur), `null` |
| `note` | Qısa əlavə. Yoxdursa, `null` |
| `team` | Komandanın adı. Yoxdursa, sətri silin |
| `role` | Yalnız iştirakçı olmayan üçün: `"role": { "az": "mentor", "en": "mentor" }`. Başqa halda yazmayın |
| `people` | Adlar. Tələbələr siyahısındakı adla hərf-hərf eyni olsa, ad onun profilinə link olur |
| `countsAsWin` | Birinci yer və ya qalib nominasiya üçün `true`, qalanları üçün `false` |
| `details` | İstədiyiniz qədər sətir. Yoxdursa, `[]` |
| `post` | Bloqdakı paylaşımın kodu: [Yeni paylaşım](#yeni-paylaşım). Yoxdursa, `null` |
| `link` | LinkedIn ünvanı, sübut paylaşım deyilsə. Yoxdursa, `null` |
| `image` | Şəkil. Yoxdursa, `image` hissəsini bütünlüklə silin və `"link": null` sətrindən sonrakı vergülü götürün |

Özü dəyişənlər: nəticələr səhifəsi, nəticələrin sayı, `people` siyahısındakı tələbənin profili (yazılı profili yoxdursa). Ən yeni birinci yer ana səhifənin başında görünür.

**Ana səhifədəki seçilmiş siyahı** ayrıcadır. Nəticəni ora çıxarmaq üçün `ledger` hissəsində `ids` siyahısına onun `id`-sini yazın və birini çıxarın. Say dəyişsə, `ledger.intro` yazısındakı "səkkiz" və "Eight" sözlərini də düzəldin. Bu siyahıya düşən nəticənin ya öz şəkli olmalıdır, ya da `people` siyahısındakı birinci adamın portreti tələbələr siyahısında.

## Yeni tələbə

Fayl: `src/data/students.json`. `"items": [` sətrindən sonra yapışdırsanız, tələbə birinci görünür. Sonda görünsün deyə son yazının altına qoyun ([vergülə diqqət](#json-faylının-qaydaları)).

```json
    {
      "id": "ad-soyad",
      "name": "Ad Soyad",
      "summary": {
        "az": "Mobil proqramçı. HackTech hakatonunda komandası ilə 1-ci yeri tutub.",
        "en": "Mobile developer. Took 1st place at the HackTech Hackathon with the team."
      },
      "image": {
        "src": "students/ad-soyad.webp",
        "alt": { "az": "Ad Soyad", "en": "Ad Soyad" }
      },
      "profile": {
        "subtitle": { "az": "Mobil proqramçı, 3-cü kurs tələbəsi", "en": "Mobile developer, 3rd-year student" },
        "body": {
          "az": "Birinci abzas: nə ilə məşğul olur.\n\nİkinci abzas: nə edib.\n\nNəticələri:\n• HackTech hakatonu: 1-ci yer\n• Başqa yarış: 3-cü yer",
          "en": "First paragraph: what the student does.\n\nSecond paragraph: what the student has done.\n\nResults:\n• HackTech Hackathon: 1st place\n• Another contest: 3rd place"
        },
        "action": {
          "label": { "az": "LinkedIn profili", "en": "LinkedIn profile" },
          "href": "https://www.linkedin.com/in/ad-soyad/"
        }
      }
    },
```

- `summary` ana səhifədə, `profile` tələbələr səhifəsində görünür.
- `body` yazısında siyahı belə qurulur: başlıq `:` ilə bitir, hər sətir `• ` ilə başlayır, `yarış: nəticə` şəklində yazılır.
- `action` bir linkdir. Bloqdakı paylaşım üçün `href` əvəzinə `"post": "DfVBg1xiCjc"` yazın.
- **Qısa variant.** Profil hazır deyilsə, `profile` hissəsini silin, yerinə `"post": "paylaşımın kodu"` yazın və ya heç nə yazmayın. Onda səhifə tələbənin nəticələrini `results.json` faylından özü götürür. Bunun üçün `name` oradakı `people` adı ilə hərf-hərf eyni olmalıdır.
- Telefon nömrəsi, qiymət və tələbənin öz razılığı olmayan heç nə yazmayın.

## Yeni paylaşım

Fayl: `src/data/posts.json`. Bloq Instagram paylaşımlarından qurulub, ona görə əvvəl paylaşım Instagram-da olmalıdır. Kodu ünvandan götürün: `https://www.instagram.com/p/DhSrCnHIoXw/` ünvanında kod `DhSrCnHIoXw` hissəsidir.

Faylın birinci sətrindəki `[` işarəsindən dərhal sonra yapışdırın. Paylaşımlar tarixə görə durur, ən yenisi yuxarıdadır. Köhnə paylaşım əlavə edirsinizsə, onu öz tarixinin yerinə qoyun.

```json
  {
    "code": "INSTAGRAM_KODU",
    "url": "https://www.instagram.com/p/INSTAGRAM_KODU/",
    "date": { "iso": "2027-01-15", "az": "15 yanvar 2027", "en": "15 January 2027" },
    "category": "h",
    "video": false,
    "carousel": false,
    "author": { "az": "OYU İnkubasiya Mərkəzi", "en": "OYU Incubation Center" },
    "title": { "az": "Paylaşımın qısa başlığı", "en": "Short title of the post" },
    "body": {
      "az": "Birinci abzas.\n\nMükafatlar:\n• birinci yer\n• ikinci yer\n\n#OYU #Startap",
      "en": "First paragraph.\n\nPrizes:\n• first place\n• second place\n\n#OYU #Startup"
    },
    "image": { "src": "posts/INSTAGRAM_KODU.webp", "width": 1080, "height": 1350 }
  },
```

| Sahə | Mənası |
| --- | --- |
| `date` | Hamısı bu formada: `iso` il-ay-gün, `az` və `en` isə gün, ay, il, aralarında bir boşluq. Bloq günü və ayı buradan oxuyur |
| `category` | `h` hakatonlar, `t` təlimlər, `u` tələbə uğurları, `x` xəbərlər |
| `video`, `carousel` | Video və ya bir neçə şəkildirsə, `true`. Linkin yazısı buna görə dəyişir |
| `author` | Paylaşımı edən hesab. Mövcud paylaşımlardakı yazılışı saxlayın |
| `title` | Sizin yazdığınız qısa başlıq, emojisiz |
| `body` | Paylaşımın öz mətni. Emojini sayt özü çıxarır. Mətn yoxdursa: `{ "az": null, "en": null }` |
| `image` | Birinci şəkil, `width` və `height` faylın öz ölçüsüdür. Şəkil yoxdursa, `"image": null` |

Paylaşımın ayrıca səhifəsi (`/bloq/KOD` və `/en/blog/KOD`), axtarış, sayt xəritəsi və ana səhifədəki son üç xəbər özü yenilənir.

## Yeni startap

Fayl: `src/data/startups.json`. Siyahının birincisi ana səhifədə açıq görünür. Yeni startapı adətən sona qoyun: son `}` işarəsinə vergül əlavə edin, nümunəni yapışdırın, sonundakı vergülü silin. İki yazının arasına da qoymaq olar.

```json
  {
    "id": "acme",
    "name": "Acme",
    "logo": { "src": "startups/acme-logo.webp", "width": 240, "height": 240 },
    "logoContainsName": false,
    "line": {
      "az": "Məhsul kimə nə verir, bir cümlə ilə.",
      "en": "What the product does and for whom, in one sentence."
    },
    "text": {
      "az": "Startaplar səhifəsi üçün izah, iki cümləyə qədər.",
      "en": "The description for the startups page, up to two sentences."
    },
    "highlight": { "az": "Təsdiqlənmiş bir fakt", "en": "One confirmed fact" },
    "links": [
      { "label": { "az": "acme.az", "en": "acme.az" }, "href": "https://example.com", "external": true }
    ],
    "contacts": [
      { "label": { "az": "E-poçt", "en": "Email" }, "href": "mailto:info@example.com" },
      { "label": { "az": "LinkedIn", "en": "LinkedIn" }, "href": "https://www.linkedin.com/company/example", "external": true }
    ],
    "screenshot": {
      "src": "startups/acme.webp",
      "alt": { "az": "Acme saytının əsas səhifəsi", "en": "Home page of Acme" },
      "focus": "50% 0"
    },
    "frame": { "background": "#0b2b26", "text": "#ffffff" }
  },
```

- `logo.width` və `logo.height` faylın öz ölçüsüdür. İkisi bərabərdirsə, loqo kvadrat sayılır.
- `logoContainsName`: loqonun içində ad yazılıbsa, `true`. `false` olanda ad loqonun yanında yazılır.
- `links` siyahısında ən azı bir link olmalıdır, birincisi əsas düymədir.
- `frame`: startapın öz rəngi və onun üstündəki yazının rəngi. Loqonun fonu şəffaf deyilsə, `background` həmin fonla eyni olsun. Yazı fonda aydın oxunmalıdır.
- `focus`: ekran kəsiləndə hansı hissə qalsın, soldan və yuxarıdan faizlə. `50% 0` yuxarının ortasıdır.
- Bloqda bu barədə paylaşım varsa, əlavə edin: `"post": { "code": "PAYLAŞIMIN_KODU", "label": { "az": "Mükafat haqqında", "en": "About the award" } }`. Onda `highlight` linkə çevrilir.

## Yeni oyun

Fayl: `src/data/studios.json`. Studiyanı `"name": "DevOra"` kimi adı ilə tapın və onun `"games": [` sətrindən sonra yapışdırın.

```json
      {
        "name": "Oyunun adı",
        "text": { "az": "İki nəfərlik kart oyunu", "en": "Two-player card game" },
        "image": {
          "src": "games/oyunun-adi.webp",
          "focus": "50% 50%"
        },
        "link": {
          "label": { "az": "Oyunun səhifəsi", "en": "Game page" },
          "href": "https://example.itch.io/oyunun-adi"
        }
      },
```

Ana səhifədə studiyanın oyunları 2 × 2 yerləşir, ona görə bir studiyada **dörd oyun** saxlayın. Beşincini əlavə edəndə birini çıxarın və şəklini də silin.

Yeni studiya üçün mövcud studiyanın bütün hissəsini (`"id"` sətrindən əvvəlki `{` işarəsindən ona uyğun `}` işarəsinə qədər) kopyalayıb dəyişin. Studiyada `post` məcburidir.

## Yeni tərəfdaş

Fayl: `src/data/partners.json`. Birgə görülən iş bloqdakı paylaşımla təsdiqlənirsə, tərəfdaş yuxarıdakı böyük siyahıda nə etdiyi ilə görünür. `"items": [` sətrindən sonra və ya iki tərəfdaşın arasına yapışdırın.

```json
    {
      "id": "acme-partner",
      "name": { "az": "Acme", "en": "Acme" },
      "logo": { "src": "partners/acme.webp", "box": [0, 0, 880, 220] },
      "post": "DYts09NKeSe",
      "did": {
        "az": "CyberAI Hackathon-un mükafat fondunu verib.",
        "en": "Provided the prize fund of the CyberAI Hackathon."
      }
    },
```

- Belə paylaşım yoxdursa, `post` və `did` sətirlərini silin (və `logo` sətrinin sonundakı vergülü). Onda tərəfdaş aşağıdakı "Bizimlə əməkdaşlıq edənlər" siyahısında görünür. İkisi də birlikdə olmalıdır və ya heç biri.
- Loqonun fonu ağ və ya şəffaf olsun. Ağ loqo ağ səhifədə görünməz.
- `box`: loqonun ətrafındakı boş yeri kəsin və belə yazın: `[0, 0, 880, H]`. `H` = 880 × faylın hündürlüyü ÷ faylın eni. 880 × 220 fayl üçün 220, 600 × 300 fayl üçün 440.
- Loqo başqalarının yanında kiçik görünürsə, `box`-dan sonra `"scale": 1.3` əlavə edin.

## Tərəfdaşlar üçün e-poçt

Fayl: `src/data/partners.json`. `partnerEmail` boş olanda düymə Instagram-ı açır. Mərkəz rəsmi ünvanı təsdiqləyəndə onu yazın:

```json
  "partnerEmail": "partners@example.com",
```

Düymə özü "E-poçt yazın" olur. Ünvan hamıya görünəcək, ona görə şəxsi ünvan yazmayın.

## Yolda yeni addım

Fayl: `src/data/milestones.json`. Burada sıra tərsinədir: köhnə yuxarıda, yeni aşağıda. Nümunəni `"type": "counter"` yazısının `{` işarəsindən əvvəl yapışdırın.

```json
    {
      "type": "event",
      "date": { "az": "yanvar 2027", "en": "January 2027", "iso": "2027-01" },
      "title": { "az": "HackTech hakatonunu keçirdik", "en": "We held the HackTech Hackathon" },
      "text": {
        "az": "20 komanda, iki gün.",
        "en": "20 teams, two days."
      },
      "image": {
        "src": "milestones/hacktech.webp",
        "alt": { "az": "Hakatonun iştirakçıları", "en": "Participants of the hackathon" }
      },
      "post": "DYts09NKeSe",
      "home": true
    },
```

- `post` məcburidir: başlıq bloqdakı paylaşımı açır.
- Saytda yalnız `"home": true` olan addımlar görünür. Orada dörd-beş addım saxlayın: çox olanda ən az vacib olanda `"home": false` yazın.

## Növbəti böyük tədbir

Həmin faylda `"type": "planned"` olan yazı ana səhifədəki böyük elandır. **Belə yazı həmişə bir dənə olmalıdır**, yoxsa sayt yığılmır.

Tədbir keçəndən sonra: onu [yeni addım](#yolda-yeni-addım) kimi əlavə edin, `planned` yazısında isə növbəti tədbirin məlumatını yazın. Dəyişənlər: `date`, `name`, `title`, `text`, `image`, `link`, `badge` və `actions`. `actions` siyahısında iki yazı qalmalıdır: birincisi düymənin adı, ikincisi qeydiyyat haqqında cümlə.

Növbəti tədbir hələ yoxdursa, bölməni gizlətmək üçün kod dəyişməlidir. Bunun üçün [issue açın](https://github.com/AvazAsgarov/oyu-inkubasiya/issues/new/choose).

## Yeni proqram

Fayl: `src/data/programs.json`. İki proqramın arasına yapışdırın. Birinci proqram açıq görünür.

```json
  {
    "id": "mentorship",
    "title": { "az": "Mentorluq", "en": "Mentorship" },
    "question": {
      "az": "Təcrübəli birindən məsləhət almaq istəyirsiniz?",
      "en": "Want advice from somebody with experience?"
    },
    "text": {
      "az": "Proqramda nə olur, bir-iki cümlə ilə.",
      "en": "What happens in the program, in one or two sentences."
    },
    "facts": [
      { "value": { "az": "10", "en": "10" }, "label": { "az": "mentor", "en": "mentors" } }
    ],
    "image": {
      "src": "programs/mentorluq.webp",
      "alt": { "az": "Mentor tələbələrlə söhbət edir", "en": "A mentor talking with students" },
      "objectPosition": "50% 50%"
    }
  },
```

`question` ziyarətçinin öz sualıdır, siyahıda o görünür. `facts` yalnız təsdiqlənmiş rəqəmlər üçündür, yoxdursa `[]`. Rəqəmlər bir tədbirə aiddirsə, `"factsOf": { "az": "GameDev Bootcamp, may 2026", "en": "GameDev Bootcamp, May 2026" }` əlavə edin.

## Tərcümə

Azərbaycanca səhifələr `/`, ingiliscə səhifələr `/en` altındadır. İkisi eyni fayldan qurulur, ona görə ayrıca tərcümə faylı yoxdur: hər `"az"` yazısının yanındakı `"en"` yazısını dəyişin.

- Söz-söz yox, mənanı tərcümə edin. İngiliscə qısa və sadə olsun.
- Adlar iki dildə də Azərbaycan hərfləri ilə yazılır: Şıxı İbrahimov.
- Ay adları azərbaycanca kiçik hərflə: `dekabr 2026`, ingiliscə böyük: `December 2026`.
- Rəqəmlər: `16 000 $` və `$16,000`; `3000 AZN` və `3,000 AZN`; `1-ci yer` və `1st place`.
- Amerikan yazılışı: `center`, `program`, `organize`.
- Saytın azərbaycanca yazıları oxucuya "siz" deyir.
- `{n}` və `{q}` işarələrinə toxunmayın, sayt onların yerinə say və axtarılan sözü yazır.

Yoxlama `en` yazısının boş olduğunu tapır, amma tərcümənin düzgünlüyünü yoxlaya bilmir. Pull request-də başqa birindən oxumağı xahiş edin.

## Yazını dəyişmək

Yazının harada olduğunu tapmaq üçün onu GitHub-da axtarın: repozitoriyanın axtarış sahəsində `repo:AvazAsgarov/oyu-inkubasiya "axtardığınız cümlə"`.

| Nə | Fayl (`src/data/`) |
| --- | --- |
| Menyu, səhifənin başı və sonu, mərkəzin əməkdaşları (`people`), əlaqə, ünvan, 404, axtarış sistemləri üçün təsvirlər | `site.json` |
| "Necə qoşulmaq olar" addımları və düymələri | `steps.json` |
| Bloqun düymələri və bölmələri | `blog.json` |
| Startaplar bölməsinin başlıqları | `products.json` |
| MegaMorph hekayəsi | `results.json`, `journey` hissəsi |

Bölmənin başlığı həmin bölmənin öz faylında, siyahıdan əvvəl və ya sonradır.

## Silmək

Yazını `{` işarəsindən `},` işarəsinə qədər silin. Sonuncu idisə, ondan əvvəlki yazının vergülünü də götürün. Şəklini `src/assets/` qovluğundan silin (faylı açın, `...` menyusu, **Delete file**), yoxsa yoxlama "nothing uses this file" yazır.

- Nəticəni siləndə onun `id`-si `ledger.ids` siyahısında qalmasın.
- Paylaşımı siləndə kodu başqa fayllarda `post` kimi qalmasın. Tapmaq üçün kodu axtarın.
- Tələbə saytdan çıxmaq istəyirsə, bunu gecikdirməyin: `students.json` yazısını və şəkli silin, `results.json` faylında adı barədə ondan soruşun.

## Xəta çıxanda

Pull request-də qırmızı yoxlamanın yanında **Details** basın və qırmızı addımı açın. Mesaj adətən faylı göstərir.

| Mesaj | Səbəb |
| --- | --- |
| ``expected `,` or `}` at line ...`` və ya `is not valid JSON` | Vergül və ya dırnaq çatmır, ya da artıqdır. Göstərilən sətirdən əvvəlki sətrə də baxın |
| `Picture not found: src/assets/...` | Şəkil yüklənməyib, qovluğu və ya adı səhvdir, ya da hərfin böyüklüyü fərqlidir |
| `nothing uses this file` | Şəkil yüklənib, amma JSON-da adı yoxdur |
| `no en text` və ya `no az text` | Yazının bir dili boşdur |
| `broken link /bloq/...` | `post` kodu səhvdir və ya belə paylaşım yoxdur |
| `the id "..." is there twice` | Bu `id` artıq var, başqasını yazın |
| `results.json: ... has no photo` | Ana səhifəyə çıxarılan nəticənin nə şəkli, nə də portreti var |
| `ledger names an unknown result` | `ledger.ids` siyahısındakı `id` səhvdir |
| `... KB, the budget is ... KB` | Şəkil çox ağırdır, kiçildin |

Tapa bilmirsinizsə, pull request-də yazın, biri kömək edəcək. Yarımçıq pull request normaldır, saytı poza bilməz.
