class ClubItem extends HTMLElement {
  _shadowRoot = null;
  _style = null;
  _club = {
    idTeam: null,
    strTeam: null,
    strDescriptionEN: null,
    strTeamBadge: null,
  };

  constructor() {
    super();

    this._shadowRoot = this.attachShadow({ mode: 'open' });
    this._style = document.createElement('style');
  }

  _emptyContent() {
    this._shadowRoot.innerHTML = '';
  }

  set club(value) {
    this._club = value;
    // Render ulang ketika data club di-set
    this.render();
  }

  get club() {
    return this._club;
  }

  _updateStyle() {
    this._style.textContent = `
      :host {
        display: block;
        border-radius: 8px;
        box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
        overflow: hidden;
        background-color: white;
      }

      .fan-art-club {
        width: 100%;
        max-height: 300px;
        object-fit: contain;
        object-position: center;
        padding: 20px;
        box-sizing: border-box;
      }

      .club-info {
        padding: 24px;
      }

      .club-info > h2 {
        font-weight: lighter;
      }

      .club-info > p {
        margin-top: 10px;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 10; /* number of lines to show */
      }
    `;
  }

  render() {
    this._emptyContent();
    this._updateStyle();

    this._shadowRoot.appendChild(this._style);
    this._shadowRoot.innerHTML += `
      <div class="card">
        <img 
          class="fan-art-club"
          src="${this._club.strTeamBadge}" 
          alt="Fan Art: ${this._club.strTeam}"
        >
        <div class="club-info">
          <div class="club-info__title">
            <h2>${this._club.strTeam}</h2>
          </div>
          <div class="club-info__description">
            <p>${this._club.strDescriptionEN}</p>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('club-item', ClubItem);
