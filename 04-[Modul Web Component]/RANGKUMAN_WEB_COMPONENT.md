# 🧩 Modul 3: Web Component

> "Mengapa mengulang struktur HTML yang kompleks berulang kali (Copas) jika kita bisa membungkusnya menjadi *Reusable Component* layaknya fungsi di JavaScript?"

## 📖 1. Pengantar Web Component

Semakin kompleks aplikasi web yang Anda buat, semakin berantakan dan sulit dibaca struktur HTML-nya jika tidak dikelola dengan baik.

Dalam bahasa pemrograman seperti JavaScript, kita bisa memisahkan logika yang sering digunakan ke dalam sebuah **Fungsi (*Function*)** agar tidak perlu mengulang *copy-paste* kode yang sama. Sayangnya, HTML klasik tidak memiliki fitur seperti itu. Jika kita butuh 10 kartu profil, kita harus melakukan *copy-paste* blok HTML kartu tersebut sebanyak 10 kali. Jika ada perubahan struktur, kita harus mengeditnya satu per satu!

**Solusinya: Web Component.**

Web Component adalah standar dari W3C (*World Wide Web Consortium*) yang memungkinkan kita membuat **elemen HTML (*tag*) kustom** yang bisa digunakan kembali (*reusable*), membungkus fungsionalitas dan strukturnya sendiri. 

### Analogi Sederhana: *Motherboard* Komputer
Bayangkan Web Component seperti komponen-komponen (*RAM*, *CPU*, *VGA*) yang terpasang pada *Motherboard* komputer. Masing-masing komponen memiliki fungsi independen, dibungkus dalam modul terpisah, namun bisa bekerja sama dengan rapi di dalam satu papan induk.

Dengan Web Component, alih-alih menulis ratusan baris `<div>`, Anda bisa menciptakan tag HTML Anda sendiri yang deskriptif!
Contoh:
```html
<!-- Dibandingkan menulis 30 baris div berulang-ulang -->
<div class="card">
   <img src="..."/>
   <h2>...</h2>
</div>

<!-- Anda bisa merangkumnya menjadi elegan seperti ini: -->
<user-profile-card></user-profile-card>
```

Teknologi ini merupakan fondasi dasar dari *framework* / *library* populer modern seperti **React**, **Vue**, maupun **Angular** yang mengedepankan arsitektur berbasis *Component*.

---

## 🛠 2. Tiga Pilar Utama Web Component

Untuk menciptakan sebuah *Web Component* (elemen HTML buatan sendiri yang dapat digunakan ulang), standar W3C mengandalkan **3 teknologi pilar** berikut:

1. **Custom Elements**
   Sebuah set *JavaScript API* (Browser API) yang memungkinkan kita untuk mendaftarkan dan mendefinisikan *behavior* (perilaku) dari tag HTML buatan kita sendiri. Melalui *Custom Element*, kita memberitahu *browser* bagaimana cara *render* elemen baru tersebut beserta daur hidupnya (*lifecycle*).

2. **Shadow DOM**
   Teknologi untuk membungkus (*encapsulate*) struktur HTML dan CSS di dalam komponen agar **terisolasi** dari halaman utama (DOM utama). Dengan *Shadow DOM*, *style* CSS milik halaman luar tidak akan 'bocor' merusak tampilan komponen, dan *style* di dalam komponen tidak akan mengacaukan halaman luar. Semuanya terlindungi secara privat!

3. **HTML Template (`<template>` dan `<slot>`)**
   Elemen HTML khusus yang digunakan untuk mendefinisikan kerangka struktur HTML (*markup template*). Hebatnya, konten di dalam `<template>` **tidak akan di-render** oleh *browser* saat halaman dimuat, melainkan hanya disimpan di memori untuk dikloning dan disuntikkan ke dalam *Custom Element* kita nantinya dengan kinerja yang sangat cepat.

### Mengapa Web Component Sangat Penting?
- **Anti-Usang (Future Proof):** Diciptakan dari standar W3C murni (HTML, CSS, Vanilla JS), komponen ini tidak akan pernah usang ditelan zaman meskipun *trend framework* silih berganti.
- **Framework Agnostic:** Karena merupakan *tag* HTML standar, *Web Component* bisa dipanggil di dalam proyek berbasis *Angular*, *React*, *Vue*, atau proyek biasa tanpa konflik sedikit pun.
- **Tanpa Build Tools:** Anda tidak memerlukan konfigurasi canggih, *webpack*, atau *node modules* yang rumit untuk menjalankannya di *browser* modern.

*(Bersiap untuk studi kasus pembuatan Custom Element pertama Anda...)*

---

## 🏗 3. Latihan: Membuat *Custom Element* Pertama

Mari kita buktikan kecanggihan *Custom Element* dengan sebuah latihan praktis: Membangun komponen `<image-figure>`. Daripada menulis `<figure>`, `<img>`, dan `<figcaption>` berulang-ulang, kita akan merangkumnya menjadi satu elemen baru.

