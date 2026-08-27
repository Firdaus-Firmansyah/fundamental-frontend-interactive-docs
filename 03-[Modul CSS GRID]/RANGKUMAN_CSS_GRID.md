# 📝 Rangkuman: CSS Grid Layout

> **Modul:** Belajar Fundamental Front-End Web Development  
> **Topik:** Pengantar CSS Grid

---

## 🎨 1. Pengantar CSS Grid
Setelah berhasil merangkai struktur formulir yang interaktif pada modul sebelumnya, tantangan selanjutnya di dunia *Front-End* adalah **Layouting** (Penataan Letak). 

Halaman *web modern* wajib memiliki tata letak yang nyaman, terstruktur, dan responsif (mudah dioperasikan di segala perangkat).
Sebagai contoh:
1. Formulir sebaiknya dibuat dalam *single-column layout* (satu kolom) agar *user* tidak bingung secara visual.
2. Daftar list pencarian, portofolio, atau galeri sering kali membutuhkan penataan baris dan kolom yang presisi (seperti halaman web referensi MDN, profil portofolio, atau landing page *Dicoding*).

Pada awalnya, *developer web* sering menggunakan teknik-teknik kuno atau *workaround* (seperti `float`, `inline-block`, atau `display: table`) untuk memaksakan sebuah layout. Namun, kini CSS telah berevolusi dan melahirkan satu teknik paling kompleks, canggih, dan *powerful* khusus untuk menangani struktur baris dan kolom: **CSS Grid Layout**.

*(Materi selanjutnya akan mengupas tuntas fitur-fitur dan sintaks ajaib dari CSS Grid!)*

---

## 📖 2. Sejarah CSS Layouting & Kenalan dengan CSS Grid

Menata *layout* (menengahkan elemen, membuat kolom rata, dsb.) dulunya adalah mimpi buruk bagi *web developer*. Berikut adalah kilas balik evolusi *layouting* di dunia web:

1. **`<table>` (Era 90-an):** Menggunakan elemen tabel HTML untuk menyusun *layout* web. Sangat kaku dan menyalahi aturan *semantic* HTML.
2. **`float`:** Pada mulanya diciptakan hanya agar teks bisa mengelilingi gambar (seperti di koran). Namun *developer* meretas fungsinya untuk membuat *layout* kolom berganda. Penuh dengan *bug* (seperti keharusan memakai *clearfix*).
3. **`positioning`:** Mengandalkan kombinasi `relative` dan `absolute`. Cukup sulit dipertahankan ketepatannya ketika konten berubah secara dinamis.
4. **`Flexbox`:** Hadir sebagai pahlawan pertama untuk membuat *layout* menjadi fleksibel dan menengahkan elemen dengan sangat mudah. Namun, **Flexbox hanya bersifat Satu Dimensi (1D)** (hanya mengatur baris SAJA, atau kolom SAJA).
5. **✨ CSS Grid (Era Modern):** Hadir sebagai sistem *layout* paling canggih. Berbeda dengan Flexbox, **Grid bersifat Dua Dimensi (2D)**. Artinya, Anda bisa mengatur tata letak dari sumbu Horizontal (Baris) dan Vertikal (Kolom) **secara bersamaan**!

> **Kunci Utama:** Gunakan **Flexbox** ketika Anda hanya berurusan dengan satu deret elemen (misal: menu navigasi bar). Gunakan **CSS Grid** ketika Anda ingin menyusun struktur makro halaman yang memiliki baris dan kolom (misal: kerangka halaman, galeri kartu, *dashboard*).

---

## ⚔️ 3. Flexbox vs CSS Grid

Banyak pemula yang bertanya: *"Apakah CSS Grid diciptakan untuk membunuh Flexbox?"*
Jawabannya adalah **TIDAK**. Mereka berdua memiliki konsep berbeda dan justru diciptakan untuk berkolaborasi. Berikut adalah perbedaan utamanya:

### A. Satu Dimensi vs Dua Dimensi
* **Flexbox (1 Dimensi):** Hanya peduli pada satu sumbu utama pada satu waktu (apakah berjejer ke samping secara *Row*, ATAU berjejer ke bawah secara *Column*). 
  * *Catatan:* Meski Flexbox bisa membuat elemen turun ke baris baru menggunakan `flex-wrap: wrap`, ia tetap tidak peduli dengan kesejajaran baris di bawahnya karena ia memprosesnya per satu baris.
