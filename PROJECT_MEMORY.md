# PROJECT_MEMORY.md

## Current Status

Project: landing page for Егине Левоновна Унанян.

The project is intentionally separate from the old Codex workspace:

```text
C:/Users/Admin/Documents/yegine-unanyan-landing
```

Repository:

```text
https://github.com/pavelgalkin1985-dot/yegine-unanyan-landing
```

Published GitHub Pages URL:

```text
https://pavelgalkin1985-dot.github.io/yegine-unanyan-landing/
```

Prepared custom domain:

```text
https://psyxomedegine.ru/
```

Branch:

```text
main
```

Recent important commits:

- `9757a78 Build Yegine landing MVP`
- `ea1b356 Configure GitHub Pages base path`
- `b998182 Replace WhatsApp with MAX contact`
- `508acd5 Enable GitHub Pages workflow`
- `12a8ab0 Update Yegine portrait photos`
- `0bc896e Version Yegine portrait images`
- `631638a Document Yegine project memory`
- `ba96ce2 Add video reviews section`
- `64b4783 Update Yegine contact links`

## Final contact/bot status on 2026-07-04

Pavel manually checked the published website and Telegram bot flow; everything works. Waiting for client corrections.

Published URL:

```text
https://pavelgalkin1985-dot.github.io/yegine-unanyan-landing/
```

Working Telegram bot link used by the site:

```text
https://t.me/EgineunanyanBot?start=site
```

Important:

- The currently connected Telegram token belongs to `@EgineunanyanBot`.
- `@YegineUnanyanBot` is a different username and is not connected to the current Worker/token.
- If the client requires `@YegineUnanyanBot`, rename the active bot in BotFather or connect a token for that exact bot, then update `src/data/contacts.ts` and the bot Worker config.

Working contact buttons confirmed on the published site:

- Telegram CTA: `https://t.me/EgineunanyanBot?start=site`
- VK: `https://vk.ru/id698842200`
- MAX fallback: `tel:+79040844777`
- Phone: `tel:+79040844777`

The full Telegram bot application flow was checked from the site. Admin delivery was fixed by setting the bot Worker secret `ADMIN_TELEGRAM_IDS`; new applications now reach the admin.

## Custom domain preparation on 2026-07-04

The site was prepared for the client domain:

```text
psyxomedegine.ru
```

Implementation:

- Prepared custom domain value `psyxomedegine.ru`.
- `public-yegine/CNAME` was added after the apex domain started resolving to GitHub Pages through Google DNS.
- GitHub Pages custom domain was set to `psyxomedegine.ru` through the GitHub API on 2026-07-05.
- GitHub Pages HTTPS certificate is approved and `https_enforced=true`.
- Changed GitHub Pages workflow production build to `VITE_BASE_PATH=./` so the same artifact can load both from the repository URL and the custom domain during DNS propagation.
- Updated `index.html` canonical URL, `og:url`, `og:image`, schema.org `url`, and schema.org `image` to `https://psyxomedegine.ru/`.
- Added `CLIENT_DOMAIN_INSTRUCTIONS.md` with client-facing DNS steps.
- Updated `DOMAIN_SETUP.md` and `README.md`.

DNS state observed on 2026-07-05:

```text
psyxomedegine.ru      A 185.199.108.153 / 109.153 / 110.153 / 111.153 through Google DNS
www.psyxomedegine.ru  has no authoritative CNAME yet; Google DNS still cached old A 95.163.244.138
```

Client must correct `www` DNS. The screenshot showed the CNAME direction reversed. Correct record:

```text
CNAME www pavelgalkin1985-dot.github.io
```

After DNS propagates:

- Check normal resolver propagation for `https://psyxomedegine.ru/`; forced GitHub IP check already serves the correct site.
- Add/fix `www` CNAME and then check `https://www.psyxomedegine.ru/`.

## Positioning

Confirmed full name:

```text
Егине Левоновна Унанян
```

Current public positioning:

```text
Врач-терапевт | Психолог
```

Important legal/reputation guidance:

