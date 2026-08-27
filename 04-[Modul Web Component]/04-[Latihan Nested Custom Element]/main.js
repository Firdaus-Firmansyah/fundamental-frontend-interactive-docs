import './blog-list.js';

const dummyData = [
  { id: 1, title: 'Cara Memulai Belajar Pemrograman', body: 'Panduan untuk pemula yang ingin memulai belajar pemrograman.' },
  { id: 2, title: 'Tips Efektif dalam Pengembangan Web', body: 'Tips dan trik untuk menjadi pengembang web yang lebih baik.' },
  { id: 3, title: 'Mengenal Konsep Web Component', body: 'Pengenalan singkat tentang Web Component dan komponen-komponennya.' },
  { id: 4, title: 'Belajar Fundamental JavaScript', body: 'Mempelajari konsep ES6, Asynchronous, dan manipulasi DOM.' }
];

const blogListElement = document.querySelector('blog-list');
blogListElement.setBlogList(dummyData);
