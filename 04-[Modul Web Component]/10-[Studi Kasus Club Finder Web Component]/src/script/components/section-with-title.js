class SectionWithTitle extends HTMLElement {
  _shadowRoot = null;
  _style = null;
  _title = '';

  static get observedAttributes() {
    return ['title'];
  }

  constructor() {
    super();

    this._shadowRoot = this.attachShadow({ mode: 'open' });
    this._style = document.createElement('style');
    this._title = this.getAttribute('title') || '';
  }

  connectedCallback() {
    this.render();
  }

  _updateStyle() {
    this._style.textContent = `
      :host {
        display: block;
      }
      .club {
        margin-bottom: 2rem;
      }
      .title-section {
        margin-bottom: 1rem;
      }
      .title-section h2 {
        margin: 0;
        font-size: 1.5em;
        font-weight: bold;
      }
    `;
  }

  _emptyContent() {
    this._shadowRoot.innerHTML = '';
  }

  render() {
    this._emptyContent();
    this._updateStyle();

    this._shadowRoot.appendChild(this._style);
    this._shadowRoot.innerHTML += `
      <section class="club">
        <div class="title-section">
          <h2>${this._title}</h2>
        </div>
        <slot></slot>
      </section>
    `;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'title') {
      this._title = newValue;
      this.render();
    }
  }
}

customElements.define('section-with-title', SectionWithTitle);
