# ShopCatalog
Aplikasi katalog produk e-commerce sederhana yang dibangun menggunakan **React Native** dan **Expo**. Aplikasi ini mengambil data produk nyata dari internet melalui **FakeStore API**, lengkap dengan gambar, harga, dan rating, serta menerapkan pola 3-state (*loading*, *success*, *error*) dan fitur *pull-to-refresh*.

## Identitas Pembuat
- Nama : Bryan Stevenson Leonardo
- Nim : 253303620006
- Program Studi : Sistem Informasi

## Fitur Utama
- **Integrasi REST API (`axios` & `fetch`):** Mengambil data 20 produk secara asinkron dari publik API (`https://fakestoreapi.com/products`) menggunakan `async/await` dan `useEffect`.
- **Pola 3-State (*Loading / Success / Error*):**
  - *Loading*: Menampilkan indikator *spinner* (`ActivityIndicator`) saat data sedang dimuat.
  - *Error*: Menampilkan pesan kesalahan beserta tombol **"Coba Lagi"** (`TouchableOpacity`) jika koneksi gagal.
  - *Success*: Menampilkan daftar katalog produk.
- **Daftar Produk (`FlatList`):** Menampilkan daftar kartu produk yang dapat di-scroll dengan efisien, berisi foto produk, judul (maksimal 2 baris), harga (`$`), dan rating (`⭐`).
- **Header Daftar (`ListHeaderComponent`):** Menampilkan total jumlah produk yang tersedia di bagian atas daftar.
- **Pull-to-Refresh:** Pengguna dapat menarik layar ke bawah untuk memuat ulang data produk terbaru secara langsung.

## Teknologi yang Digunakan
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Axios](https://axios-http.com/)
- [FakeStore API](https://fakestoreapi.com/)
- JavaScript

## Struktur Folder
```text
shop-catalog/
├── .expo/
├── assets/
├── .gitignore
├── App.js
├── app.json
├── package-lock.json
├── package.json
└── README.md
```

## Cara Menjalankan Proyek

1. **Clone repositori ini**
   ```bash
   git clone [https://github.com/BryanSL32/shop-catalog.git]
   ```

2. **Masuk ke direktori proyek**
   ```bash
   cd shop-catalog
   ```

3. **Instal dependensi**
   ```bash
   npm install
   ```

4. **Jalankan server Expo**
   ```bash
   npx expo start
   ```

5. **Buka aplikasi**
   - Pindai kode QR menggunakan aplikasi **Expo Go** di perangkat Android atau iOS.
   - Atau tekan `a` untuk membuka di emulator Android, `i` untuk simulator iOS, dan `w` untuk menjalankan di browser web.

## Screenshot dari Handphone
<img width="280" alt="tp22 1" src="https://github.com/user-attachments/assets/26389238-9cfb-4613-bd3a-8464917de12e" />
<img width="280" alt="tp22" src="https://github.com/user-attachments/assets/00bcf901-8e8c-4ffa-a793-dd2da895eb2f" />