### Langkah-Langkah Pembuatan:
1. **Buat Class Pewaris `HTMLElement`**
   Komponen harus berupa kelas (*Class*) JavaScript yang mewarisi (*extends*) `HTMLElement`. Di dalam fungsi `constructor()`, kita wajib memanggil `super()` agar mewarisi semua fungsionalitas elemen HTML bawaan.
   
2. **Render Konten (Struktur HTML)**
   Kita bisa menyuntikkan struktur HTML yang kita inginkan (misalnya tag `<figure>`) ke dalam properti `this.innerHTML` pada komponen tersebut.

3. **Mendaftarkan *Custom Element***
   Tahap terakhir adalah mendaftarkan elemen baru kita ke *browser* agar bisa dikenali. Kita memanggil `customElements.define('nama-tag-kustom', NamaClass)`. 
   > [!IMPORTANT]
   > Nama *Custom Element* **wajib** mengandung tanda hubung/strip (`-`) agar *browser* tidak kebingungan membedakannya dengan elemen HTML bawaan standar (contoh yang benar: `image-figure`, contoh yang salah: `imagefigure`).

4. **Mengimpor Berkas JS**
   Panggil berkas JavaScript komponen menggunakan atribut `type="module"` di berkas HTML agar eksekusi impor berjalan mulus. Setelah itu, kita cukup memanggil `<image-figure></image-figure>` sebanyak apapun yang kita mau!

---

## 🖋 4. Define dan Render Custom Element

Berdasarkan praktik pada materi sebelumnya, ada dua inti tahapan penting dalam menciptakan Custom Element: mendefinisikannya (*Define*) dan menata tampilannya (*Render*).

### A. Menciptakan Custom Element (*Define*)
Untuk menciptakan sebuah elemen baru, kita harus membangun Kelas (*Class*) JavaScript yang mewarisi (*extends*) antarmuka dasar `HTMLElement`. Tanpa `HTMLElement`, *Class* kita tidak akan memiliki fitur DOM standar bawaan *browser* (seperti `.innerHTML`, `.addEventListener`, dsb).

```javascript
class AwesomeComponent extends HTMLElement { }
```

Setelah *Class* terbentuk, daftarkan elemen tersebut ke ekosistem antarmuka global menggunakan **Browser API**: `customElements.define()`

```javascript
customElements.define('awesome-component', AwesomeComponent);
```

#### Aturan Penamaan Custom Element
W3C telah menetapkan batasan ketat dalam memberikan nama untuk *Custom Element* agar tidak berbenturan dengan elemen HTML bawaan standar:
1. Wajib **mengandung huruf kecil** ASCII (a-z).
2. **Tidak boleh** mengandung huruf kapital.
3. Wajib **mengandung tanda pemisah berupa strip/hubung (`-`)** sebagai pemisah kata. (Misalnya: `<my-card>`, `<user-profile>`).
4. **Dilarang** mengambil nama dari beberapa kata *reserved* berikut:
   - `annotation-xml`, `color-profile`, `font-face`, `font-face-src`, `font-face-uri`, `font-face-format`, `font-face-name`, `missing-glyph`.

### B. Menyediakan Konten (*Render*)
Mendefinisikan *tag* baru tanpa konten rasanya hampa. Konten disuntikkan ke dalam komponen dengan memanipulasi properti yang diwarisi dari `HTMLElement`, seperti `innerHTML`.

```javascript
class AwesomeComponent extends HTMLElement {
  constructor() {
    // Memanggil constructor dari class induk (HTMLElement)
    super(); 
    
    // "this" merujuk pada objek instance dari elemen ini sendiri
    this.innerHTML = 'Aku adalah konten yang akan tampil.';
  }
}
```
Ketika `<awesome-component>` dipanggil di HTML, teks tersebut akan di-render dan tampil!

---

## 🧬 5. Siklus Hidup (*Lifecycle*) Web Component

Karena mewarisi sifat dari `HTMLElement`, *Custom Element* memiliki siklus hidup (*lifecycle*) persis seperti elemen HTML bawaan. *Browser* akan memanggil *method* tertentu (*callbacks*) pada fase-fase spesifik, mulai dari elemen diciptakan hingga dihancurkan.

Berikut adalah daftar 5 *Lifecycle Callbacks* utama:

### 1. `constructor()`
Terpanggil pertama kali saat *custom element* diinisialisasi di memori (diciptakan), sebelum ia disisipkan ke dalam dokumen/DOM.
- **Wajib:** Selalu panggil `super()` di baris pertama.
- **Fungsi Utama:** Melakukan inisialisasi awal pada state/properti reaktif. Jangan gunakan fase ini untuk memanipulasi DOM atau memanggil elemen anak karena elemen belum sepenuhnya siap.

