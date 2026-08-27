class MyParagraph extends HTMLElement {
  static observedAttributes = ['color', 'size'];

  constructor() {
    super();

    // 1. Menambahkan shadow root
    this._shadowRoot = this.attachShadow({ mode: 'open' });

    // 2. Mengambil inisial nilai dari attribute
    this._color = this.getAttribute('color');
    this._size = this.getAttribute('size');
    
    // 3. Menyiapkan elemen <style> untuk injeksi
    this._style = document.createElement('style');
  }

  connectedCallback() {
    this.render();
  }

  updateStyle() {
    this._style.textContent = `
      /* 
        :host menargetkan elemen Custom Element ini sendiri secara langsung 
        dari dalam Shadow DOM (menggantikan my-paragraph { ... })
      */
      :host {
        display: block;
        color: ${this._color || 'black'};
        font-size: ${this._size || 16}px;
        padding: 10px;
        background-color: #f4f4f9;
        border-radius: 8px;
        margin-bottom: 10px;
      }
    `;
  }

  render() {
    this.updateStyle();

    // Menggunakan <slot> sebagai Outlet konten dari Light DOM
    this._shadowRoot.innerHTML = `
      ${this._style.outerHTML}

      <p>
        <slot>
          [Fallback Content] Aku adalah custom element paragraf dengan atribut 
          color \`${this._color}\` dan 
          size \`${this._size}\`. Aku muncul karena kamu tidak memberikan konten apa pun di antara tag-ku!
        </slot>
      </p>
    `;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    this[`_${name}`] = newValue;
    this.render();
  }
}

customElements.define('my-paragraph', MyParagraph);
