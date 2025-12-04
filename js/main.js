/*
 * FRACTAL BOOTCAMP - MAIN JAVASCRIPT
 * Core functionality for the website
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

  // ============ MOBILE MENU TOGGLE ============
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      navLinks.classList.toggle('active');

      // Prevent body scroll when menu is open
      document.body.style.overflow = this.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking on a link
    const navLinkElements = navLinks.querySelectorAll('.nav-link');
    navLinkElements.forEach(link => {
      link.addEventListener('click', function() {
        mobileMenuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ============ HEADER SCROLL EFFECT ============
  const header = document.getElementById('header');

  if (header) {
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
      const currentScroll = window.pageYOffset;

      // Add scrolled class when scrolled down
      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    });
  }

  // ============ ACCORDION FUNCTIONALITY ============
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');

    if (header) {
      header.addEventListener('click', function() {
        // Toggle current item
        const wasOpen = item.classList.contains('open');

        // Close all accordions (optional - comment out for multi-open)
        accordionItems.forEach(otherItem => {
          otherItem.classList.remove('open');
        });

        // Open clicked item if it wasn't open
        if (!wasOpen) {
          item.classList.add('open');
        }
      });
    }
  });

  // ============ SMOOTH SCROLL FOR ANCHOR LINKS ============
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      // Don't prevent default for empty anchors or just '#'
      if (href === '#' || href === '') {
        return;
      }

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const headerHeight = header ? header.offsetHeight : 0;
        const targetPosition = target.offsetTop - headerHeight - 20;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Close mobile menu if open
        if (mobileMenuToggle && mobileMenuToggle.classList.contains('active')) {
          mobileMenuToggle.classList.remove('active');
          navLinks.classList.remove('active');
          document.body.style.overflow = '';
        }
      }
    });
  });

  // ============ FADE IN ANIMATIONS ON SCROLL ============
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements for fade-in
  const fadeElements = document.querySelectorAll('.card, .case-study-card, .stat-number');
  fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // ============ FORM VALIDATION (for apply.html) ============
  const forms = document.querySelectorAll('form[data-validate]');

  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Basic validation
      const requiredFields = form.querySelectorAll('[required]');
      let isValid = true;

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = 'var(--color-error)';

          // Remove error styling on input
          field.addEventListener('input', function() {
            this.style.borderColor = '';
          }, { once: true });
        }
      });

      if (isValid) {
        // Submit form or show success message
        console.log('Form submitted successfully');
        form.submit();
      } else {
        alert('Please fill in all required fields.');
      }
    });
  });

  // ============ COPY TO CLIPBOARD FUNCTIONALITY ============
  const copyButtons = document.querySelectorAll('[data-copy]');

  copyButtons.forEach(button => {
    button.addEventListener('click', function() {
      const textToCopy = this.getAttribute('data-copy');

      navigator.clipboard.writeText(textToCopy).then(() => {
        // Show feedback
        const originalText = this.textContent;
        this.textContent = 'Copied!';
        this.style.color = 'var(--color-success)';

        setTimeout(() => {
          this.textContent = originalText;
          this.style.color = '';
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy:', err);
      });
    });
  });

  // ============ LAZY LOAD IMAGES ============
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        }
      });
    });

    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // ============ EXTERNAL LINKS OPEN IN NEW TAB ============
  const externalLinks = document.querySelectorAll('a[href^="http"]:not([target])');
  externalLinks.forEach(link => {
    if (!link.href.includes(window.location.hostname)) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // ============ UTILITY: DEBOUNCE FUNCTION ============
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // ============ CONSOLE MESSAGE ============
  console.log('%c👋 Welcome to Fractal Bootcamp!', 'font-size: 20px; font-weight: bold; color: #ffba7d;');
  console.log('%cLike what you see? Join us: https://fractalbootcamp.com/apply', 'font-size: 14px; color: #e1e1e1;');

});