### 2. `connectedCallback()`
Terpanggil setiap kali elemen **disisipkan (terhubung) ke dalam DOM**.
- **Fungsi Utama:** Melakukan konfigurasi lanjutan seperti mengambil data (*fetch* API), merender *Shadow DOM*, atau memasang *event listener* pada elemen luar (seperti `window` atau `document`).

### 3. `disconnectedCallback()`
Terpanggil setiap kali elemen **dilepas (dihapus) dari DOM**.
- **Fungsi Utama:** Fase pembersihan (*cleanup*). Sangat krusial untuk mencopot *event listener* yang menempel pada elemen luar guna menghindari kebocoran memori (*memory leak* / *garbage collector*).

### 4. `attributeChangedCallback(name, oldValue, newValue)`
Terpanggil setiap kali ada atribut dari elemen yang **ditambahkan, diubah, atau dihapus**.
- **Syarat Mutlak:** Callback ini hanya akan merespons atribut yang secara eksplisit didaftarkan dalam *getter* statis bernama `observedAttributes`.
```javascript
static get observedAttributes() {
  return ['color', 'size']; // Hanya merespons perubahan atribut 'color' dan 'size'
}
```
- **Fungsi Utama:** Memuat ulang data atau memanipulasi tampilan secara otomatis saat nilai propertinya diubah dari luar.

### 5. `adoptedCallback()`
Terpanggil ketika elemen **dipindahkan ke dokumen (*document*) lain**, misalnya saat memindahkan elemen dari dalam sebuah `<iframe>` ke halaman utama. Callback ini sangat jarang digunakan pada pengembangan standar.

---

## ⚙ 6. Penanganan Atribut (*Handling Custom Attribute*)

*Custom Element* tidak akan lengkap jika tidak bisa menerima atribut layaknya tag HTML biasa (misal `<img src="...">`). Mewarisi antarmuka `HTMLElement` berarti *Custom Element* kita secara otomatis memiliki akses ke *method* manipulasi atribut seperti `getAttribute()`, `setAttribute()`, dan `removeAttribute()`.

### A. Membaca Atribut
Anda bisa membaca nilai atribut yang dilempar dari HTML pada saat elemen dibuat, menggunakan `this.getAttribute('nama-atribut')` di dalam `constructor()` ataupun `connectedCallback()`.

```html
<!-- Pemanggilan di HTML -->
<my-paragraph color="salmon" size="20"></my-paragraph>
```

```javascript
class MyParagraph extends HTMLElement {
  constructor() {
    super();
    this._color = this.getAttribute('color'); // Menyimpan nilai 'salmon'
    this._size = this.getAttribute('size');   // Menyimpan nilai '20'
  }
}
```

### B. Merefleksikan Perubahan Atribut secara Dinamis (*Reactivity*)
Bagaimana jika nilai atribut `<my-paragraph>` diubah oleh JavaScript lain saat web sedang berjalan? Jika kita hanya membacanya di `constructor()`, tampilannya tidak akan berubah!

Untuk membuat *Custom Element* yang reaktif terhadap perubahan atribut, kita wajib menggabungkan dua hal: `observedAttributes` dan `attributeChangedCallback`.

```javascript
class MyParagraph extends HTMLElement {
  // 1. Daftarkan atribut apa saja yang ingin dipantau perubahannya
  static observedAttributes = ['color', 'size'];

  constructor() {
    super();
    this._color = this.getAttribute('color');
    this._size = this.getAttribute('size');
  }

  connectedCallback() {
    this.render();
  }

  // 2. Render ulang konten menggunakan template literal
  render() {
    this.innerHTML = `Aku adalah paragraf dengan warna ${this._color} dan ukuran ${this._size}`;
  }

  // 3. Tangkap perubahan dan eksekusi render ulang
  attributeChangedCallback(name, oldValue, newValue) {
    // Memperbarui nilai state internal
    this[`_${name}`] = newValue;
    
    // Memicu render ulang agar tampilan web ikut berubah
    this.render(); 
  }
}
```

Urutan parameter `attributeChangedCallback(name, oldValue, newValue)` sangat vital dan tidak boleh terbalik. Dengan pola struktur di atas, setiap kali atribut `color` atau `size` dirubah via *Developer Tools* ataupun JavaScript (`.setAttribute()`), *Custom Element* akan langsung merender ulang teksnya seketika itu juga (*Reaktif*)!

---

## 💅 7. Memberikan Styling pada Custom Element

Sebuah komponen UI tentu tidak akan menarik tanpa sentuhan CSS (*Styling*). Untungnya, *Custom Element* dapat diberikan *style* dengan cara yang sama persis seperti elemen biasa, yaitu dengan membuat tag `<style>` dan menyisipkannya ke dalam struktur HTML komponen kita.

