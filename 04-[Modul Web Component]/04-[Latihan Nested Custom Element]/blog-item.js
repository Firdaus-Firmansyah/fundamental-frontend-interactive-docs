class BlogItem extends HTMLElement {
  constructor() {
    super();
    this._blog = {
      id: 0,
      title: '',
      body: ''
    };
  }

  setBlog(value) {
    this._blog = value;
    this.render();
  }

  render() {
    this.innerHTML = `
      <div class="blog-item" style="background: white; padding: 15px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h5 class="blog__title" style="margin-top: 0;">
          <a href="#" style="text-decoration: none; color: #0056b3;">${this._blog.title}</a>
        </h5>
        <div class="blog__description">
          <p style="color: #666; font-size: 14px;">${this._blog.body}</p>
        </div>
      </div>
    `;
  }
}

customElements.define('blog-item', BlogItem);
