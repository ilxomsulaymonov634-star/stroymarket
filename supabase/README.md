# Supabase sozlash

## 1. Jadval va boshlang‘ich katalog

Yangi baza uchun `supabase/schema.sql` faylini Supabase Dashboard → SQL Editor’da ishga tushiring. Agar `public.products` allaqachon mavjud bo‘lsa, ustunlarini tekshiring: mos eski StroyMarket jadvali bo‘lsa migratsiyani avval bajaring, so‘ng `schema.sql`ni ishga tushiring. Boshqa loyiha/legacy sxemasi bo‘lsa, jadvalni darhol o‘chirmang yoki ustiga yozmang — avval zaxiralab, kerak bo‘lsa boshqa nomga o‘tkazing. Bu loyihada eski jadval `products_legacy_20261205` nomi bilan saqlandi; `categories` jadvaliga tegilmadi.

`products` jadvali ommaviy o‘qishga ochiq; `orders` jadvalini faqat Edge Function boshqaradi. Boshlang‘ich katalogdagi narxlar va qoldiqlar namunaviy — haqiqiy savdodan oldin tekshirib yangilang.

Mos StroyMarket `products` jadvali avval yaratilgan bo‘lsa, o‘lchov birligi migratsiyasi hali bajarilmagan holatda `supabase/migrations/20261205_measurement_units.sql`ni avval, keyin `supabase/migrations/20261208_plaster_kg.sql`ni SQL Editor’da ishga tushiring. Birinchi migratsiya eski `unit` qiymatidan `base_unit` ni to‘ldiradi, standart birlik qoidalarini qo‘shadi va sement/bo‘yoq qoidalarini belgilaydi; ikkinchisi 25 kg suvoq qopiga kilogramm tanlovini qo‘shadi. Birinchi migratsiyani avval bajargan bo‘lsangiz, faqat ikkinchisini ishga tushiring. Migratsiyalar mavjud mahsulot yoki buyurtmalarni o‘chirmaydi.

## 2. Brauzer uchun ommaviy sozlama

`config.js` fayliga Project URL va **publishable API key** kiriting:

```js
window.STROYMARKET_CONFIG = {
  supabaseUrl: "https://YOUR-PROJECT.supabase.co",
  supabaseApiKey: "sb_publishable_...",
  adminFunctionUrl: "",
  submitOrderFunctionUrl: "",
  telegramUrl: "https://t.me/YOUR_STORE_USERNAME",
};
```

`telegramUrl` — do‘konning Telegram guruh, kanal yoki bot havolasi (`https://t.me/...`). Uni `config.js` faylida belgilang; bu bot tokeni emas va maxfiy kalit yozilmasligi kerak.

Function URL maydonlari bo‘sh qolsa, loyihaning standart `admin-api` va `submit-order` manzillari ishlatiladi. Bu fayl brauzerga yuklanadi: unga secret API key, `service_role` kaliti, Telegram bot tokeni yoki boshqa maxfiy ma’lumotlarni **kiritmang**.

Supabase ulanmagan paytdagi admin paroli faqat lokal demo uchun; u frontend kodida ko‘rinadi va haqiqiy himoya hisoblanmaydi. Ishchi saytda admin ma’lumotlari serverdagi `ADMIN_PASSWORD` orqali tekshirilishi uchun Supabase’ni sozlang.

## 3. Server sirlarini kiritish va Edge Functions’ni chiqarish

Supabase platformasi `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEYS` va `SUPABASE_SECRET_KEYS` qiymatlarini Edge Functions uchun avtomatik taqdim etadi. Quyidagi ixtiyoriy/loyiha sirlarini Dashboard → Edge Functions → Secrets’da yoki CLI orqali o‘rnating:

```text
ADMIN_PASSWORD
TELEGRAM_BOT_TOKEN
TELEGRAM_CHAT_ID
```

Telegram sozlanmasa ham buyurtmalar bazaga saqlanadi, faqat Telegram xabari yuborilmaydi. Bot tokeni va admin paroli faqat server secrets’da saqlanadi; ularni `config.js` yoki frontend JavaScript ichiga yozmang.

Loyiha ildizida:

```powershell
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set ADMIN_PASSWORD=YOUR_PRIVATE_ADMIN_PASSWORD TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN TELEGRAM_CHAT_ID=YOUR_CHAT_ID
supabase functions deploy admin-api
supabase functions deploy submit-order
```

Ikkala funksiya uchun `verify_jwt = false` bo‘lishi kerak: funksiya kodining o‘zi publishable key’ni tekshiradi, admin amallari esa qo‘shimcha ravishda `ADMIN_PASSWORD` talab qiladi. O‘lchov birliklari va konversiya hisoblari `supabase/functions/_shared/measurement-units.js` umumiy skriptida markazlashgan; brauzer uni klassik script sifatida, Edge Functions esa side-effect import orqali yuklaydi. TypeScript global API ta’rifi `measurement-units.d.ts` faylida. Narx, ombor qoldig‘i va optom chegarasi mahsulotning tayanch birlik (`base_unit`) bazasida saqlanadi. `allowed_units` ruxsat etilgan birliklarni, `unit_conversions` esa `1 tanlangan birlik = koeffitsiyent × tayanch birlik` qoidasini JSONB ko‘rinishida saqlaydi. Masalan, sementda `kg: 0.02` — 1 kg = 0.02 qop, shuning uchun 1 qop narxi 50 ga bo‘linadi.

`admin-api` buyurtmalarni ro‘yxatlaydi, holatini yangilaydi va parol bilan tasdiqlangan `delete-order` amali orqali buyurtmani o‘chiradi. `admin-api` kodi o‘zgargach, shu Edge Function’ni qayta deploy qiling.

Yangi birlik qo‘shish uchun umumiy moduldagi `UNITS` ro‘yxatiga `key`, `label`, `shortLabel`, `suffix` va `allowManualQty` yozuvini kiriting. So‘ng admin panelda tegishli mahsulot uchun birlikni belgilang va konversiya koeffitsiyentini kiriting; masalan, bo‘yoq uchun 1 litr = 0.1 chelak. Koeffitsiyent noma’lum bo‘lsa, birlikni mahsulotga yoqmang — noto‘g‘ri narx yoki ombor hisobidan ko‘ra tayanch birlikning o‘zi qoladi. Yangi birlik/konversiya qoidasi qo‘shilgach, `admin-api` va `submit-order` Edge Functions’ni qayta deploy qiling. Buyurtma serverda narx, optom chegarasi va qoldiq bo‘yicha qayta hisoblanib, `orders` jadvaliga yoziladi; Telegram xabarida miqdor, tanlangan birlik, birlik narxi va qator jami chiqadi. Ommaviy formani spamdan himoyalash uchun real ishga tushirishda CAPTCHA yoki rate limit qo‘shish tavsiya etiladi.

Supabase sozlamalari bo‘sh bo‘lsa, demo katalog va buyurtmalar avvalgidek shu brauzerning `localStorage`’ida qoladi. Qisman sozlama yoki bulut xatosi foydalanuvchiga aniq bildiriladi; katalog mavjud lokal keshi bilan ko‘rsatiladi.