* **CSS Grid (2 Dimensi):** Memiliki kekuatan super untuk mengatur elemen dari sumbu Vertikal (Kolom) dan Horizontal (Baris) **sekaligus** layaknya papan catur.

### B. Siapa yang Mengatur Layout? (Container vs Item)
* **Flexbox (Item-Driven):** Pengaturan ukuran biasanya dibebankan kepada anak-anak elemennya (*Flex Items*). Kita sering harus mengatur `flex-grow`, `flex-shrink`, atau `flex-basis` di masing-masing *child* untuk mendapatkan *layout* yang pas.
* **CSS Grid (Container-Driven):** Pengaturan *layout* sepenuhnya dikendalikan secara **deklaratif** dari Bapaknya (*Grid Container*). Kita hanya perlu mengatur `grid-template-columns` dan `grid-template-rows` di satu tempat, dan anak-anaknya otomatis menuruti cetakan *layout* tersebut. Kode jauh lebih ringkas!

### C. Kebutuhan *Container* Ekstra
Jika kita ingin membuat struktur halaman klasik: **Header -> Main & Sidebar -> Footer**.
* Menggunakan **Flexbox**, Anda butuh 2 *container*:
  1. *Container* luar (Flex Column) untuk menyusun Header, Tengah, dan Footer.
  2. *Container* dalam (Flex Row) khusus untuk menyusun Main dan Sidebar agar bersebelahan.
* Menggunakan **CSS Grid**, Anda hanya butuh **1 *container* luar**. Sisanya tinggal mengatur area penempatannya. Sangat bersih dan efisien!

> **Tips Kolaborasi Maut:**  
> Gunakan **CSS Grid** pada `<main>` pembungkus untuk membagi area *sidebar* dan *content*. Lalu, di dalam area *content* tersebut, gunakan **Flexbox** untuk menyejajarkan teks, ikon, dan tombol.

---

## 🅰️ 4. Studi Kasus: Migrasi Flexbox ke Grid (Belajar Alfabet)

Pada latihan ini, kita membuktikan betapa ringkasnya CSS Grid dibandingkan Flexbox + Media Query.

### Masalah pada Flexbox:
Untuk membuat galeri kartu berjejer yang responsif (mengecil saat di layar HP), kita sebelumnya menggunakan:
```css
.char-list {
  display: flex;
  flex-wrap: wrap; /* Wajib agar bisa turun baris */
}
.char-item {
  flex-basis: 15%; /* Mengatur ukuran awal setiap kartu */
}
```
Lalu kita harus menulis puluhan baris `@media screen (max-width: ...)` untuk mengubah jumlah kolom (dari 6 kolom menjadi 5, 4, 3, 2, hingga 1 kolom di HP). Sangat melelahkan!

### Solusi Magis CSS Grid:
Kita bisa menghapus **seluruh** baris kode `responsive.css` (Media Queries) dan mengganti *Flexbox* dengan satu baris kode sakti dari CSS Grid:
```css
.char-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
```

**Membedah Kode Sakti:**
1. **`repeat(...)`**: Mengulang pembuatan kolom secara otomatis, sehingga kita tidak perlu menulis `1fr 1fr 1fr` manual.
2. **`auto-fit`**: Memerintahkan Grid untuk menyesuaikan jumlah kolom secara otomatis sebanyak ruang yang tersedia di layar. Jika layar mengecil, kolom akan otomatis berkurang dan membungkus ke bawah.
3. **`minmax(200px, 1fr)`**: Menjaga agar lebar kartu tidak pernah lebih kecil dari `200px`, dan membiarkannya merenggang (`1fr`) jika ada sisa ruang. Ini adalah rahasia kenapa kita tidak butuh Media Query lagi!

---

## 📚 5. Terminologi Inti CSS Grid

Sebelum menyelam lebih dalam ke kodingan CSS Grid, kita **wajib** memahami 5 kosakata (terminologi) anatomis dari Grid. Tanpa memahami ini, Anda akan kesulitan membayangkan letak elemen.

