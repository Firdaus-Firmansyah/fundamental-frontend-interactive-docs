class ImageFigure extends HTMLElement {
  static observedAttributes = ['img', 'imgalt', 'src', 'alt'];

  constructor() {
    super();

    // 1. Mengaktifkan Shadow DOM pada Custom Element ini
    this._shadowRoot = this.attachShadow({ mode: 'open' });

    // 2. Mengambil atribut gambar
    this._img = this.getAttribute('img') || this.getAttribute('src');
    this._alt = this.getAttribute('imgalt') || this.getAttribute('alt');

    // 3. Menyiapkan style internal yang terenkapsulasi
    this._style = document.createElement('style');
  }

  connectedCallback() {
    this.render();
  }

  updateStyle() {
    this._style.textContent = `
      :host {
        display: block;
      }
      
      figure {
        max-width: 220px;
        margin: 0;
        padding: 5px;
        border: 1px #c0c0c0 solid;
        display: flex;
        flex-flow: column;
        background: white; /* Kosmetik tambahan agar tidak transparan */
      }
      
      figure > img {
        max-width: 100%;
        display: block;
      }
      
      figure > figcaption {
        padding: 3px;
        background-color: #222;
        text-align: center;
        color: #fff;
        font-family: sans-serif;
        font-size: smaller;
        font-style: italic;
        margin-top: 5px; /* Memberikan sedikit jarak */
      }
    `;
  }

  render() {
    this.updateStyle();
    
    // Kita hapus attribute caption, dan kita gunakan <slot> sebagai penggantinya!
    this._shadowRoot.innerHTML = `
      ${this._style.outerHTML}
      <figure>
        <img src="${this._img}" alt="${this._alt}">
        <figcaption>
          <!-- Elemen <slot> ini akan menangkap Light DOM yang berada di antara tag <image-figure> -->
          <slot></slot>
        </figcaption>
      </figure>
    `;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'img' || name === 'src') this._img = newValue;
    if (name === 'imgalt' || name === 'alt') this._alt = newValue;
    this.render();
  }
}

customElements.define('image-figure', ImageFigure);
