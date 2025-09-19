# Expenses Tracker

Shaxsiy moliyaviy hisobot va xarajatlarni kuzatish uchun zamonaviy web dastur.

## Texnologiyalar

### Frontend
- **React 19** - UI library
- **Vite** - Build tool va development server
- **Recharts** - Grafik va diagrammalar
- **CSS Modules** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## Xususiyatlar

- ✅ Foydalanuvchi autentifikatsiyasi (Login/Register)
- ✅ Daromad va xarajatlarni qo'shish
- ✅ Moliyaviy balansni ko'rsatish
- ✅ Statistika va vizualizatsiya
- ✅ Kategoriya bo'yicha tahlil
- ✅ Profil boshqaruvi
- ✅ Sozlamalar

## O'rnatish va ishga tushirish

### 1. Loyihani yuklab olish
```bash
git clone <repository-url>
cd expenses-tracker
```

### 2. MongoDB o'rnatish va ishga tushirish
```bash
# MongoDB Community Edition o'rnating
# Keyin MongoDB servisini ishga tushiring
mongod
```

### 3. Backend o'rnatish
```bash
cd server
pnpm install
```

`.env` faylini yarating:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/expenses-tracker
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d
```

Backend ishga tushirish:
```bash
pnpm run dev
```

### 4. Frontend o'rnatish
```bash
cd ../web
pnpm install
```

Frontend ishga tushirish:
```bash
pnpm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Ro'yxatdan o'tish
- `POST /api/auth/login` - Kirish
- `GET /api/auth/me` - Profil ma'lumotlari
- `POST /api/auth/logout` - Chiqish

### Transactions
- `POST /api/transactions` - Tranzaksiya yaratish
- `GET /api/transactions` - Tranzaksiyalar ro'yxati
- `GET /api/transactions/:id` - Bitta tranzaksiya
- `PUT /api/transactions/:id` - Tranzaksiyani yangilash
- `DELETE /api/transactions/:id` - Tranzaksiyani o'chirish
- `GET /api/transactions/statistics` - Statistika

### Users
- `PUT /api/users/profile` - Profilni yangilash
- `POST /api/users/change-password` - Parolni o'zgartirish
- `DELETE /api/users/account` - Akkauntni o'chirish
- `GET /api/users/settings` - Sozlamalar

## Ma'lumotlar bazasi modellari

### User
```javascript
{
  firstName: String,
  lastName: String,
  email: String,
  password: String,
  preferences: {
    currency: String,
    theme: String,
    language: String
  },
  isActive: Boolean,
  lastLogin: Date
}
```

### Transaction
```javascript
{
  user: ObjectId,
  type: String, // 'income' yoki 'expense'
  amount: Number,
  category: String,
  description: String,
  date: Date,
  tags: [String]
}
```

## Development

### Backend development
```bash
cd server
pnpm run dev
```

### Frontend development
```bash
cd web
pnpm run dev
```

### Build for production
```bash
cd web
pnpm run build
```

## Foydalanish

1. Brauzerda `http://localhost:5173` ga o'ting
2. Yangi akkaunt yarating yoki mavjud akkaunt bilan kiring
3. Daromad va xarajatlaringizni qo'sha boshlang
4. Statistika bo'limida tahlillarni ko'ring

## Kelajakdagi rejalar

- [ ] Mobil responsive dizayn
- [ ] Export/Import funktsiyalari
- [ ] Maqsadlar belgilash
- [ ] Avtomatik kategoriya aniqlash
- [ ] Bank kartasi integratsiyasi
- [ ] Email bildirishnomalar