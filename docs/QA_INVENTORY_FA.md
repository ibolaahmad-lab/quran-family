# سیاهه‌ی کامل اجزای رابط کاربری (Live DOM QA Inventory) — quran-family

- **شاخه:** `quran-family-next` (`v3_r120`)
- **روش استخراج:** اجرای زنده‌ی برنامه روی `http://127.0.0.1:8090/index.html` در مرورگر Chromium (Playwright)، عبور از قفل با مقدار آزمایشی فیکسچر (`tests/e2e/fixtures.cjs` — بدون هیچ کد واقعی)، باز کردن تمام نماها، زیرنماها، کشو، شیت‌ها و مودال‌ها و پیمایش مستقیم DOM زنده (`4352` گره DOM، `69` کانتینر).

## ۱. منوهای اصلی و زیرمنوها (Main Menus & Sub-Menus)

| شناسه پایدار | بخش منو | عنصر / انتخابگر DOM | برچسب زنده (DOM) | عملگر (`onclick`) |
|---|---|---|---|---|
| `NAV-B01` | نوار ناوبری پایین (Bottom Nav) | `#abnHome` | سەرەکی | `switchMainTab('home')` |
| `NAV-B02` | نوار ناوبری پایین (Bottom Nav) | `#abnMushaf` | مصحف | `switchMainTab('mushaf')` |
| `NAV-B03` | نوار ناوبری پایین (Bottom Nav) | `#abnHifz` | لەبەرکردن | `switchMainTab('hifz')` |
| `NAV-B04` | نوار ناوبری پایین (Bottom Nav) | `#abnSmartAudio` | دەنگی زیرەک | `switchMainTab('micTest')` |
| `NAV-B05` | نوار ناوبری پایین (Bottom Nav) | `#abnSearch` | گەڕان | `switchMainTab('search')` |
| `NAV-B06` | نوار ناوبری پایین (Bottom Nav) | `#abnMenu` | مێنۆ | `openAndroidDrawer()` |
| `NAV-T01` | نوار تب‌های بالا (Top Main Tabs) | `#tabBtnHome` | سەرەکی | `switchMainTab('home')` |
| `NAV-T02` | نوار تب‌های بالا (Top Main Tabs) | `#tabBtnMushaf` | ١. موصحەف و خوێندنەوە | `switchMainTab('mushaf')` |
| `NAV-T03` | نوار تب‌های بالا (Top Main Tabs) | `#tabBtnWordStudio` | ٢. ستۆدیۆی وشە بە وشە | `switchMainTab('hifz')` |
| `NAV-T04` | نوار تب‌های بالا (Top Main Tabs) | `#tabBtnMicTest` | ٣. تاقیکردنەوەی دەنگ و خوێندن | `switchMainTab('mic')` |
| `NAV-T05` | نوار تب‌های بالا (Top Main Tabs) | `#tabBtnTafsir` | ٤. تەفسیر و وەرگێڕانەکان | `switchMainTab('tafsir')` |
| `NAV-T06` | نوار تب‌های بالا (Top Main Tabs) | `#tabBtnHifzArchive` | ٥. پێشکەوتن و ئەرشیفی لەبەرکردن | `switchMainTab('memorized')` |
| `NAV-T07` | نوار تب‌های بالا (Top Main Tabs) | `#tabBtnRepetition` | ٦. خولی تکرار و مرور | `switchMainTab('repeat')` |
| `NAV-T08` | نوار تب‌های بالا (Top Main Tabs) | `#tabBtnQuiz` | ٧. تاقیکردنەوە و کوئیزی حفظ | `switchMainTab('quiz')` |
| `NAV-D01` | کشوی کناری (Side Drawer) | `button.neo3d-close-btn` | — | `closeAndroidDrawer()` |
| `NAV-D02` | کشوی کناری (Side Drawer) | `button.neo3d-pill-btn` | ڕێکخستنەکان | `openAppSettingsModal(); closeAndroidDrawer();` |
| `NAV-D03` | کشوی کناری (Side Drawer) | `button.neo3d-pill-btn` | گەڕان | `switchMainTab('search'); closeAndroidDrawer();` |
| `NAV-D04` | کشوی کناری (Side Drawer) | `div` | ستۆدیۆکانی قورئان مەسحەف · وشە بە وشە · تەفسیر | `toggleDrawerGroup('studios')` |
| `NAV-D05` | کشوی کناری (Side Drawer) | `div` | بەدواداچوون و تاقیکردنەوە خوێندنەوەی زیرەک · تاقیکردنەوەی حیفز | `toggleDrawerGroup('tracking')` |
| `NAV-D06` | کشوی کناری (Side Drawer) | `div` | 🤲 دەلیلولخەیرات و قەسیدەی بوردە دەلیلولخەیرات · قەسیدەی بوردە لەگەڵ دەنگ | `toggleDrawerGroup('duas')` |
| `NAV-D07` | کشوی کناری (Side Drawer) | `div` | وانەکانی حوجرە دەرس و وانە ئایینییەکان لە دەنگی مامۆستایان | `openHujraLessonsModal(); closeAndroidDrawer();` |
| `NAV-DS01` | زیرمنوی کشو: استودیوهای قرآن | `div.neo3d-hub-item-card` | مەسحەف و خوێندنەوە ٦٠٤ لاپەڕە · دەقی عوسمانی و سکانی مەدینە | `openItemFromDrawer('mushaf', null, 'studios');` |
| `NAV-DS02` | زیرمنوی کشو: استودیوهای قرآن | `div.neo3d-hub-item-card` | ستۆدیۆی وشە بە وشە شیکاری وشە · تەواوی ئایەتەکان · لەبەرکردن | `openItemFromDrawer('wordStudio', null, 'studios');` |
| `NAV-DS03` | زیرمنوی کشو: استودیوهای قرآن | `div.neo3d-hub-item-card` | تەفسیر و وەرگێڕانەکان تەفسیری ڕێبەر · پوختە · نامی و ئەوانی تر | `openItemFromDrawer('tafsir', null, 'studios');` |
| `NAV-DT01` | زیرمنوی کشو: پیگیری و آزمون حفظ | `div.neo3d-hub-item-card` | Smarte Rezitation & Hifz تاک ئایەت و بەردەوام بە مایکرۆفۆن | `openItemFromDrawer('micTest', null, 'tracking');` |
| `NAV-DT02` | زیرمنوی کشو: پیگیری و آزمون حفظ | `div.neo3d-hub-item-card` | تاقیکردنەوە و کوئیزی حیفز بە مایکرۆفۆن و هەڵبژاردنی وەڵام | `openItemFromDrawer('quiz', null, 'tracking');` |
| `NAV-DD01` | زیرمنوی کشو: دلائل‌الخیرات، برده و سنا | `div.neo3d-hub-item-card` | دەلیلولخەیرات هەموو حیزبەکانی ڕۆژانە لەگەڵ دەنگ | `openItemFromDrawer('dhikr', function(){ openSpiritualFeature('dalail_list'); }, 'duas');` |
| `NAV-DD02` | زیرمنوی کشو: دلائل‌الخیرات، برده و سنا | `div.neo3d-hub-item-card` | قەسیدەی بوردە هەموو ١٠ بەشەکەی بوردە بە دەنگ | `openItemFromDrawer('dhikr', function(){ openSpiritualFeature('burda_list'); }, 'duas');` |
| `NAV-DD03` | زیرمنوی کشو: دلائل‌الخیرات، برده و سنا | `div.neo3d-hub-item-card` | سەنا و سکاڵا ٨ بەشی دەنگدار لەگەڵ دەقی هاوکات | `openSanaSkalaModal(); closeAndroidDrawer();` |

## ۲. نماها، صفحات و بخش‌ها (Views, Pages & Sections)

| شناسه پایدار | انتخابگر DOM | نام نما / بخش | نحوه ورود |
|---|---|---|---|
| `VW-01` | `#familyLockScreen` | صفحه قفل دسترسی ۹ رقمی (Access Gate) | `بارگذاری اولیه پیش از بازگشایی نشست` |
| `VW-02` | `#paneHome` | صفحه اصلی (Home Dashboard): آیه روز، ویجت اوقات نماز، استیکرهای ختم/حفظ و اذکار/اسماءالحسنی | `switchMainTab('home') / #abnHome` |
| `VW-03` | `#paneMushaf (#mushafInteractiveStage)` | مصحف شریف — حالت متن عثمانی تعاملی (۶۰۴ صفحه) | `switchMainTab('mushaf') / #mushafModeInterBtn` |
| `VW-04` | `#paneMushaf (#mushafScanStage)` | مصحف شریف — حالت اسکن مصحف مدینه (تک‌صفحه و دوصفحه) | `onMushafScanModeClick() / #mushafModeScanBtn` |
| `VW-05` | `#paneMushaf (#mushafMurajaaStage)` | مصحف شریف — حالت مرور و حفظ (مصحف المراجعة) | `onMushafMurajaaModeClick() / #mushafModeMurajaaBtn` |
| `VW-06` | `#paneWordStudio (#wsNormalStage)` | استودیوی کلمه‌به‌کلمه و کل آیه (Word-by-Word Studio) | `switchMainTab('wordStudio') / #abnHifz` |
| `VW-07` | `#paneWordStudio (#wsRepetitionStage)` | استودیوی حفظ پله‌پله و تکرار آیه (Stufen-Hifz) | `setWordStudioMode('repetition') / switchMainTab('repeat')` |
| `VW-08` | `#paneMicTest (#tarteelFlowingVersesStage)` | استودیوی تلاوت هوشمند و تشخیص صوت — نمای صفحه کامل (Continuous) | `switchMainTab('micTest') / #abnSmartAudio` |
| `VW-09` | `#paneMicTest (#tarteelSingleVerseStage)` | استودیوی تلاوت هوشمند — نمای تک‌آیه (Single-Verse Focus) | `setTarteelReciteMode('single')` |
| `VW-10` | `#paneTafsir + #qkHub` | استودیوی تفسیر و ترجمه (Tafsir Studio & QkHub) | `switchMainTab('tafsir')` |
| `VW-11` | `#paneTafsir (Mawahib Book Mode)` | کتاب‌خوان مستقل مواهب الرحمن (۷ جلد) | `selectTafsirEdition('ar_mawahib')` |
| `VW-12` | `#paneTafsir (Ruh al-Maani Book Mode)` | کتاب‌خوان مستقل روح المعانی آلوسی (۳۰ جزء) | `selectTafsirEdition('ar_ruh')` |
| `VW-13` | `#paneTafsir (Nami Book Mode)` | کتاب‌خوان مستقل تفسیر نامی در استودیوی تفسیر | `selectTafsirEdition('nami')` |
| `VW-14` | `#paneTafsirPdf` | صفحه اختصاصی کتاب و متن تفسیر نامی (۳ جلد PDF + متن + صوت) | `switchMainTab('tafsirPdf')` |
| `VW-15` | `#paneHifzArchive` | آرشیو حفظ و نشان‌شده‌ها + پشتیبان‌گیری JSON | `switchMainTab('hifzArchive') / switchMainTab('memorized')` |
| `VW-16` | `#paneRepetition` | نمای دوره تکرار | `switchMainTab('repetition')` |
| `VW-17` | `#paneQuiz` | استودیوی آزمون و کوئیز حفظ (Sheikh Quiz — صوتی و میکروفون) | `switchMainTab('quiz')` |
| `VW-18` | `#paneTajweed` | آکادمی قواعد تجوید (۶ دسته‌بندی + مثال صوتی) | `renderDedicatedTajweed()` |
| `VW-19` | `#paneDictionary` | فرهنگ واژگان موضوعی قرآن کریم (۷ دسته + پخش صوت آیه) | `renderDedicatedDictionary()` |
| `VW-20` | `#paneKhatm` | برنامه‌ریز سه‌بعدی ختم قرآن (۳۰/۶۰/۹۰ روزه + جدول ۳۰ جزء) | `switchMainTab('khatm')` |
| `VW-21` | `#paneDhikr (duas_reader)` | مرکز اذکار، ادعیه قرآنی، تسبیحات و ۹۹ نام مبارک خدا (۱۰۵ مورد) | `switchMainTab('dhikr') -> openSpiritualFeature('duas_reader')` |
| `VW-22` | `#paneDhikr (dalail_list / chapter)` | دلائل‌الخیرات (احزاب روزانه + دعای افتتاح و ختم + اسماء) | `openSpiritualFeature('dalail_list')` |
| `VW-23` | `#paneDhikr (burda_list / chapter)` | قصیده برده بوصیری (۱۰ فصل با همگام‌سازی صوت بیت‌به‌بیت) | `openSpiritualFeature('burda_list')` |
| `VW-24` | `#paneBookmarks` | نمای نشانک‌های ذخیره شده | `renderDedicatedBookmarks()` |
| `VW-25` | `#paneSearch` | صفحه جستجوی اختصاصی قرآن و فهرست ۱۱۴ سوره | `switchMainTab('search') / #abnSearch` |

