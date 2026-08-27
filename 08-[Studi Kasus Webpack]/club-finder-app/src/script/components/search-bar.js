class SearchBar extends HTMLElement {
  _shadowRoot = null;
  _style = null;

  _submitEvent = 'submit';
  _searchEvent = 'search';

  constructor() {
    super();

    this._shadowRoot = this.attachShadow({ mode: 'open' });
    this._style = document.createElement('style');

    this.render();
  }

  _emptyContent() {
    this._shadowRoot.innerHTML = '';
  }

  connectedCallback() {
    this._shadowRoot
      .querySelector('form')
      .addEventListener('submit', (event) => this._onFormSubmit(event, this));
    this.addEventListener(this._submitEvent, this._onSearchBarSubmit);
  }

  disconnectedCallback() {
    this._shadowRoot
      .querySelector('form')
      .removeEventListener('submit', (event) => this._onFormSubmit(event, this));
    this.removeEventListener(this._submitEvent, this._onSearchBarSubmit);
  }

  _onFormSubmit(event, searchBarInstance) {
    searchBarInstance.dispatchEvent(new CustomEvent('submit'));

    event.preventDefault();
  }

  _onSearchBarSubmit() {
    const query = this._shadowRoot.querySelector('input#name').value;

    if (!query) return;

    this.dispatchEvent(
      new CustomEvent(this._searchEvent, {
        detail: { query },
        bubbles: true,
      }),
    );
  }

  _updateStyle() {
    this._style.textContent = `
      :host {
        display: inline;
      }
      
      .floating-form {
        background-color: white;
        padding: 16px;
        border-radius: 5px;
        position: sticky;
        top: 10px;
        box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
      }

      .search-form {
        display: flex;
        gap: 16px;
      }

      .search-form .form-group {
        flex-grow: 1;
        position: relative;
      }

      .search-form .form-group input {
        display: block;
        width: 100%;
        height: 60px;
        padding: 14px 10px 0 10px;
        border: none;
        border-bottom: 1px solid #ccc;
        border-radius: 4px 4px 0 0;
        
        font-size: 1rem;
        background-color: #f7f7f7;
        box-sizing: border-box;
      }

      .search-form .form-group input:focus-visible {
        outline: none;
        background-color: #f0f0f0;
      }

      .search-form .form-group label {
        position: absolute;
        top: 0;
        left: 0;
        padding: 16px 10px;
        
        font-size: 0.8rem;
        text-transform: uppercase;
        color: #0056b3;
        font-weight: bold;
        transition: all 0.2s ease-in-out;
        pointer-events: none;
      }

      .search-form button {
        border: 0;
        padding: 16px;
        background-color: #0056b3;
        color: white;
        cursor: pointer;
        font-weight: bold;
        text-transform: uppercase;
        border-radius: 4px;
        transition: background-color 0.2s;
      }

      .search-form button:hover {
        background-color: #004494;
      }
    `;
  }

  render() {
    this._emptyContent();
    this._updateStyle();

    this._shadowRoot.appendChild(this._style);
    this._shadowRoot.innerHTML += `
      <div class="floating-form">
        <form id="searchForm" class="search-form">
          <div class="form-group">
            <input id="name" name="name" type="search" placeholder="" required />
            <label for="name">Sport Club's Name</label>
          </div>
          <button>Search</button>
        </form>
      </div>
    `;
  }
}

customElements.define('search-bar', SearchBar);
