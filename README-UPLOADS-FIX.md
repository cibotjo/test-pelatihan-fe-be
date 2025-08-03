# Perbaikan Masalah Upload File

## Masalah

Aplikasi mengalami error 500 (Internal Server Error) saat melakukan upload file ke endpoint `/api/arrivals`. Masalah ini terjadi karena direktori `uploads/` yang digunakan untuk menyimpan file tidak ada atau tidak dapat diakses oleh aplikasi.

## Solusi

Beberapa perbaikan telah diterapkan untuk mengatasi masalah ini:

### 1. Penambahan Script untuk Memastikan Direktori Uploads Ada

File `run-server.js` telah ditambahkan untuk memastikan direktori `uploads/` ada sebelum menjalankan server. Script ini akan:

- Memeriksa apakah direktori `uploads/` sudah ada
- Jika belum ada, akan membuat direktori tersebut
- Menjalankan server setelah memastikan direktori ada

### 2. Penambahan Script di package.json

Dua script baru telah ditambahkan di `package.json`:

- `start:safe`: Menjalankan server dengan memastikan direktori uploads ada
- `dev:safe`: Menjalankan server dalam mode development dengan memastikan direktori uploads ada

### 3. Perbaikan di Frontend

Beberapa perbaikan juga telah diterapkan di frontend untuk menangani error dengan lebih baik:

- Penambahan interceptor di `api.js` untuk menangani error response
- Perbaikan di `ArrivalForm.vue` untuk menampilkan pesan error yang lebih spesifik
- Memastikan `isSubmitting` diatur kembali ke `false` setelah error

## Cara Menggunakan

Untuk menjalankan server dengan memastikan direktori uploads ada, gunakan salah satu perintah berikut:

```bash
npm run start:safe
```

Atau untuk mode development:

```bash
npm run dev:safe
```

## Catatan Tambahan

Jika masalah masih terjadi, pastikan:

1. Aplikasi memiliki izin untuk membuat dan menulis ke direktori `uploads/`
2. Tidak ada masalah dengan koneksi database
3. Semua dependensi telah diinstal dengan benar