class SearchIndicator extends HTMLElement {
  _shadowRoot = null;
  _style = null;
  _status = 'waiting'; // 'waiting', 'loading', 'none'

  static get observedAttributes() {
    return ['status'];
  }

  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: 'open' });
    this._style = document.createElement('style');
  }

  connectedCallback() {
    this.render();
  }

  _updateStyle() {
    this._style.textContent = `
      :host {
        display: block;
        margin-bottom: 16px;
      }
      .placeholder {
        font-weight: lighter;
        color: rgba(0, 0, 0, 0.5);
        text-align: center;
        padding: 20px;
      }
      /* Sembunyikan elemen jika status tidak sesuai */
      .hidden {
        display: none;
      }
    `;
  }

  get status() {
    return this._status;
  }

  set status(value) {
    this._status = value;
    this.render();
  }

  render() {
    this._updateStyle();
    this._shadowRoot.innerHTML = '';
    this._shadowRoot.appendChild(this._style);

    this._shadowRoot.innerHTML += `
      <div class="placeholder ${this._status === 'waiting' ? '' : 'hidden'}">Waiting for search keyword</div>
      <div class="placeholder ${this._status === 'loading' ? '' : 'hidden'}">Loading</div>
    `;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'status') {
      this.status = newValue;
    }
  }
}

customElements.define('search-indicator', SearchIndicator);
