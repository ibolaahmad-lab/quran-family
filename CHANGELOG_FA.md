# تغییرات

## v3_r119
- **رفع:** `APP_BUILD` از `v3_r116` به `v3_r119` تغییر کرد تا با `build.json` هم‌خوان باشد؛ قبلاً در هر نشست تازه کش‌ها و Service Worker پاک می‌شدند.
- **رفع:** `CACHE_NAME` در `sw.js` به `v3_r119` رسید و ارجاع‌های پیش‌ذخیره‌ی `pwa_installer.js` و `v3_enhancements.js` به‌روز شدند.
- **حذف تکرار:** منطق خودترمیم تکراری از `pwa_installer.js` حذف شد (نسخه‌ی `index.html` باقی است).
- **رفع:** شنونده‌ی Escape در `v3_enhancements.js` بیرون از شاخه‌ی `readyState` قرار گرفت؛ پشتیبانی از ویرایش‌پذیر (`isContentEditable`) اضافه شد.
- **حذف:** `qf_escape_fix.js` (وصله‌ی موقت بی‌ردیابی) حذف شد.
- **افزوده:** `tests/regression.test.cjs` با ۶ آزمون (بدون وابستگی؛ `node --test tests/`).
- **افزوده:** `AUDIT_REPORT_FA.md`، `TEST_REPORT_FA.md`، `CHANGELOG_FA.md`.
