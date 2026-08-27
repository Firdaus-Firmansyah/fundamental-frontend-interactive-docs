class MyParagraph extends HTMLElement {
  static observedAttributes = ['color', 'size'];

  constructor() {
    super();

    // Membaca nilai atribut saat inisialisasi awal
    this._color = this.getAttribute('color');
    this._size = this.getAttribute('size');

    // Menyiapkan elemen style untuk dinamisasi CSS
    this._style = document.createElement('style');
  }

  connectedCallback() {
    this.render();
  }

  updateStyle() {
    this._style.textContent = `
      ${this.localName} {
        color: ${this._color};
        font-size: ${this._size}px;
        display: block;
        padding: 10px;
        background-color: #f9f9f9;
        border-left: 5px solid ${this._color};
      }
    `;
  }

  render() {
    // Perbarui styling
    this.updateStyle();

    this.innerHTML = `
      ${this._style.outerHTML}

      Aku adalah custom element paragraf dengan atribut 
      color \`${this._color}\` dan 
      size \`${this._size}\`.
    `;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    console.log(`Atribut ${name} diubah dari ${oldValue} menjadi ${newValue}`);
    
    // Ubah nilai atribut internal yang telah disimpan
    this[`_${name}`] = newValue;
    
    // Render konten ulang secara reaktif
    this.render();
  }
}

customElements.define('my-paragraph', MyParagraph);