## ۳. مودال‌ها، شیت‌ها، کشوها و پاپ‌آپ‌ها (Modals, Sheets, Drawers & Popups)

| شناسه پایدار | انتخابگر DOM | عنوان مودال / شیت | عملگر باز و بسته کردن |
|---|---|---|---|
| `MD-01` | `#androidSideDrawer + #androidDrawerBackdrop` | کشوی ناوبری اصلی و گروه‌های آکاردئونی | `openAndroidDrawer() / closeAndroidDrawer()` |
| `MD-02` | `#prayerSettingsModal` | شیت تنظیمات اوقات نماز، شهر، صدای مؤذن و حالت اعلان ۵ نماز | `openPrayerSettingsModal() / closePrayerSettingsModal()` |
| `MD-03` | `#tshOverlay` | شیت شیشه‌ای انتخاب منبع تفسیر (۱۴ تفسیر در ۴ زبان + دانلود آفلاین + علاقه‌مندی) | `openTafsirSourcePickerModal() / closeTafsirSourcePickerModal()` |
| `MD-04` | `#tafsirSourcePickerModal` | مودال پشتیبان انتخاب منبع تفسیر در DOM پایه | `openTafsirSourcePickerModal()` |
| `MD-05` | `#surahPickerModal` | مودال انتخاب و جستجوی سریع ۱۱۴ سوره | `openSurahPickerFor(ctx) / closeSurahPickerModal()` |
| `MD-06` | `#mushafDesignModal` | شیت طراحی مصحف (قلم، اندازه، ضخامت مرکب، رنگ کاغذ، تجوید، پوشش حفظ) | `openMushafDesignSheet() / closeMushafDesignSheet()` |
| `MD-07` | `#typographyModal` | مودال تایپوگرافی و قلم‌های مصحف (۵ قلم + تم کاغذ) | `openTypographyModal() / closeTypographyModal()` |
| `MD-08` | `#appSettingsModal` | مودال تنظیمات برنامه (۴ زبان، ۴ تم Neo-3D، تقویت صدا، دانلود آفلاین صوت قاری) | `openAppSettingsModal() / closeAppSettingsModal()` |
| `MD-09` | `#namiPdfModal` | مودال تمام‌صفحه کتاب PDF و متن تفسیر نامی (۳ جلد + زوم + صوت) | `openTafsirNamiPdfModal() / closeTafsirNamiPdfModal()` |
| `MD-10` | `#tarteelMistakesSheetModal` | شیت تنظیمات خطایابی هوش مصنوعی و گزارش اشتباهات تلاوت | `openTarteelMistakesSheet() / closeTarteelMistakesSheet()` |
| `MD-11` | `#voiceEngineModal` | مودال انتخاب و مدیریت موتور تشخیص صوت (Quran ASR Small / Tarteel Whisper / Google Speech) | `QuranVoiceAI.openEngineModal() / QuranVoiceAI.closeEngineModal()` |
| `MD-12` | `#cpQariOv` | شیت انتخاب قاری و دانلود آفلاین سوره (CornerPlayer Qari Sheet) | `CornerPlayer.open()` |
| `MD-13` | `#hujraLessonsModal` | مودال سه‌سطحی درس‌های حجره (ماموستا هادی احمدی — ۸ کتاب، ۳۹۵ درس) | `openHujraLessonsModal() / QuranHujra.closeModal()` |
| `MD-14` | `#hujraInAppPlayerModal` | پخش‌کننده‌ی درون‌برنامه‌ای صوتی و ویدیویی درس‌های حجره | `QuranHujra.openLesson(...) / QuranHujra.goBack()` |
| `MD-15` | `#sanaSkalaModal + #sanaCalPanel` | مودال صوتی و متنی همگام «سنا و سکالا» (۸ بخش + پنل کالیبراسیون زمان) | `openSanaSkalaModal() / closeSanaSkalaModal()` |
| `MD-16` | `#pwaSmartInstallOverlay` | شیت هوشمند نصب برنامه (PWA Install Prompt برای Android/Chrome و راهنمای iOS) | `PWAInstaller.showPrompt(true) / PWAInstaller.dismiss()` |
| `MD-17` | `#dalailSettingsModal` | مودال تنظیمات دلائل‌الخیرات (ترجمه انگلیسی/فارسی، اندازه قلم، رسم‌الخط) | `openDalailSettingsModal() / closeDalailSettingsModal()` |
| `MD-18` | `#burdaSettingsModal` | مودال تنظیمات قصیده برده (ترجمه انگلیسی، اندازه قلم، رسم‌الخط) | `openBurdaSettingsModal() / closeBurdaSettingsModal()` |
| `MD-19` | `#khatmPlannerModal` | مودال محاسبه‌گر سریع برنامه ختم | `closeKhatmPlannerModal()` |
| `MD-20` | `#tajweedAcademyModal` | مودال آکادمی تجوید | `closeTajweedAcademyModal()` |
| `MD-21` | `#dhikrDuaModal` | مودال شمارنده ذکر و دعا | `closeDhikrDuaModal()` |
| `MD-22` | `#quranDictionaryModal / #quranSearchModal / #bookmarksModal` | مودال‌های کمکی واژه‌نامه، جستجو و نشانک‌ها | `closeQuranDictionaryModal() / closeQuranSearchModal() / closeBookmarksModal()` |

## ۴. پخش‌کننده‌های صوتی و کنترل‌های آن‌ها (Audio Players & Controls)

| شناسه پایدار | پخش‌کننده | کانتینر / شیء صوتی | کنترل‌های موجود در DOM زنده |
|---|---|---|---|
| `AP-01` | پخش‌کننده‌ی بخش مصحف | `#mushafSectionPlayer` | پخش/توقف (`#mushafPlayBtn`)، آیه قبل (`playPrevAyah`)، آیه بعد (`playNextAyah`)، نوار پیشرفت/جستجو (`#mushafPlayerProgressBarTrack` -> `seekQuranAudio`)، تکرار (`cycleRepeatTarget`)، سرعت (`#mushafPlayerSpeedSelect`)، انتخاب قاری (`#mushafToolbarQariSelect`) |
| `AP-02` | داک صوتی سراسری | `body (.dock-play-btn / #dockQariSelect)` | پخش/توقف (`toggleMainAudioPlay`)، آیه قبل/بعد (`playPrevAyah`/`playNextAyah`)، تکرار (`1×/3×/5×/10×/∞`)، سرعت (`#dockSpeedSelect`/`#audioSpeedSelect`)، قاری (`#dockQariSelect`/`#qariSelect`)، پخش خودکار (`#autoplayToggle`)، بسم‌الله (`#bismillahPrefixToggle`) |
| `AP-03` | پخش‌کننده‌ی استودیوی کلمه‌به‌کلمه | `#wsNormalStage` | انتخاب قاری (`#wsPlayerQariSelect`)، پخش هر آیه (`#ws-play-btn-S-A` -> `toggleWordStudioAyahAudio`)، چرخه تکرار ۱× تا ۵× (`#ws-repeat-btn-S-A`)، ضربه روی هر کلمه برای تلفظ تک‌کلمه |
| `AP-04` | پخش‌کننده‌ی حفظ پله‌پله (تکرار) | `#wsRepetitionStage` | پخش/توقف (`#repPlayMainBtn` / `#repArabicDisplay` -> `toggleRepetitionPlay`)، آیه قبل (`repPrevAyah`)، آیه بعد (`repNextAyah`)، چرخه تکرار (`#repLoopCycleBtn`) |
| `AP-05` | پخش‌کننده‌ی راهنمای شیخ در استودیوی تلاوت | `#paneMicTest` | دکمه گوش دادن به قاری (`#tarteelSheikhHelpBtn` -> `playTarteelSheikhHelp`)، انتخاب قاری (`#tarteelQariTriggerBtn` / `#tarteelQariSelect`)، زنگ‌های WebAudio برای کلمه/تکمیل/خطا |
| `AP-06` | پخش‌کننده‌ی آیه‌ای استودیوی تفسیر | `#paneTafsir / #qkHub (currentTafsirAudio)` | پخش صوت آیه در کارت تفسیر (`playTafsirAyahNow` / `playSingleTafsirAyah`) و انتخاب/دانلود آفلاین قاری (`#cpQariOv`) |
| `AP-07` | پخش‌کننده‌ی صوتی تفسیر نامی (صفحه و مودال) | `#paneTafsirPdf / #namiPdfModal` | پخش/توقف (`#namiPlayBtn` و `#namiModalPlayBtn` -> `toggleTafsirNamiAudio`)، ۱۵ ثانیه عقب/جلو (`tafsirNamiSeek(-15/+15)`)، انتخاب قاری (`#namiDedicatedQariSelect`) |
| `AP-08` | پخش‌کننده‌ی آزمون شیخ (کوئیز حفظ) | `#paneQuiz` | پخش آیه پرسش (`playSheikhQuizPromptAudio`)، پخش ادامه آیه برای راهنمایی (`playSheikhQuizHelpContinuation`)، توقف (`stopSheikhQuizAllAudio`) |
| `AP-09` | پخش‌کننده‌ی کارت آیه روز و استیکرهای صفحه اصلی | `#paneHome` | تلاوت آیه روز (`#sacredDailyAyahCard` -> `toggleDailyVerseAudio`)، اذکار صبح/عصر/دعای مرکزی (`playAdhkarAudio`)، ۹۹ نام خدا (`#stickerAsmaaAllahCard`) |
| `AP-10` | پخش‌کننده‌ی ادعیه، اذکار و اسماءالحسنی | `#paneDhikr (duas_reader)` | پخش صوت هر دعا (`playSpecificDuaAudio`)، خوانش صوتی (`speakCurrentCleanDua` / `speakSingleAsmaaName`)، پخش کامل اسماءالحسنی (`toggleAsmaaAllahAudio`) |
| `AP-11` | پخش‌کننده‌ی صوتی دلائل‌الخیرات | `#paneDhikr (dalail_chapter)` | پخش/توقف حزب روزانه (`toggleDalailChapterAudio`)، پرش زمانی روی فرازها (`playDalailFromTime`)، توقف (`stopDalailAudio`) |
| `AP-12` | پخش‌کننده‌ی صوتی قصیده برده | `#paneDhikr (burda_chapter)` | پخش/توقف فصل (`#burdaMainPlayBtn` -> `toggleBurdaChapterAudio`)، پخش همگام از بیت انتخابی (`playBurdaFromTime`)، توقف (`stopBurdaAudio`) |
| `AP-13` | پخش‌کننده‌ی همگام سنا و سکالا | `#sanaSkalaModal` | پخش/توقف (`#sanaPlayBtn`)، نوار جستجو (`#sanaSeek`)، ۱۰ ثانیه عقب/جلو (`#sanaBackBtn`/`#sanaFwdBtn`)، بند قبل/بعد (`#sanaPrevBandBtn`/`#sanaNextBandBtn`)، سرعت (`#sanaSpeedBtn`)، ۸ چیپ بخش (`#sanaPartChips`)، کالیبراسیون (`#sanaCalOffset`/`#sanaCalScale`) |
| `AP-14` | پخش‌کننده‌ی درس‌های حجره و پیش‌نمایش اذان و مثال تجوید | `#hujraInAppPlayerModal / #prayerSettingsModal / #paneDictionary` | پخش صوت درس (`#hujraHtml5Audio` + تغییر حالت صوت/ویدیو + سرعت)، پیش‌نمایش ۶ صدای اذان (`#mawaqitPlayBtn_*` -> `playOrStopMawaqitAdhan`)، پخش صوت آیات مثال تجوید/واژه‌نامه (`playTajweedExampleAudio`) |

## ۵. پیوندهای PDF و منابع خارجی (PDF & External Resource Links)

