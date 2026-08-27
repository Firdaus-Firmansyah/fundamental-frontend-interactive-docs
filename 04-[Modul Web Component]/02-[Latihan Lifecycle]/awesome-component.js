class AwesomeComponent extends HTMLElement {  
  // Mendaftarkan atribut yang akan diamati perubahannya
  static observedAttributes = ['color', 'size'];

  constructor() {
    // Awali dengan memanggil super() dalam constructor
    super();

    console.log('Constructor: Elemen diinisialisasi di memori.');
    this.innerHTML = '<b>Aku adalah konten yang akan tampil. Buka console untuk melihat lifecycle!</b><br/><br/>';
  }

  connectedCallback() {
    console.log('connectedCallback: Custom element ditambahkan ke halaman (DOM).');
  }

  disconnectedCallback() {
    console.log('disconnectedCallback: Custom element disingkirkan dari halaman (DOM).');
    alert('Elemen telah dihapus! Cek console.');
  }

  adoptedCallback() {
    console.log('adoptedCallback: Custom element dipindahkan ke halaman baru.');
  }

  attributeChangedCallback(name, oldValue, newValue) {
    console.log(`attributeChangedCallback: Attribute [${name}] telah diubah dari "${oldValue}" menjadi "${newValue}".`);
  }
}

// Mendaftarkan elemen
customElements.define('awesome-component', AwesomeComponent);
