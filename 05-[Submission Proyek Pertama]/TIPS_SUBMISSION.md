# 🎯 Tips Submission: Proyek Pertama (Notes App)

Anda akan segera menghadapi ujian / *submission* pertama di kelas **Belajar Fundamental Front-End Web Development**. Untuk memastikan Anda lulus dengan gemilang dan menghindari kesalahan-kesalahan umum, perhatikan 3 kunci rahasia berikut:

## 1. Wajib Menampilkan *Sample Data* ke Halaman Web (DOM Manipulation)
Pada tugas ini, Anda akan dibekali *sample data* (biasanya berupa *Array of Objects* berisi daftar catatan). Data mentah ini **wajib** ditampilkan ke halaman menggunakan teknik manipulasi DOM, bukan sekadar di- *hardcode* di HTML.

Gunakan kombinasi DOM API berikut di dalam *JavaScript* Anda:
- `document.createElement(tag)`: Membuat elemen HTML baru.
- `element.setAttribute(name, value)`: Menambah/mengubah atribut elemen (seperti `id`, `class`, atau *custom attribute*).
- `element.classList.add(className)`: Menambahkan *class* CSS tanpa menghapus *class* yang sudah ada.
- `element.innerText` / `element.textContent`: Mengisi elemen dengan teks biasa.
- `element.innerHTML`: Mengisi elemen dengan *string* HTML (berguna jika Anda menggunakan *Template Literals*).
- `parentElement.append(...nodes)`: Memasukkan elemen yang sudah dirakit ke dalam kontainer utama.

> [!IMPORTANT]
> **Cara Cek**: Buka *Chrome DevTools* tab **Elements**. Jika elemen catatan Anda muncul di dalam struktur DOM (bukan cuma terlihat di layar), maka Anda sudah berada di jalan yang benar!

---

## 2. Pahami Makna Sejati dari *Realtime Validation*
*Realtime validation* berarti validasi dilakukan **pada saat itu juga ketika *user* sedang mengetik / berinteraksi**, BUKAN setelah tombol "Submit" ditekan!

**Skenario yang BENAR ✅:**
- Saat *user* mulai mengetik karakter pertama, dan langsung menghapusnya hingga kosong, pesan *error* "Input tidak boleh kosong" **langsung muncul**.
- Saat *user* mengetik karakter yang valid, pesan *error* langsung menghilang.
- *Event listener* yang cocok digunakan: `input`, `blur`, atau `focus`.

**Skenario yang KELIRU ❌:**
- *User* membiarkan form kosong.
- *User* menekan tombol Submit / Kirim.
- Barulah pesan *error* "Input tidak boleh kosong" muncul. (Ini adalah validasi *submit*, BUKAN *realtime*).

---

## 3. Jangan Lupa `import` Custom Element Anda!
Kesalahan sepele namun berakibat fatal: Anda sudah bersusah payah menulis kode *Custom Element* (`class MyElement extends HTMLElement...`), sudah melakukan `customElements.define(...)`, namun elemen tersebut **tidak muncul** di layar.

**Penyebab Utama**: Berkas *Custom Element* tersebut belum dieksekusi oleh *browser*.
**Solusi**: Pastikan Anda mengimpor berkas tersebut di *entry point* JavaScript Anda (contohnya di `app.js` atau `index.js`).

```javascript
// Di dalam app.js atau index.js
import './components/awesome-component.js'; 

// Seluruh baris kode di atas cukup untuk membuat Custom Element Anda hidup!
```
> [!NOTE]
> Pastikan juga tag `<script>` di HTML Anda menggunakan tipe modul: `<script type="module" src="app.js"></script>`

---

Selamat Mengerjakan Proyek Pertama! Anda pasti bisa! 🚀
