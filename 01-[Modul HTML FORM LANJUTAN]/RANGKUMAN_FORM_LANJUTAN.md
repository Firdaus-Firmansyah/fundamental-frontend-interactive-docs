# 📝 Rangkuman: Pengantar HTML Form Lanjutan

> **Modul:** Belajar Fundamental Front-End Web Development  
> **Topik:** Glosarium, Pengantar HTML Form, dan Pendalaman Elemen Form

---

## 📚 1. Glosarium Front-End
Sebelum masuk ke materi teknis, berikut adalah daftar istilah penting (Glosarium) yang akan sering digunakan dalam kelas ini:

| Istilah | Definisi Singkat |
| :--- | :--- |
| **API** | *(Application Programming Interface)* Sekumpulan fungsi/protokol untuk berinteraksi dengan sistem eksternal. |
| **AJAX** | Teknik mengirim HTTP Request melalui browser menggunakan JavaScript tanpa harus me-*reload* halaman. |
| **Babel** | *Code Transpiler* untuk mengubah sintaks JavaScript modern (ES6+) menjadi sintaks yang didukung semua browser. |
| **Browser Object** | Objek bawaan (seperti `window`, `document`) agar JavaScript bisa berinteraksi dengan fitur browser. |
| **Endpoint / Path** | Lokasi URL akhir di mana *client* dapat mengakses sumber daya (data) dari sebuah API. |
| **Node.js** | *JavaScript Runtime* yang memungkinkan eksekusi kode JavaScript di luar browser (sisi server). |
| **NPM** | *(Node Package Manager)* Tool untuk mengelola *library* / *package* JavaScript. |
| **Request & Response** | **Request:** Pesan dari client ke server. **Response:** Pesan balasan dari server ke client. |
| **Webpack** | Tool (*module bundler*) untuk menyatukan banyak modul/file JS terpisah menjadi satu file (*bundle*). |

---

## 📝 2. Pengantar HTML Form Lanjutan
Formulir (Form) sangat krusial untuk aplikasi web yang membutuhkan input data dari *user* (seperti pendaftaran, login, kuesioner). 

Agar formulir memberikan **User Experience (UX)** yang baik, formulir harus dirancang dengan prinsip:
1. *User* paham data apa yang harus diisi.
2. Format data divalidasi dengan baik.
3. Kemudahan pengisian (layout yang rapi).
4. Aksesibilitas (mudah diakses oleh semua kalangan, termasuk *screen reader*).

---

## 🔍 3. Pendalaman Elemen Form

Elemen `<form>` berfungsi sebagai **pembungkus (*container*)** utama untuk seluruh elemen input formulir.

### A. Istilah Penting
* **Form Control:** Semua elemen interaktif di dalam form (input, select, checkbox, radio).
* **Form Field:** Bagian dari *form control*, tetapi lebih merujuk spesifik pada area input teks.

### B. Cara `<form>` Mengirim Data
Browser membutuhkan dua informasi utama saat mengirim data:

1. **Method (Cara pengiriman):**
   * **GET:** Data dikirim dengan disematkan pada URL (contoh: `?street=batik&postal=40123`). Cocok untuk pencarian, **tidak aman** untuk data sensitif.
   * **POST:** Data dikirim secara tersembunyi di dalam *body request*. Cocok untuk pengiriman data rahasia (seperti *password* atau berkas).
2. **Action (Lokasi pengiriman):**
   * Menentukan URL server / *endpoint* yang akan memproses data.

**Contoh kode dasar:**
```html
<form action="https://rest-api-app.com/address" method="POST">
  <!-- Elemen form di sini -->
</form>
```

