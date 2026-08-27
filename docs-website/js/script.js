document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.querySelector('.sidebar');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }

  // --- 2. Smooth Scrolling untuk navigasi TOC ---
  document.querySelectorAll('#toc a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        if (window.innerWidth <= 768) {
          sidebar.classList.remove('active');
        }

        window.scrollTo({
          top: targetElement.offsetTop - 20,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- 3. Scroll Spy: Highlight TOC ---
  const articles = document.querySelectorAll('article.journal-card');
  const navLinks = document.querySelectorAll('#toc a');

  window.addEventListener('scroll', () => {
    let current = '';
    
    articles.forEach(article => {
      const articleTop = article.offsetTop;
      if (scrollY >= (articleTop - 150)) {
        current = '#' + article.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === current) {
        link.classList.add('active');
      }
    });
  });

  // --- 4. Tab Navigation Logic ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  
  tabButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Dapatkan kontainer artikel terdekat
      const article = e.target.closest('article.journal-card');
      if (!article) return;

      // Ambil target tab panel
      const targetId = e.target.getAttribute('data-target');
      const targetPanel = article.querySelector(`#${targetId}`);

      if (targetPanel) {
        // Hapus kelas active dari semua button di artikel ini
        const articleBtns = article.querySelectorAll('.tab-btn');
        articleBtns.forEach(b => b.classList.remove('active'));

        // Hapus kelas active dari semua panel di artikel ini
        const articlePanels = article.querySelectorAll('.tab-panel');
        articlePanels.forEach(p => p.classList.remove('active'));

        // Aktifkan button yang diklik
        e.target.classList.add('active');
        
        // Aktifkan panel target
        targetPanel.classList.add('active');
      }
    });
  });

});
