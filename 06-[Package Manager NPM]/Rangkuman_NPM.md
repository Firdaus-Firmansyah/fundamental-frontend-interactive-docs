# Rangkuman Materi: Package Manager (NPM & NVM)

Dokumen ini merangkum materi dari modul **"Pendahuluan Package Manager"**, **"Memasang Node.js dan npm"**, dan **"Memulai dengan npm"**.

## 1. Konsep Package Manager
- **Package / Module / Library**: Sekumpulan kode buatan developer lain yang bisa digunakan ulang secara publik. Membantu mempercepat pengembangan (contoh: Bootstrap untuk UI, Lodash untuk array, Moment.js untuk tanggal).
- **Package Manager**: Alat (tools) untuk mengelola package/module dalam proyek. Kita bisa memasang (install), memperbarui (update), dan menghapus (uninstall) *dependencies* dengan mudah.
- **NPM (Node Package Manager)**: Standar *package manager* untuk JavaScript yang terpasang otomatis saat menginstal Node.js. Saat ini memiliki lebih dari 2 juta packages.

## 2. Instalasi (Node.js & NVM)
- **NVM (Node Version Manager)**: Alat yang memberikan fleksibilitas untuk memasang dan berganti-ganti berbagai versi Node.js di satu komputer lokal (misal: versi 18, 20, dan 21). 
- **Penting untuk Windows**: Harus menggunakan proyek terpisah bernama `nvm-windows`.
- **Perintah Dasar NVM**:
  - `nvm --version`: Mengecek versi NVM.
  - `nvm install <versi>`: Menginstal Node.js versi tertentu (misal: `nvm install 18.15.0` atau `nvm install lts`).
  - `nvm list`: Melihat daftar versi Node.js yang sudah terpasang di komputer.
  - `nvm use <versi>`: Mengaktifkan versi Node.js tertentu.
  - `nvm uninstall <versi>`: Menghapus versi Node.js tertentu (tidak bisa menghapus versi yang sedang aktif digunakan).

## 3. Memulai dengan NPM
NPM dijalankan melalui Terminal/Command Prompt. Tersedia juga *aliases* (singkatan perintah) untuk mempercepat pengetikan (misal: `install` bisa disingkat menjadi `i`).

### Perintah Penting NPM:
| Command | Alias | Deskripsi |
| :--- | :--- | :--- |
| `npm init` | - | Membuat berkas `package.json` yang berisi informasi dan daftar dependencies proyek. (Gunakan flag `-y` untuk langsung menyetujui semua *default*). |
| `npm install <nama_package>` | `npm i` | Memasang package dan mendaftarkannya ke dalam `package.json` (bagian dependencies). |
| `npm run-script <command>` | `npm run <command>` | Menjalankan *script* perintah kustom yang terdaftar di objek `scripts` pada `package.json`. |
| `npm uninstall <nama_package>` | `npm un` | Menghapus package dari proyek dan dari daftar `package.json`. |
| `npm version` | `npm v` | Melihat versi package. |
| `npm help` | `npm -h` | Menampilkan panduan dan daftar perintah NPM. |
| `npm install --help` | `npm i -h` | Menampilkan panduan spesifik untuk perintah `install`. |

---

## 4. Memasang Package & Mengenal `package.json`
Berkas `package.json` adalah *manifest* terpenting di proyek Node.js/NPM. Selain menyimpan metadata aplikasi (nama, versi, deskripsi), fungsi utamanya adalah **mencatat daftar dependencies (package/library)** yang digunakan oleh proyek.

Saat kita menjalankan `npm install <nama_package>` (misal: `npm install jquery`), dua hal terjadi:
1. NPM mengunduh *source code* package tersebut beserta seluruh turunannya, lalu meletakkannya di dalam folder baru bernama **`node_modules/`**.
2. NPM mencatatkan nama package dan versinya ke dalam `package.json` di bawah objek `"dependencies"`.

### Perbedaan `dependencies` vs `devDependencies`
Ada dua jenis *dependencies* di dalam `package.json`, dan keduanya dipasang dengan cara yang sedikit berbeda tergantung tujuannya:

1. **`dependencies`**
   - **Tujuan**: Menampung *package* utama yang dibutuhkan agar aplikasi bisa berjalan normal di sisi pengguna (Production).
   - **Contoh**: React, Angular, Vue, jQuery, Moment.js.
   - **Cara Pasang**: `npm install <nama_package>`

2. **`devDependencies`**
   - **Tujuan**: Menampung *package* yang **hanya dibutuhkan selama tahap pengembangan** (Development) oleh *developer*. Tidak ikut disematkan (bundled) ke aplikasi akhir yang diberikan ke pengguna.
   - **Contoh**: Web server lokal (`http-server`), Linter (`ESLint`), Module Bundler (`Webpack`, `Vite`).
   - **Cara Pasang**: Tambahkan *flag* `--save-dev` atau `-D` di akhir perintah.
   - **Contoh Perintah**: `npm install http-server --save-dev` atau `npm i http-server -D`.