### C. Elemen Submit (`<button>`)
* Jika Anda meletakkan `<button>` di dalam `<form>`, secara *default* tombol tersebut bertindak sebagai **tombol submit** (mengirim form).
* Jika Anda hanya butuh tombol biasa (bukan untuk kirim form), WAJIB tambahkan `type="button"`.
* Tombol submit juga bisa "menimpa" aturan `<form>` menggunakan atribut `formmethod` dan `formaction`:
  ```html
  <button formmethod="POST" formaction="https://api.example.com/upload">Kirim ke API Lain</button>
  ```

### D. Mengirim Berkas (*File Upload*)
Secara *default*, form HTML hanya mengirim teks menggunakan format `x-www-form-urlencoded`. Untuk bisa mengirim gambar/berkas (*binary data*), Anda **WAJIB** menambahkan atribut `enctype`:

```html
<form action="/upload" method="POST" enctype="multipart/form-data">
  <input type="file" name="foto_profil">
  <button type="submit">Unggah Foto</button>
</form>
```
* **Syarat wajib kirim file:**
  1. `method` harus **POST**.
  2. `enctype` harus **"multipart/form-data"**.

---

## ✍️ 4. Pendalaman Form Field
Memilih tipe input yang tepat sangat penting untuk efisiensi pengisian data dan mempermudah validasi bawaan (*built-in*) dari browser.

### A. Memasukkan Teks
* **`<input type="text">`**: Digunakan untuk teks pendek (misal: nama, kota).
* **`<textarea>`**: Digunakan untuk teks panjang (misal: pesan, alamat, umpan balik).  
  *Tips: Gunakan CSS `resize: vertical;` agar user hanya bisa mengubah ukuran secara vertikal, mencegah layout antarmuka berantakan.*

### B. Validasi Bawaan (*Built-in Validation*)
Gunakan tipe input yang spesifik agar browser otomatis mengecek format datanya sebelum form dikirim:
* **`type="email"`**: Browser memastikan adanya karakter `@` dan format domain.
* **`type="url"`**, **`type="tel"`**, **`type="number"`**: Masing-masing memiliki aturan validasinya sendiri tanpa perlu kita coding pakai JavaScript.

### C. Memasukkan Waktu & Tanggal
Format waktu secara global biasanya menggunakan format *ISO* (`YYYY-MM-DDTHH:mm:ss.sssZ`). Untuk mempermudah *user*:
* **`type="date"`**: Menampilkan popup kalender (tanggal, bulan, tahun).
* **`type="time"`**: Menampilkan opsi pilihan jam.
* **`type="datetime-local"`**: Gabungan kalender lokal dan waktu jam sekaligus.

### D. Memberikan Pilihan (Opsi)
Untuk meminimalisasi *typo* dan mengefisienkan waktu input:
* **Checkbox (`type="checkbox"`):** Mengizinkan user memilih **banyak** opsi.
* **Radio (`type="radio"`):** Mengizinkan user memilih **hanya satu** opsi. (*Catatan: Atribut `name` antar radio button wajib bernilai sama*).
* **Select / Dropdown (`<select>` & `<option>`):** Cocok jika opsi terlalu banyak sehingga menghemat ruang halaman web.  
  *Tips Praktik Terbaik: Sediakan opsi default seperti `<option value="" disabled selected>Pilih Provinsi...</option>` agar form mewajibkan user memilih data asli.*
* **Datalist (`<datalist>`):** Dikombinasikan dengan `<input type="text">`, memberikan efek ***autocomplete/suggestion*** berdasarkan apa yang diketik user, tetapi user tetap bisa menginputkan nilai bebas (*custom*) jika opsi tidak tersedia.

### E. Dukungan Input Lainnya
* **`type="color"`**: Memunculkan *Color Picker* untuk memilih warna.
* **`type="range"`**: Memunculkan *Slider* berjangka untuk angka (misal level suara).
* **`type="password"`**: Menutupi teks dengan titik-titik untuk keamanan *shoulder surfing*.
* **`type="hidden"`**: Sangat penting! Mengirimkan data krusial di *background* (seperti *token ID* atau id unik tabel) yang tak kasat mata bagi user, namun wajib masuk ke server.

