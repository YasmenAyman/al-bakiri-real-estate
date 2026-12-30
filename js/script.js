document.addEventListener('DOMContentLoaded', function() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.getElementById('navbarNav');
    const navbarOverlay = document.querySelector('.navbar-overlay');

    navbarToggler.addEventListener('click', function() {
        if (navbarCollapse.classList.contains('show')) {
            // If closing, hide overlay
            navbarOverlay.style.display = 'none';
        } else {
            // If opening, show overlay
            navbarOverlay.style.display = 'block';
        }
    });

    // Hide overlay when clicking outside the menu (on the overlay)
    navbarOverlay.addEventListener('click', function() {
        navbarCollapse.classList.remove('show');
        navbarOverlay.style.display = 'none';
    });

    // Hide overlay when a nav link is clicked (optional, but good for UX)
    navbarCollapse.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navbarCollapse.classList.remove('show');
            navbarOverlay.style.display = 'none';
        });
    });
});


$(".blog_slider").owlCarousel({
    rtl: true,  // Arabic support
    loop: true,
    margin: 20,
    nav: true,
    dots: false,
    // center: true, // Center the active item
    autoplay: true,
    autoplayTimeout: 3000,
    responsive: {
      0: { items: 1 },      // Small screens
      640: { items: 2 },      // Small screens
      768: { items: 2.3 },    // Tablets
      1100: { items: 3.3 }    // Desktop
    }
});

$(".banner_slider").owlCarousel({
    rtl: true,  // Arabic support
    loop: true,
    margin: 0,
    nav: false,
    dots: true,
    center: true, // Center the active item
    autoplay: true,
    autoplayTimeout: 3000,
    responsive: {
      0: { items: 1 },      // Small screens
      600: { items: 1 },    // Tablets
      1000: { items: 1 }    // Desktop
    }
});

$(".single_slider").owlCarousel({
        rtl: true,  // Arabic support
        loop: true,
        margin: 0,
        nav: true,
        dots: false,
        center: true, // Center the active item
        autoplay: true,
        autoplayTimeout: 3000,
        responsive: {
          0: { items: 1 },      // Small screens
          600: { items: 1 },    // Tablets
          1000: { items: 1 }    // Desktop
        }
});
     
$(".Phases_slider").owlCarousel({
  rtl: true,  // Arabic support
  loop: true,
  margin: 20,
  nav: true,
  dots: false,
  // center: true, // Center the active item
  autoplay: true,
  autoplayTimeout: 3000,
  responsive: {
    0: { items: 1 },      // Small screens
    600: { items: 2 },    // Tablets
    1000: { items: 3 }    // Desktop
  }
});

$(".team_slider").owlCarousel({
  rtl: true,  // Arabic support
  loop: true,
  margin: 30,
  nav: false,
  dots: false,
  // center: true, // Center the active item
  autoplay: true,
  autoplayTimeout: 3000,
  responsive: {
    0: { items: 1 },      // Small screens
    600: { items: 1 },    // Tablets
    1000: { items: 3 }    // Desktop
  }
});

$(".compound_slider").owlCarousel({
  rtl: true,  // Arabic support
  loop: true,
  margin: 30,
  nav: true,
  dots: false,
  // center: true, // Center the active item
  autoplay: false,
  autoplayTimeout: 3000,
  responsive: {
    0: { items: 1 },      // Small screens
    600: { items: 1 },    // Tablets
    1000: { items: 2.7 }    // Desktop
  }
});

$(".property_slider").owlCarousel({
  rtl: true,  // Arabic support
  loop: true,
  margin: 30,
  nav: true,
  dots: false,
  // center: true, // Center the active item
  autoplay: true,
  autoplayTimeout: 3000,
  responsive: {
    0: { items: 1 },      // Small screens
    600: { items: 1.5 },    // Tablets
    1000: { items: 1.7 }    // Desktop
  }
});

// JavaScript for "Show less" functionality
document.getElementById('toggleAbout').addEventListener('click', function() {
    const additionalTexts = document.querySelectorAll('.additional-text');
    const button = this;

    additionalTexts.forEach(text => {
        if (text.style.display === 'none') {
            text.style.display = 'block';
            button.textContent = 'Show less';
        } else {
            text.style.display = 'none';
            button.textContent = 'Show more';
        }
    });
});

// listing

