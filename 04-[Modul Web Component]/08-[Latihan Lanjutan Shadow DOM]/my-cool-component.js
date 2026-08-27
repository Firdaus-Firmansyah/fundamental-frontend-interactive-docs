class MyCoolComponent extends HTMLElement {
  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: 'open' });
    this._style = document.createElement('style');
  }

  connectedCallback() {
    this.render();
  }

  updateStyle() {
    this._style.textContent = `
      /* Selector dasar untuk semua my-cool-component */
      :host {
        display: block;
        padding: 5px 10px;
        margin-bottom: 10px;
        color: #333;
        font-family: sans-serif;
      }

      /* :host() - Berlaku JIKA elemen ini memiliki class tertentu */
      :host(.text-white) {
        background-color: darkgray; /* Kita beri background gelap agar teks putih terbaca */
        color: white;
      }
      
      :host(.text-beige) {
        background-color: beige;
        color: black;
      }

      /* :host-context() - Berlaku JIKA elemen ini berada di dalam container tertentu */
      /* Jika elemen ini berada di dalam <main>, kita kasih border biru muda */
      :host-context(main) {
        border: 4px solid lightblue;
      }
      
      /* Jika elemen ini berada di dalam <footer>, kita kasih border emas */
      :host-context(footer) {
        border: 4px solid gold;
      }
    `;
  }

  render() {
    this.updateStyle();
    this._shadowRoot.innerHTML = `
      ${this._style.outerHTML}
      <slot></slot>
    `;
  }
}

customElements.define('my-cool-component', MyCoolComponent);