*(Apabila HTML bawaan tidak menyediakan elemen spesifik untuk suatu *use-case*, kita kelak bisa memanfaatkan Web Components API untuk membangun Custom Form Field).*

---

## ⚙️ 5. Pendalaman Atribut Form Field
Atribut dalam elemen HTML berfungsi untuk mengubah tingkah laku elemen tersebut. Dalam konteks form, atribut sangat berperan penting, terutama untuk validasi, aksesibilitas, dan UX (User Experience).

### A. Menentukan Tipe Input (`type`)
Atribut `type` tidak hanya mengubah wujud *UI* input, tetapi juga mengaktifkan validasi bawaan dan mengubah *layout virtual keyboard* pada *smartphone*:
* **`type="email"`**: Menampilkan tombol `@` dan `.com` di *keyboard smartphone*.
* **`type="url"`**: Menampilkan tombol `http://` atau `.com`.

### B. Memudahkan Pengisian Data dengan `inputmode`
Tidak selamanya *layout keyboard* bawaan dari `type` cocok. Misalnya, jika Anda meminta "Nomor Rekening" atau "Nomor Kartu Kredit", menggunakan `type="number"` kurang tepat karena akan memunculkan *spinner* (panah atas-bawah untuk inkremen nilai) padahal nomor rekening tidak dihitung.
* **Solusi**: Gunakan `type="text"` dikombinasikan dengan **`inputmode="numeric"`**.
* Ini membuat input bertindak sebagai teks biasa, tetapi pada HP akan langsung membuka *numpad* (keyboard angka).

### C. Ikon Tombol Enter dengan `enterkeyhint`
Pada *virtual keyboard* smartphone, tombol *Enter* bisa diganti teks/ikonnya untuk menyelaraskan ekspektasi *user* setelah memencetnya:
* `enterkeyhint="done"`: Menampilkan ikon centang/selesai.
* `enterkeyhint="go"`: Menampilkan panah pergi.
* `enterkeyhint="search"`: Menampilkan ikon kaca pembesar.
* `enterkeyhint="next"`: Menampilkan ikon untuk lanjut ke *field* berikutnya.

### D. Mengelola Ekspektasi dengan `placeholder` dan `aria-describedby`
* **`placeholder`**: Memberikan teks abu-abu pudar di dalam kotak input sebagai contoh format (misal: `placeholder="contoh@email.com"`).
  * *Bahaya `placeholder`:* Seringkali membuat user kebingungan, mengira kotak tersebut sudah terisi data.
* **Solusi Terbaik (Aksesibilitas):** 
  Sediakan instruksi contoh dalam elemen teks terpisah di luar input, lalu hubungkan dengan atribut **`aria-describedby`**.
  ```html
  <label for="username">Username:</label>
  <input type="text" id="username" aria-describedby="username-hint">
  <span id="username-hint">Contoh: fulan_123 (Hanya gunakan huruf dan angka)</span>
  ```
  Ini jauh lebih jelas secara visual dan langsung terbaca oleh aplikasi *Screen Reader* untuk penyandang disabilitas (Tunanetra).

---

## 🛡️ 6. Validasi Data (*Client-Side Validation*)
Validasi di sisi *client* (browser) sangat krusial untuk memberikan respons instan kepada *user* jika ada kesalahan data tanpa harus menunggu proses *loading* dari server.

### A. Validasi Bawaan Browser (*Built-in HTML Attributes*)
Gunakan atribut ini langsung di elemen HTML tanpa perlu menulis logika JavaScript dari awal:
* **`required`**: Input wajib diisi.
* **`min` & `max`**: Batas nilai minimal dan maksimal untuk angka (`type="number"`).
* **`step`**: Batas kelipatan angka (contoh: `step="2"` berarti 2, 4, 6...).
* **`minlength` & `maxlength`**: Batas minimal dan maksimal jumlah karakter untuk teks.
* **`pattern`**: Validasi tingkat lanjut menggunakan **Regular Expression (Regex)**. 
  *(Contoh: `pattern="^[a-zA-Z0-9]+$"` memaksa user hanya menggunakan huruf dan angka tanpa spasi atau simbol).*

