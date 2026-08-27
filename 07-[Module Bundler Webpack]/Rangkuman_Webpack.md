# Rangkuman Materi: Module Bundler (Webpack)

Dokumen ini merangkum materi dari bab **"Module Bundler"** yang sangat penting dalam ekosistem Front-End Modern.

## 1. Pendahuluan: Mengapa Butuh Module Bundler?
Sebelumnya, kita memanggil *package/library* pihak ketiga di browser menggunakan cara tradisional:
```html
<script src="node_modules/moment/moment.js"></script>
<script src="node_modules/jquery/dist/jquery.min.js"></script>
<script src="index.js"></script>
```

**Masalah pada Pendekatan Tradisional:**
1. **Dependency Order (Urutan Sangat Vital)**: Jika `index.js` dipanggil sebelum `jquery.min.js`, maka aplikasi akan *error* karena jQuery belum dimuat. Jika kita punya puluhan *script*, mengurus urutannya secara manual adalah mimpi buruk.
2. **Keterbatasan Native ES Module**: Meskipun browser modern sudah mendukung `<script type="module">` (ES Module), masalahnya **tidak semua package di NPM mendukung ES Module secara bawaan**. Banyak package lawas yang menggunakan format *CommonJS* (`require()`).

**Solusi: Module Bundler**
Module Bundler (seperti **Webpack**, **Vite**, **Parcel**) adalah alat bantu (*tools*) yang berfungsi untuk:
1. Menelusuri seluruh *dependency graph* (hubungan antar file JavaScript dan *library* yang di-*import*).
2. Membaca format *import* bergaya Node.js (*CommonJS* atau ES Module).
3. Menggabungkan (Bundling) seluruh kode pihak ketiga maupun kode pribadi ke dalam satu atau beberapa file hasil kompilasi yang siap ditelan mentah-mentah oleh browser dengan aman tanpa takut salah urutan.

## 2. Apa Itu Webpack?
**Webpack** adalah salah satu *module bundler* paling populer saat ini (mencapai versi 5). 

**Fitur dan Konsep Utama Webpack:**
1. **Tidak Hanya JavaScript**: Berbeda dengan pendahulunya (seperti *Browserify* yang fokus hanya membuat sintaks `require()` bisa jalan di browser), Webpack sangat canggih karena mampu memproses dan membundel *asset* lain seperti CSS, Sass, JPG, dan PNG berkat bantuan **Loaders**.
2. **Kompilasi Otomatis**: Webpack akan mengobservasi proyek Anda, mencari tahu mana file utama, lalu menarik semua file cabang (beserta file eksternal dari NPM) yang terhubung dengannya, dan menjahitnya menjadi satu file akhir (biasanya dinamakan `bundle.js` atau `main.js`).
3. **Mendukung Multi-Format**: Webpack paham sintaks `require()` (CommonJS) maupun `import` (ES Module), sehingga kita bisa bebas menggunakan format apapun tanpa pusing memikirkan apakah browser pengguna mendukungnya atau tidak.

## 3. Lima Konsep Inti Webpack (Core Concepts)
Sebelum masuk ke konfigurasi teknis, Anda **wajib** memahami 5 pilar utama pembangun Webpack:

1. **Entry**: Titik awal (*entry point*) di mana Webpack mulai membaca proyek Anda. Dari file ini (biasanya `src/index.js`), Webpack menelusuri akar hingga ujung rantai semua modul yang saling terhubung (*dependency graph*).
2. **Output**: Konfigurasi yang menentukan **di mana** Webpack harus meletakkan file hasil kompilasinya dan **apa nama** file tersebut (biasanya `dist/bundle.js`).
3. **Loaders**: Karena Webpack pada dasarnya hanya mengerti JavaScript dan JSON, *Loaders* bertugas menerjemahkan file tipe lain (seperti CSS, SCSS, atau gambar) agar bisa ikut masuk ke dalam siklus *bundling* Webpack.
4. **Plugins**: Beban kerja tambahan yang lebih berat. Jika Loaders memproses file satu per satu, Plugins bekerja di level global—seperti mengompresi ukuran file (*minify*), memanipulasi HTML, atau menghapus file sampah di folder `dist`.
5. **Mode**: Memberitahu Webpack bagaimana harus mengoptimalkan hasil kompilasi. Terdiri dari `development` (dioptimalkan untuk kecepatan dan kemudahan *debugging*) atau `production` (dioptimalkan untuk ukuran file terkecil dan performa tertinggi).