- Do not use "психиатр" as an active public specialization, service, or SEO keyword until accreditation is confirmed.
- Accreditation in psychiatry is expected later, not active now.
- Use careful wording around therapy, stress, dependent behavior, psychosomatics, crisis states, and burnout.
- Do not promise guaranteed recovery, "без срывов", "навсегда", or similar outcomes.
- Do not publish prices yet.
- Keep the site as an appointment/contact landing page.

Approved framing:

- врач-терапевт и психолог
- комплексная работа на стыке доказательной медицины, психологии и психотерапевтических подходов
- медицинский взгляд на состояние человека
- бережная работа с выгоранием, стрессом, зависимым поведением, психосоматическими проявлениями и кризисными состояниями
- индивидуальный маршрут помощи
- конфиденциальное пространство

## Content Structure

Current sections:

- Hero
- About
- Requests
- Trust / professional ethics
- Documents and education gallery
- Work formats
- ЭМОСКАН method
- Video reviews
- Reviews placeholders
- Confidentiality
- First meeting preparation
- Appointment/cancellation rules
- Final CTA and contacts

Prepared future blocks:

- Patient reviews
- Additional certificates/gallery

Do not invent universities, licenses, document numbers, dates, or credentials. Public document previews should keep sensitive serial/registration numbers masked unless the client explicitly approves publishing them.

## Contacts

Current single contact phone:

```text
+7 904 084 4777
```

Normalized phone href:

```text
tel:+79040844777
```

Contacts are centralized in:

```text
src/data/contacts.ts
```

Current policy:

- Telegram bot link is active and points to `https://t.me/EgineunanyanBot?start=site`.
- VK is active: `https://vk.ru/id698842200`.
- WhatsApp was removed completely.
- MAX is used instead of WhatsApp.
- MAX currently uses `tel:+79040844777` as a safe fallback.
- Do not invent a MAX deep link until client confirms the format/link/QR/bot.

## Images

Active public image directory:

```text
public-yegine/images/yegine/
```

Current active images:

```text
public-yegine/images/yegine/yegine-hero-20260621-v4.jpg
public-yegine/images/yegine/yegine-about-20260615-v3.jpg
public-yegine/images/documents/yegine-certificate-addiction-psychology-20260624-v1.jpg
public-yegine/images/documents/yegine-diploma-medical-specialist-20260624-v1.jpg
public-yegine/images/documents/yegine-diploma-psychological-consulting-20260705-v2.jpg
public-yegine/images/documents/yegine-diploma-psychiatry-20260705-v1.jpg
public-yegine/images/documents/yegine-diploma-therapy-internship-20260624-v1.jpg
```

Current image mapping:

- `yegine-hero-20260621-v4.jpg` - main hero photo from `IMG_2196.PNG`, Егине seated by a window in a dark suit.
- `yegine-about-20260615-v3.jpg` - about photo from `photo_2026-06-15_13-02-10.jpg`, Егине seated on a sofa in a light suit.
- `yegine-certificate-addiction-psychology-20260624-v1.jpg` - certificate preview from `PDF.pdf`.
- `yegine-diploma-medical-specialist-20260624-v1.jpg` - medical specialist diploma preview from `РОССИЙСКАЯ ФЕДЕРАЦИЯ.pdf`.
- `yegine-diploma-psychological-consulting-20260705-v2.jpg` - updated psychology/psychotherapy retraining diploma preview from `photo_2026-07-04_19-47-44.jpg`.
- `yegine-diploma-psychiatry-20260705-v1.jpg` - psychiatry professional retraining diploma preview from `photo_2026-07-04_19-47-44 (2).jpg`.
- `yegine-diploma-therapy-internship-20260624-v1.jpg` - therapy internship diploma preview from `РОССИЙСКАЯ.pdf`.

Document update on 2026-07-05:

