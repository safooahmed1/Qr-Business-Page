# Change Log — Template Foundation

## 2026-12-16 — TF-001
- Status: `done`
- Branch: `feature/F-001-template-foundation`
- Commit: `chore(TF-001): scaffold static project structure` (hash recorded in build log/report)
- Summary: أنشئ skeleton ثابت (`index.html` + مجلدات `assets/css|js|images` و`data` مع `.gitkeep`) بدون أي dependencies/frameworks.
- Evidence: `find . -maxdepth 3 -type f -not -path './.git/*' | sort` أظهر الملفات المطلوبة؛ `rg -n "react|jsx|wowjs|bootstrap" index.html assets` بدون نتائج.

## 2026-12-16 — TF-002
- Status: `done`
- Branch: `feature/F-001-template-foundation`
- Commit: `feat(TF-002): add semantic page shell and containers` (hash recorded in build log/report)
- Summary: بُني HTML semantic shell مع حاويات/metadata hooks المطلوبة (`#brand-logo`, `#business-name`, `#business-tagline`, `#links-container`, `#page-status`) وروابط favicon/CSS/JS module؛ بدون روابط أو بطاقات hardcoded.
- Evidence: source inspection + `rg` no URL/card hardcode; `python3 -m http.server` + curl => HTTP 200.

## 2026-12-16 — TF-003
- Status: `done`
- Branch: `feature/F-001-template-foundation`
- Commit: `feat(TF-003): implement modern premium base styles` (hash recorded in build log/report)
- Summary: أضيفت أنماط Modern Premium الأساسية في `assets/css/style.css` مع CSS theme variables (`--color-primary/bg/text` وغيرها)، تنسيق hero/links/status/footer، وحالات hover/focus للبطاقات.
- Evidence: `rg` لا توجد dependencies محظورة؛ local static serve أعاد HTTP 200 لـ `index.html` و`assets/css/style.css`.

## 2026-12-16 — TF-004
- Status: `done`
- Branch: `feature/F-001-template-foundation`
- Commit: `feat(TF-004): add responsive mobile-first layout` (hash recorded in build log/report)
- Summary: أضيفت قواعد responsive mobile-first (420/768/1200)، منع overflow (`overflow-x:hidden`)، تحسين مسافات الموبايل، واستخدام `100svh`.
- Evidence: static serve HTTP 200; headless Chrome screenshots at 360x800/390x844/768x1024/1440x900 (`/tmp/qr-360.png`,`/tmp/qr-390.png`,`/tmp/qr-768.png`,`/tmp/qr-1440.png`) reviewed; no horizontal overflow indicators.

## 2026-12-16 — TF-005
- Status: `done`
- Branch: `feature/F-001-template-foundation`
- Commit: `feat(TF-005): add initial-load reveal animations` (hash recorded in build log/report)
- Summary: أضيفت حركة initial-load فقط (logo أولاً ثم المحتوى، وبطاقات `.reveal-card` بتتابع) عبر CSS keyframes + hooks (`is-ready/reveal-*`) مع fallback لـ `prefers-reduced-motion`.
- Evidence: `rg` no WOW/scroll triggers; headless screenshots at 100ms vs 1200ms (`/tmp/qr-anim-100.png`, `/tmp/qr-anim-1200.png`) show progression.

## 2026-12-16 — TF-006
- Status: `done`
- Branch: `feature/F-001-template-foundation`
- Commit: `feat(TF-006): add default logo asset and favicon wiring` (hash recorded in build log/report)
- Summary: أضيف أصل الشعار الافتراضي `assets/images/logo.png` (placeholder PNG قابل للاستبدال لكل عميل) مع تأكيد ربط favicon و`#brand-logo` + alt fallback.
- Evidence: `file`/PIL confirm 256x256 PNG; static serve HTML 200 and logo 200 (`image/png`, 4683 bytes); headless screenshot `/tmp/qr-tf006.png`.

## 2026-12-20 — F-001 merge
- Status: `merged`
- Branch: `feature/F-001-template-foundation` → `main`
- Merge: fast-forward/main created at `46b6da5` (main did not exist before)
- Summary: دُمجت F-001 بالكامل في `main` بعد اكتمال TF-001..TF-006 وتحديث سجلات التسليم.
- Evidence: post-merge static serve returned `index.html` 200 `text/html`, `style.css` 200 `text/css`, `logo.png` 200 `image/png`; banned-deps `rg` returned no matches.