### Menggabungkan Styling dengan Custom Attribute
Kita bisa membuat gaya visual komponen menjadi super dinamis dengan menggabungkan CSS di dalam *method* `render()` dan mengisinya dengan nilai dari `Custom Attribute` yang telah kita tangkap sebelumnya.

```javascript
class MyParagraph extends HTMLElement {
  // ... (setup constructor dan observedAttributes)

  updateStyle() {
    // Membuat tag <style> secara dinamis
    this._style = document.createElement('style');
    this._style.textContent = `
      ${this.localName} {
        color: ${this._color};
        font-size: ${this._size}px;
      }
    `;
  }

  render() {
    this.updateStyle();
    // Menyuntikkan tag <style> dan konten sekaligus ke dalam komponen
    this.innerHTML = `
      ${this._style.outerHTML}
      Aku adalah paragraf dengan warna ${this._color}.
    `;
  }
}
```
*(Catatan: `this.localName` adalah properti bawaan untuk mendapatkan nama tag dari elemen saat ini, dalam hal ini mengembalikan string `"my-paragraph"`).*

### Kelemahan Styling Biasa (Light DOM) dan Perlunya "Shadow DOM"
Jika kita menerapkan gaya menggunakan file CSS eksternal biasa (`styles.css`) atau tag `<style>` yang diinjeksi ke `innerHTML` seperti cara di atas, komponen kita masih berada di alam **Light DOM**.

Apa kelemahan *Light DOM*?
- **Terkontaminasi dari Luar:** Jika di file eksternal Anda mendefinisikan `p { color: red; }`, maka semua tag `<p>` di dalam komponen Anda akan **ikut berubah** menjadi merah tanpa izin! Gaya dari luar "bocor" ke dalam komponen.
- **Mengacaukan ke Luar:** Sebaliknya, jika di dalam *Custom Element* Anda men-setting `<style> h1 { color: blue; } </style>`, gaya ini akan **bocor keluar** dan mengubah seluruh `h1` di halaman *website* Anda!

Lalu bagaimana cara kita menciptakan komponen yang benar-benar kebal dari polusi CSS luar (dan tidak mengotori luar)? Jawabannya adalah dengan mengaktifkan fitur perlindungan privat terkuat Web Component: **Shadow DOM**!

---

## 🪆 8. Nested Custom Element (Komponen Bersarang)

Sangat wajar jika sebuah *website* memiliki struktur hirarki yang dalam (elemen di dalam elemen). Hal yang sama juga berlaku untuk *Web Component*. Kita bisa merakit sebuah komponen besar (sebagai *Container* / induk) yang di dalamnya berisi kumpulan komponen-komponen kecil (sebagai *Item* / anak).

Pola seperti ini dikenal dengan istilah **Nested Custom Element**.

### Contoh Kasus: `<blog-list>` dan `<blog-item>`
Bayangkan kita sedang membuat halaman daftar artikel. Alih-alih merender seluruh HTML secara manual di satu komponen raksasa, kita bisa memecahnya menjadi dua *Custom Element*:
1. `<blog-list>` : Bertindak sebagai kontainer pembungkus (induk).
2. `<blog-item>` : Bertindak sebagai kartu artikel individual (anak).

### Cara Merender Nested Element secara Terprogram
Daripada menuliskan *string* HTML raksasa menggunakan *template literal* (`innerHTML`), praktik terbaik dalam menyusun *Nested Element* adalah dengan **menciptakan elemen anak secara terprogram** menggunakan `document.createElement()` lalu melampirkannya ke elemen induk menggunakan `this.append()`.

```javascript
class BlogList extends HTMLElement {
  constructor() {
    super();
    // Misal: _blogList berisi Array of Object data artikel
    this._blogList = []; 
  }

  setBlogList(value) {
    this._blogList = value;
    this.render();
  }

  render() {
    // 1. Kosongkan dulu konten sebelumnya
    this.innerHTML = ''; 

    // 2. Lakukan perulangan data untuk mencetak elemen anak
    const blogItemElements = this._blogList.map((item) => {
      // Memanggil custom element anak secara terprogram
      const blog = document.createElement('blog-item'); 
      
      // Melempar data ke elemen anak
      blog.setBlog(item); 
      return blog;
    });

    // 3. Sisipkan seluruh elemen anak ke dalam komponen induk ini
    this.append(...blogItemElements);
  }
}

customElements.define('blog-list', BlogList);
```
Dengan arsitektur *Nested Element* ini, kode Anda menjadi jauh lebih rapi, modular, dan mematuhi prinsip *Clean Code*. Komponen induk `<blog-list>` hanya bertugas mengatur tata letak *grid* dan menyebar data, sementara urusan tampilan kartu diserahkan sepenuhnya kepada `<blog-item>`. Sangat elegan!

---

## 🥷 9. Pengantar Shadow DOM

Setelah puas mengeksplorasi pilar pertama (Custom Elements), tibalah saatnya kita membedah pilar kedua dari Web Component: **Shadow DOM**. 