- Replaced the old psychological consulting diploma image with the new 2024 diploma photo.
- Added the 2025 psychiatry professional retraining diploma as a document card.
- On 2026-07-06, tightened the appointment/cancellation rule cards by removing the forced card min-height for `.policy-list li`.
- On 2026-07-06, remasked open serial/registration numbers on the psychological consulting and psychiatry diploma previews with light paper-colored plaques.
- Main public positioning remains `Врач-терапевт | Психолог`; do not change header/SEO/services to active "психиатр" wording unless the client explicitly approves the positioning and regulatory wording.

Current source files are preserved in:

```text
assets-source/yegine-photos/
```

Important note:

- No AI face editing or generative changes should be applied to photos.
- Only technical resize/compression is allowed unless the client explicitly asks otherwise.
- Use versioned filenames for photo replacements.

Cache policy:

- Use versioned filenames for photo replacements.
- Avoid replacing a client-facing image under the same old URL if the goal is to bypass browser/GitHub Pages cache.

Old image names no longer used:

```text
yegine-hero.jpg
yegine-about.jpg
yegine-portrait.jpg
yegine-hero-20260615-v2.jpg
yegine-about-20260615-v2.jpg
```

Image manifest:

```text
IMAGE_MANIFEST.md
```

## SEO And Deploy

Current SEO title:

```text
Егине Унанян - врач-терапевт и психолог
```

Current description:

```text
Комплексная помощь при выгорании, стрессе, зависимом поведении, психосоматике и кризисных состояниях. Онлайн и оффлайн прием, конфиденциально.
```

Current canonical:

```text
https://psyxomedegine.ru/
```

Canonical and Open Graph URLs are already prepared for the custom domain.

GitHub Pages repo deploy base:

```text
VITE_BASE_PATH=./
```

Workflow:

```text
.github/workflows/deploy-pages.yml
```

The workflow was updated so Pages can be configured for GitHub Actions deploy.

Custom domain preparation:

```text
DOMAIN_SETUP.md
```

Custom domain is confirmed and `public-yegine/CNAME` is present.

## Reviews

Current review sources:

- Telegram: `https://t.me/otzivieginelevonovni`
- ПроДокторов: `https://prodoctorov.ru/moskva/vrach/900369-unanyan/`

The site uses short, privacy-safe paraphrased review cards from publicly visible ПроДокторов reviews.

Telegram web-view is linked as a source, but the visible review content in the checked posts was mostly image screenshots and short captions, so text was not manually transcribed into review cards.

## Video Reviews

Video reviews were added and deployed in commit:

```text
ba96ce2 Add video reviews section
```

Published URL checked with cache-busting:

```text
https://pavelgalkin1985-dot.github.io/yegine-unanyan-landing/?v=ba96ce2
```

Source files supplied by the client were in:

```text
C:/Users/Admin/Downloads/Егине отзывы/Егине отзывы/
```

Original files:

```text
-1155108887173337729.mp4
1782822504596838.mp4
1782825994414658.mp4
IMG_5093.mov
```

Important implementation decision:

- Do not commit original raw videos to the repository. They were too large for a GitHub Pages landing page: about 86 MB, 780 MB, 304 MB, and 2 GB.
- Committed only optimized web versions and poster images.
- Videos are H.264 `.mp4`, vertical 9:16, width 540 px, AAC audio, `+faststart`.
- The page uses `<video controls playsInline preload="metadata">` so the browser loads only metadata/posters until the visitor presses play.

Active public video files:

```text
public-yegine/videos/reviews/yegine-review-01.mp4
public-yegine/videos/reviews/yegine-review-01.jpg
public-yegine/videos/reviews/yegine-review-02.mp4
public-yegine/videos/reviews/yegine-review-02.jpg
public-yegine/videos/reviews/yegine-review-03.mp4
public-yegine/videos/reviews/yegine-review-03.jpg
public-yegine/videos/reviews/yegine-review-04.mp4
public-yegine/videos/reviews/yegine-review-04.jpg
```

Optimized approximate sizes:

```text
yegine-review-01.mp4 - 5.76 MB
yegine-review-02.mp4 - 6.18 MB
yegine-review-03.mp4 - 3.61 MB
yegine-review-04.mp4 - 11 MB
```

