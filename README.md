# ShopCatalog
Aplikasi katalog produk e-commerce sederhana yang dibangun menggunakan **React Native** dan **Expo**. Aplikasi ini mengambil data produk nyata dari internet melalui **FakeStore API**, lengkap dengan gambar, harga, dan rating, serta menerapkan pola 3-state (*loading*, *success*, *error*) dan fitur *pull-to-refresh*.

## Identitas Pembuat
- Nama : Bryan Stevenson Leonardo
- Nim : 253303620006
- Program Studi : Sistem Informasi

## Fitur Utama

### Level 1 — Fitur Wajib (Core)
- **Integrasi REST API (`axios`):** Mengambil data 20 produk secara asinkron dari publik API (`https://fakestoreapi.com/products`) menggunakan `async/await`, `try/catch/finally`, dan `useEffect` (dependency array `[]`).
- **Pola 3-State (*Loading / Success / Error*):**
  - *Loading*: Menampilkan indikator *spinner* (`ActivityIndicator`) saat data sedang dimuat.
  - *Error*: Menampilkan pesan kesalahan beserta tombol **"Coba Lagi"** (`TouchableOpacity`) yang memanggil ulang fungsi fetch jika koneksi gagal.
  - *Success*: Menampilkan daftar katalog produk.
- **Daftar Produk (`FlatList`):** Menampilkan daftar kartu produk yang dapat di-scroll dengan efisien, dilengkapi `keyExtractor`, label kategori, foto produk, judul (maksimal 2 baris), harga (`$`), serta rating & jumlah ulasan (`⭐`).

### Level 2 — Fitur Pengembangan
- **Pull-to-Refresh:** Pengguna dapat menarik layar ke bawah (`refreshing` & `onRefresh`) untuk memuat ulang data produk terbaru secara langsung.
- **Search / Filter:** Kolom pencarian (`TextInput`) dengan tombol hapus cepat (`✕`) untuk memfilter produk berdasarkan nama secara lokal (*client-side*).
- **Filter Kategori:** Deretan tombol/chip horizontal (*All*, *electronics*, *jewelery*, *men's clothing*, *women's clothing*) untuk menyaring produk berdasarkan kategori tertentu.
- **Layar Detail Produk (Modal Full-Screen):** Mengetuk kartu produk akan membuka `Modal` *full-screen* yang menampilkan foto berukuran besar, kategori, judul lengkap, harga, rating, dan deskripsi produk tanpa tembus ke halaman sebelumnya.
- **Empty State:** Menampilkan tampilan ramah (`ListEmptyComponent`) apabila hasil pencarian atau filter kategori tidak menemukan produk.

### Level 3 — Fitur Bonus
- **Sorting Harga:** Tombol pengurutan untuk mengatur tampilan produk berdasarkan **Default**, **Termurah ↑** (*ascending*), atau **Termahal ↓** (*descending*).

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
<img width="280" alt="tp22 2" src="https://github.com/user-attachments/assets/4f33c789-c95b-4d32-a3db-52f67899a586" />
<img width="280" alt="tp22 1" src="https://github.com/user-attachments/assets/7ec580ff-d7ae-40b1-939c-a63b57600d3b" />
<img width="280" alt="tp22" src="https://github.com/user-attachments/assets/5064f81f-fffa-4c2d-aff0-879fa3302edf" />

