// Header Component
// Injects header HTML and handles mobile menu & scroll effects

(function() {
  // Get current page for active link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  const headerHTML = `
    <header class="header" id="header">
      <div class="container">
        <a href="index.html" class="logo">GPA<span>Calculator</span></a>
        
        <div class="nav-overlay" id="navOverlay"></div>
        
        <nav class="nav-menu" id="navMenu">
          <a href="index.html" class="nav-link ${currentPage === 'index.html' || currentPage === '' ? 'active' : ''}">หน้าแรก</a>
          <a href="gpa-calculator.html" class="nav-link ${currentPage === 'gpa-calculator.html' ? 'active' : ''}">คำนวณ GPA รวม</a>
          <a href="subject-grade.html" class="nav-link ${currentPage === 'subject-grade.html' ? 'active' : ''}">คำนวณเกรดรายวิชา</a>
        </nav>
        
        <div class="menu-toggle" id="menuToggle">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  `;

  // Insert header at the beginning of body
  document.body.insertAdjacentHTML('afterbegin', headerHTML);

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navOverlay = document.getElementById('navOverlay');

  function toggleMenu() {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    navOverlay.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', toggleMenu);

  // Close menu on link click (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // Header scroll effect
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });
})();