Section logic:

- Section id: `#video-reviews`.
- Navigation item: `Видео`.
- Desktop layout: 2x2 cards for readable long testimonial copy.
- Tablet layout: 2 cards.
- Mobile layout: 1 card.
- Video copy and file paths are centralized in `src/data/siteContent.ts` as `videoReviews`.
- Markup is in `src/App.tsx`.
- Styling is in `src/styles.css`.

Video review text update on 2026-07-06:

- Removed technical labels like `Видеоотзыв 01`.
- Each card now uses a human story format: title with name, quote, `До терапии`, `После терапии`.
- Current stories: Анна, Анжелика, Никита, Марина.

Verification completed after deploy:

- `npm run typecheck` passed.
- `npm run lint` passed.
- `npm run build` passed.
- GitHub Pages workflow `28702977579` passed.
- Published page contains the video section and 4 videos.
- Desktop check: 4 columns, no horizontal overflow.
- Mobile check: 1 column, no horizontal overflow.
- Direct video URL check returned `HTTP 200` for:

```text
https://pavelgalkin1985-dot.github.io/yegine-unanyan-landing/videos/reviews/yegine-review-04.mp4
```

## Verification Checklist

Before committing/deploying changes, run:

```bash
npm run typecheck
npm run lint
npm run build
```

After deploy, verify:

- GitHub Actions deploy is successful.
- Pages URL returns HTTP 200.
- Desktop and mobile render without console errors.
- No horizontal overflow.
- Images load and use the expected versioned filenames.
- Telegram / MAX / VK are visible.
- `+7 904 084 4777` is visible.
- WhatsApp / `wa.me` are absent.
- Active psychiatry wording is absent.
- Prices are absent.
- Legacy SUP/LabX/videoeditor assets are absent.

Useful commands:

```bash
git status --short
git log --oneline --max-count=5
gh run list --limit 5
curl.exe -I https://pavelgalkin1985-dot.github.io/yegine-unanyan-landing/
```

## Known Follow-Ups

## SEO and hero layout update on 2026-07-11

- Updated the primary title and descriptions for the custom domain `psyxomedegine.ru`: `Егине Унанян — врач-терапевт и психолог | Онлайн и очно`.
- Added indexation controls in `public-yegine/robots.txt` and the canonical one-page sitemap in `public-yegine/sitemap.xml`.
- Added visible-content-aligned schema.org data for the website and specialist; it deliberately does not describe Egine as an active psychiatrist or promise treatment outcomes.
- Added Open Graph and Twitter metadata for sharing previews.
- In the top facts row, `.hero-copy` is now a CSS container. At constrained desktop widths the facts reflow to two columns, preventing the long `Конфиденциальность` label from leaving its card; mobile keeps the existing single-column layout.
- Renamed the navigation item from `Видео` to `Видеоотзывы`.

Remaining search launch step after publication: add and verify `https://psyxomedegine.ru/` in Google Search Console and Яндекс Вебмастер, then submit `https://psyxomedegine.ru/sitemap.xml`. This requires access to Egine's accounts and cannot be completed from the repository alone.

The full client-facing setup is documented in `SEO_CLIENT_INSTRUCTIONS.md`. It uses DNS TXT confirmation because the client owns the domain and can complete it independently without GitHub access. Yandex Metrika is intentionally deferred until the client creates a counter and supplies only its public numeric ID; do not enable session replay features by default for this health-related site.

- If the client provides a Telegram Business link, decide whether it should replace the bot CTA.
- If the client requires the bot username `@YegineUnanyanBot`, rename/connect the correct bot and update site + Worker.
- Replace MAX `tel:+79040844777` with a real MAX personal link like `https://max.ru/u/...` only after the client provides it.
- Wait for client DNS changes and finish GitHub Pages custom domain/HTTPS verification for `psyxomedegine.ru`.
- Add approved patient reviews.
- Possibly replace the second photo with a cleaner original without the `3/3` marker if client sends one.
- Consider updating GitHub Actions versions if Node 20 action deprecation warnings become blocking.