---

## 4. Penulisan Konfigurasi (`webpack.config.js`)
Konfigurasi Webpack ditulis di dalam berkas bernama `webpack.config.js`. Berikut adalah pendalaman untuk masing-masing pilar konfigurasinya:

### 4.1. Entry Point (`entry`)
Secara *default*, jika kita tidak menulis apa-apa, Webpack akan berasumsi bahwa *entry point* proyek kita ada di `src/index.js`. Namun, kita bisa mendefinisikannya secara eksplisit.

**A. Single Entry (Cara Cepat)**
Cocok untuk Single Page Application (SPA) sederhana.
```javascript
module.exports = {
  entry: './src/index.js',
};
```

**B. Object Literal (Multiple Entry)**
Sangat berguna jika aplikasi Anda memiliki lebih dari satu halaman HTML (Multi-Page Application) yang masing-masing butuh file JS terpisah (misal: halaman pengguna biasa dan halaman admin).
```javascript
module.exports = {
  entry: {
    app: './src/app.js',
    adminApp: './src/adminApp.js',
  },
};
```

### 4.2. Output (`output`)
Setelah Webpack membaca semua file dari *Entry Point*, ia butuh tahu **di mana** ia harus melempar file hasil kompilasinya, dan **apa nama** file tersebut. Secara *default*, Webpack meletakkannya di folder `dist/main.js`. 

**A. Single Output (Standar)**
Kita wajib memanggil modul `path` bawaan Node.js agar lokasi direktorinya terdeteksi dengan tepat di *Operating System* apa pun (Windows/Mac/Linux).
```javascript
const path = require('path');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js'
  }
};
```

**B. Multiple Output (Menggunakan Substitusi `[name]`)**
Jika Anda menggunakan *Multiple Entry* (seperti contoh `app` dan `adminApp` di atas), Anda tidak boleh menyebutkan satu nama file secara spesifik (nanti akan tertimpa). Gunakan `[name].js` agar Webpack membuat nama file sesuai dengan nama properti *entry point*.
```javascript
module.exports = {
  entry: {
    app: './src/app.js',
    search: './src/search.js'
  },
  output: {
    filename: '[name].js', // Akan otomatis membuat app.js dan search.js
    path: path.resolve(__dirname, 'dist')
  }
};
```

### 4.3. Loaders (`module.rules`)
Webpack pada dasarnya "buta" terhadap file selain JavaScript dan JSON. **Loaders** adalah kacamata ajaib yang membuat Webpack bisa melihat dan memproses file lain (CSS, SCSS, Gambar, dll).

Fitur paling spesial dari Webpack berkat adanya Loaders adalah **kita bisa meng-*import* file CSS langsung ke dalam file JavaScript** (contoh: `import './style.css';` di dalam file `index.js`).

**Cara Penulisan Loaders:**
Konfigurasi *loaders* ditulis di dalam properti `module.rules`. Setiap *rule* (aturan) wajib memiliki 2 hal:
1. `test`: Sebuah *Regular Expression* (RegEx) untuk mendeteksi ekstensi file apa yang mau ditangkap (contoh: `/\.css$/` untuk menangkap semua file berakhiran `.css`).
2. `use`: *Loader* apa yang mau digunakan untuk memproses file tangkapan tersebut.