### 1. *Grid Line* (Garis Pembatas)
Sama seperti garis pada buku tulis kotak-kotak, Grid dibentuk dari garis-garis vertikal (*Column Line*) dan horizontal (*Row Line*).
* **Nomor Garis:** Garis selalu dihitung mulai dari angka **1**. (Bukan dari 0 seperti *array*!).
* *Arah Baca:* Pada bahasa Indonesia/Inggris (Kiri-ke-Kanan), *Column Line* nomor 1 ada di ujung paling kiri.

### 2. *Grid Track* (Lorong / Jalur)
*Grid Track* adalah ruang di antara dua *Grid Line* yang bersebelahan. Singkatnya, *Grid Track* adalah nama teknis untuk sebuah **Baris Penuh (*Row*)** atau **Kolom Penuh (*Column*)**.

### 3. *Grid Cell* (Sel / Kotak Terkecil)
*Grid Cell* adalah persimpangan/pertemuan antara satu *Row Track* dan satu *Column Track*. 
* Ibarat pada Microsoft Excel, *Cell* adalah satu kotak tunggal tempat Anda mengetikkan data.
* Ini adalah ruang terkecil dalam arsitektur Grid.

### 4. *Grid Area* (Area Gabungan)
*Grid Area* adalah kotak ruang yang terbentuk dari penggabungan dua atau lebih *Grid Cell* yang saling berdekatan.
* Mirip seperti fitur **Merge Cells** di Excel/Word. Biasanya digunakan jika ada elemen khusus yang butuh area lebih luas (misalnya fitur *Hero Banner* atau *Featured Article*).

### 5. *Gutter* / *Gap* (Parit / Celah)
Ruang kosong atau jarak pemisah antar *Grid Track*.
* Mirip dengan sekat jalan di antara blok-blok perumahan.
* Diatur menggunakan properti **`gap`**, `column-gap`, atau `row-gap`. Ini membuat elemen tidak berdesak-desakan tanpa harus menggunakan margin!

---

## 📦 6. Hubungan Bapak dan Anak: Container & Item

Untuk menyalakan kekuatan CSS Grid, kita tidak bisa lepas dari dua aktor utama ini:

### A. *Grid Container* (Sang Bapak)
Elemen induk (*parent*) yang membungkus elemen-elemen di dalamnya.
* Syarat utamanya: Harus diberi properti **`display: grid;`** atau **`display: inline-grid;`**.
* *Perilaku Unik:* Berbeda dengan Flexbox yang langsung mengubah elemen berjejer ke samping (`row`) begitu diberi `display: flex`, CSS Grid secara *default* akan menempatkan seluruh *item*-nya berjejer ke bawah (menjadi baris utuh) jika kita belum menentukan template dimensinya.

### B. *Grid Item* (Sang Anak)
Elemen-elemen *turunan langsung* (*direct child*) yang berada di dalam *Grid Container*.
* **Hanya** anak langsung yang terpengaruh oleh sistem Grid sang Bapak. Cucu atau cicit dari elemen ini tidak terpengaruh, kecuali mereka dibungkus oleh Grid baru (Grid bersarang / *Nested Grid*).

---

## 🔍 7. Inspeksi CSS Grid dengan Developer Tools

Mempelajari Grid dengan sekadar melihat kodingan sama sulitnya dengan berjalan dalam gelap. Oleh karena itu, kita **wajib** menggunakan *Developer Tools* (khususnya Google Chrome) untuk melakukan inspeksi (*debugging*) visual.

### Cara Menampilkan Denah Grid di Browser:
1. Klik kanan pada halaman web -> pilih **Inspect**.
2. Pada tab **Elements**, cari elemen HTML yang menjadi *Grid Container*.
3. Anda akan melihat *badge* (tombol kecil) bertuliskan **`grid`** tepat di sebelah nama *tag* HTML-nya. Klik *badge* tersebut!
4. *Voila!* Browser akan menampilkan garis-garis virtual (garis putus-putus) langsung di atas halaman web Anda, memperlihatkan denah persis dari *Grid Track* dan *Grid Line*.

