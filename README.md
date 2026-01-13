# Telegram Bot Chat Interface

Pyrogram bilan Telegram chatlar yordamida xabarlarni ko'rish va yozish ilovasini ishlaying.

## 📋 Xususiyatlar

✅ Telegram chatlarini ko'rish  
✅ Xabarlarni o'qimasdan ko'rish  
✅ Xabar yuborish va javob yozish  
✅ Faqat autentifikatsiyalangan foydalanuvchilar kirish imkoni  
✅ Vercel'ga deploy qilish tayyor  
✅ Web interfeysi

## 🚀 O'rnatish

### Backend

```bash
cd backend
npm install
```

`.env` fayl yarating:

```env
TELEGRAM_API_ID=your_api_id
TELEGRAM_API_HASH=your_api_hash
TELEGRAM_PHONE=+your_phone_number
SECRET_KEY=your_secret_key
PORT=5000
```

API ID va HASH olish:
1. https://my.telegram.org ga kiring
2. "API development tools" boshing
3. App yarating va ID, Hash olishni kop

### Frontend

```bash
cd frontend
npm install
```

## 📝 Ishga tushirish

### Mahalliy

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend (alohida terminal):**
```bash
cd frontend
npm start
```

Backend `5000` portda, Frontend `3000` portda ishga tushadi.

## 🔐 Kirish

Login sahifasi parol so'raydi. `SECRET_KEY` dan `.env` ni parol sifatida ishlating.

## 🌐 Vercel'ga Deploy

1. Repozitoriyani GitHub'ga push qiling
2. https://vercel.com ga kiring
3. Loyihani import qiling
4. `.env` o'zgaruvchilarini qo'ying

Vercel avtomatik `backend/server.js` va `frontend` yaratib deploy qiladi.

## 📦 Struktura

```
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── vercel.json
```

## 🛠 Texnologiyalar

- **Backend**: Node.js, Express, gramjs
- **Frontend**: React, Axios
- **Deploy**: Vercel
- **Auth**: JWT