### A. Mengingat Kembali: Object dan Node di DOM Biasa
Ketika *browser* memuat dokumen HTML, ia secara otomatis mengubah struktur *markup* menjadi pohon hierarki (DOM Tree) yang terdiri dari sekumpulan objek dan *node*. 

Misalnya tag `<h1>Mari belajar Shadow DOM</h1>` akan diubah menjadi sebuah *Node* yang bisa dimanipulasi dengan JavaScript (menggunakan `document.querySelector('h1')`).

Masalah utamanya adalah: **Sifat DOM biasa (sering disebut Light DOM) ini sangat global dan terbuka**. 
Semua elemen, *script*, dan *styling* (CSS) yang berada di dalam *Light DOM* akan saling terekspos. Jika Anda menuliskan CSS `h1 { color: red; }` di satu tempat, seluruh elemen `h1` di penjuru *website* akan ikut berwarna merah.

### B. Kebutuhan akan Enkapsulasi
Mengingat *Web Component* ditujukan untuk dirakit sebagai komponen mandiri yang bisa didistribusikan dan dipakai berulang-ulang, sifat "global dan bocor" dari *Light DOM* adalah sebuah musibah. 

Kita sangat mengidam-idamkan sebuah **Enkapsulasi** (isolasi). Kita ingin elemen, *style*, dan *script* di dalam *Custom Element* kita:
1. Benar-benar murni dan tidak terkontaminasi oleh gaya CSS dari luar (seperti *framework Bootstrap/Tailwind*).
2. Gaya CSS internal komponen kita tidak bocor keluar dan merusak tatanan *website* utama.

Kenyataan manisnya: Solusi dari impian isolasi mutlak tersebut telah hadir dalam bentuk arsitektur bawaan *browser* bernama **Shadow DOM**.

---

## 🛡️ 10. Dia Adalah Shadow DOM

Apa itu *Shadow*? Bayangan. Sesuatu yang semu.
Jika Anda familier dengan CSS *Pseudo-element* seperti `::before` dan `::after`, Anda pasti tahu bahwa elemen tersebut tampak di layar, tetapi wujud tag HTML-nya tidak benar-benar ada di dalam struktur kode utama.

**Shadow DOM** beroperasi dengan prinsip serupa. Ia adalah sebuah pohon DOM rahasia (*Shadow Tree*) yang disisipkan ke dalam sebuah elemen biasa, namun strukturnya bersembunyi di balik "tembok tak kasat mata". Tembok ini menahan semua gaya CSS dari luar agar tidak masuk, dan menahan gaya CSS dari dalam agar tidak keluar. Inilah makna sejati dari **Enkapsulasi** (Efek Privat).

### 4 Terminologi Penting Shadow DOM
Agar tidak tersesat saat merakit komponen dengan *Shadow DOM*, pahami 4 istilah wajib berikut:

1. **Shadow Host**
   Elemen biasa di *Regular DOM* (DOM utama) yang menjadi tempat menempelnya *Shadow DOM*. Contohnya adalah tag kustom kita seperti `<image-figure>` atau `<my-paragraph>`.
2. **Shadow Tree**
   Pohon DOM rahasia yang hidup di dalam *Shadow DOM*. Di sinilah kita menyusun *markup* HTML dan CSS khusus untuk komponen kita.
3. **Shadow Boundary**
   Garis perbatasan gaib antara *Shadow DOM* dan *Regular DOM*. Batas inilah yang memblokir kebocoran *script* dan *styling*.
4. **Shadow Root**
   Akar (titik pusat) dari *Shadow Tree*. Jika dokumen utama memiliki `<html>` sebagai akar, maka *Shadow Tree* memiliki *Shadow Root* sebagai akarnya.

Elemen yang dirakit di dalam *Shadow Tree* benar-benar terisolasi. Kita bisa leluasa meracik CSS tanpa perlu takut akan konflik *class* atau ditimpa oleh *library* raksasa!

---

## 🛠️ 11. Dasar Penggunaan Shadow DOM

Menariknya, *Shadow DOM* tidak eksklusif hanya untuk *Custom Element*. Anda bisa menempelkannya ke elemen HTML standar biasa (misalnya `<div>`). 

Untuk melampirkan *Shadow DOM* pada sebuah elemen, kita menggunakan method bawaan: `attachShadow()`.

```javascript
const divElement = document.createElement('div');

// 1. Melampirkan Shadow Root ke elemen div
const shadowRoot = divElement.attachShadow({ mode: 'open' });

// 2. Memasukkan elemen ke dalam Shadow Tree
shadowRoot.innerHTML = `
  <style>
    h1 { color: green; } /* Hanya mewarnai h1 di dalam Shadow DOM ini! */
  </style>
  <h1>Ini adalah konten di dalam Shadow DOM</h1>
`;

// 3. Memasukkan elemen div tersebut ke dalam dokumen utama (Light DOM)
document.body.appendChild(divElement);
```