### Tab "Layout" di DevTools:
Di sebelah tab "Styles" (panel kanan bawah), terdapat tab khusus bernama **Layout**. Di sini Anda bisa mengaktifkan mode super:
* **Show line numbers:** Memunculkan nomor *Grid Line* (sangat berguna untuk menentukan titik mulai/berhenti elemen).
* **Show track sizes:** Memunculkan ukuran dari masing-masing *Row* atau *Column* (misal: `300px`, `1fr`, dsb).
* **Show area names:** Memunculkan nama area jika Anda menggunakan properti `grid-template-areas`.

> **Praktik Baik:** Biasakan untuk selalu menyalakan mode inspeksi Grid ini setiap kali Anda sedang merancang kerangka awal proyek web Anda. Ini akan menyelamatkan Anda dari pusing tujuh keliling saat mendeteksi error letak!

---

## 📏 8. Menentukan Ukuran Kolom dan Baris

Setelah menetapkan elemen sebagai *Grid Container*, langkah pertama adalah mencetak denah kerangkanya: berapa kolom yang diinginkan dan berapa barisnya?

### A. Pengaturan Kolom Eksplisit
Kita dapat membuat kolom beserta ukurannya menggunakan properti **`grid-template-columns`**.
```css
.container {
  display: grid;
  /* Membuat 3 kolom dengan ukuran: 5em, 100px, dan 30% dari layar */
  grid-template-columns: 5em 100px 30%;
}
```
*Catatan:* Jumlah ukuran yang Anda tulis otomatis menjadi **jumlah kolom**.

### B. Memberi Nama *Grid Line*
Agar mempermudah penempatan (*placement*) elemen nantinya, kita bisa memberi label/nama khusus pada *Grid Line* menggunakan tanda kurung siku `[nama]`.
```css
.container {
  display: grid;
  grid-template-columns: [kiri] 5em [tengah1] 100px [tengah2] 30% [kanan];
}
```

### C. Pengaturan Baris Eksplisit (*Explicit Grid*)
Sama halnya dengan kolom, kita mendefinisikan baris secara tersurat (*explicit*) menggunakan **`grid-template-rows`**.
```css
.container {
  display: grid;
  grid-template-columns: 5em 100px 30%;
  grid-template-rows: 150px auto; 
}
```
Kode di atas akan membuat persis **2 baris** (Baris pertama setinggi 150px, baris kedua setinggi konten di dalamnya alias *auto*).

### D. Kekuatan Baris Implisit (*Implicit Grid*)
Bagaimana jika pada kode di atas, kita memasukkan **10 elemen**? Padahal cetakannya hanya sanggup menampung 6 elemen (3 kolom × 2 baris)?
Jangan khawatir! CSS Grid secara cerdas akan membuat **Baris Implisit** (baris tak terlihat yang dibuat otomatis secara *default*) untuk menampung sisa elemen yang membeludak.
* Secara *default*, tinggi baris implisit ini adalah `auto` (sebesar isi teks/gambarnya).

### E. Mengatur Ukuran Baris Implisit
Jika Anda ingin agar baris yang terbentuk otomatis (*implisit*) selalu memiliki tinggi yang seragam (misal: selalu 200px), gunakan **`grid-auto-rows`**:
```css
.container {
  display: grid;
  grid-template-columns: 5em 100px 30%;
  grid-template-rows: 150px; /* Baris pertama eksplisit */
  grid-auto-rows: 200px; /* Seluruh baris sisanya (implisit) otomatis setinggi 200px */
}
```

---

## ✨ 9. Senjata Rahasia CSS Grid (Fitur Spesial)

Selain ukuran standar seperti `px` atau `%`, CSS Grid dibekali dengan **satuan dan fungsi khusus** yang tidak ada di Flexbox apalagi di era *Table*/*Float*.

### A. Fraction Unit (`fr`)
Satuan `fr` (Fraksi/Pecahan) merepresentasikan porsi pembagian dari **sisa ruang kosong** yang tersedia di dalam kontainer. 
Mirip seperti `flex-grow`, tetapi jauh lebih akurat dan diperuntukkan murni untuk membagi ruang kosong (*free space*).
```css
/* Kolom 1 = 1 porsi, Kolom 2 = 2 porsi, Kolom 3 = 1 porsi */
/* Total ada 4 porsi. Kolom tengah ukurannya tepat 2x lipat dari kolom lainnya */
grid-template-columns: 1fr 2fr 1fr;
```

### B. Fungsi `minmax()`
Sebuah fungsi pengaman. Fungsi ini mengatur agar suatu ukuran tidak boleh lebih kecil dari nilai minimum, dan tidak boleh lebih besar dari nilai maksimum.
```css
/* Lebar kolom minimal 100px. Tapi jika layar besar, silakan melar mengambil 1 porsi (1fr) sisa ruang */
grid-template-columns: minmax(100px, 1fr) 1fr 1fr;
```

### C. Fungsi `repeat()`
Bayangkan klien meminta Anda membuat 20 kolom berukuran sama. Tentu sangat konyol jika Anda harus menulis `1fr` sebanyak 20 kali. Gunakan `repeat()`!
```css
/* Membuat 5 kolom berukuran 1fr */
grid-template-columns: repeat(5, 1fr);