| شناسه پایدار | نوع منبع | مسیر / URL | محل فراخوانی در برنامه |
|---|---|---|---|
| `LK-01` | PDF محلی (جلد ۱ تفسیر نامی) | `tafsir_nami_vol1.pdf (سوره‌های ۱ تا ۹ — ۵۷۶ صفحه)` | #paneTafsirPdf (#namiDedicatedVol1Btn) و #namiPdfModal (#namiVol1Btn) |
| `LK-02` | PDF محلی (جلد ۲ تفسیر نامی) | `tafsir_nami_vol2.pdf (سوره‌های ۱۰ تا ۲۸ — ۴۹۶ صفحه)` | #paneTafsirPdf (#namiDedicatedVol2Btn) و #namiPdfModal (#namiVol2Btn) |
| `LK-03` | PDF محلی (جلد ۳ تفسیر نامی) | `tafsir_nami_vol3.pdf (سوره‌های ۲۹ تا ۱۱۴ — ۶۴۶ صفحه)` | #paneTafsirPdf (#namiDedicatedVol3Btn) و #namiPdfModal (#namiVol3Btn) |
| `LK-04` | میانبر باز کردن PDF تفسیر نامی از شیت/هاب تفسیر | `openTafsirNamiPdfModalForSurah(surah)` | #tshOverlay (قرص PDF)، #qkOpenNamiPdf و دکمه کتێبی تەفسیری نامی در #paneTafsir |
| `LK-05` | پیوند خارجی YouTube (پلی‌لیست تفسیر نامی) | `https://www.youtube.com/playlist?list=PLCliBIDpUyfbT6P6LSHuyCBVMSGada1y9` | کارت a.yt-playlist-card در DOM |
| `LK-06` | پیوند خارجی YouTube (پلی‌لیست عبدالکریم دیوان) | `https://www.youtube.com/playlist?list=PLCdKzsWeICBpC6V2Y4OTybPcVia47kdWn` | کارت a.yt-playlist-card در DOM |
| `LK-07` | پیوند خارجی YouTube (کانال ماموستا هادی احمدی) | `https://www.youtube.com/@mamosta.hadi.ahmadi` | کارت استاد در #hujraLessonsModal (target="_blank" rel="noopener") |
| `LK-08` | پیوند خارجی Telegram (کانال ماموستا هادی احمدی) | `https://t.me/mamosa_hadi` | کارت استاد در #hujraLessonsModal (target="_blank" rel="noopener") |
| `LK-09` | پخش ویدیویی درون‌برنامه‌ای درس‌های حجره | `https://www.youtube-nocookie.com/embed/...` | iframe داخل #hujraInAppPlayerModal در حالت ویدیو |
| `LK-10` | صوت ابری درس‌های حجره (Cloudflare R2 / آرشیو صوتی) | `HUJRA_SCHOLARS_DATA audioUrl (.mp3 / .m4a)` | #hujraHtml5Audio در #hujraInAppPlayerModal |
| `LK-11` | صوت تلاوت آیات قاریان آنلاین | `https://everyayah.com/data/<Qari>/<SSSAAA>.mp3` | پخش‌کننده‌های مصحف، کلمه‌به‌کلمه، تفسیر، کوئیز و دانلودر آفلاین |
| `LK-12` | صوت تفسیر نامی و سنا و سکالا و اذان‌های محلی | `audio/... (فایل‌های صوتی محلی مخزن)` | #prayerSettingsModal، #sanaSkalaModal، #paneDhikr و تفسیر نامی |
| `LK-13` | API و داده‌های تفاسیر آنلاین برای دانلود در QkHub | `tafsir_hub.js / fetchAuthenticGermanTafsir (قرآن/تفسیر آنلاین)` | دکمه دانلود (⤓) در #tshOverlay برای تفاسیر غیرباندل |
| `LK-14` | مدل آفلاین Quran ASR Small (۳۶ مگابایت) | `https://huggingface.co/Abdou/quran-asr-small/resolve/main/...` | #voiceEngineModal (#asr5SmallDl -> quran_asr_small_worker.js) |
| `LK-15` | مدل و زمان‌اجرای Tarteel Offline Whisper | `https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.4.0/... + آینه مدل‌ها` | #voiceEngineModal (preloadOfflineModel -> quran_offline_whisper_worker.js) |
| `LK-16` | پراکسی ابری رونویسی صوت (Cloudflare Worker) | `window.QURAN_GROQ_PROXY_URL (/api/transcribe)` | quran_voice_ai_engine.js (غیرفعال به‌صورت پیش‌فرض تا تنظیم پراکسی واقعی) |

## ۶. فهرست تفصیلی همه‌ی دکمه‌ها، کلیدها، لغزنده‌ها، انتخابگرها و ورودی‌ها (Live DOM Controls)

### قفل دسترسی (#familyLockScreen)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `G01-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 1 | `handlePinKey('1')` |
| `G01-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 2 | `handlePinKey('2')` |
| `G01-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 3 | `handlePinKey('3')` |
| `G01-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 4 | `handlePinKey('4')` |
| `G01-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 5 | `handlePinKey('5')` |
| `G01-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 6 | `handlePinKey('6')` |
| `G01-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 7 | `handlePinKey('7')` |
| `G01-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 8 | `handlePinKey('8')` |
| `G01-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 9 | `handlePinKey('9')` |
| `G01-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | ✕ | `clearPinInput()` |
| `G01-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | 0 | `handlePinKey('0')` |
| `G01-C12` | دکمه / کارت کلیک‌پذیر (Button) | `<button .lock-key>` | سڕینەوە | `deletePinLast()` |

### صفحه اصلی (#paneHome)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V01-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#sacredDailyAyahCard` | فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ کەواتە یادی من بکەن | `toggleDailyVerseAudio()` |
| `V01-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#dailyVerseShuffleBtn` | تعویض آیه (آیه بعدی / تصادفی) | `event.stopPropagation(); shuffleNextDailyVerse(this);` |
| `V01-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | 🤲 أَذْكَارُ المَسَاءِ | `playAdhkarAudio('evening')` |
| `V01-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | دعای مبارک (پخش / توقف) | `playAdhkarAudio('center')` |
| `V01-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | 🤲 أَذْكَارُ الصَّبَاحِ | `playAdhkarAudio('morning')` |
| `V01-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#stickerAsmaaAllahCard` | أَسْمَاءُ اللَّهِ الحُسْنَى تلاوت ۹۹ نام خدا | `playAdhkarAudio('asmaa')` |

### ویجت اوقات نماز صفحه اصلی (#homePrayerTimesWidget)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V01W-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#ptSettingsTriggerBtn` | Settings / ڕێکخستنەکان | `openPrayerSettingsModal()` |
| `V01W-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | 🇩🇪 Berlin • کاتی نوێژەکان | `openPrayerSettingsModal()` |

### استیکرهای ختم و ادامه مطالعه (#homeTwinStickersWidget)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V01S-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#homeStickerKhatmProgress` | حفز و خەتم 0 / ٦٠٤ ل. 0.0% پێشکەوتن لەبەرکراو و خوێندراوە ستۆدیۆی لەبەرکردن ➔ | `switchMainTab('khatm')` |
| `V01S-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#homeStickerContinueReading` | خوێندنەوە بەشی 1 سوورەتی ٱلْفَاتِحَةِ لاپەڕە 1 · ئایەتی 1 موسحەف ➔ | `switchMainTab('wordStudio')` |

### نوار ابزار مصحف (#paneMushaf)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V02-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | پاشەکەوتکردنی لاپەڕە لە خەتم و گەڕانەوە | `saveCurrentMushafPageToKhatmAndReturn()` |
| `V02-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafFullscreenExitPill` | گەڕانەوە (ESC) | `toggleMushafFullscreen(false)` |
| `V02-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafModeInterBtn` | دەق | `onMushafTextModeClick()` |
| `V02-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafModeScanBtn` | سکان | `onMushafScanModeClick()` |
| `V02-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafModeMurajaaBtn` | موسحەفی موراجەعە | `onMushafMurajaaModeClick()` |
| `V02-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafSurahPickerTrigger` | 1. Al-Faatiha | `openSurahPickerFor('mushaf')` |
| `V02-C07` | ورودی (number) | `#mushafPageNumberInput` | — | `—` |
| `V02-C08` | انتخابگر (Select) | `#mushafToolbarQariSelect` | 🎙️ Alafasy (العفاسي) 🎙️ دەنگی نامی (م. مودەڕڕیس) 🎙️ Al-Hussary (الحصري) 🎙️ A | `onQariChanged(this.value)` |
| `V02-C09` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafStarBtn` | Im Hifz-Archiv markieren / نیشانه‌کردن | `toggleCurrentSectionStar('Muṣḥaf')` |
| `V02-C10` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafToolbarTajweedBtn` | تەجوید | `toggleTajweed()` |
| `V02-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | دیزاین | `openMushafDesignSheet()` |
| `V02-C12` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafKhatmBtn` | خەتم | `switchMainTab('khatm')` |
| `V02-C13` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafToolbarFullscreenBtn` | Vollbild-Lesemodus (Text & Scan) | `toggleMushafFullscreen()` |

### صحنه تعاملی مصحف (#mushafInteractiveStage)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V02I-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ► | `jumpToPage(state.currentPage - 1)` |
| `V02I-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ◄ | `jumpToPage(state.currentPage + 1)` |

### صحنه اسکن مصحف (#mushafScanStage)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V02S-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | ◄ لاپەڕەی پێشوو | `jumpToPage(state.currentPage - 1)` |
| `V02S-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | لاپەڕەی دواتر ► | `jumpToPage(state.currentPage + 1)` |
| `V02S-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#scanSingleBtn` | ١ لاپەڕە (تاک) | `setScanDoubleSpread(false)` |
| `V02S-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#scanDoubleBtn` | ٢ لاپەڕە (دوولا) | `setScanDoubleSpread(true)` |
| `V02S-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<div .scan-stage-container>` | — | `handleMushafScanClick(event)` |

### پخش‌کننده مصحف (#mushafSectionPlayer)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V02P-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafPlayerProgressBarTrack` | — | `seekQuranAudio(event, this)` |
| `V02P-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | Vorheriger Vers | `playPrevAyah()` |
| `V02P-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafPlayBtn` | Play / Pause | `toggleMushafAudioPlay()` |
| `V02P-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | Nächster Vers | `playNextAyah()` |
| `V02P-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | 1× | `cycleRepeatTarget('mushaf')` |
| `V02P-C06` | انتخابگر (Select) | `#mushafPlayerSpeedSelect` | 0.75× 1.0× 1.25× 1.5× | `changeSpeed(this.value)` |

### استودیوی کلمه‌به‌کلمه (#paneWordStudio)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V03-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#wsModeWbwBtn` | وشە بە وشە | `setWordStudioMode('wbw')` |
| `V03-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#wsModeFullBtn` | هەموو ئایەت | `setWordStudioMode('full')` |
| `V03-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#wsModeRepBtn` | لەبەرکردنی پلەپلە | `setWordStudioMode('repetition')` |

### صحنه عادی کلمه‌به‌کلمه (#wsNormalStage)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V03N-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#wsSurahPickerTrigger` | 1. Al-Faatiha (الفاتحة) | `openSurahPickerFor('wordstudio')` |
| `V03N-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ◄ | `goToWordStudioPrevPage()` |
| `V03N-C03` | ورودی (number) | `#wsPageNumberInput` | — | `onWordStudioPageInputChange(this.value)` |
| `V03N-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ► | `goToWordStudioNextPage()` |
| `V03N-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#wsStarBtn` | — | `toggleCurrentSectionStar('Wort-Studio')` |
| `V03N-C06` | انتخابگر (Select) | `#wsPlayerQariSelect` | 🎙️ مشاري العفاسي (Mishary Alafasy) 🎙️ محمود خليل الحصري (Al-Hussary) 🎙️ عبد ا | `onQariChanged(this.value)` |
| `V03N-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | [الگوی تکرارشونده: toggleVerseMemorized(surah, ayah)] Gelernt markieren | `event.stopPropagation(); toggleVerseMemorized(1, 1);` |
| `V03N-C08` | دکمه / کارت کلیک‌پذیر (Button) | `#ws-play-btn-1-1` | [الگوی تکرارشونده: toggleWordStudioAyahAudio(surah, ayah, idx)] گوێگرتن | `event.stopPropagation(); toggleWordStudioAyahAudio(1, 1, 0);` |
| `V03N-C09` | دکمه / کارت کلیک‌پذیر (Button) | `#ws-repeat-btn-1-1` | [الگوی تکرارشونده: cycleWordStudioAyahRepeat(surah, ayah, idx)] 1× | `event.stopPropagation(); cycleWordStudioAyahRepeat(1, 1, 0);` |

