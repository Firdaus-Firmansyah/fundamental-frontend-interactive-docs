import { animate, spring, hover, press } from "https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm";

document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. Anime.js: Initial Load Sequence ---
  const glitchText = document.querySelector('.glitch-text');
  if (glitchText) {
    // Memecah teks menjadi span (hanya text node) agar <br> tetap aman
    let newHtml = "";
    glitchText.childNodes.forEach(node => {
      if (node.nodeType === 3) { 
        const text = node.nodeValue;
        for (let char of text) {
          if (char === ' ') {
            newHtml += ' ';
          } else {
            newHtml += `<span class='letter' style='display:inline-block'>${char}</span>`;
          }
        }
      } else if (node.nodeType === 1) {
        newHtml += node.outerHTML;
      }
    });
    glitchText.innerHTML = newHtml;
    
    // Anime.js Timeline untuk animasi masuk (Brutal & Staggered)
    const tl = anime.timeline({
      easing: 'easeOutExpo',
      duration: 750
    });
    
    tl.add({
      targets: '.sidebar',
      translateX: ['-100%', '0%'],
      easing: 'spring(1, 80, 10, 0)'
    })
    .add({
      targets: '.hero-desc',
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 600
    }, '-=400')
    .add({
      targets: '.glitch-text .letter',
      opacity: [0, 1],
      translateY: [50, 0],
      rotateZ: [-15, 0],
      easing: 'spring(1, 80, 10, 0)',
      delay: anime.stagger(15) // delay beruntun
    }, '-=600');
  }

  // --- 2. GSAP + ScrollTrigger: Reveal Scroll ---
  gsap.registerPlugin(ScrollTrigger);

  const articles = document.querySelectorAll('article.journal-card');
  articles.forEach((article) => {
    // Efek Pop-up yang Brutal
    gsap.fromTo(article, 
      { y: 80, opacity: 0, scale: 0.95, rotation: -2 }, 
      {
        y: 0,
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.4,
        ease: 'back.out(2)', // Pantulan keras khas Neo-Brutalism
        scrollTrigger: {
          trigger: article,
          start: 'top 85%',
          toggleActions: 'play none none none' 
        }
      }
    );
  });
  
  // Menggantikan logika manual Scroll Spy menggunakan GSAP ScrollTrigger
  const navLinks = document.querySelectorAll('#toc a');
  articles.forEach(article => {
    ScrollTrigger.create({
      trigger: article,
      start: 'top center',
      end: 'bottom center',
      onToggle: (self) => {
        if (self.isActive) {
          navLinks.forEach(link => link.classList.remove('active'));
          const activeLink = document.querySelector(`#toc a[href="#${article.id}"]`);
          if (activeLink) activeLink.classList.add('active');
        }
      }
    });
  });

  // --- 3. Motion.dev: Micro-interactions & Tabs ---
  
  // Hover & Press effects (Efek pegas pada elemen interaktif)
  const interactiveElements = document.querySelectorAll('#toc a, .tab-btn, #menuToggle');
  interactiveElements.forEach(el => {
    hover(el, () => {
      animate(el, { scale: 1.03 }, { easing: spring({ stiffness: 300, damping: 10 }) });
      return () => animate(el, { scale: 1 }, { easing: spring({ stiffness: 300, damping: 20 }) });
    });
    
    press(el, () => {
      animate(el, { scale: 0.95 }, { easing: spring({ stiffness: 400, damping: 15 }) });
      return () => animate(el, { scale: 1.03 }, { easing: spring({ stiffness: 300, damping: 10 }) });
    });
  });

  // Transisi Panel Tab Menggunakan Motion.dev
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const article = e.target.closest('article.journal-card');
      if (!article) return;

      const targetId = e.target.getAttribute('data-target');
      const targetPanel = article.querySelector(`#${targetId}`);

      if (targetPanel && !targetPanel.classList.contains('active')) {
        // Hapus kelas aktif dari tombol dan panel lain
        article.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        article.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

        // Aktifkan tab baru
        e.target.classList.add('active');
        targetPanel.classList.add('active');
        
        // Animasi pop-up pada panel menggunakan fungsi animate dari Motion
        animate(
          targetPanel,
          { y: [30, 0], opacity: [0, 1] },
          { easing: spring({ stiffness: 250, damping: 20 }) }
        );
      }
    });
  });

  // --- 4. Fungsi Umum ---
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.querySelector('.sidebar');
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }

  // Smooth Scrolling untuk navigasi TOC (masih dipertahankan karena behavior native)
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

});
