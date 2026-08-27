class PersonDetails extends HTMLElement {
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
      :host {
        display: inline-block;
        border: 1px solid #aaa;
        padding: 15px;
        margin: 10px;
        background-color: #fafafa;
        border-radius: 5px;
        width: 250px;
        font-family: sans-serif;
      }
      
      h2 {
        margin-top: 0;
        border-bottom: 2px solid #ccc;
        padding-bottom: 5px;
      }

      /* ::slotted() - Menargetkan elemen Light DOM yang masuk ke dalam slot */
      ::slotted(span) {
        color: #0056b3;
        font-weight: bold;
      }

      ::slotted(li) {
        font-style: italic;
        color: #555;
      }
    `;
  }

  render() {
    this.updateStyle();
    this._shadowRoot.innerHTML = `
      ${this._style.outerHTML}
      
      <div class="card">
        <h2>
          <!-- Named Slot: person-name -->
          <slot name="person-name">Nama Tidak Diketahui</slot>
        </h2>
        <ul>
          <!-- Named Slot: person-details -->
          <slot name="person-details">
            <li>Umur Tidak Diketahui</li>
            <li>Pekerjaan Tidak Diketahui</li>
          </slot>
        </ul>
      </div>
    `;
  }
}

customElements.define('person-details', PersonDetails);