### صحنه تکرار حفظ پله‌پله (#wsRepetitionStage)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V03R-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#repeatSurahPickerTrigger` | ٱلْفَاتِحَةِ · Al-Faatiha | `openSurahPickerFor('repeat')` |
| `V03R-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#repStarBtn` | Merken | `toggleCurrentSectionStar('Wiederholung')` |
| `V03R-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ◄ | `repPrevAyah()` |
| `V03R-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ► | `repNextAyah()` |
| `V03R-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#repLoopCycleBtn` | 3× | `cycleStufenHifzRepeat()` |
| `V03R-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#repArabicDisplay` | بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ﴿١﴾ | `toggleRepetitionPlay()` |
| `V03R-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | Vorheriger Vers | `repPrevAyah()` |
| `V03R-C08` | دکمه / کارت کلیک‌پذیر (Button) | `#repPlayMainBtn` | Abspielen / Pause | `toggleRepetitionPlay()` |
| `V03R-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | Nächster Vers | `repNextAyah()` |

### استودیوی تلاوت هوشمند (#paneMicTest)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V04-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelTopBackBtn` | ‹ | `handleTarteelTopBack()` |
| `V04-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .nw-seg-btn>` | خوێندنەوە | `—` |
| `V04-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .nw-seg-btn>` | تاقیکردنەوە | `switchMainTab('quiz')` |
| `V04-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .nw-fehler-pill>` | هەڵە | `openTarteelMistakesSheet()` |
| `V04-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelStarBtn` | Gespeichert / Merken | `openTarteelStarSheet()` |
| `V04-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .nw-caps>` | Al-Faatiha · 7 | `openTarteelSurahPicker()` |
| `V04-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelQariTriggerBtn` | Alafasy | `openTarteelQariPicker()` |
| `V04-C08` | انتخابگر (Select) | `#tarteelQariSelect` | Alafasy Al-Hussary Al-Minshawy Abdul Basit Al-Muaiqly As-Sudais Ash-Shuraym Al-G | `onQariChanged(this.value)` |
| `V04-C09` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelSheikhHelpBtn` | گوێگرتن | `playTarteelSheikhHelp()` |
| `V04-C10` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelModeContBtn` | بەردەوام | `setTarteelReciteMode('continuous')` |
| `V04-C11` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelModeSingleBtn` | تاک ئایەت | `setTarteelReciteMode('single')` |
| `V04-C12` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelBtnReadingToggle` | Alle Verse aufdecken | `showAllTarteelVerses()` |
| `V04-C13` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelBtnEyeToggle` | Hifz-Modus / Zielvers | `showOnlyTargetTarteelAyah()` |
| `V04-C14` | دکمه / کارت کلیک‌پذیر (Button) | `<button .nw-dock-btn>` | ڕێکخستنەوە | `rewindTarteelPage()` |
| `V04-C15` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelBtnNextAyah` | Nächster Vers | `stepTarteelTargetVerse(1)` |
| `V04-C16` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelNextPageBtn` | ◀ | `changeTarteelPage((tarteelState.page \|\| 1) + 1)` |
| `V04-C17` | ورودی (number) | `#tarteelPageInput` | — | `changeTarteelPage(this.value)` |
| `V04-C18` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelPrevPageBtn` | ▶ | `changeTarteelPage((tarteelState.page \|\| 1) - 1)` |
| `V04-C19` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelEmeraldFab` | Mikrofon starten/stoppen | `toggleTarteelRecitation()` |
| `V04-C20` | دکمه / کارت کلیک‌پذیر (Button) | `<button .nw-engine>` | Google Speech | `QuranVoiceAI.openEngineModal()` |
| `V04-C21` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelMistakesSheetModal` | کۆنترۆڵ و دۆزینەوەی هەڵەی AI ڕێکخستنە چالاکەکان و تۆماری هەڵە ✕ سیگنالی دەنگی لە | `closeTarteelMistakesSheet()` |

### صحنه آیات صفحه کامل تلاوت (#tarteelFlowingVersesStage)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V04F-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<span .tarteel-verse-blank>` | [الگوی تکرارشونده: selectTarteelTargetAyah(surah, ayah)] بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ١ | `selectTarteelTargetAyah(1, 1)` |

### صحنه تک‌آیه تلاوت (#tarteelSingleVerseStage)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V04S-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .nw-sv-arr>` | ◀ | `stepTarteelTargetVerse(1)` |
| `V04S-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .nw-sv-arr>` | ▶ | `stepTarteelTargetVerse(-1)` |

### شیت خطایابی تلاوت (#tarteelMistakesSheetModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M10-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<div .tarteel-sheet-panel>` | کۆنترۆڵ و دۆزینەوەی هەڵەی AI ڕێکخستنە چالاکەکان و تۆماری هەڵە ✕ سیگنالی دەنگی لە | `event.stopPropagation()` |
| `M10-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ✕ | `closeTarteelMistakesSheet()` |
| `M10-C03` | کلید وضعیت (Toggle/Radio) | `#settingSoundOnMistake` | — | `toggleTarteelSetting('soundOnMistake', this)` |
| `M10-C04` | کلید وضعیت (Toggle/Radio) | `#settingAutoSheikhCorrection` | — | `toggleTarteelSetting('autoSheikhCorrection', this)` |
| `M10-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | تاقیکردنەوەی هەڵە | `simulateTarteelMistakeDemo()` |
| `M10-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ڕێکخستنەوە | `clearTarteelMistakesLog()` |
| `M10-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tarteel-sheet-cta-btn>` | ئێستا بە دۆزینەوەی هەڵەی AI بخوێنەوە | `closeTarteelMistakesSheet(); if(!tarteelState.isRecording) startTarteelRecitation();` |
| `M10-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ✕ داخستن / گەڕانەوە | `closeTarteelMistakesSheet()` |

### استودیوی تفسیر (#paneTafsir)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V05-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#tafsirSurahPickerTrigger` | الفاتحة · Al-Faatiha | `openSurahPickerFor('tafsir')` |
| `V05-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ◄ | `stepTafsirAyah(-1)` |
| `V05-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ► | `stepTafsirAyah(1)` |
| `V05-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#tafsirStarBtn` | Merken | `toggleCurrentSectionStar('Tafsīr')` |
| `V05-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | تەفسیری نامی (مودەڕڕیس) | `openTafsirSourcePickerModal()` |
| `V05-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | داخستن | `selectTafsirEdition('none')` |
| `V05-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | کتێبی تەفسیری نامی | `openTafsirNamiPdfModalForSurah(state.tafsirSurah \|\| 1)` |

### نوار و کنترل‌های هاب تفسیر (#qkHub)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V05H-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#qkHomeBack` | ‹ | `—` |
| `V05H-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#qkCtxSurah` | سُورَةُ ٱلْفَاتِحَةِ · ﴿١﴾ | `—` |
| `V05H-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#qkMemBtn` | ⭐ پاشەکەوت ٠ | `—` |
| `V05H-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#qkAyahBtn2` | هەڵبژاردنی ئایەت | `—` |
| `V05H-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#qkExpAyah` | ▸ زیاتر | `—` |
| `V05H-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#qkSwitchSrcBtn` | ✦ تەفسیری نامی ▾ | `—` |
| `V05H-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#qkExpTf` | ▸ زیاتر | `—` |
| `V05H-C08` | دکمه / کارت کلیک‌پذیر (Button) | `#qkOpenReader` | 📖 خوێندنەوە لە پەڕەی سەربەخۆ | `—` |
| `V05H-C09` | دکمه / کارت کلیک‌پذیر (Button) | `#qkOpenNamiPdf` | 📕 PDF | `—` |

### صفحه اختصاصی کتاب تفسیر نامی (#paneTafsirPdf)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V06-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#namiModeTextBtn` | دەق (Text) | `setNamiDisplayMode('text')` |
| `V06-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#namiModePdfBtn` | پەڕتووک (PDF) | `setNamiDisplayMode('pdf')` |
| `V06-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#namiDedicatedVol1Btn` | بەرگی ١ (١-٩) | `switchDedicatedNamiVol(1)` |
| `V06-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#namiDedicatedVol2Btn` | بەرگی ٢ (١٠-٢٨) | `switchDedicatedNamiVol(2)` |
| `V06-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#namiDedicatedVol3Btn` | بەرگی ٣ (٢٩-١١٤) | `switchDedicatedNamiVol(3)` |
| `V06-C06` | انتخابگر (Select) | `#namiDedicatedSurahSelect` | سورة ٱلْفَاتِحَةِسورة البَقَرَةِسورة آلِ عِمۡرَانَسورة النِّسَاءِسورة المَائـِد | `onDedicatedNamiSurahChanged(this.value)` |
| `V06-C07` | انتخابگر (Select) | `#namiDedicatedQariSelect` | 🎙️ مشاري العفاسي 🎙️ محمود الحصري 🎙️ عبد الباسط 🎙️ المنشاوي | `onNamiQariChanged(this.value)` |
| `V06-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ◄ | `stepDedicatedNamiPage(-1)` |
| `V06-C09` | ورودی (number) | `#namiDedicatedPageInput` | — | `renderDedicatedNamiPdf(parseInt(this.value, 10))` |
| `V06-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ► | `stepDedicatedNamiPage(1)` |
| `V06-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ١٥ چرکە بەرەو دوا (-15s) | `tafsirNamiSeek(-15)` |
| `V06-C12` | دکمه / کارت کلیک‌پذیر (Button) | `#namiPlayBtn` | پەخش | `toggleTafsirNamiAudio()` |
| `V06-C13` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ١٥ چرکە بەرەو پێش (+15s) | `tafsirNamiSeek(15)` |
| `V06-C14` | لغزنده (Slider) | `#namiDedicatedSlider` | — | `renderDedicatedNamiPdf(parseInt(this.value, 10))` |
| `V06-C15` | بوم رندر (Canvas) | `#namiDedicatedCanvas` | — | `—` |
| `V06-C16` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ► پەڕەی پێشوو (1) | `stepDedicatedNamiPage(-1)` |
| `V06-C17` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | پەڕەی دواتر (2) ◄ | `stepDedicatedNamiPage(1)` |

### مودال PDF تفسیر نامی (#namiPdfModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M09-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | داخستن | `closeTafsirNamiPdfModal()` |
| `M09-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ١٥ چرکە بەرەو دوا (-15s) | `tafsirNamiSeek(-15)` |
| `M09-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#namiModalPlayBtn` | پەخش | `toggleTafsirNamiAudio()` |
| `M09-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ١٥ چرکە بەرەو پێش (+15s) | `tafsirNamiSeek(15)` |
| `M09-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#namiVol1Btn` | 📚 بەرگی ١ (لاپەڕە ١–٥٧٦) | `switchNamiVolume(1)` |
| `M09-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#namiVol2Btn` | 📚 بەرگی ٢ (لاپەڕە ١–٤٩٦) | `switchNamiVolume(2)` |
| `M09-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#namiVol3Btn` | 📚 بەرگی ٣ (لاپەڕە ١–٦٤٦) | `switchNamiVolume(3)` |
| `M09-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button .sub-btn>` | سورەت | `openSurahPickerFor('namipdf')` |
| `M09-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | ► پێشوو | `stepNamiPdfPage(-1)` |
| `M09-C10` | ورودی (number) | `#namiPdfPageInput` | — | `jumpNamiPdfPage(this.value)` |
| `M09-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | دواتر ◄ | `stepNamiPdfPage(1)` |
| `M09-C12` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | بچووککردنەوە | `zoomNamiPdf(-0.15)` |
| `M09-C13` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | گەورەکردن | `zoomNamiPdf(0.15)` |
| `M09-C14` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | تمام صفحه | `toggleNamiPdfFullscreen()` |
| `M09-C15` | لغزنده (Slider) | `#namiPdfSlider` | — | `window.jumpNamiPdfPage(this.value)` |
| `M09-C16` | بوم رندر (Canvas) | `#namiPdfCanvas` | — | `—` |
| `M09-C17` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ‹ پاشڤەگەڕان / بستن | `closeTafsirNamiPdfModal()` |

### آرشیو حفظ (#paneHifzArchive)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V07-C01` | انتخابگر (Select) | `#hifzArchiveSurahFilter` | Alle Suren | `renderHifzArchive()` |
| `V07-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | Backup exportieren | `exportHifzBackup('json')` |
| `V07-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | Backup importieren | `importHifzBackupPrompt()` |
| `V07-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-primary-btn>` | Aktuelle Sure jetzt markieren | `toggleCurrentSectionStar('Muṣḥaf'); renderHifzArchiveModern();` |

