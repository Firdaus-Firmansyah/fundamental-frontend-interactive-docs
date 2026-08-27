class PopUpInfo extends HTMLElement {
  constructor() {
    super();

    this._shadowRoot = this.attachShadow({ mode: 'open' });
    this._style = document.createElement('style');

    this._imgUrl = this.getAttribute('img') || '';
    this._description = this.getAttribute('description') || '';
  }

  connectedCallback() {
    this.render();
  }

  updateStyle() {
    this._style.textContent = `
      .wrapper {
        position: relative;
        display: inline-block;
      }

      .info {
        font-size: 0.8rem;
        width: 200px;
        display: inline-block;
        border: 1px solid black;
        padding: 10px;
        background: white;
        border-radius: 10px;
        opacity: 0;
        transition: 0.6s all;
        position: absolute;
        bottom: 20px;
        left: 10px;
        z-index: 3;
      }

      img {
        width: 1.2rem;
        vertical-align: middle;
      }

      /* Hover mechanism untuk memunculkan popup */
      .icon:hover + .info, .icon:focus + .info {
        opacity: 1;
      }
    `;
  }

  render() {
    this.updateStyle();
    
    // Inject konten ke shadow root, BUKAN this.innerHTML
    this._shadowRoot.innerHTML = `
      ${this._style.outerHTML}

      <span class="wrapper">
        <span class="icon" tabindex="0">
          <img src="${this._imgUrl}" alt="Popup Icon" />
        </span>
        <span class="info">${this._description}</span>
      </span>
    `;
  }
}

customElements.define('popup-info', PopUpInfo);
