# Supabase sozlash

## 1. Jadval va boshlang‘ich katalog

`supabase/schema.sql` faylini Supabase Dashboard → SQL Editor’da ishga tushiring. `products` jadvali ommaviy o‘qishga ochiq; `orders` jadvalini esa faqat Edge Function service-role kaliti bilan boshqaradi.

## 2. Brauzer uchun ommaviy sozlama

`config.js` fayliga Project URL va **anon/public JWT key** kiriting:

```js
window.STROYMARKET_CONFIG = {
  supabaseUrl: "https://YOUR-PROJECT.supabase.co",
  supabaseAnonKey: "YOUR_PUBLIC_ANON_JWT_KEY",
  adminFunctionUrl: "",
  submitOrderFunctionUrl: "",
};
```

Function URL maydonlari bo‘sh qolsa, loyihaning standart `admin-api` va `submit-order` manzillari ishlatiladi. Bu fayl brauzerga yuklanadi: unga `service_role` kaliti, Telegram bot tokeni yoki boshqa maxfiy ma’lumotlarni **kiritmang**.

Supabase ulanmagan paytdagi admin paroli faqat lokal demo uchun; u frontend kodida ko‘rinadi va haqiqiy himoya hisoblanmaydi. Ishchi saytda admin ma’lumotlari serverdagi `ADMIN_PASSWORD` orqali tekshirilishi uchun Supabase’ni sozlang.

## 3. Server sirlarini kiritish va Edge Functions’ni chiqarish

Supabase CLI bilan loyihani ulang, keyin quyidagi sirlarni Dashboard → Edge Functions → Secrets’da yoki CLI orqali o‘rnating:

```text
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
ADMIN_PASSWORD
TELEGRAM_BOT_TOKEN
TELEGRAM_CHAT_ID
```

`SUPABASE_SERVICE_ROLE_KEY`, `TELEGRAM_BOT_TOKEN` va `ADMIN_PASSWORD` faqat server secrets’da saqlanadi. Bot tokeni hech qachon `config.js` yoki frontend JavaScript ichida bo‘lmasin.

Loyiha ildizida:

```powershell
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set SUPABASE_URL=https://YOUR-PROJECT.supabase.co SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY ADMIN_PASSWORD=YOUR_PRIVATE_ADMIN_PASSWORD TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN TELEGRAM_CHAT_ID=YOUR_CHAT_ID
supabase functions deploy admin-api
supabase functions deploy submit-order
```

Supabase rejimida katalog `products` jadvalidan olinadi. Buyurtma serverda narx va ombor qoldig‘i bo‘yicha qayta tekshiriladi, keyin `orders` jadvaliga yoziladi va Telegram’ga yuboriladi. Admin mahsulotlari hamda buyurtmalar Edge Function orqali boshqariladi. Ommaviy formani spamdan himoyalash uchun real ishga tushirishda CAPTCHA yoki rate limit qo‘shish tavsiya etiladi.

Supabase sozlamalari bo‘sh bo‘lsa, demo katalog va buyurtmalar avvalgidek shu brauzerning `localStorage`’ida qoladi. Qisman sozlama yoki bulut xatosi foydalanuvchiga aniq bildiriladi; katalog mavjud lokal keshi bilan ko‘rsatiladi.