### کوئیز حفظ (#paneQuiz)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V08-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | خوێندنەوە | `returnFromQuizToRecitation()` |
| `V08-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | تاقیکردنەوە | `—` |
| `V08-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .nw-quiz-back-btn>` | ‹ | `returnFromQuizToRecitation()` |
| `V08-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#quizSurahPickerTrigger` | Al-Faatiha (ٱلْفَاتِحَةِ) · 7 | `openQuizJadeSurahPicker()` |
| `V08-C05` | انتخابگر (Select) | `#sheikhQuizSurahSelect` | — | `—` |
| `V08-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | گوێگرتنی ئایەتی سەرەتا | `playSheikhQuizPromptAudio()` |
| `V08-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#sqPromptArabic` | إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿5﴾ | `playSheikhQuizPromptAudio()` |
| `V08-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | پیشاندانی وەڵام | `revealSheikhQuizAnswer()` |
| `V08-C09` | دکمه / کارت کلیک‌پذیر (Button) | `#sqMicBtn` | وەڵامدانەوە بە مایکرۆفۆن | `toggleSheikhQuizMic()` |
| `V08-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-primary-btn>` | گوێگرتنی وەڵام | `playSheikhQuizHelpContinuation()` |
| `V08-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | پرسیاری داهاتوو | `generateNewSheikhQuestion(true)` |

### آکادمی تجوید (#paneTajweed)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V09-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | ٤ أحكام أساسية ١. حوکمەکانی نوونی زەنەدار و تەنوین (نْ / ـً ـٍ ـٌ) ١. أحكام النو | `openTajweedCategoryDetail('nun_tanwin')` |
| `V09-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | ٤ أحكام ٢. حوکمەکانی میمی زەنەدار و غوننەی شەددەدار (مْ / نّ / مّ) ٢. أحكام المي | `openTajweedCategoryDetail('mim_ghunnah')` |
| `V09-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | قطب جد (٥ حروف) ٣. قەلقەلە و پلەکانی (ق ط ب ج د — قطب جد) ٣. أحكام القلقلة ومرات | `openTajweedCategoryDetail('qalqalah')` |
| `V09-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | ٢ إلى ٦ حركات ٤. حوکمەکانی مەد و درێژکردنەوە (٢، ٤-٥ و ٦ حەرەکە) ٤. أحكام المدود | `openTajweedCategoryDetail('mudud')` |
| `V09-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | خص ضغط قظ ٥. قەڵەوکردن (تەفخیم) و ناسککردن (تەرقیق) و حوکمی ڕاء و لام ٥. التفخيم | `openTajweedCategoryDetail('tafkhim')` |
| `V09-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | ٦ علامات وقف ٦. نیشانەکانی وەستان (وەقف) لە مصحفی مەدینەی منەووەرەدا ٦. علامات ا | `openTajweedCategoryDetail('waqf')` |

### واژه‌نامه موضوعی (#paneDictionary)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V10-C01` | ورودی (text) | `#dictSearchInput` | Wort, Wurzel oder Bedeutung suchen (Arabisch, Deutsch, Englisch, Kurdisch)... | `renderDedicatedDictionary(this.value)` |
| `V10-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#dictCatBtn_all` | 🌟 Alle | `setDictionaryCategory('all')` |
| `V10-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#dictCatBtn_aqidah` | ☝️ Glaube & Namen Allahs | `setDictionaryCategory('aqidah')` |
| `V10-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#dictCatBtn_ibadah` | 🕌 Gebet & Gottesdienst | `setDictionaryCategory('ibadah')` |
| `V10-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#dictCatBtn_akhlaq` | 💚 Herz & Ethik | `setDictionaryCategory('akhlaq')` |
| `V10-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#dictCatBtn_akhirah` | 🌴 Paradies & Jenseits | `setDictionaryCategory('akhirah')` |
| `V10-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#dictCatBtn_qasas` | 📜 Propheten & Koran | `setDictionaryCategory('qasas')` |
| `V10-C08` | دکمه / کارت کلیک‌پذیر (Button) | `#dictCatBtn_kawn` | 🌌 Natur & Schöpfung | `setDictionaryCategory('kawn')` |
| `V10-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | [الگوی تکرارشونده: playTajweedExampleAudio(surah, ayah)] Audio (2:255) | `playTajweedExampleAudio(2, 255)` |

### برنامه‌ریز ختم (#paneKhatm)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V11-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#khatm3dPlanBtn_30` | ۳۰ ڕۆژ | `setSimpleKhatmPlanDays(30)` |
| `V11-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#khatm3dPlanBtn_60` | ۶۰ ڕۆژ | `setSimpleKhatmPlanDays(60)` |
| `V11-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#khatm3dPlanBtn_90` | ۹۰ ڕۆژ | `setSimpleKhatmPlanDays(90)` |
| `V11-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | Auf Seite 1 zurücksetzen | `resetSimpleKhatm()` |
| `V11-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | − 1 | `stepSimpleKhatmPage(-1)` |
| `V11-C06` | ورودی (number) | `#khatmDirectPageInput` | — | `setSimpleKhatmPageDirect(this.value)` |
| `V11-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | + 1 | `stepSimpleKhatmPage(1)` |
| `V11-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | کردنەوە ➔ | `setSimpleKhatmPageDirect(document.getElementById('khatmDirectPageInput').value); openSimpleKhatmInMushaf();` |
| `V11-C09` | لغزنده (Slider) | `#khatmPageRangeSlider` | — | `setSimpleKhatmPageDirect(this.value)` |
| `V11-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | بەشی ئەمڕۆ وەک خوێندراو دیاری بکە | `completeSimpleKhatmDailyPortion()` |
| `V11-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | 📖 ۳۰ جزءی قورئان (علامت‌داری جزءەکان) 0 / 30 | `toggleKhatmAjzaAccordion()` |
| `V11-C12` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | [الگوی تکرارشونده: toggleKhatmJuzCompleted(1..30)\|icon] Als gelesen markieren | `toggleKhatmJuzCompleted(1)` |
| `V11-C13` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | [الگوی تکرارشونده: toggleKhatmJuzCompleted(1..30)\|lbl] نەخوێندراو | `toggleKhatmJuzCompleted(1)` |
| `V11-C14` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | [الگوی تکرارشونده: jumpToKhatmJuz(1..30)] مصحف ➔ | `jumpToKhatmJuz(1)` |

### نشانک‌ها (#paneBookmarks)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V12-C01` | ورودی (search) | `#bookmarksSearchInput` | بۆ ناوی لیبل، سورە یامە버ە… | `renderDedicatedBookmarks()` |

### جستجوی اختصاصی (#paneSearch)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `V13-C01` | ورودی (text) | `#dedicatedSearchInput` | Sure (z.B. Baqarah), Versnummer oder Begriff... | `renderDedicatedSearch(this.value)` |
| `V13-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-surah-item>` | [الگوی تکرارشونده: selectSearchResultSurah(1..114)] Al-Faatiha 7 Verse · Seite 1 ٱلْفَاتِحَةِ | `selectSearchResultSurah(1, 1)` |

### مودال انتخاب سوره (#surahPickerModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M05-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-close-btn>` | ✕ | `closeSurahPickerModal()` |
| `M05-C02` | ورودی (text) | `#surahPickerSearchInput` | Sure suchen (z. B. Baqara, Kahf, Yasin, 36, الفاتحة)... | `filterSurahPicker(this.value)` |
| `M05-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ✖ | `clearSurahPickerSearch()` |

### شیت شیشه‌ای انتخاب تفسیر (#tshOverlay)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M03-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-x>` | ✕ | `window.closeTafsirSourcePickerModal()` |
| `M03-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-tab>` | کوردی ٣ | `window.__tshLang('ku')` |
| `M03-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-tab>` | عەرەبی ٦ | `window.__tshLang('ar')` |
| `M03-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-tab>` | فارسی ٢ | `window.__tshLang('fa')` |
| `M03-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-tab>` | ئەڵمانی ٣ | `window.__tshLang('de')` |
| `M03-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<div .tsh-row>` | نتەفسیری نامیمەلا عەبدولکەریمی مودەڕڕیس · ٣ بەرگدەقPDF٢٫١ مێگا✓☆ | `window.__tshPick('nami')` |
| `M03-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<span .tsh-mode>` | دەق | `event.stopPropagation();window.__tshPick('nami')` |
| `M03-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<span .tsh-mode>` | PDF | `event.stopPropagation();window.__tshPdf&&window.__tshPdf()` |
| `M03-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-fav>` | ☆ | `event.stopPropagation();window.__tshFav('nami')` |
| `M03-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<div .tsh-row>` | ئتەفسیری ئاسان و پوختەبورهان محەمەد ئەمین · تەفسیری کوردی٢٫٣ مێگا✓☆ | `window.__tshPick('asan_pukhta')` |
| `M03-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-fav>` | ☆ | `event.stopPropagation();window.__tshFav('asan_pukhta')` |
| `M03-C12` | دکمه / کارت کلیک‌پذیر (Button) | `<div .tsh-row>` | ڕتەفسیری ڕێبەرRebar Kurdish Tafsirئۆنلاین⤓☆ | `window.__tshPick('rebar')` |
| `M03-C13` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-dlbtn>` | ⤓ | `event.stopPropagation();window.__tshDl('rebar')` |
| `M03-C14` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-fav>` | ☆ | `event.stopPropagation();window.__tshFav('rebar')` |
| `M03-C15` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tsh-no>` | ‹ گەڕانەوە | `window.closeTafsirSourcePickerModal()` |

### مودال فهرست تفاسیر (#tafsirSourcePickerModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M04-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-close-btn>` | — | `closeTafsirSourcePickerModal()` |
| `M04-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tf-lang-tab>` | ھەموو | `tfFilterLang(this,'all')` |
| `M04-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tf-lang-tab>` | العربية | `tfFilterLang(this,'ar')` |
| `M04-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tf-lang-tab>` | کوردی | `tfFilterLang(this,'ku')` |
| `M04-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tf-lang-tab>` | فارسی | `tfFilterLang(this,'fa')` |
| `M04-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .tf-lang-tab>` | Deutsch | `tfFilterLang(this,'de')` |
| `M04-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | داخستن و پاککردنەوە (پیشان نەدانی هیچ تەفسیرێک) بستن تفسیر و بازگشت به صفحه انتخ | `selectTafsirEdition('none')` |
| `M04-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | تفسير الجلالين الإمامان المحلي والسيوطي · صفحة رئيسية صفحة رئيسية | `selectTafsirEdition('ar_jalalayn')` |
| `M04-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | تفسير ابن كثير الحافظ عماد الدين ابن كثير · صفحة رئيسية صفحة رئيسية | `selectTafsirEdition('ar_ibnkathir')` |
| `M04-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | تفسير القرطبي الجامع لأحكام القرآن · الإمام القرطبي · صفحة رئيسية صفحة رئيسية | `selectTafsirEdition('ar_qurtubi')` |
| `M04-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | تفسير روح المعاني جديد الإمام الألوسي · روح المعاني · ٧ مجلدات · صفحة منفصلة صفح | `selectTafsirEdition('ar_ruh')` |
| `M04-C12` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | التفسير الميسر مجمع الملك فهد لطباعة المصحف · صفحة رئيسية صفحة رئيسية | `selectTafsirEdition('ar_muyassar')` |
| `M04-C13` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | مواهب الرحمن في تفسير القرآن الشيخ عبد الكريم محمد المدرس · ٧ مجلدات · صفحة منفص | `selectTafsirEdition('ar_mawahib')` |
| `M04-C14` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | تفسیر نور (خرمدل) دکتر مصطفی خرمدل · صفحه اصلی صفحه اصلی | `selectTafsirEdition('fa_khorramdel')` |
| `M04-C15` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | تفسیر جلالین (فارسی) تفسیر جلالین به زبان فارسی · دانلود و آپدیت دانلود · آپدیت | `selectTafsirEdition('fa_jalalayn')` |
| `M04-C16` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | تەفسیری نامی (مودەڕڕیس) مامۆستا مەلا عەبدولکەریمی مودەڕڕیس · PDF یان متن · ٣ جلد | `selectTafsirEdition('nami')` |
| `M04-C17` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | تەفسیری ئاسان و پوختە تەفسیری کوردی هەموو ئایەتەکان · آپدیت آپدیت | `selectTafsirEdition('asan_pukhta')` |
| `M04-C18` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | تەفسیری ڕێبەر پوختەی مانا و تەفسیری قورئان · آپدیت آپدیت | `selectTafsirEdition('rebar')` |
| `M04-C19` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | Frank Bubenheim & Dr. Nadeem Elyas König-Fahd-Komplex, Medina · آپدیت آپدیت | `selectTafsirEdition('bubenheim')` |
| `M04-C20` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | Amir Zaidan At-Tafsīr · آپدیت آپدیت | `selectTafsirEdition('zaidan')` |
| `M04-C21` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-hub-item-card>` | Abu Rida Islamische Bibliothek Köln · آپدیت آپدیت | `selectTafsirEdition('aburida')` |