### B. Mengabaikan Validasi (`novalidate`)
Ada kalanya kita ingin mengabaikan seluruh aturan validasi (misalnya tombol "Simpan sebagai Draft").
* Tambahkan atribut **`novalidate`** pada tag `<form>`.
* Atau tambahkan atribut **`formnovalidate`** pada tombol `<button>`.

### C. Validasi Kustom (*Custom Validation* dengan JavaScript)
Setiap browser memiliki UI pesan error validasi bawaan yang berbeda-beda. Jika Anda ingin menyeragamkan desain atau menerjemahkan pesan error tersebut ke bahasa Indonesia, kita bisa menggunakan **Constraint Validation API** milik DOM JavaScript.

**Properti & Method Penting DOM Validation:**
* **`setCustomValidity("Pesan Anda")`**: Mengganti pesan error bawaan browser.
* **`setCustomValidity("")`**: **(WAJIB!)** Mengosongkan pesan error kembali jika data sudah valid agar form bisa di-*submit*.
* **`validity` Object**: Berisi properti status error, contohnya:
  * `validity.valueMissing` (kosong, karena `required`)
  * `validity.patternMismatch` (tidak cocok dengan regex `pattern`)
  * `validity.tooShort` (kurang dari `minlength`)
  * `validity.valid` (True jika semua validasi lolos)
* **`validationMessage`**: Properti yang berisi string pesan error akhir.

**Validasi *Realtime*:**
Daripada menunggu *user* menekan tombol submit untuk melihat error, berikan umpan balik instan dengan mendengarkan (*listen*) pada _event_ JavaScript:
* **`oninvalid`**: Aktif saat form divalidasi (saat disubmit) dan data ternyata salah.
* **`oninput`** atau **`onchange`**: Aktif setiap kali *user* mengetik sesuatu (*realtime*). Kombinasikan dengan ini agar error bisa langsung hilang saat user memperbaiki ketikannya.

---

## ⚡ 7. Pentingnya *Auto Completion* (Autofill)
Selain validasi, mempercepat *user* dalam mengisi data adalah kunci UX yang brilian. Browser modern dapat otomatis mengisi (*autofill*) form berdasarkan riwayat data user sebelumnya.

### A. Syarat Browser Membaca *Autofill*
Biasanya, browser Google Chrome atau Safari mendeteksi kolom mana yang harus diisi ulang berdasarkan 3 hal:
1. **`type`**: misal `type="email"` atau `type="tel"`.
2. **`name`**: sangat berpengaruh! Jika *name* diubah dari `tel` ke `telephone`, riwayat saran *autofill* bisa jadi tidak muncul karena browser menganggap itu jenis data yang berbeda.
3. **`id`**: kadang dipakai browser untuk membedakan elemen.

*(Browser juga sering mensyaratkan bahwa form control harus dibungkus di dalam tag `<form>` dan memiliki tombol submit agar riwayat bisa tersimpan).*

### B. Atribut Sakti: `autocomplete`
Untuk mempertegas dan membantu browser mengenali fungsi kolom secara spesifik, gunakan atribut `autocomplete`:
* `autocomplete="name"`: Memunculkan saran nama lengkap.
* `autocomplete="email"`: Memunculkan daftar email yang pernah disimpan *user*.
* `autocomplete="tel"`: Memunculkan riwayat nomor telepon.
* `autocomplete="current-password"` / `new-password`: Sangat krusial untuk aplikasi berbasis kata sandi atau *password manager*.