Meskipun di dokumen utama Anda memiliki CSS `h1 { color: red; }`, tag `<h1>` yang berada di dalam `shadowRoot` tersebut akan kebal dan tetap berwarna **hijau**! 

### Mode Shadow DOM: `open` vs `closed`
Saat memanggil `attachShadow({ mode: '...' })`, kita diwajibkan menyertakan mode.

1. **`mode: 'open'`**
   Pintu rumah terbuka. JavaScript dari luar (misal *script* global) dapat mengintip dan memanipulasi *Shadow Tree* milik elemen tersebut melalui properti `.shadowRoot`.
   ```javascript
   // Mengembalikan objek Shadow Root
   console.log(divElement.shadowRoot); 
   ```
2. **`mode: 'closed'`**
   Pintu rumah terkunci rapat. JavaScript dari luar tidak akan bisa mengakses *Shadow Tree*.
   ```javascript
   // Mengembalikan null! Akses ditolak.
   console.log(divElement.shadowRoot); 
   ```
   Bahkan ketika *event* (misal klik) terjadi, properti `event.composedPath()` tidak akan membocorkan *node* yang berada di dalam mode tertutup ini.

Secara umum, mayoritas pengembang sangat menyarankan untuk menggunakan mode `'open'` agar mempermudah proses *debugging* dan *testing*, karena pada dasarnya *Shadow DOM* diciptakan untuk enkapsulasi batas gaya (*styling*), bukan sebagai fitur sekuriti yang kaku.

---

## 🏗️ 12. Menggabungkan Shadow DOM dengan Custom Element

Setelah mengetahui dasar penggunaan *Shadow DOM* pada elemen biasa, kini saatnya kita mengintegrasikannya dengan *Custom Element*.

Satu-satunya perbedaan utama adalah **tempat** di mana kita melampirkan *Shadow DOM* tersebut. Pada *Custom Element*, kita memanggil `attachShadow` di dalam blok `constructor()`.

```javascript
class PopUpInfo extends HTMLElement {
  constructor() {
    super();

    // 1. Melampirkan Shadow DOM di constructor
    // Kita simpan ke dalam properti privat this._shadowRoot
    this._shadowRoot = this.attachShadow({ mode: 'open' });
  }

  render() {
    // 2. Menyuntikkan template BUKAN ke this.innerHTML
    // Melainkan ke dalam this._shadowRoot.innerHTML
    this._shadowRoot.innerHTML = `
      <style>
        .wrapper { display: inline-block; position: relative; }
        .info { 
          display: none; position: absolute; 
          background: white; border: 1px solid black; padding: 10px;
        }
        .icon:hover + .info { display: block; }
      </style>

      <span class="wrapper">
        <span class="icon">ℹ️</span>
        <span class="info">Ini adalah pesan popup dari Shadow DOM!</span>
      </span>
    `;
  }

  connectedCallback() {
    this.render();
  }
}

customElements.define('popup-info', PopUpInfo);
```

### Mengapa menggunakan `this._shadowRoot` alih-alih `this.shadowRoot`?
Sebenarnya elemen *Custom Element* (`this`) memang mewarisi properti bawaan `shadowRoot` (hasil *return* dari `attachShadow`). 
Namun, jika kita memaksakan penggunaan mode tertutup (`{ mode: 'closed' }`), `this.shadowRoot` akan bernilai `null` (akses ditolak oleh *browser*). 

Dengan mendefinisikan variabel/properti milik kita sendiri (seperti `this._shadowRoot`), kita menjamin bahwa referensi ke *Shadow Tree* tersebut tidak akan hilang atau ditolak, meskipun berjalan di mode `closed`. Awalan *underscore* (`_`) digunakan sebagai konvensi para pengembang *JavaScript* untuk menandakan bahwa properti tersebut bersifat "privat" (hanya digunakan secara internal di dalam kelas).

---

## 🕳️ 13. Fleksibel dengan Slot Element

Ketika kita menggunakan elemen bawaan seperti paragraf (`<p>Aku adalah teks</p>`), kita bisa langsung menyisipkan konten ke tengah-tengah tag pembuka dan penutup. Konten yang disisipkan ini berada di *Light DOM*.

Bagaimana cara kita menangkap konten dari *Light DOM* tersebut agar bisa ditampilkan dengan manis di dalam *Shadow DOM* yang notabene terisolasi? Jawabannya adalah menggunakan elemen sakti: `<slot>`.

### Fungsi `<slot>` sebagai Wadah (Outlet)
`<slot>` bertindak sebagai proyektor atau jendela tempat konten dari *Light DOM* diizinkan masuk dan ditampilkan di dalam *Shadow Tree*. 