### شیت طراحی مصحف (#mushafDesignModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M06-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-close-btn>` | ✕ | `closeMushafDesignSheet()` |
| `M06-C02` | انتخابگر (Select) | `#mushafFontSelect` | 1. Uthmān Taha (Madina Naskh) 2. Amiri Quran (Klassisch) 3. Uthmanic Modern 4. S | `setQuranFont(this.value)` |
| `M06-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | A− | `adjustMushafFontSize(-10)` |
| `M06-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | A+ | `adjustMushafFontSize(10)` |
| `M06-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-step-btn>` | ↺ | `adjustMushafFontSize(0)` |
| `M06-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#designInkBtn_standard` | ئاسایی | `setQuranInk('standard')` |
| `M06-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#designInkBtn_medium` | مامناوەند | `setQuranInk('medium')` |
| `M06-C08` | دکمه / کارت کلیک‌پذیر (Button) | `#designInkBtn_thick` | تۆخ | `setQuranInk('thick')` |
| `M06-C09` | انتخابگر (Select) | `#mushafPaletteSelect` | ١. عاجی (مەسحەفی ئەسڵی مەدینە) ٢. پەڕتووکی کەونارا ٣. سپی ڕووناک ٤. دۆخی شەوانە | `changeMushafPalette(this.value)` |
| `M06-C10` | دکمه / کارت کلیک‌پذیر (Button) | `#tajweedToggleBtn` | تەجوید | `toggleTajweed()` |
| `M06-C11` | دکمه / کارت کلیک‌پذیر (Button) | `#tarteelHifzBtn` | شاردنەوەی وشەکان | `toggleTarteelHifz()` |