### C. Menonaktifkan *Autofill* (`autocomplete="off"`)
Terkadang, kita **TIDAK INGIN** browser memunculkan riwayat (misalnya pada form input PIN sekali pakai atau data yang super rahasia dan dinamis).
* Solusinya: Tambahkan atribut **`autocomplete="off"`** pada tag `<input>` tersebut.
* Jika ingin dimatikan untuk satu formulir penuh, letakkan di elemen pembungkus: `<form autocomplete="off">`.

---

## 🎨 8. Styling Form (CSS)
Formulir bawaan browser biasanya terlihat kaku dan terkadang memiliki ukuran atau warna yang tidak selaras dengan tema website kita. CSS hadir untuk mengatasi masalah ini demi pengalaman pengguna (*UX*) yang lebih baik.

### A. Memperjelas Status Fokus (`:focus-visible`)
Ketika *user* menekan tombol *Tab* di keyboard untuk berpindah antar input, browser memberikan garis luar (*outline/border*) sebagai indikator fokus.
* Gunakan *pseudo-class* **`:focus-visible`** untuk mendesain ulang tampilan fokus ini agar lebih estetik dan selaras dengan warna *brand* website.
* *Catatan:* Sangat disarankan memakai `:focus-visible` ketimbang `:focus` agar efek fokus hanya muncul saat diakses via keyboard, bukan saat diklik pakai mouse (yang terkadang mengganggu visual).

### B. Keterbacaan Huruf (*Readability*)
Secara bawaan, teks di dalam `<input>` biasanya berukuran sekitar 13px (terlalu kecil).
* Selalu atur ulang ukuran teks input menjadi ukuran normal: **`font-size: 1rem;`** (setara 16px) agar mudah dibaca di berbagai perangkat.

### C. Menyamaratakan Tampilan Border
Setiap browser (Chrome, Safari, Firefox) punya gaya *border default* yang berbeda (terutama Safari yang sangat tipis).
* Timpa *border* bawaan browser menggunakan CSS murni: `border: 1px solid #ccc;` dan `border-radius: 4px;`.

### D. Mengubah Warna Aksen (`accent-color`)
Elemen input spesifik seperti *Checkbox*, *Radio Button*, dan *Range Slider* memiliki warna "aksen" bawaan (biasanya biru terang).
* Gunakan properti CSS **`accent-color: #warnaAnda;`** untuk mengubah warna bawaan tersebut menjadi warna *brand* Anda secara instan tanpa perlu trik CSS yang rumit.

### E. Status Valid/Invalid (`:invalid` dan `:user-invalid`)
Kita bisa memberikan indikator warna secara langsung berdasarkan status ketepatan data input:
* **`:invalid`**: Langsung aktif jika data salah (atau kosong padahal *required*). *Kelemahan:* Muncul merah sejak awal halaman dimuat.
* **`:user-invalid`**: Jauh lebih ramah UX! Efek merah hanya akan muncul **setelah** *user* mencoba mengisi atau berinteraksi dengan elemen tersebut.

### F. Form Control yang Sukar Di-*styling*
Ada elemen input yang wujud UI-nya diatur sangat ketat oleh sistem operasi atau browser (misalnya `<select>`, `<input type="date">`, `<input type="color">`, atau tombol *Upload File*).
* Untuk menetralkan wujud elemen tersebut agar sepenuhnya patuh pada CSS kita, gunakan properti sakti: **`appearance: none;`**.
* Setelah di-*reset*, kita bebas mengatur ukurannya seperti kotak biasa. Namun, perlu dicatat bahwa UI *dropdown pop-up* kalender atau opsi tetap akan dikontrol sistem operasi.

---

## 🚀 9. Lebih Maju dengan JavaScript
JavaScript adalah fondasi utama agar formulir menjadi lebih cerdas, dinamis, dan tidak kaku (berjalan tanpa harus me-*reload* halaman).

