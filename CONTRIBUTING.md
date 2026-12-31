# Layihəyə kömək etmək

Kod yazmaq bilmək şərt deyil. Nəticə, tələbə, paylaşım və ya yazı dəyişmək üçün [docs/CONTENT.md](docs/CONTENT.md) kifayətdir, hər şeyi [brauzerdə](docs/CONTENT.md#heç-nə-quraşdırmadan-github-saytında) etmək olar. Yalnız məlumat vermək istəyirsinizsə, [issue açın](https://github.com/AvazAsgarov/oyu-inkubasiya/issues/new/choose), sayta biz əlavə edək.

Layihəyə yeni qoşulmusunuzsa, əvvəl [docs/HANDOVER.md](docs/HANDOVER.md) sənədini oxuyun.

## Sahələr

Hər sahənin bir sahibi olsun. Sahib hər işi özü görmür: gələn issue-lara cavab verir, dəyişikliyə baxır və son sözü deyir. Bir nəfər bir neçə sahə götürə bilər.

**Boş sahəni götürmək üçün** bu cədvəldə "boşdur, götürün" yerinə GitHub adınızı yazın (`@adınız`) və pull request açın.

| Sahə | Fayllar | Nəyə qərar verir | Sahib |
| --- | --- | --- | --- |
| Ümumi rəhbərlik | Bütün layihə | Sahələr arasında razılaşma olmayanda son söz, repozitoriyaya giriş | @AvazAsgarov |
| Məzmun: nəticələr və tələbələr | `src/data/results.json`, `students.json`, `src/assets/results/`, `students/` | Hansı nəticə və kim saytdadır, fakt nə ilə təsdiqlənir, şəkil üçün razılıq | boşdur, götürün |
| Məzmun: bloq və tədbirlər | `src/data/posts.json`, `milestones.json`, `src/assets/posts/`, `milestones/` | Hansı paylaşım əlavə olunur, başlığı və bölməsi | boşdur, götürün |
| Məzmun: startaplar, tərəfdaşlar, proqramlar | `src/data/startups.json`, `studios.json`, `partners.json`, `programs.json`, `steps.json` və onların şəkilləri | Komanda və tərəfdaşlarla təsdiq, loqolar, linklər | boşdur, götürün |
| Dizayn | `src/styles/`, `src/components/` və `src/views/` içindəki üslub, [docs/DESIGN.md](docs/DESIGN.md) | Görünüş, hərəkət, telefonda rahatlıq | boşdur, götürün |
| Kod | `src/`, `scripts/`, `.github/workflows/`, `package.json`, [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Quruluş, paketlər, sürət, yoxlamalar | boşdur, götürün |
| Tərcümə | `src/data/` fayllarındakı bütün `"en"` yazıları, `site.json` | İngiliscə yazıların mənası və üslubu | boşdur, götürün |
| Buraxılış | `CHANGELOG.md`, `vercel.json`, [docs/DEPLOY.md](docs/DEPLOY.md) | Nə vaxt yayımlanır, versiya nömrəsi, geri qaytarma | boşdur, götürün |

Razılaşmaq olmursa, müzakirəni issue-da yazın ki, sonra səbəbi tapmaq olsun. Verilmiş qərarlar [docs/HANDOVER.md](docs/HANDOVER.md#verilmiş-qərarlar) sənədindədir. Onları dəyişmək üçün əvvəl issue açın.

## İşi götürmək

1. [Issue siyahısına](https://github.com/AvazAsgarov/oyu-inkubasiya/issues) baxın. İş orada yoxdursa, yeni issue açın.
2. Başlamazdan əvvəl issue-da "Bunu mən edirəm" yazın. Yazmaq icazəniz varsa, özünüzü **Assignees** hissəsinə əlavə edin.
3. Üzərində başqası olan işi götürməyin, əvvəl ondan soruşun.
4. Davam edə bilmirsinizsə, issue-da yazın ki, başqası götürsün. Bu normaldır.

Bir sözün düzəlişi və ya bir paylaşım üçün issue lazım deyil, birbaşa pull request açın.

İlk iş üçün nə götürmək olar: sənəddə bir səhvi düzəltmək, çatmayan bir paylaşımı bloqa əlavə etmək və ya [təsdiqlənməli faktlardan](docs/HANDOVER.md#mərkəzin-təsdiqləməli-olduğu-faktlar) birini öyrənmək.

## Addımlar

Brauzerdə işləmək üçün addımlar [docs/CONTENT.md](docs/CONTENT.md#heç-nə-quraşdırmadan-github-saytında) sənədindədir. Kompüterdə:

1. Saytı [README](README.md#kompüterdə-işə-salmaq) üzrə işə salın. Yazmaq icazəniz yoxdursa, əvvəl repozitoriyanı fork edin və öz fork-unuzu klonlayın.
2. `main` branch-indən yeni branch açın:

   ```bash
   git switch main
   git pull
   git switch -c content/result-hacktech
   ```

3. Dəyişikliyi edin və `npm run dev` ilə baxın: geniş ekranda və telefon enində, iki dildə.
4. Yoxlayın:

   ```bash
   npm run typecheck
   npm run build
   npm run check:site
   ```

   `check:site` yığılmış saytı yoxlayır: qırıq linklər, çatmayan tərcümə, işlənməyən və ağır şəkillər. Ona görə `build` əmrindən sonra işlədin.

5. Commit edin və branch-i göndərin:

   ```bash
   git add -A
   git commit -m "Add HackTech 2027 result"
   git push -u origin content/result-hacktech
   ```

6. GitHub-da `main` üçün pull request açın. Eyni yoxlamalar orada da işləyir.

## Branch adları

Kiçik ingilis hərfləri, sözlərin arasında defis:

| Başlanğıc | Nə üçün | Nümunə |
| --- | --- | --- |
| `content/` | Nəticə, tələbə, paylaşım, yazı, tərcümə | `content/student-leyla` |
| `design/` | Görünüş | `design/results-spacing` |
| `fix/` | Xəta | `fix/menu-on-iphone` |
| `feature/` | Yeni imkan | `feature/event-calendar` |
| `docs/` | Sənədlər | `docs/deploy-steps` |

## Commit və pull request

- Commit mesajı ingiliscə olsun, böyük hərflə başlasın və nəyin dəyişdiyini desin: `Add Acme to partners`, `Fix menu on small phones`.
- Bir pull request bir mövzu haqqında olsun. Beş nəticə bir pull request-də ola bilər, nəticə ilə dizayn yox.
- Kiçik pull request tez birləşir və az konflikt verir. İşi bir həftə öz branch-inizdə saxlamayın.
- Yeni fakt varsa, mənbəni yazın.
- Görünüş dəyişibsə, əvvəlki və sonrakı şəkli qoyun.
- İş yarımçıqdırsa, **Create draft pull request** seçin.
- `main` branch-inə birbaşa push etməyin.

## Yoxlama və birləşdirmə

- Hər dəyişikliyə müəllifdən başqa ən azı bir nəfər baxsın, mümkünsə, sahənin sahibi. GitHub-ın kimi avtomatik çağırdığı [.github/CODEOWNERS](.github/CODEOWNERS) faylındadır. Sahə götürən və yazmaq icazəsi olan şəxs öz fayllarını ora əlavə etsin.
- Məzmuna baxan mənbəni açıb adları, yeri və tarixi tutuşdurur, ingiliscəsini oxuyur. Koda və dizayna baxan saytı özü açıb yoxlayır.
- İrad yazanda nəyin niyə dəyişməli olduğunu deyin.
- CI yaşıl olandan və razılıq veriləndən sonra **Squash and merge** ilə birləşdirin, branch-i silin.

## Konflikt olanda

İki nəfər eyni yerə yazanda Git hansını saxlamağı bilmir. Ən çox JSON fayllarında olur, çünki yeni nəticə və paylaşımı hamı siyahının başına yazır. Adətən **hər ikisi lazımdır**.

Git faylda belə göstərir:

```text
[
<<<<<<< content/post-hacktech
  {
    "code": "SIZIN_KOD"
  },
=======
  {
    "code": "BASQASININ_KODU"
  },
>>>>>>> main
  {
    "code": "KOHNE_KOD"
  }
]
```

Düzəltmək:

1. `<<<<<<<`, `=======` və `>>>>>>>` ilə başlayan üç sətri silin.
2. Hər iki yazını saxlayın. Paylaşımlarda yenisi yuxarıda olsun.
3. Yazıların arasında `},` olduğuna, sonuncudan sonra vergül olmadığına baxın. Bağlayan mötərizələr çox vaxt işarələrdən kənarda qalır, hər yazının öz `{` və `}` işarəsi olmalıdır.
4. Başqasının yazdığını anlamırsınızsa, silmədən əvvəl ondan soruşun.

**Brauzerdə:** pull request-in aşağısında **Resolve conflicts** basın, düzəldin, **Mark as resolved**, sonra **Commit merge** basın. Düymə işləmirsə, kömək istəyin.

**Kompüterdə:**

```bash
git switch content/post-hacktech
git fetch origin
git merge origin/main
```

Faylı düzəldin, sonra:

```bash
npm run typecheck
npm run build
npm run check:site
git add -A
git commit
git push
```

- Fork-da işləyirsinizsə, əvvəl fork-un səhifəsində **Sync fork** basın, sonra `git fetch` işlədin.
- `package-lock.json` faylını əl ilə düzəltməyin. `package.json` düzələndən sonra `git checkout origin/main -- package-lock.json` və `npm install` işlədin.
- JSON-u avtomatik formatlayan alətlə bütün faylı yenidən yazmayın. Bir sətirlik dəyişiklik yüzlərlə sətir kimi görünür və başqalarında konflikt yaradır.

## Göndərməzdən əvvəl

- [ ] Yeni ad, yer, tarix və rəqəmlər təsdiqlənib.
- [ ] Şəkildəki adamlar razıdır, loqo sahibinin icazəsi ilə qoyulub.
- [ ] Yazılar iki dildədir və `src/data/` fayllarındadır, komponentin içində deyil.
- [ ] Üç yoxlama xətasız keçir (brauzerdə işləyirsinizsə, CI yaşıldır).
- [ ] Sayt geniş ekranda və telefon enində düzgün görünür.
- [ ] Yeni paket yoxdur və ya issue-da razılaşdırılıb.
- [ ] Yeni bölmə, imkan və ya düzəliş varsa, [CHANGELOG.md](CHANGELOG.md) faylında "buraxılmayıb" yazılan versiyanın altına bir sətir yazılıb. Tək nəticə, tələbə və paylaşım üçün lazım deyil.
- [ ] Sənəddə yazılan nəsə dəyişibsə, sənəd də yenilənib.

Görünüşü dəyişirsinizsə, əvvəl [docs/DESIGN.md](docs/DESIGN.md), kodun quruluşu üçün [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) sənədini oxuyun. AI aləti ilə işləyənlər üçün [AGENTS.md](AGENTS.md) var. Alətin yazdığına da siz cavabdehsiniz: göndərməzdən əvvəl oxuyun, uydurduğu fakt olmadığını yoxlayın.

## Buraxılış

Yeni nəticə, tələbə və ya paylaşım üçün versiya dəyişmir, birləşəndən sonra [yayımlamaq](docs/DEPLOY.md) kifayətdir. Yeni bölmə, imkan və ya görünüş üçün buraxılış edilir. Bunu buraxılış sahəsinin sahibi edir.

1. Versiyanı seçin. Düzəliş: `2.0.1`. Yeni imkan: `2.1.0`. Sayt başdan dəyişibsə: `3.0.0`.
2. Yeni branch-də nömrəni dəyişin. Əmr `package.json` və `package-lock.json` fayllarını birlikdə yeniləyir:

   ```bash
   git switch main
   git pull
   git switch -c release-2.0.1
   npm version 2.0.1 --no-git-tag-version
   ```

3. `CHANGELOG.md` faylında "buraxılmayıb" yerinə versiyanı və tarixi yazın.
4. Pull request açın və birləşdirin.
5. Saytı [docs/DEPLOY.md](docs/DEPLOY.md) üzrə yayımlayın və yoxlayın. Vercel bu repozitoriyaya qoşulubsa, birləşdirmə özü yayımlayır.
6. Sayt düzgün işləyirsə, tag qoyun:

   ```bash
   git switch main
   git pull
   git tag v2.0.1
   git push origin v2.0.1
   ```

2.0.0 üçün nömrə artıq `package.json` faylındadır, ikinci addımda yalnız branch açın.