### مودال تایپوگرافی (#typographyModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M07-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .murajaa-close-btn>` | × | `closeTypographyModal()` |
| `M07-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#fCardMadani` | 1. Uthmān Taha (Madinah) Offizieller King Fahd Komplex (15 Zeilen) كٓهيعٓصٓ ﴿١﴾ | `setQuranFont('KFGQPC Uthman Taha Naskh')` |
| `M07-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#fCardAmiri` | 2. Amiri Quran (نسخ قاهره) Klassischer Naskh-Schriftsatz mit edlem Duktus كٓهيعٓ | `setQuranFont('Amiri Quran')` |
| `M07-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#fCardDigital` | 3. Uthmanic Modern (QuranLoop) Hochauflösende digitale Schrift كٓهيعٓصٓ ﴿١﴾ | `setQuranFont('UthmanicHafs')` |
| `M07-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#fCardScheherazade` | 4. Scheherazade New (نسخ روان) Optimiert für ermüdungsfreies Lesen كٓهيعٓصٓ ﴿١﴾ | `setQuranFont('Scheherazade New')` |
| `M07-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#fCardIndoPak` | 5. IndoPak Nastaliq Klassischer Subkontinent-Schriftsatz كٓهيعٓصٓ ﴿١﴾ | `setQuranFont('IndoPak')` |
| `M07-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#inkBtnStandard` | Standard | `setQuranInk('standard')` |
| `M07-C08` | دکمه / کارت کلیک‌پذیر (Button) | `#inkBtnMedium` | Mittel (Medium) | `setQuranInk('medium')` |
| `M07-C09` | دکمه / کارت کلیک‌پذیر (Button) | `#inkBtnThick` | Kräftig (Thick) | `setQuranInk('thick')` |
| `M07-C10` | دکمه / کارت کلیک‌پذیر (Button) | `#mThemeCremeBtn` | Elfenbein Pergament (Hell) | `setMushafTheme('cream')` |
| `M07-C11` | دکمه / کارت کلیک‌پذیر (Button) | `#mThemeDarkBtn` | QuranLoop Dunkel (#000) | `setMushafTheme('dark')` |
| `M07-C12` | دکمه / کارت کلیک‌پذیر (Button) | `#testYourselfBtn` | AUS | `toggleTestYourselfMode()` |

### مودال تنظیمات برنامه (#appSettingsModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M08-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-close-btn>` | ✕ | `closeAppSettingsModal()` |
| `M08-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#langCardBtn_ku` | ☀️ کوردی | `selectLanguageCard('ku')` |
| `M08-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#langCardBtn_ar` | 🕋 العربية | `selectLanguageCard('ar')` |
| `M08-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#langCardBtn_de` | 🇩🇪 Deutsch | `selectLanguageCard('de')` |
| `M08-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#langCardBtn_en` | 🇬🇧 English | `selectLanguageCard('en')` |
| `M08-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#themeCard_emerald3d` | Neo-Smaragd 3D | `applyNeo3DTheme('emerald3d')` |
| `M08-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#themeCard_sapphire3d` | Ozean-Saphir 3D | `applyNeo3DTheme('sapphire3d')` |
| `M08-C08` | دکمه / کارت کلیک‌پذیر (Button) | `#themeCard_amethyst3d` | Amethyst Aurora 3D | `applyNeo3DTheme('amethyst3d')` |
| `M08-C09` | دکمه / کارت کلیک‌پذیر (Button) | `#themeCard_pearl3d` | Medina-Gold 3D | `applyNeo3DTheme('pearl3d')` |
| `M08-C10` | انتخابگر (Select) | `#settingsOfflineQariSelect` | 🎙️ مشاري راشد العفاسي (Mishary Alafasy) 🎙️ دەنگی تەفسیری نامی (م. مەلا عەبدولک | `onQariChanged(this.value)` |
| `M08-C11` | انتخابگر (Select) | `#settingsOfflineScopeSelect` | 📖 پاشەکەوتکردنی سورەتی ئێستا بە ئۆفلاین 🌟 سورەتە گرنگەکان (فاتیحە، کەهف، یاسین | `—` |
| `M08-C12` | لغزنده (Slider) | `#v3BoostSlider` | — | `—` |
| `M08-C13` | دکمه / کارت کلیک‌پذیر (Button) | `#offlineDownloadStartBtn` | داگرتن بۆ بەکارهێنانی ئۆفلاین | `startOfflineQariDownload()` |

### شیت تنظیمات نماز و اذان (#prayerSettingsModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M02-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-modal-content>` | کاتەکانی نوێژ و بانگ ✕ شار / شوێن: 🇩🇪 Berlin 🇩🇪 München 🇩🇪 Köln 🇩🇪 Frank | `event.stopPropagation();` |
| `M02-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ✕ | `closePrayerSettingsModal()` |
| `M02-C03` | انتخابگر (Select) | `#prayerCitySelect` | 🇩🇪 Berlin 🇩🇪 München 🇩🇪 Köln 🇩🇪 Frankfurt am Main 🇩🇪 Hamburg 🇩🇪 Stut | `onPrayerCityChanged(this.value)` |
| `M02-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitRow_afassy_fajr` | ئەلعه‌فاسی (بەیانی) بانگی بەیانی 0:20 | `handleMawaqitItemClick('afassy_fajr')` |
| `M02-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitPlayBtn_afassy_fajr` | — | `event.stopPropagation(); handleMawaqitItemClick('afassy_fajr');` |
| `M02-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitRow_qods` | قودس (ئەلئەقسا) مزگەوتی ئەقسا 0:26 | `handleMawaqitItemClick('qods')` |
| `M02-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitPlayBtn_qods` | — | `event.stopPropagation(); handleMawaqitItemClick('qods');` |
| `M02-C08` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitRow_madinah` | مەدینەی مونەوەرە مزگەوتی پێغەمبەر (د.خ) 0:18 | `handleMawaqitItemClick('madinah')` |
| `M02-C09` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitPlayBtn_madinah` | — | `event.stopPropagation(); handleMawaqitItemClick('madinah');` |
| `M02-C10` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitRow_makkah_fajr` | مەککە (بەیانی) مزگەوتی حەرام 0:17 | `handleMawaqitItemClick('makkah_fajr')` |
| `M02-C11` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitPlayBtn_makkah_fajr` | — | `event.stopPropagation(); handleMawaqitItemClick('makkah_fajr');` |
| `M02-C12` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitRow_abdulbassit` | عەبدولباست عەبدولسەمەد دەنگی مێژوویی و دەگمەن 0:29 | `handleMawaqitItemClick('abdulbassit')` |
| `M02-C13` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitPlayBtn_abdulbassit` | — | `event.stopPropagation(); handleMawaqitItemClick('abdulbassit');` |
| `M02-C14` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitRow_jazy` | محەممەد جازی مەقامی کورد (ئەردەن) 0:25 | `handleMawaqitItemClick('jazy')` |
| `M02-C15` | دکمه / کارت کلیک‌پذیر (Button) | `#mawaqitPlayBtn_jazy` | — | `event.stopPropagation(); handleMawaqitItemClick('jazy');` |
| `M02-C16` | انتخابگر (Select) | `<select>` | بانگ تەنها ئاگادارکردنەوە کوژاوە | `setPrayerAlertMode('fajr', this.value)` |
| `M02-C17` | انتخابگر (Select) | `<select>` | بانگ تەنها ئاگادارکردنەوە کوژاوە | `setPrayerAlertMode('dhuhr', this.value)` |
| `M02-C18` | انتخابگر (Select) | `<select>` | بانگ تەنها ئاگادارکردنەوە کوژاوە | `setPrayerAlertMode('asr', this.value)` |
| `M02-C19` | انتخابگر (Select) | `<select>` | بانگ تەنها ئاگادارکردنەوە کوژاوە | `setPrayerAlertMode('maghrib', this.value)` |
| `M02-C20` | انتخابگر (Select) | `<select>` | بانگ تەنها ئاگادارکردنەوە کوژاوە | `setPrayerAlertMode('isha', this.value)` |
| `M02-C21` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | چالاککردنی ئاگاداری نوێژ | `enablePrayerAlerts()` |
| `M02-C22` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | پاشەکەوتکردن و داخستن | `closePrayerSettingsModal()` |

### مودال موتورهای صوتی هوش مصنوعی (#voiceEngineModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M11-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | — | `QuranVoiceAI.closeEngineModal()` |
| `M11-C02` | دکمه / کارت کلیک‌پذیر (Button) | `#asr5SmallCard` | 📖 Quran ASR Small (ئۆفلاین · ٣٦ MB) NEW مۆدێلی MIT ی 33M — بێ ئینتەرنێت دەقی عە | `QuranVoiceAI.engineCardClick('quran_asr_small', this)` |
| `M11-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#asrSetupSmall` | ⬇️ دابەزاندن (٣٦ MB) 🗑 سڕینەوەی مۆدێل | `event.stopPropagation();` |
| `M11-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#asr5SmallDl` | ⬇️ دابەزاندن (٣٦ MB) | `event.stopPropagation(); if(window.QuranASR5){QuranASR5.installFromModal();}` |
| `M11-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#asr5SmallDel` | 🗑 سڕینەوەی مۆدێل | `event.stopPropagation(); if(window.QuranASR5){QuranASR5.deleteFromModal();}` |
| `M11-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<div .engine-card-option>` | 🧠 Tarteel Whisper (١٠٠٪ ئۆفلاین - مۆدێلی نوێی قورئانی) بێ ئینتەرنێت مۆدێلی تایب | `QuranVoiceAI.setEngine('local_whisper');` |
| `M11-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#asrSetupTarteel` | ⚡ مۆدێلی خێرا (57MB) 🎯 مۆدێلی پڕۆفیشناڵ (98MB) بۆ کارکردنی ١٠٠٪ بێ ئینتەرنێت، ی | `event.stopPropagation();` |
| `M11-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ⚡ مۆدێلی خێرا (57MB) | `QuranVoiceAI.setOfflineTier('fast', false)` |
| `M11-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | 🎯 مۆدێلی پڕۆفیشناڵ (98MB) | `QuranVoiceAI.setOfflineTier('pro', false)` |
| `M11-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ⬇️ داگرتن / نوێکردنەوەی فایلی ئۆفلاین | `QuranVoiceAI.preloadOfflineModel(); QuranVoiceAI.setEngine('local_whisper');` |
| `M11-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | 🧹 پاککردنەوەی کاش و دەستپێکردنەوەی داگرتن | `QuranVoiceAI.resetOfflineModel()` |
| `M11-C12` | دکمه / کارت کلیک‌پذیر (Button) | `<div .engine-card-option>` | 🌐 وێبگەڕی گووگڵ (ڕاستەوخۆ و خۆڕایی) خێرا ناسینەوەی دەستبەجێی وشەکان بە ئەلگۆریت | `QuranVoiceAI.setEngine('google_speech'); QuranVoiceAI.closeEngineModal();` |

### شیت انتخاب قاری (#cpQariOv / #cpQariList)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M12-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#cpQariX` | ✕ | `—` |
| `M12-C02` | ورودی (search) | `#cpQariSearch` | گەڕان بە ناوی قاری… | `—` |
| `M12-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#cpQariBack` | ‹ گەڕانەوە | `—` |
| `M12-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .cp-dl>` | ⤓ | `—` |

### مودال سنا و سکالا (#sanaSkalaModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M15-C01` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaCloseBtn` | داخستن | `—` |
| `M15-C02` | لغزنده (Slider) | `#sanaSeek` | شوێنی دەنگ | `—` |
| `M15-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaSpeedBtn` | 1× | `—` |
| `M15-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaCalBtn` | ڕێکخستنی هاوکاتی | `—` |
| `M15-C05` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaPrevBandBtn` | بەندی پێشوو | `—` |
| `M15-C06` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaBackBtn` | ١٠ چرکە دواوە | `—` |
| `M15-C07` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaPlayBtn` | لێدان/وەستان | `—` |
| `M15-C08` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaFwdBtn` | ١٠ چرکە پێشەوە | `—` |
| `M15-C09` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaNextBandBtn` | بەندی دواتر | `—` |

### چیپ‌های ۸ بخش سنا و سکالا (#sanaPartChips)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M15P-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .sana-chip>` | ١بەشی یەکەم: سەنای ڕەهبەر | `—` |
| `M15P-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .sana-chip>` | ٢موژدەی پێغەمبەران بە تۆ | `—` |
| `M15P-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .sana-chip>` | ٣ناو دانان و پەروەردەی مناڵیی | `—` |
| `M15P-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .sana-chip>` | ٤سەرەتای پێغەمبەری | `—` |
| `M15P-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .sana-chip>` | ٥باسی قورئانی پیرۆز | `—` |
| `M15P-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .sana-chip>` | ٦بەیانی مەناقیب و نوعووتی دروودی خوای لێ بێ | `—` |
| `M15P-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .sana-chip>` | ٧سەنای یاران ١ | `—` |
| `M15P-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button .sana-chip>` | ٨سەنای یاران ٢ | `—` |

### پنل کالیبراسیون سنا و سکالا (#sanaCalPanel)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M15C-C01` | لغزنده (Slider) | `#sanaCalOffset` | — | `—` |
| `M15C-C02` | لغزنده (Slider) | `#sanaCalScale` | — | `—` |
| `M15C-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaCalReset` | ڕیسێت | `—` |
| `M15C-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#sanaCalDone` | باشە | `—` |

### شیت نصب برنامه PWA (#pwaSmartInstallOverlay)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M16-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | ✕ دابەزاندن و دانانی بەرنامەی قورئان دانانی ڕاستەوخۆ لەسەر شاشەی مۆبایل بۆ بەکار | `event.stopPropagation()` |
| `M16-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ✕ | `window.PWAInstaller.dismiss()` |
| `M16-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | داگرتن و دانانی ئەپ | `window.PWAInstaller.install()` |
| `M16-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | تێگەیشتم | `window.PWAInstaller.dismiss()` |

### تنظیمات دلائل‌الخیرات (#dalailSettingsModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M17-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | — | `closeDalailSettingsModal()` |
| `M17-C02` | کلید وضعیت (Toggle/Radio) | `#dalailToggleEnglish` | — | `onDalailSettingChange()` |
| `M17-C03` | کلید وضعیت (Toggle/Radio) | `#dalailToggleFarsi` | — | `onDalailSettingChange()` |
| `M17-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | − | `adjustDalailFontSize('arabic', -0.1)` |
| `M17-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | + | `adjustDalailFontSize('arabic', 0.1)` |
| `M17-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | − | `adjustDalailFontSize('trans', -0.05)` |
| `M17-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | + | `adjustDalailFontSize('trans', 0.05)` |
| `M17-C08` | کلید وضعیت (Toggle/Radio) | `#dalailRadioUthmani` | — | `onDalailFontChange('uthmani')` |
| `M17-C09` | کلید وضعیت (Toggle/Radio) | `#dalailRadioIndoPak` | — | `onDalailFontChange('indopak')` |

### تنظیمات قصیده برده (#burdaSettingsModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M18-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | — | `closeBurdaSettingsModal()` |
| `M18-C02` | کلید وضعیت (Toggle/Radio) | `#burdaToggleEnglish` | — | `onBurdaSettingChange()` |
| `M18-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | − | `adjustBurdaFontSize('arabic', -0.1)` |
| `M18-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | + | `adjustBurdaFontSize('arabic', 0.1)` |
| `M18-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | − | `adjustBurdaFontSize('trans', -0.05)` |
| `M18-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | + | `adjustBurdaFontSize('trans', 0.05)` |
| `M18-C07` | کلید وضعیت (Toggle/Radio) | `#burdaRadioUthmani` | — | `onBurdaFontChange('uthmani')` |
| `M18-C08` | کلید وضعیت (Toggle/Radio) | `#burdaRadioIndoPak` | — | `onBurdaFontChange('indopak')` |

### مودال برنامه‌ریز ختم (#khatmPlannerModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M19-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | — | `closeKhatmPlannerModal()` |
| `M19-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | 30 Tage | `document.getElementById('khatmTargetDaysInput').value = 30; updateKhatmCalculation();` |
| `M19-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | 60 Tage | `document.getElementById('khatmTargetDaysInput').value = 60; updateKhatmCalculation();` |
| `M19-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | 90 Tage | `document.getElementById('khatmTargetDaysInput').value = 90; updateKhatmCalculation();` |
| `M19-C05` | ورودی (number) | `#khatmTargetDaysInput` | — | `updateKhatmCalculation()` |
| `M19-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | Jetzt lesen starten ➜ | `resumeLastReadingPosition(); closeKhatmPlannerModal();` |

### مودال شمارنده ذکر (#dhikrDuaModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M21-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | — | `closeDhikrDuaModal()` |
| `M21-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | 0 / 33 | `incrementDhikrCounter()` |
| `M21-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ◄ Vorheriges | `prevDhikrItem()` |
| `M21-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | — | `resetDhikrCounter()` |
| `M21-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | Nächstes ► | `nextDhikrItem()` |

### مودال واژه‌نامه (#quranDictionaryModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M22D-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | — | `closeQuranDictionaryModal()` |
| `M22D-C02` | ورودی (text) | `<input>` | Wort suchen (Arabisch, Deutsch, Englisch, Kurdisch)... | `renderQuranDictionaryList(this.value)` |

### مودال جستجو (#quranSearchModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M22S-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | — | `closeQuranSearchModal()` |
| `M22S-C02` | ورودی (text) | `#quranSearchInput` | Sure, Versnummer oder Stichwort... | `renderQuranSearchResults(this.value)` |

### مودال نشانک‌ها (#bookmarksModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `M22B-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | — | `closeBookmarksModal()` |

### کنترل‌های سراسری و داک پایه (body)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر (`onclick` / `onchange`) |
|---|---|---|---|---|
| `GLB-C01` | انتخابگر (Select) | `#allSurahsSelect` | ٱلْفَاتِحَةِ · Al-Faatihaالبَقَرَةِ · Al-Baqaraآلِ عِمۡرَانَ · Aal-i-Imraanالنّ | `onSurahSelected()` |
| `GLB-C02` | ورودی (number) | `#pageNumberInput` | — | `onPageInputChanged()` |
| `GLB-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | ► پەڕەی پێشوو | `turnPage(-1)` |
| `GLB-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | پەڕەی دواتر ◄ | `turnPage(1)` |
| `GLB-C05` | انتخابگر (Select) | `#qariSelect` | مشاري راشد العفاسي (Mishary Rashid Alafasy) 🎙️ دەنگی تەفسیری نامی (م. مەلا عەبد | `onQariChanged(this.value)` |
| `GLB-C06` | انتخابگر (Select) | `#audioSpeedSelect` | 0.6× (Sehr langsam) 0.75× (Langsames Lernen) 1.0× (Normal) 1.25× (Fließend) 1.5× | `changeSpeed()` |
| `GLB-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .repeat-btn>` | 1× | `setRepeatCount(1, this)` |
| `GLB-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<button .repeat-btn>` | 3× | `setRepeatCount(3, this)` |
| `GLB-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<button .repeat-btn>` | 5× | `setRepeatCount(5, this)` |
| `GLB-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<button .repeat-btn>` | 10× | `setRepeatCount(10, this)` |
| `GLB-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button .repeat-btn>` | ∞ | `setRepeatCount(999, this)` |
| `GLB-C12` | کلید وضعیت (Toggle/Radio) | `#autoplayToggle` | — | `—` |
| `GLB-C13` | کلید وضعیت (Toggle/Radio) | `#bismillahPrefixToggle` | — | `—` |
| `GLB-C14` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | پاشەکەوتکردنی شوێن | `saveCurrentBookmark()` |
| `GLB-C15` | دکمه / کارت کلیک‌پذیر (Button) | `<button .action-btn>` | بەردەوامبوون | `resumeFromBookmark()` |
| `GLB-C16` | پیوند خارجی (Link) | `<a .yt-playlist-card>` | Tafsīr Nami (تەفسیری نامی) Mamosta Abdolkarim Modarres | `https://www.youtube.com/playlist?list=PLCliBIDpUyfbT6P6LSHuyCBVMSGada1y9` |
| `GLB-C17` | پیوند خارجی (Link) | `<a .yt-playlist-card>` | Abdul Karim Diwan (عبدالكريم) Koranrezitationen & Erläuterungen | `https://www.youtube.com/playlist?list=PLCdKzsWeICBpC6V2Y4OTybPcVia47kdWn` |
| `GLB-C18` | انتخابگر (Select) | `#dockQariSelect` | مشاري راشد العفاسي (Alafasy) 🎙️ دەنگی تەفسیری نامی (م. مەلا عەبدولکەریم) منصور | `onQariChanged(this.value)` |
| `GLB-C19` | انتخابگر (Select) | `#dockSpeedSelect` | 0.75× 1.0× 1.25× 1.5× | `—` |
| `GLB-C20` | دکمه / کارت کلیک‌پذیر (Button) | `<button .dock-btn>` | Vorheriger Vers | `playPrevAyah()` |
| `GLB-C21` | دکمه / کارت کلیک‌پذیر (Button) | `<button .dock-play-btn>` | Abspielen / Pause | `toggleMainAudioPlay()` |
| `GLB-C22` | دکمه / کارت کلیک‌پذیر (Button) | `<button .dock-btn>` | Nächster Vers | `playNextAyah()` |
| `GLB-C23` | دکمه / کارت کلیک‌پذیر (Button) | `<button .dock-btn>` | 1 / 1 | `cycleRepeatTarget()` |
| `GLB-C24` | دکمه / کارت کلیک‌پذیر (Button) | `#androidDrawerBackdrop` | — | `closeAndroidDrawer()` |
| `GLB-C25` | دکمه / کارت کلیک‌پذیر (Button) | `#screenFitToggleBtn` | تغییر عرض صفحه | `toggleScreenFitMode()` |
| `GLB-C26` | دکمه / کارت کلیک‌پذیر (Button) | `#surahPickerModal` | سورەت هەڵبژێرە ١١٤ سورەت · گەڕانی خێرا ✕ ✖ | `if(event.target===this)closeSurahPickerModal()` |
| `GLB-C27` | دکمه / کارت کلیک‌پذیر (Button) | `#tafsirSourcePickerModal` | هەڵبژاردنی تەفسیری ئەهلی سوننەت تفاسیر معتبر أهل السنة والجماعة والأزهر الشريف ھ | `if(event.target===this)closeTafsirSourcePickerModal()` |
| `GLB-C28` | دکمه / کارت کلیک‌پذیر (Button) | `#mushafDesignModal` | دیزاین و خەتی قورئان شێوازی خەت، ڕەنگی کاغەز و تەجوید ✕ ١. شێوازی خەتی قورئان (ک | `if(event.target===this)closeMushafDesignSheet()` |
| `GLB-C29` | دکمه / کارت کلیک‌پذیر (Button) | `#appSettingsModal` | ✕ ١. زمانی بەرنامە / Sprache / Language ☀️ کوردی 🕋 العربية 🇩🇪 Deutsch 🇬🇧 En | `if(event.target===this)closeAppSettingsModal()` |
| `GLB-C30` | دکمه / کارت کلیک‌پذیر (Button) | `<button .qkBub>` | سورەت | `—` |
| `GLB-C31` | دکمه / کارت کلیک‌پذیر (Button) | `<button .qkBub>` | قاری | `—` |
| `GLB-C32` | دکمه / کارت کلیک‌پذیر (Button) | `<button .qkBub>` | تەفسیر | `—` |
| `GLB-C33` | دکمه / کارت کلیک‌پذیر (Button) | `<button .qkBub>` | قەڵەم | `—` |
| `GLB-C34` | دکمه / کارت کلیک‌پذیر (Button) | `#qkArL` | ◂ | `—` |
| `GLB-C35` | دکمه / کارت کلیک‌پذیر (Button) | `#qkArR` | ▸ | `—` |
| `GLB-C36` | دکمه / کارت کلیک‌پذیر (Button) | `#qkStar` | ☆ | `—` |
| `GLB-C37` | دکمه / کارت کلیک‌پذیر (Button) | `#qkRep` | ١× | `—` |
| `GLB-C38` | دکمه / کارت کلیک‌پذیر (Button) | `#qkCore` | Play / Menu | `—` |

### مرکز اذکار و ادعیه (#paneDhikr — duas_reader)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر |
|---|---|---|---|---|
| `V14D-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | 🌅 ئەزکاری بەیانیان 31 | `setCleanDuaCategory('morning')` |
| `V14D-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | 🌇 ئەزکاری ئێواران 30 | `setCleanDuaCategory('evening')` |
| `V14D-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | 📖 نزاکانی قورئان 35 | `setCleanDuaCategory('quran')` |
| `V14D-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | ✨ ٩٩ ناوی خودا 99 | `setCleanDuaCategory('asmaa_allah')` |
| `V14D-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | 🌙 زیکری شەوان و خەو 3 | `setCleanDuaCategory('night')` |
| `V14D-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | 📿 تەسبیحات 6 | `setCleanDuaCategory('tasbih')` |
| `V14D-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | 🌟 هەموو 105 | `setCleanDuaCategory('all')` |
| `V14D-C08` | ورودی (text) | `#duaSearchInput` | — | `—` |
| `V14D-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | — | `setDuaViewMode('grid')` |
| `V14D-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | — | `setDuaViewMode('focus')` |
| `V14D-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | [الگوی تکرارشونده: playSpecificDuaAudio(duaId)] گوێگرتن | `playSpecificDuaAudio('quran_dua_2_127')` |
| `V14D-C12` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-tasbih-pill>` | [الگوی تکرارشونده: incrementDuaCardTasbih(duaId, target)] تەسبیح: 0 / 3 | `incrementDuaCardTasbih('quran_dua_2_127', 3)` |
| `V14D-C13` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | [الگوی تکرارشونده: resetDuaCardTasbih(duaId)] | `resetDuaCardTasbih('quran_dua_2_127')` |

### فهرست احزاب دلائل‌الخیرات (#paneDhikr — dalail_list)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر |
|---|---|---|---|---|
| `V14L-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | Settings | `openDalailSettingsModal()` |
| `V14L-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | دوعای دەستپێک دعاء الإفتتاح دوعای دەستپێکی خوێندنی دەلائلولخەیرات دعاء الإفتتاح | `openDalailChapter('opening')` |
| `V14L-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | دوعای نیەت دعاء النية دوعای نیەتی خوێندنەوەی دەلائلولخەیرات دعاء النية لقراءة دل | `openDalailChapter('intention')` |
| `V14L-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | دووشەممە (حزبی ١) الحزب الأول بەشی ١ - حزبی یەکەم (دووشەممە) Part 1 - الحزب الأو | `openDalailChapter('part1')` |
| `V14L-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | سێشەممە (حزبی ٢) الحزب الثاني بەشی ۲ - حزبی دووەم (سێشەممە) Part 2 - الحزب الثان | `openDalailChapter('part2')` |
| `V14L-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | چوارشەممە (حزبی ٣) الحزب الثالث بەشی ٣ - حزبی سێیەم (چوارشەممە) Part 3 - الحزب ا | `openDalailChapter('part3')` |
| `V14L-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | پێنجشەممە (حزبی ٤) الحزب الرابع بەشی ٤ - حزبی چوارەم (پێنجشەممە) Part 4 - الحزب | `openDalailChapter('part4')` |
| `V14L-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | هەینی (حزبی ٥) الحزب الخامس بەشی ٥ - حزبی پێنجەم (هەینی) Part 5 - الحزب الخامس ( | `openDalailChapter('part5')` |
| `V14L-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | شەممە (حزبی ٦) الحزب السادس بەشی ٦ - حزبی شەشەم (شەممە) Part 6 - الحزب السادس (و | `openDalailChapter('part6')` |
| `V14L-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | یەکشەممە (حزبی ٧) الحزب السابع بەشی ٧ - حزبی حەوتەم (یەکشەممە) Part 7 - الحزب ال | `openDalailChapter('part7')` |
| `V14L-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | دووشەممەی دووەم (حزبی ٨) الحزب الثامن بەشی ٨ - حزبی هەشتەم (دووشەممەی دووەم) Par | `openDalailChapter('part8')` |
| `V14L-C12` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | دوعای تەواوکردن دعاء الختم دوعای دوای تەواوکردنی دەلائلولخەیرات دعاء يقرأ عقيب د | `openDalailChapter('completion')` |
| `V14L-C13` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | ناوە پیرۆزەکانی خودا أسماء الله الحسنى ناوە پیرۆز و جوانەکانی خودای گەورە الأسما | `openDalailChapter('names_allah')` |
| `V14L-C14` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | ناوەکانی پێغەمبەر ﷺ أسماء النبي ﷺ ناوە پیرۆزەکانی پێغەمبەری خودا ﷺ أسماء سيدنا و | `openDalailChapter('names_prophet')` |

### نمای حزب دلائل‌الخیرات (#paneDhikr — dalail_chapter)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر |
|---|---|---|---|---|
| `V14C-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | هەموو بەشەکان | `openSpiritualMode('dalail_list')` |
| `V14C-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | Settings | `openDalailSettingsModal()` |
| `V14C-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | ◄ أسماء الله الحسنى | `openDalailChapter('names_allah')` |
| `V14C-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | دعاء الإفتتاح ► | `openDalailChapter('opening')` |

### فهرست فصول قصیده برده (#paneDhikr — burda_list)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر |
|---|---|---|---|---|
| `V14B-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | Settings | `openBurdaSettingsModal()` |
| `V14B-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 1 / 10 الفصل الأول فەسڵی یەکەم: سۆز و تاسەی دڵ بۆ مەدینەی پیرۆز الْفَصْل | `openBurdaChapter(1)` |
| `V14B-C03` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 2 / 10 الفصل الثاني فەسڵی دووەم: ئاگادارکردنەوە لە ئارەزووی نەفس الْفَصْ | `openBurdaChapter(2)` |
| `V14B-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 3 / 10 الفصل الثالث فەسڵی سێیەم: وەسف و مەدحی پێغەمبەری خودا ﷺ الْفَصْلُ | `openBurdaChapter(3)` |
| `V14B-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 4 / 10 الفصل الرابع فەسڵی چوارەم: لەدایکبوونی پیرۆزی پێغەمبەر ﷺ الْفَصْل | `openBurdaChapter(4)` |
| `V14B-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 5 / 10 الفصل الخامس فەسڵی پێنجەم: موعجیزەکانی پێغەمبەری خودا ﷺ الْفَصْلُ | `openBurdaChapter(5)` |
| `V14B-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 6 / 10 الفصل السادس فەسڵی شەشەم: فەزڵ و شکۆمەندی قورئانی پیرۆز الْفَصْلُ | `openBurdaChapter(6)` |
| `V14B-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 7 / 10 الفصل السابع فەسڵی حەوتەم: شەوڕەوی و میعراج (ئیسرا و میعراج) الْف | `openBurdaChapter(7)` |
| `V14B-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 8 / 10 الفصل الثامن فەسڵی هەشتەم: جیهاد و کۆششی پێغەمبەری خودا ﷺ الْفَصْ | `openBurdaChapter(8)` |
| `V14B-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 9 / 10 الفصل التاسع فەسڵی نۆیەم: شەفاعەت و هاواربردن بۆ پێغەمبەر ﷺ الْفَ | `openBurdaChapter(9)` |
| `V14B-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<div .neo3d-card>` | Kapitel 10 / 10 الفصل العاشر فەسڵی دەیەم: دوعا و پاڕانەوە و داواکردنی پێویستییەک | `openBurdaChapter(10)` |

### نمای فصل و ابیات قصیده برده (#paneDhikr — burda_chapter)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر |
|---|---|---|---|---|
| `V14P-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | هەموو ۱۰ فەسڵەکە | `openSpiritualMode('burda_list')` |
| `V14P-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | Settings | `openBurdaSettingsModal()` |
| `V14P-C03` | دکمه / کارت کلیک‌پذیر (Button) | `#burdaMainPlayBtn` | خوێندنەوەی دەنگ دەستپێبکە | `toggleBurdaChapterAudio()` |
| `V14P-C04` | دکمه / کارت کلیک‌پذیر (Button) | `#burdaCouplet_0` | [الگوی تکرارشونده: playBurdaFromTime(sec, idx)\|div] الفصل الأول · البيت 1 گوێگرتن أَمِنْ تَذَكُّرِ جِيرَانٍ بِذِي سَلَمِ ۞ مَزَجْتَ | `playBurdaFromTime(11, 0)` |
| `V14P-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | [الگوی تکرارشونده: playBurdaFromTime(sec, idx)\|button] گوێگرتن | `event.stopPropagation(); playBurdaFromTime(11, 0);` |
| `V14P-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | ◄ الفصل العاشر | `openBurdaChapter(10)` |
| `V14P-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | الفصل الثاني ► | `openBurdaChapter(2)` |

### درس‌های حجره — سطح ۱ (اساتید) (#hujraLessonsModal)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر |
|---|---|---|---|---|
| `M13L1-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-close-btn>` | — | `QuranHujra.closeModal()` |
| `M13L1-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | مامۆستا هادی ئەحمەدی 8 کتێب · 395 دەرس وتارخوێن و وانەبێژی حوجرەی (شمس العارفین) | `QuranHujra.selectScholar('mamosta_hadi_ahmadi')` |
| `M13L1-C03` | پیوند خارجی (Link) | `<a .neo3d-pill-btn>` | یوتیوب | `event.stopPropagation()` |
| `M13L1-C04` | پیوند خارجی (Link) | `<a .neo3d-pill-btn>` | تێلێگرام | `event.stopPropagation()` |

### درس‌های حجره — سطح ۲ (۸ کتاب و دوره + نوار شناور)

| شناسه پایدار | نوع کنترل | انتخابگر / `#id` | متن / عنوان در DOM | عملگر |
|---|---|---|---|---|
| `M13L2-C01` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-pill-btn>` | گەڕانەوە بۆ مامۆستایان | `QuranHujra.backToScholars()` |
| `M13L2-C02` | دکمه / کارت کلیک‌پذیر (Button) | `<button .neo3d-close-btn>` | — | `QuranHujra.closeModal()` |
| `M13L2-C03` | پیوند خارجی (Link) | `<a .neo3d-pill-btn>` | — | `event.stopPropagation()` |
| `M13L2-C04` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | نوێکردنەوە | `event.stopPropagation(); QuranHujra.refreshLessons()` |
| `M13L2-C05` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | گۆلستانی سەعدی 74 وانە و دەرس شیکردنەوە و وانە شەرعی و ئەدەبییەکانی گۆلستانی سەع | `QuranHujra.selectCategory('cat_golestan_saadi')` |
| `M13L2-C06` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | زەنجیرە بەرنامەی سلووک 15 وانە و دەرس زەنجیرە وتار و وانەکانی سلووک و ڕێگاکانی ب | `QuranHujra.selectCategory('sulook')` |
| `M13L2-C07` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | تەفسیری سوورەتی «الفاتحة» 7 وانە و دەرس وانە و دەرسەکانی شیکردنەوەی تەفسیری سوور | `QuranHujra.selectCategory('cat_1795708911395')` |
| `M13L2-C08` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | شرح صحیح مسلم 34 وانە و دەرس وانە و دەرسەکانی شیکردنەوەی شرح صحیح مسلم 🎧 دەنگی | `QuranHujra.selectCategory('cat_1795712031437')` |
| `M13L2-C09` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | زەنجیرە دانیشتنی خاتوونەکان 11 وانە و دەرس وانە و دەرسەکانی شیکردنەوەی زەنجیرە د | `QuranHujra.selectCategory('cat_1795856534603')` |
| `M13L2-C10` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | كبری الیقینیات الكونیة 117 وانە و دەرس وانە و دەرسەکانی شیکردنەوەی كبری الیقینیا | `QuranHujra.selectCategory('cat_1795885452170')` |
| `M13L2-C11` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | ماموستا_هادی_احمدی_شرح_کتاب_البیقونیة_ 47 وانە و دەرس وانە و دەرسەکانی شیکردنەوە | `QuranHujra.selectCategory('cat_1795986014498')` |
| `M13L2-C12` | دکمه / کارت کلیک‌پذیر (Button) | `<div>` | تدریب الرّاوی بشرح تقریب النواوی 90 وانە و دەرس وانە و دەرسەکانی شیکردنەوەی تدری | `QuranHujra.selectCategory('cat_1796584162638')` |
| `M13L2-C13` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ⟵ گەڕانەوە | `QuranHujra.goBack()` |
| `M13L2-C14` | دکمه / کارت کلیک‌پذیر (Button) | `<button>` | ✕ داخستن | `QuranHujra.closeModal()` |

---
**جمع کل اقلام ثبت‌شده با شناسه‌ی یکتا در این سیاهه:** `580` قلم مجزا (نماینده‌ی بیش از `4350` گره DOM زنده، شامل فهرست‌های تکرارشونده‌ی ۱۱۴ سوره، ۳۰ جزء ختم، ۳۹۵ درس حجره، ۱۰۵ ذکر/دعا و ۶۰۴ صفحه‌ی مصحف).