## 5. Mengaplikasikan Package Secara Tradisional (Tanpa Bundler)
Sejatinya, package yang diinstal melalui NPM (Node Package Manager) didesain untuk berjalan di ekosistem Node.js (menggunakan sintaks `require()` atau `import`). Browser secara standar tidak mengerti cara mencari file di dalam folder `node_modules`.

Untuk menggunakan package NPM di browser **tanpa bantuan alat tambahan**, kita bisa memanggil file aslinya secara langsung menggunakan tag `<script>`:
```html
<script src="node_modules/moment/moment.js"></script>
<script src="node_modules/jquery/dist/jquery.min.js"></script>
```

> [!WARNING] 
> **Kekurangan Pendekatan Ini:**
> Jika kita hanya menggunakan tag `<script>`, sebenarnya kita **tidak perlu** menggunakan NPM. Jauh lebih praktis menggunakan **CDN (Content Delivery Network)** seperti:
> `<script src="https://ajax.googleapis.com/ajax/libs/jquery/3.4.1/jquery.min.js"></script>`
> 
> Agar penggunaan NPM menjadi masuk akal dan *powerful* di sisi *Front-End*, kita **wajib** menggunakan alat tambahan yang disebut **Module Bundler** (seperti Webpack) yang akan dipelajari di modul selanjutnya.

## 6. Menjalankan Runner Scripts (`npm run`)
Selain mencatat daftar dependencies, `package.json` memiliki objek super penting bernama `"scripts"`. Objek ini berfungsi sebagai *shortcut* untuk menjalankan perintah-perintah panjang dan repetitif di terminal.

Contoh konfigurasi di `package.json`:
```json
"scripts": {
  "test": "echo \"Error: no test specified\" && exit 1",
  "start": "http-server ."
}
```

Cara menjalankannya:
- `npm run <nama_script>`
- Contoh: `npm run start` (ini akan mengeksekusi perintah `http-server .` di belakang layar).
- *Catatan: Khusus untuk nama script `start` dan `test`, kata `run` boleh dihilangkan sehingga Anda bisa mengetikkan `npm start` atau `npm test`.*

Objek `"scripts"` ini biasa digunakan untuk perintah krusial seperti:
- Menjalankan *local server* selama proses pengembangan (`start` atau `dev`).
- Melakukan kompilasi kode dari tahap *development* ke tahap produksi (`build`).
- Menjalankan proses pengecekan *error* atau *testing* (`test` atau `lint`).

## 7. Menghapus Package (`npm uninstall`)
Jika ada package yang sudah tidak digunakan lagi dalam proyek, sangat disarankan untuk menghapusnya agar ukuran folder `node_modules` tidak membengkak dan proyek menjadi lebih bersih.

**Cara Menghapus Package Utama (`dependencies`):**
`npm uninstall <nama_package>` (Contoh: `npm uninstall moment`)

**Cara Menghapus Package Development (`devDependencies`):**
Tambahkan *flag* `--save-dev` di akhir perintah.
`npm uninstall <nama_package> --save-dev` (Contoh: `npm uninstall http-server --save-dev`)

**Apa yang terjadi saat kita menjalankan perintah di atas?**
1. NPM akan otomatis menghapus entri package tersebut dari `package.json`.
2. NPM juga akan menghapus folder package beserta semua turunannya di dalam `node_modules`.

> [!WARNING]
> Hati-hati, jika Anda menghapus sebuah *package* yang digunakan di dalam *Runner Script* (misal: menghapus `http-server`), maka perintah `npm run start` yang sebelumnya bergantung pada `http-server` **akan langsung *error*** saat dijalankan!

## 8. Cakupan Package (Package Scope: Local vs Global)
Secara default, saat kita menjalankan `npm install`, package akan dipasang secara **lokal** hanya untuk proyek tersebut (masuk ke dalam folder `node_modules` proyek lokal).

Namun, ada beberapa alat bantu (seperti *http-server*, *nodemon*, atau *CLI tools* lainnya) yang sering kita butuhkan di berbagai proyek berbeda. Untuk kasus seperti ini, kita bisa memasangnya secara **global** agar bisa diakses dari mana saja di komputer kita.

**Cara Memasang Package Global:**
Tambahkan *flag* `--global` atau `-g`.
`npm install <nama_package> --global` (Contoh: `npm install http-server -g`)

**Melihat Daftar Package Global:**
Untuk melihat apa saja yang sudah terpasang secara global di komputer Anda tanpa melihat daftar turunannya yang membingungkan, gunakan perintah:
`npm list --global --depth=0`

**Keuntungan Instalasi Global:**
Meskipun sebelumnya kita sudah menghapus `http-server` secara lokal dari proyek kita, jika kita memasangnya kembali secara global, perintah `npm run start` di proyek lokal kita **akan kembali berfungsi normal**! Sistem akan mencari ke *global directory* jika tidak menemukannya di lokal.
