import './blog-item.js';

class BlogList extends HTMLElement {
  constructor() {
    super();
    this._blogList = [];
    this._style = document.createElement('style');
  }

  setBlogList(value) {
    this._blogList = value;
    this.render();
  }

  updateStyle() {
    this._style.textContent = `
      blog-list {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1.5rem;
      }
    `;
  }

  render() {
    this.updateStyle();
    
    // Render menggunakan pendekatan Terprogram (Programmatic Approach)
    const blogItemElements = this._blogList.map((item) => {
      const blog = document.createElement('blog-item');
      blog.setBlog(item);
      return blog;
    });

    this.innerHTML = '';
    this.append(this._style, ...blogItemElements);
  }
}

customElements.define('blog-list', BlogList);
