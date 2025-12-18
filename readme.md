# Praktikum 10 – Web Service Engineering (WSE)

## 🔐 Topik

**Simulasi API Key & OAuth 2.0 (JWT)**

---

## 📌 Deskripsi Praktikum

Praktikum ini membahas penerapan **keamanan API** menggunakan dua mekanisme utama, yaitu:

1. **API Key** untuk akses publik (read-only)
2. **OAuth 2.0 (disimulasikan dengan JWT)** untuk akses privat (CRUD)

Aplikasi yang dibangun berupa **Sistem Manajemen Produk** berbasis REST API dengan middleware berlapis untuk memastikan autentikasi dan otorisasi berjalan dengan baik.

---

## 🎯 Tujuan Praktikum

1. Memahami perbedaan API Key dan OAuth 2.0
2. Mengimplementasikan middleware validasi API Key
3. Mengimplementasikan autentikasi menggunakan JWT
4. Menerapkan otorisasi berbasis peran (admin & user)
5. Mengintegrasikan MongoDB Atlas sebagai database

---

## 🧰 Tools & Teknologi

* **Node.js**
* **Express.js**
* **MongoDB Atlas**
* **Mongoose**
* **jsonwebtoken (JWT)**
* **bcryptjs**
* **dotenv**
* **Postman** (pengujian API)

---

## 📁 Struktur Folder

```
p10-oauth2-api-key-nimanda
│
├── controllers
│   ├── authController.js
│   └── productController.js
├── middleware
│   ├── validateApiKey.js
│   └── validateToken.js
├── models
│   ├── ApiKey.js
│   ├── Product.js
│   └── User.js
├── routes
│   ├── authRoutes.js
│   └── productRoutes.js
├── seeders
│   └── seed.js
├── utils
│   └── generateToken.js
├── .env
├── server.js
└── README.md
```

---

## ⚙️ Konfigurasi Environment (.env)

```env
PORT=3000
MONGO_URI=mongodb+srv://<USERNAME>:<PASSWORD>@cluster0.xxxxx.mongodb.net/p10_simulator_db?retryWrites=true&w=majority
JWT_SECRET=rahasia_jwt_praktikum10
```

---

## ▶️ Menjalankan Aplikasi

1. Install dependency

```bash
npm install
```

2. Jalankan server

```bash
node server.js
```

Jika berhasil, akan muncul pesan:

```
✅ Koneksi ke MongoDB Atlas Berhasil!
🚀 Server berjalan di http://localhost:3000
```

---

## 🔗 Daftar Endpoint

### 🔑 Akses Publik (API Key)

| Method | Endpoint                | Keterangan                            |
| ------ | ----------------------- | ------------------------------------- |
| GET    | /api/v1/products/public | Melihat daftar produk (wajib API Key) |

Header:

```
x-api-key: PRACTICUM_API_KEY_A_1234567890
```

---

### 🔒 Otentikasi (JWT)

| Method | Endpoint           | Keterangan                       |
| ------ | ------------------ | -------------------------------- |
| POST   | /api/v1/auth/token | Login & mendapatkan access token |

Body (JSON):

```json
{
  "username": "admin",
  "password": "password123"
}
```

---

### 🔐 Akses Privat (JWT – Admin)

| Method | Endpoint                     |
| ------ | ---------------------------- |
| POST   | /api/v1/products/private     |
| PUT    | /api/v1/products/private/:id |
| DELETE | /api/v1/products/private/:id |

Header:

```
Authorization: Bearer <ACCESS_TOKEN>
```

---

## 🧪 Hasil Pengujian (Postman – Langkah 7)

Pengujian dilakukan **sesuai Langkah 7 Modul Praktikum 10 WSE**, mencakup pengujian **positif dan negatif** untuk API Key dan OAuth 2.0 (JWT).

---

### 7.1 Persiapan Token (Login)

#### A. Login Gagal (Kredensial Salah)

Endpoint:

```
POST /api/v1/auth/token
```

Request Body:

```json
{
  "username": "admin",
  "password": "password_salah"
}
```

Hasil: **401 Unauthorized** – Username atau password tidak valid.

![Login Gagal](./ss_postman/Gagal_Login.png)

---

#### B. Login Berhasil (Mendapatkan Token)

Endpoint:

```
POST /api/v1/auth/token
```

Request Body:

```json
{
  "username": "admin",
  "password": "password123"
}
```

Hasil: Berhasil mendapatkan **access_token (Bearer JWT)**.

![Login JWT](./ss_postman/Sukses_Login.png)

---

### 7.2 Pengujian API Key – Akses Publik

#### A. Tanpa API Key (Gagal)

```
GET /api/v1/products/public
```

Hasil: **401 Unauthorized**

![Public No API Key](./ss_postman/GET_Key_Hilang.png)

---

#### B. API Key Tidak Valid (Gagal)

Header:

```
x-api-key: API_KEY_PALSU
```

Hasil: **401 Unauthorized**

![Public Invalid API Key](./ss_postman/GET_Key_Palsu.png)

---

#### C. API Key Valid (Sukses)

Header:

```
x-api-key: PRACTICUM_API_KEY_A_1234567890
```

Hasil: **200 OK** – Data produk berhasil ditampilkan.

![Public Valid API Key](./ss_postman/GET_Key_Hilang.png)

---

### 7.3 Pengujian Endpoint Privat (JWT)

#### A. Akses Privat Tanpa Token (Gagal)

```
POST /api/v1/products/private
```

Hasil: **403 Forbidden** – Token tidak disertakan.

![No Token](./ss_postman/Post_Gagal_Hilang.png)

---

#### B. Akses Privat dengan Token Tidak Valid (Gagal)

Header:

```
Authorization: Bearer TOKEN_PALSU
```

Hasil: **403 Forbidden** – Token tidak valid.

![Invalid Token](./ss_postman/Post_Token_Palsu.png)

---

#### C. CREATE Produk (Admin)

```
POST /api/v1/products/private
```

Header:

```
Authorization: Bearer <ACCESS_TOKEN_ADMIN>
```

Hasil: **201 Created**

![Create Product](./ss_postman/Post_Token_Sukses.png)

---

#### D. UPDATE Produk (Admin)

```
PUT /api/v1/products/private/:id
```

Hasil: **200 OK**

![Update Product](./ss_postman/Update_Admin.png)

---

#### E. DELETE Produk (Admin)

```
DELETE /api/v1/products/private/:id
```

Hasil: **200 OK**

![Delete Product](./ss_postman/Delete-Admin.png)

---

#### F. Akses Privat oleh User Biasa (Gagal)

Token: user biasa (role ≠ admin)

Hasil: **403 Forbidden**

![Forbidden User](./ss_postman/Delete_Gagal_User.png)

---

> 📌 *Seluruh screenshot pengujian disimpan di folder* `screenshots/`

---

## ✅ Checklist Praktikum

* [x] Koneksi MongoDB Atlas berhasil
* [x] Seeder berjalan dengan baik
* [x] API Key tervalidasi
* [x] JWT berhasil dibuat
* [x] Middleware validateToken berjalan
* [x] Role admin dapat CRUD
* [x] User biasa ditolak untuk akses sensitif

---

## 👨‍🎓 Identitas Praktikum

* **Mata Kuliah** : Web Service Engineering
* **Modul** : Praktikum 10 – Simulasi API Key & OAuth 2.0
* **Dosen Pengampu** : Muhayat, M.IT

---

✍️ *README ini dibuat sebagai dokumentasi resmi Praktikum 10 WSE.*