**Contoh Konfigurasi (CSS & Style Loader):**
Untuk bisa memproses CSS dan menyuntikkannya ke dalam HTML (berupa tag `<style>`), kita butuh dua buah *loader*: `css-loader` dan `style-loader`. 
> Catatan: *Loader* harus di-*install* terpisah lewat NPM (contoh: `npm install css-loader style-loader --save-dev`).

```javascript
module.exports = {
  // ... (entry dan output)
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [
          {
            loader: 'style-loader', // Dieksekusi KEDUA (menyuntikkan CSS ke DOM HTML)
          },
          {
            loader: 'css-loader',   // Dieksekusi PERTAMA (membaca file CSS)
          }
        ]
      }
    ]
  }
};
```

> [!IMPORTANT]
> **ATURAN EMAS LOADERS:** Jika Anda menulis lebih dari satu *loader* dalam bentuk *array*, Webpack akan mengeksekusinya **secara terbalik (dari bawah ke atas / dari kanan ke kiri)**. Pada contoh di atas, file CSS akan dibaca dulu oleh `css-loader`, baru hasilnya dioper ke `style-loader`.

### 4.4. Plugins (`plugins`)
Jika Loaders berfungsi untuk memproses file individual (per file), **Plugins** merupakan tulang punggung Webpack yang bekerja pada tahap akhir (level global) untuk melakukan optimasi, manajemen aset, dll.

Bentuk *plugin* pada Webpack adalah sebuah *Class* (objek) JavaScript, sehingga kita **harus menggunakan kata kunci `new`** untuk menggunakannya di dalam konfigurasi.

**Contoh Konfigurasi (HTML Webpack Plugin):**
Salah satu *plugin* pihak ketiga (harus di-install via NPM) yang paling sering digunakan adalah `html-webpack-plugin`. Plugin ini berfungsi untuk **membuat file HTML otomatis** di folder `dist` dan langsung menyuntikkan script JS hasil *bundling* Webpack (misal: `bundle.js`) ke dalamnya.

> Catatan: Install dulu dengan `npm install html-webpack-plugin --save-dev`

```javascript
const HtmlWebpackPlugin = require('html-webpack-plugin'); // Panggil plugin

module.exports = {
  // ... (entry, output, module)
  plugins: [
    new HtmlWebpackPlugin({ // Wajib gunakan 'new'
      template: './src/index.html', // File sumber/cetakan
      filename: 'index.html',       // Nama file hasil jadinya nanti
    }),
  ],
};
```

### 4.5. Mode (`mode`)
Properti ini memberitahu Webpack standar optimasi apa yang harus ia terapkan saat melakukan kompilasi. Jika kita tidak menuliskan apa-apa, Webpack akan menjadikan `production` sebagai standar bawaan (*default*).

Ada dua mode utama:
1. **`development`**: Proses *bundling* difokuskan pada kecepatan kompilasi ulang (saat kita men-*save* kode) dan menyediakan informasi detail untuk mencari *error* (*debugging*) dengan fitur seperti `source-map`. File hasil jadinya tidak dikompres (*minify*).
2. **`production`**: Proses *bundling* memakan waktu lebih lama tetapi menghasilkan file sekecil mungkin (*minify*/*uglify*) dengan menghilangkan spasi, komentar, dan nama variabel panjang. Dioptimalkan untuk kecepatan akses pengguna di internet.

**Dua Cara Menerapkan Mode:**

**A. Melalui file `webpack.config.js`:**
```javascript
module.exports = {
  mode: 'production', // atau 'development'
  // ...
};
```

**B. Melalui CLI (NPM Scripts) - SANGAT DISARANKAN:**
Lebih baik mode ditentukan di `package.json` agar file konfigurasinya bisa dinamis.
```json
"scripts": {
  "build": "webpack --mode production",
  "dev": "webpack --mode development"
}
```

> [!TIP]
> **Praktik Terbaik (Best Practice):**
> Di proyek skala besar, developer biasanya memisahkan file konfigurasi untuk masing-masing mode menggunakan bendera `--config`.
> Contohnya: `webpack --config webpack.prod.js` dan `webpack --config webpack.dev.js`.
