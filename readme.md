# Express.js TypeScript Prisma Template

Template untuk proyek Express.js menggunakan TypeScript dan Prisma, dikelola dengan Yarn.

## 🚀 Fitur

- **Express.js** - Framework web untuk Node.js
- **TypeScript** - Superset JavaScript dengan tipe statis
- **Prisma** - ORM modern untuk database
- **Yarn** - Package manager yang cepat dan andal
- **ESLint** - Linting untuk kode yang bersih dan konsisten
- **Prettier** - Formatting kode otomatis
- **Jest** - Testing framework
- **Nodemon** - Auto-reload selama development

## 📦 Prerequisites

Pastikan Anda telah menginstall:

- Node.js (v16 atau lebih tinggi)
- Yarn (v1.22 atau lebih tinggi)
- Database yang didukung Prisma (PostgreSQL, MySQL, SQLite, MongoDB, dll.)

## 🛠️ Instalasi

1. **Clone repository ini**

   ```bash
   git clone https://github.com/rifqmd/template-express.git
   cd template-express
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Setup environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit file `.env` dan sesuaikan dengan konfigurasi database Anda.

4. **Setup Prisma**

   ```bash
   # Generate client Prisma
   yarn prisma generate

   # Jalankan migrasi database
   yarn prisma migrate dev
   ```

5. **Jalankan aplikasi**

   ```bash
   # Development mode
   yarn dev

   # Production mode
   yarn build
   yarn start
   ```

## 📝 Scripts yang Tersedia

- `yarn test` - Menjalankan test dengan Jest
- `yarn build` - Build project ke JavaScript
- `yarn start` - Menjalankan aplikasi production
- `yarn dev` - Menjalankan development server dengan Nodemon
- `yarn format` - Format kode dengan Prettier
- `yarn lint` - Jalankan ESLint
- `yarn lint:fix` - Perbaiki masalah linting secara otomatis

## 🗄️ Konfigurasi Database

Edit file `schema.prisma` untuk mengkonfigurasi koneksi database dan model data Anda:

```prisma
datasource db {
  provider = "postgresql" // atau mysql, sqlite, mongodb
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

## 🏗️ Struktur Project

```
src/
├── application/          # Konfigurasi aplikasi
│   ├── asp.ts           # Konfigurasi Express app
│   ├── database.ts      # Konfigurasi database
│   └── logging.ts       # Konfigurasi logging
├── controllers/          # Controller layer
│   └── user-controller.ts
├── errors/               # Custom error classes
│   └── response-error.ts
├── middleware/           # Custom middleware
│   ├── auth-middleware.ts
│   └── error-middleware.ts
├── models/               # Model definitions
│   └── user-model.ts
├── routes/               # Route definitions
│   ├── api.ts           # Protected routes
│   └── public-api.ts    # Public routes
├── services/             # Business logic layer
│   └── user-service.ts
├── types/                # TypeScript definitions
│   └── user-request.ts
├── validation/           # Validation schemas
│   ├── user-validation.ts
│   └── validation.ts
└── index.ts              # Entry point aplikasi
```

## 🔧 Konfigurasi Tambahan

### ESLint & Prettier

Konfigurasi linting dan formatting sudah disiapkan. Anda bisa menyesuaikan aturan di:

- `.eslintrc.js` - untuk aturan ESLint
- `.prettierrc` - untuk aturan Prettier

### Environment Variables

Tambahkan variabel environment yang diperlukan di file `.env`:

```
DATABASE_URL="your-database-connection-string"
PORT=3000
NODE_ENV=development
```

## 🚀 Deployment

Untuk deployment, pastikan untuk:

1. Build project: `yarn build`
2. Jalankan migrasi database: `yarn prisma migrate deploy`
3. Start aplikasi: `yarn start`

## 🤝 Berkontribusi

1. Fork project ini
2. Buat feature branch (`git checkout -b feature/amazingFeature`)
3. Commit perubahan Anda (`git commit -m 'Add some amazingFeature'`)
4. Push ke branch (`git push origin feature/amazingFeature`)
5. Buat Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` untuk lebih detail.

## 💬 Support

Jika Anda memiliki pertanyaan atau masalah, silakan buat issue di repository ini.

---