```javascript
class MyParagraph extends HTMLElement {
  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: 'open' });
  }

  render() {
    this._shadowRoot.innerHTML = `
      <style>
        /* :host menargetkan elemen pembungkus utama (<my-paragraph>) */
        :host {
          display: block;
          padding: 10px;
          background: #f4f4f9;
        }
      </style>
      <div>
        <!-- Konten dari Light DOM akan disuntikkan ke dalam slot ini -->
        <slot>
          Konten Cadangan (Fallback): Teks ini akan tampil JIKA tidak ada konten apa-apa di dalam tag <my-paragraph>.
        </slot>
      </div>
    `;
  }

  connectedCallback() { this.render(); }
}
customElements.define('my-paragraph', MyParagraph);
```

### Fallback Content
Perhatikan bahwa kita menyisipkan teks di antara tag `<slot>` dan `</slot>`. Itu disebut *Fallback Content* (konten cadangan).
- Jika *user* menulis: `<my-paragraph>Halo Dunia</my-paragraph>`, maka `<slot>` akan digantikan oleh "Halo Dunia".
- Jika *user* menulis tag kosong: `<my-paragraph></my-paragraph>`, maka yang akan muncul di layar adalah "Konten Cadangan (Fallback)...".

### Pseudo-class `:host`
Saat elemen Anda dimasukkan ke dalam *Shadow DOM*, ia kehilangan akses ke CSS pemanggilnya. Jika Anda ingin memberikan gaya langsung kepada elemen induk / tag utama komponen Anda (dalam hal ini `my-paragraph`), Anda tidak bisa menulis `my-paragraph { ... }` di dalam *Shadow Root*. 
Gunakan *pseudo-class* khusus bawaan *Shadow DOM* bernama `:host { ... }`.

Dengan `<slot>` dan `:host`, komponen Anda akan sefleksibel komponen bawaan *HTML*!

---

## 🚀 14. Lebih Lanjut dalam Shadow DOM

Untuk menguasai penuh arena *Shadow DOM*, Anda perlu mengenal *pseudo-class* tingkat lanjut untuk memberikan gaya (*styling*), serta cara mengorganisir slot agar lebih tertata.

### A. Pseudo-class Lanjutan untuk Shadow Host
Selain `:host` biasa, ada variasi lain yang bisa Anda pakai di dalam tag `<style>` milik *Shadow DOM*:

1. **`:host(selector)`**
   Menargetkan *Shadow Host*, namun HANYA JIKA ia memiliki spesifikasi (atribut, class, id) tertentu.
   ```css
   /* Mewarnai teks menjadi biru HANYA jika elemen memiliki atribut class="text-blue" */
   /* HTML: <my-cool-component class="text-blue"></my-cool-component> */
   :host(.text-blue) { color: blue; }
   ```
2. **`:host-context(selector)`**
   Menargetkan *Shadow Host* HANYA JIKA ia berada di dalam konteks leluhur (*parent*) tertentu. Sangat berguna untuk menyesuaikan tema (misal *dark mode* vs *light mode*).
   ```css
   /* Memberikan warna latar emas JIKA elemen ini berada di dalam tag <main> */
   /* HTML: <main> <my-cool-component></my-cool-component> </main> */
   :host-context(main) { background-color: gold; }
   ```
3. **`::slotted(selector)`**
   Bagaimana jika kita ingin mengatur gaya *Light DOM* yang masuk melewati `<slot>`? Kita tidak bisa menggunakan penyeleksi biasa, kita harus menggunakan `::slotted()`.
   ```css
   /* Membuat teks pada span yang masuk ke dalam slot menjadi tebal */
   ::slotted(span) { font-weight: bold; }
   ```

### B. Menamai Slot (Named Slots)
Sejauh ini, semua elemen *Light DOM* ditampung di satu wadah `<slot>` secara borongan. 
Bagaimana jika kita memiliki struktur kompleks (seperti kartu profil) dan ingin memisahkan antara foto, nama, dan detail, masing-masing ke wadahnya sendiri? Gunakan **Named Slots**.

**Di dalam *Shadow DOM* (sebagai Wadah):**
Gunakan atribut `name="[nama]"`.
```html
<div class="card">
  <h2> <slot name="person-name">Fallback Name</slot> </h2>
  <ul>
     <slot name="person-details">Fallback Details</slot>
  </ul>
</div>
```

**Di dalam *Light DOM* (sebagai Pengirim):**
Beri tahu elemen HTML Anda ingin masuk ke celah (slot) yang mana menggunakan atribut `slot="[nama]"`.
```html
<person-details>
  <span slot="person-name">Budi Santoso</span>
  <li slot="person-details">Pahlawan Super</li>
  <li slot="person-details">Tahan Banting</li>
</person-details>
```

Sistem akan otomatis mencocokkan *Light DOM* yang memiliki `slot="person-name"` untuk dimasukkan ke `<slot name="person-name">`. Sangat rapi! Jika ada elemen slot yang tidak cocok (atau luput dikirim), maka ia akan menampilkan *Fallback Content*-nya masing-masing.

