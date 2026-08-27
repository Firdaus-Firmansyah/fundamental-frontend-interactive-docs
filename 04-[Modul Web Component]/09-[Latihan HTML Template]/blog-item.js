class BlogItem extends HTMLElement {
  constructor() {
    super();

    // 1. Inisialisasi Shadow DOM
    this._shadowRoot = this.attachShadow({ mode: 'open' });

    // 2. Cari elemen <template> berdasarkan ID-nya di dokumen utama
    const template = document.querySelector('template#blogItemTemplate');

    if (template) {
      // 3. Gandakan (clone) isi dari template tersebut (true = deep clone)
      this._templateContent = template.content.cloneNode(true);
    } else {
      console.error('Template #blogItemTemplate tidak ditemukan!');
    }
  }

  connectedCallback() {
    this.render();
  }

  render() {
    // 4. Suntikkan hasil kloning template ke dalam Shadow Root
    // Hapus konten yang ada sebelumnya (opsional, untuk memastikan bersih saat re-render)
    this._shadowRoot.innerHTML = '';
    
    if (this._templateContent) {
      this._shadowRoot.appendChild(this._templateContent);
    }
  }
}

customElements.define('blog-item', BlogItem);
