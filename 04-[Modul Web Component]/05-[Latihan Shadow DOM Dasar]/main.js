// Membuat sebuah elemen div biasa (Light DOM) yang akan menjadi Shadow Host
const divElement = document.createElement('div');

// Melampirkan Shadow Root ke elemen div dengan mode 'open'
// 'open' berarti kita bisa mengakses shadow root melalui divElement.shadowRoot
const shadowRoot = divElement.attachShadow({ mode: 'open' });

// Memasukkan style dan elemen H1 KHUSUS ke dalam Shadow Tree
shadowRoot.innerHTML = `
  <style>
    /* CSS LOKAL: Hanya berlaku di dalam Shadow DOM ini! */
    /* CSS Global h1 { color: red } dari luar tidak akan bisa tembus ke sini */
    h1 {
      color: green;
      background-color: #eaffea;
      padding: 10px;
      border-radius: 8px;
    }
  </style>
  <h1>Ini adalah konten &lt;h1&gt; dalam Shadow DOM (Terlindungi)</h1>
`;

// Memasukkan div (Shadow Host) ke dalam DOM Utama (Light DOM)
document.body.appendChild(divElement);

// EDUKASI: Pembuktian akses mode open vs closed
console.log('--- Bukti Akses Shadow DOM ---');
console.log('Objek divElement.shadowRoot:', divElement.shadowRoot); // Akan mencetak #shadow-root (open)

/* 
Jika Anda mengganti mode menjadi 'closed' pada baris 6 di atas:
const shadowRoot = divElement.attachShadow({ mode: 'closed' });
Maka console.log(divElement.shadowRoot) akan mengembalikan "null" !
*/