---

## 📝 15. Mudah dengan Template Element

Teknologi ketiga dan terakhir dari trisula *Web Component* adalah **HTML Template** (`<template>`). 
Sejauh ini, kita membuat struktur *markup* komponen menggunakan *Template Literals* string JavaScript (`this._shadowRoot.innerHTML = \`...\``). Cara tersebut cukup kotor dan merepotkan jika *markup* yang ditulis sangat panjang.

Di sinilah elemen `<template>` menyelamatkan kita.
`<template>` berfungsi seperti alat cetak. Konten apa pun (HTML, CSS) yang Anda letakkan di dalam `<template>` **tidak akan di-render atau ditampilkan oleh *browser*** sampai Anda memanggilnya dengan JavaScript.

### Menggabungkan `<template>` dengan Custom Element

Pertama, definisikan cetakan Anda di dalam HTML utama (misalnya `index.html`):

```html
<!-- Elemen ini tersembunyi dari pandangan User -->
<template id="blogItemTemplate">
  <style>
    :host { display: block; border: 1px solid #ccc; padding: 10px; }
    h2 { color: teal; }
  </style>
  
  <article>
    <h2><slot name="title">Judul Default</slot></h2>
    <p><slot name="description">Deskripsi Default</slot></p>
  </article>
</template>
```

Kedua, panggil, gandakan, dan suntikkan cetakan tersebut ke dalam *Shadow DOM* di kelas *Custom Element* Anda:

```javascript
class BlogItem extends HTMLElement {
  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: 'open' });
    
    // 1. Mencari elemen template di dokumen utama
    const templateDoc = document.querySelector('template#blogItemTemplate');
    
    // 2. Menggandakan (clone) isi dari template tersebut
    // .content mengembalikan sebuah DocumentFragment (versi mini dari DOM)
    // cloneNode(true) berarti menggandakan beserta seluruh anak-anaknya (deep clone)
    this._templateContent = templateDoc.content.cloneNode(true);
  }

  connectedCallback() {
    this.render();
  }

  render() {
    // 3. Menyuntikkan hasil kloning ke dalam Shadow Root
    this._shadowRoot.appendChild(this._templateContent);
  }
}

customElements.define('blog-item', BlogItem);
```

### Kesimpulan
Tiga pilar *Web Component* telah lengkap:
1. **Custom Element**: Membuat tag HTML baru dengan properti dan fungsi kustom.
2. **Shadow DOM**: Mengisolasi gaya (CSS) dan struktur (DOM) agar tidak bocor dan bentrok dengan dunia luar.
3. **HTML Template**: Cetakan yang dapat digunakan ulang berkali-kali untuk membentuk rangka komponen secara bersih tanpa mengotori JavaScript.

---

## 🎯 16. Ringkasan Akhir Modul Web Component

Sebagai penutup petualangan panjang kita di Modul Web Component, mari kita ikat pemahaman kita dengan ringkasan padat berikut:

### Mengapa Web Component?
Solusi modular untuk menciptakan UI kustom yang dapat didaur ulang (*reusable*), terisolasi, dan mudah dipelihara tanpa perlu bergantung pada *framework* eksternal.

### Anatomi Shadow DOM
Agar tidak tertukar, pahami 4 istilah kunci ini:
- **Shadow Host**: Elemen di dunia nyata (DOM biasa) yang menjadi inang bagi Shadow DOM.
- **Shadow Tree**: Pohon DOM internal yang bersemayam di dalam bayangan (terisolasi).
- **Shadow Root**: Akar dari Shadow Tree (ibarat tag `<html>` namun khusus untuk komponen tersebut).
- **Shadow Boundary**: Batas gaib antara DOM utama dan Shadow DOM yang mencegah kebocoran CSS/JavaScript.

### Siklus Hidup (Lifecycle Callbacks)
1. `constructor`: Saat elemen lahir (dibuat).
2. `connectedCallback`: Saat elemen dipasang ke layar (DOM). Cocok untuk eksekusi logika awal (seperti *render*).
3. `disconnectedCallback`: Saat elemen dicabut dari layar (dihapus). Cocok untuk bersih-bersih (*remove event listener*).
4. `attributeChangedCallback`: Saat properti atau atribut elemen diubah nilainya. (Wajib dibarengi dengan mendaftarkan atribut di `static get observedAttributes()`).
5. `adoptedCallback`: Saat elemen dipindahkan paksa ke dokumen atau jendela (`<iframe>`) lain.

Dengan menggabungkan **Custom Element** (struktur logika), **Shadow DOM** (isolasi), **Slot** (penampung dinamis), dan **HTML Template** (cetakan efisien), Anda kini telah menguasai seni merakit antarmuka web modern yang tangguh secara *native*.

Sampai jumpa di modul dan tantangan arsitektur JavaScript berikutnya! 🚀
