// Global Application Logic

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Sidebar Toggle
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  
  if (menuToggle && sidebar) {
    // Create overlay for mobile
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);

    menuToggle.addEventListener('click', () => {
      // For Desktop: toggle collapse class
      if (window.innerWidth > 768) {
        sidebar.classList.toggle('collapsed');
      } else {
        // For Mobile: toggle active class
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
      }
    });

    overlay.addEventListener('click', () => {
      sidebar.classList.remove('active');
      overlay.classList.remove('active');
    });
  }
  
  // Set active state on sidebar based on current URL
  const navItems = document.querySelectorAll('.nav-item');
  const currentPath = window.location.pathname.split('/').pop();
  
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'dashboard.html')) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
});