### A. Menampilkan Data Sebelumnya (*Pre-filling Data*)
Terkadang kita perlu menampilkan data yang sudah ada di *database* (misalnya di halaman "Edit Profil"). 
* Menggunakan HTML: `value="Isi teks"`, `checked` (untuk radio/checkbox), `selected` (untuk dropdown).
* Menggunakan JavaScript: `elemen.setAttribute('value', 'Teks Baru')` atau `elemen.setAttribute('checked', true)`.

### B. Properti `.value` vs Method `.getAttribute('value')`
Ini adalah konsep JavaScript yang sering mengecoh developer:
* **`elemen.getAttribute('value')`**: Selalu mengembalikan nilai statis awal (saat HTML pertama kali dimuat). Tidak berubah meskipun user sudah mengetik teks baru.
* **`elemen.value`**: Mengembalikan nilai **terbaru** / aktual yang sedang diketik oleh user saat ini. Selalu gunakan ini jika ingin menangkap input dari user!

### C. Menangani Kondisional Formulir (Dinamis)
Kita bisa membuat UI form yang bersih dengan menyembunyikan input tambahan, dan memunculkannya hanya jika kondisi tertentu terpenuhi.
* *Contoh:* Jika user mencentang *Checkbox* "Sudah Menikah", maka JavaScript secara dinamis memunculkan kolom input "Jumlah Anak". Ini dilakukan dengan mengutak-atik atribut CSS `display: none` menjadi `display: block`.

### D. Mencegah *Reload* Halaman (`preventDefault`)
Secara bawaan, begitu tombol *Submit* ditekan, browser akan memuat ulang halaman (*reload*) atau berpindah URL. Pada aplikasi web modern (*Single Page Application* / SPA), kita tidak menginginkan hal ini.
* Solusi: Dengarkan (*listen*) *event* `submit` pada `<form>`, lalu panggil **`event.preventDefault()`**.
* Ini akan membatalkan *reload* bawaan, sehingga kita punya kesempatan untuk mengambil datanya dan mengirimkannya secara senyap ke server menggunakan teknologi **AJAX** (atau `fetch`).

---

## 🌟 10. *Best Practice* (Praktik Terbaik) Membangun Form
Sebagai penutup, berikut adalah rangkuman praktik terbaik standar industri yang harus Anda terapkan agar formulir Anda dicintai oleh pengguna (*User-Friendly*).

### A. Tulis Label Dahulu, Baru Form Control
* Saat *coding* HTML, letakkan tag `<label>` di atas elemen `<input>`. 
* Keuntungan: Menulis label terlebih dahulu memaksa Anda sebagai *developer* untuk memikirkan tujuan pasti dari input tersebut sebelum mengetik atribut-atribut teknisnya. Selain itu, *screen reader* akan membaca labelnya terlebih dahulu, lalu membacakan *input*-nya.

### B. Gunakan Layout Satu Kolom (*Single Column*)
* **Hindari:** Membagi form menjadi 2 atau 3 kolom secara horizontal (kanan-kiri) hanya demi menghemat ruang putih. Ini membuat pergerakan mata (*eye-tracking*) *user* menjadi zig-zag dan rawan melewatkan kolom penting.
* **Terapkan:** Susun elemen secara vertikal dari atas ke bawah. Ini adalah cara natural manusia membaca sebuah dokumen (*Linear Layout*).

### C. Perjelas Keterangan Validasi Data
* Jangan asumsikan *user* tahu bahwa *password* harus memiliki huruf kapital atau angka tanpa Anda beri tahu.
* **Solusi:** Tambahkan elemen penjelas (seperti `<span id="hint">Harus 8 karakter</span>`) lalu hubungkan dengan *input* menggunakan **`aria-describedby="hint"`**. Ini memperjelas UX dan mendukung aksesibilitas.

