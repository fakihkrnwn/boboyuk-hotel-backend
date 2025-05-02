# Sistem Manajemen Hotel – Backend

❗❗❗Run this backend app first before running frontend!

## Prerequisites

Make sure it has installed:

- **Node.js**
- **MySQL**
- **Git** (optional)

---

## 1. Run the app

Pastikan MySQL sudah aktif. Jika Anda menggunakan XAMPP, ikuti langkah berikut:

1. Buka aplikasi XAMPP Control Panel.
2. Cari MySQL pada daftar modul.
3. Klik tombol Start di sebelah MySQL.
4. Pastikan statusnya berubah menjadi Running (akan berwarna hijau).
5. Secara default, MySQL akan berjalan di localhost pada port 3306.

### 1.1 Clone Repository

```sh
git clone https://github.com/codenito-id/sistem-manajemen-hotel-backend.git
cd sistem-manajemen-hotel-backend
```

### 1.2 Install Dependencies

```sh
npm install .
```

### 1.3 Env Configuration

1. Create your .env file

![env here](https://github.com/user-attachments/assets/6ed39469-5cc9-4b71-8317-0c61cc36aed1)

2. Open your .env file and then copy and paste below into your .env file

```sh
DATABASE_URL="mysql://root:password@localhost:3306/sistem-manajemen-hotel" # sesuaikan dengan mysql anda
JWT_SECRET="your_jwt_secret"
PUBLIC_API_KEY="booking_public"

# EMAIL TRANSPORTER FOR ONLINE RESERVATION
EMAIL_USER="your email here"
EMAIL_PASS="your password here (MAKE SURE TO GENERATE APP PASSWORD FROM GMAIL follow instruction below)"

# === HOW TO GET App Password FROM GMAIL ===
# Go to: Google My Account - Security
# Enable 2-Step Verification (if not already enabled)
# After that, an option for App Passwords will appear
# Select app: Mail, device: Other (Custom name), give it a name like: Hotel Backend
# Google will provide you with a 16-character password like abcd efgh ijkl mnop
# Use that as EMAIL_PASS in .env

```

### 1.4 Generate Prisma Client

```sh
npx prisma generate
```

### 1.5 Migrasi Database

```sh
npx prisma migrate dev --name init
```

### 1.6 Run the App

```sh
npm run dev
```

Server akan berjalan di http://localhost:5000.

---

### Untuk inisialisasi ulang database, jalankan perintah berikut

```sh
npx prisma db seed
```