/* Membuat 3 perulangan pola genap-ganjil: 1fr 2fr 1fr 2fr 1fr 2fr */
grid-template-columns: repeat(3, 1fr 2fr);
```

### D. *Fluid Column* (Kombinasi Maut tanpa Media Query)
Inilah penemuan paling berharga dari CSS Grid. Dengan menggabungkan `repeat`, `auto-fill` (atau `auto-fit`), dan `minmax()`, kita bisa membuat kartu (*card*) merespons ukuran layar (turun baris saat layar mengecil) secara magis **tanpa menulis sebaris pun `@media query`!**
```css
.container {
  display: grid;
  /* Rahasia Responsivitas Instan: */
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
```
* **`auto-fill` / `auto-fit`**: Menyuruh Grid untuk menyisipkan kolom sebanyak-banyaknya hingga layar penuh. Jika layar mengecil, kolom-kolom yang ada akan otomatis terdorong dan membungkus ke bawah baris.

---

## 🎯 10. Mengatur Posisi Grid Item

Jika sebelumnya kita sibuk mengatur cetakan *layout* di *Grid Container* (Sang Bapak), sekarang kita akan belajar mengatur tata letak individual untuk *Grid Item* (Sang Anak).

> **PENTING:** Properti-properti di bawah ini **HANYA BERLAKU** jika diletakkan di *Grid Item* (anak), bukan di *Grid Container*.

Kita memanfaatkan **Grid Line** (garis pembatas bernomor) untuk mengatur di garis mana sebuah elemen harus mulai dan berakhir.

### A. Memposisikan Kolom (`grid-column`)
* `grid-column-start`: Garis awal elemen.
* `grid-column-end`: Garis akhir elemen.

```css
.item-1 {
  /* Elemen ini akan melebar dari garis kolom 1 hingga garis kolom 3 */
  grid-column-start: 1;
  grid-column-end: 3;
}
```

### B. Memposisikan Baris (`grid-row`)
* `grid-row-start`: Garis baris awal elemen.
* `grid-row-end`: Garis baris akhir elemen.

```css
.item-2 {
  /* Elemen ini akan memanjang vertikal dari garis baris 2 hingga garis baris 4 */
  grid-row-start: 2;
  grid-row-end: 4;
}
```

### C. Menggunakan *Keyword* `span` (Alternatif Lebih Mudah)
Terkadang menghitung garis akhir itu memusingkan. Kita bisa menggunakan kata kunci `span` yang berarti **"bentangkan sebanyak X kotak"**.
```css
.item-1 {
  /* Mulai dari garis 1, dan bentangkan selebar 2 kolom ke kanan */
  grid-column-start: 1;
  grid-column-end: span 2;
}

.item-2 {
  /* Mulai otomatis (di mana saja tempat kosongnya), tapi bentangkan sepanjang 2 baris ke bawah */
  grid-row-start: auto;
  grid-row-end: span 2;
}
```

### D. Menggunakan Nama *Grid Line*
Jika di *container* Anda memberi nama khusus seperti `[awal-sidebar]`, Anda bisa memanggil nama itu di *item*-nya:
```css
.item-sidebar {
  grid-column-start: awal-sidebar;
  grid-column-end: akhir-sidebar;
}
```

---

## 🎨 11. Penuh Kendali dengan `grid-template-areas`

Memosisikan *item* dengan menghitung nomor garis (`grid-column-start/end`) cukup presisi, namun sulit dibayangkan secara visual. Bagaimana jika kita bisa "menggambar" denah *layout* halaman web kita layaknya merangkai balok Tetris?

Inilah keajaiban sesungguhnya dari CSS Grid: **`grid-template-areas`**.

### Langkah 1: Beri Nama pada *Grid Item* (Sang Anak)
Pertama-tama, kita harus memberi nama (alias) untuk setiap elemen menggunakan properti `grid-area`.
```css
header { grid-area: area-header; }
main   { grid-area: area-utama; }
aside  { grid-area: area-samping; }
footer { grid-area: area-kaki; }
```

### Langkah 2: Gambar Denahnya di *Grid Container* (Sang Bapak)
Selanjutnya, kita gambar *layout* makro-nya di *Grid Container* menggunakan `grid-template-areas`.
```css
.container {
  display: grid;
  /* Kita buat 4 kolom dan 3 baris */
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: 100px auto 50px;
  
  /* Saatnya menggambar! */
  grid-template-areas:
    "area-header  area-header  area-header  area-header"
    "area-utama   area-utama   area-utama   area-samping"
    "area-kaki    area-kaki    area-kaki    area-kaki";
}
```

### Aturan Emas `grid-template-areas`:
1. **Harus Berbentuk Persegi/Persegi Panjang:** Area yang sama (misal `area-header`) tidak boleh terputus atau membentuk formasi L/T/Z. Ia harus utuh membentuk persegi/persegi panjang.
2. **Tidak Boleh Ada Sel yang Bolong Tanpa Nama:** Jika Anda ingin sengaja mengosongkan suatu area, gunakan **tanda titik (`.`)**. Contoh: `"area-kaki area-kaki area-kaki ......"`.

### Merubah *Layout* secara Drastis di Layar HP
Keuntungan utama teknik ini adalah betapa mudahnya kita menyusun ulang *layout* saat layar mengecil (Responsif). Kita cukup mengubah gambarnya di dalam `@media query`!
```css
@media (max-width: 600px) {
  .container {
    grid-template-columns: 1fr; /* Jadi 1 kolom saja di HP */
    grid-template-areas:
      "area-header"
      "area-utama"
      "area-samping"
      "area-kaki";
  }
}
```
Luar biasa mudah dan sangat bisa dibaca (*readable*)!

---

## 🧭 12. *Alignment* (Penjajaran / Perataan)

Fitur terakhir (namun tak kalah penting) dari Grid adalah **Alignment**.
Sama seperti Flexbox, kita bisa meratakan elemen agar posisinya berada di tengah, ujung, atau direntangkan (*stretch*).

**Kunci Rahasia *Alignment*:**
* Prefiks **`justify-*`** = Meratakan pada sumbu horizontal (kiri-kanan / X-axis).
* Prefiks **`align-*`** = Meratakan pada sumbu vertikal (atas-bawah / Y-axis).

### A. Alignment untuk *Grid Container* (Mempengaruhi Semua Elemen)

1. **Mengatur posisi elemen di DALAM kotaknya (sel-nya):**
   * **`justify-items`**: Meratakan semua *item* di dalam selnya secara **horizontal** (`start`, `center`, `end`, `stretch`).
   * **`align-items`**: Meratakan semua *item* di dalam selnya secara **vertikal** (`start`, `center`, `end`, `stretch`).

2. **Mengatur posisi JALUR GRID (*Grid Track*) di dalam Kontainernya:**
   Ini berguna jika ukuran total seluruh *Grid* lebih kecil dari lebar/tinggi pembungkusnya (*container*-nya memiliki ruang sisa).
   * **`justify-content`**: Meratakan keseluruhan *grid* secara **horizontal** (`center`, `space-between`, `space-evenly`, dll).
   * **`align-content`**: Meratakan keseluruhan *grid* secara **vertikal** (`center`, `space-between`, `space-evenly`, dll).

### B. Alignment untuk *Grid Item* (Individual / Spesifik)

Bagaimana jika kita hanya ingin mengatur perataan pada **SATU** elemen saja, sementara elemen lainnya tetap mengikuti aturan umum dari *Container*? Gunakan imbuhan `-self`!

* **`justify-self`**: Meratakan satu *item* secara **horizontal** di dalam selnya.
* **`align-self`**: Meratakan satu *item* secara **vertikal** di dalam selnya.