### D. Perjelas *Caption* Tombol Submit
* "Kirim" atau "Submit" terlalu umum dan bisa menakutkan bagi *user*. Apa yang terjadi jika ditekan?
* **Solusi:** Gunakan teks aksi (*Call to Action* / CTA) yang spesifik: "Bayar Sekarang", "Buat Akun Baru", "Simpan Perubahan Profil", dll.

### E. *Do Not Disable Submit Button* (Jangan Matikan Tombol Submit di Awal)
* Banyak yang mematikan (`disabled`) tombol submit sampai seluruh kolom tervalidasi dengan benar. Secara teori bagus, tapi praktiknya **BURUK**! *User* seringkali tidak tahu kolom mana yang salah, dan jika tombol submit mati, mereka akan frustrasi karena tidak bisa memencet tombol untuk melihat error-nya.
* **Solusi Terbaik:** Biarkan tombol submit tetap aktif. Ketika diklik, tunjukkan error secara spesifik dan arahkan layar (*scroll*) ke input yang bermasalah.
* *Note:* Namun, Anda **HARUS** menonaktifkan tombol submit **SETELAH** berhasil dipencet (*loading state*) agar user tidak menekan tombolnya 5 kali dan mengirim 5 data ganda ke *server*.

### F. Uji Ketergunaan (*Usability Testing*)
* Sebanyak apa pun *best practice* yang Anda terapkan, pengguna akhir (*end-user*) adalah juri yang sesungguhnya.
* Amati langsung bagaimana orang awam menggunakan form Anda. Apakah mereka bingung di kolom tertentu? Wawancarai dan perbaiki formulir Anda berdasarkan *feedback* nyata.

### G. Semantic HTML Itu Penting!
* Elemen HTML harus digunakan sesuai peran (*Semantic*). Jangan pernah membuat formulir palsu menggunakan `<div>`!
* **Contoh Buruk (Anti-Pattern):**
  ```html
  <div class="looks-like-form">
    <div class="form-group">
      <div class="looks-like-label">Nama</div>
      <div class="looks-like-input" contenteditable></div>
    </div>
    <button>Kirim</button>
  </div>
  ```
* **Dampak Buruk Menggunakan `<div>` sebagai Form:**
  1. Anda tidak bisa mengirim data menggunakan enter di keyboard.
  2. *Screen reader* tidak akan bisa membaca bahwa itu adalah input teks.
  3. Validasi bawaan browser (seperti `required` atau `minlength`) **tidak akan berfungsi**.
  4. Atribut canggih seperti `autocomplete` (autofill) tidak akan beroperasi.

---

## 🏆 11. Pengantar Studi Kasus: *Club Finder App*
Setelah menguasai seluruh teori dan praktik mengenai formulir dari dasar hingga tingkat lanjut, kini saatnya kita melangkah ke proyek nyata! 

Kita akan membangun sebuah aplikasi pencarian klub olahraga bernama **Club Finder App**. Aplikasi ini tidak akan selesai dalam satu tahap, melainkan akan dibangun secara progresif melintasi beberapa modul pembelajaran ke depan:

1. **HTML Form Lanjutan:** Membangun antarmuka formulir pencarian klub olahraga yang kokoh.
2. **CSS Grid:** Melakukan migrasi layout pencarian dari *Floating Layout* (kuno) menjadi **Grid Layout** (modern).
3. **Web Component:** Menyulap form dan daftar klub menjadi komponen UI yang *reusable* (bisa dipakai ulang) dan modular layaknya bongkar-pasang Lego.
4. **Module Bundler (Webpack):** Mempelajari cara membundel (*bundle*) serpihan kode-kode JavaScript kita menjadi satu kesatuan utuh demi efisiensi.
5. **Asynchronous JavaScript Request (AJAX):** Menghubungkan formulir pencarian kita dengan *database* sungguhan di internet (server API) agar data klub olahraga yang tampil adalah data langsung (*live*).

Siapkan diri Anda, karena petualangan *Front-End* yang sesungguhnya baru saja dimulai! 🚀
