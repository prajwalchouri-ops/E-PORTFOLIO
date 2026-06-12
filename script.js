/**
 * E-Portfolio Controller
 * Prajwal Chouri | Full-Stack Developer
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================
  // THEME SWITCHER (Light/Dark Mode)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  
  // Retrieve saved theme or check system preference
  const getInitialTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  };

  const currentTheme = getInitialTheme();
  setTheme(currentTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  // ==========================================
  // MOBILE NAVIGATION MENU
  // ==========================================
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const menuIcon = document.getElementById('menu-icon');

  const toggleMobileMenu = () => {
    navMenu.classList.toggle('active');
    
    // Toggle between hamburger and close icons
    const isActive = navMenu.classList.contains('active');
    menuIcon.setAttribute('data-lucide', isActive ? 'x' : 'menu');
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };

  mobileToggle.addEventListener('click', toggleMobileMenu);

  // Close mobile menu when a nav link is clicked
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMobileMenu();
      }
    });
  });

  // ==========================================
  // STICKY HEADER ON SCROLL
  // ==========================================
  const header = document.getElementById('header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger on load

  // ==========================================
  // TYPEWRITER EFFECT (Hero Subtitle)
  // ==========================================
  const typedTextEl = document.getElementById('typed-text');
  const words = ['Full-Stack Developer.', 'Software Engineer.', 'Problem Solver.', 'Creative Builder.'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  const type = () => {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typedTextEl.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Delete faster
    } else {
      typedTextEl.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Normal typing speed
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at the end of word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Brief pause before typing next word
    }

    setTimeout(type, typingSpeed);
  };

  if (typedTextEl) {
    type();
  }

  // ==========================================
  // PORTFOLIO FILTERING
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button styling
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          // Trigger slight animation delay for grid refresh
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.9)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300); // matches transition durations
        }
      });
    });
  });

  // ==========================================
  // INTERSECTION OBSERVER (Scroll Animations)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal');
  const skillBarFills = document.querySelectorAll('.skill-bar-fill');
  const skillPercentages = document.querySelectorAll('.skill-percentage');

  // General reveal animation observer
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Skill loading animation observer
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Animate skill bar fills
        skillBarFills.forEach(bar => {
          const width = bar.getAttribute('data-width');
          bar.style.width = width;
        });

        // Count up percentage numbers
        skillPercentages.forEach(percentage => {
          const target = parseInt(percentage.getAttribute('data-target'), 10);
          let count = 0;
          const duration = 1500; // milliseconds
          const step = target / (duration / 16); // ~60fps
          
          const counter = setInterval(() => {
            count += step;
            if (count >= target) {
              percentage.textContent = `${target}%`;
              clearInterval(counter);
            } else {
              percentage.textContent = `${Math.floor(count)}%`;
            }
          }, 16);
        });

        // Trigger only once
        skillObserver.disconnect();
      }
    });
  }, {
    threshold: 0.2
  });

  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    skillObserver.observe(skillsSection);
  }

  // ==========================================
  // ACTIVE NAVIGATION LINK SYNC ON SCROLL
  // ==========================================
  const sections = document.querySelectorAll('section');
  
  const scrollActiveLinkSync = () => {
    let scrollPosition = window.scrollY + 200; // Offset for sticky navbar

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', scrollActiveLinkSync);
  scrollActiveLinkSync(); // Trigger on load

  // ==========================================
  // CONTACT FORM VALIDATION & SUBMISSION
  // ==========================================
  const contactForm = document.getElementById('portfolio-contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');
      
      // Clean previous status
      formFeedback.className = 'form-status';
      formFeedback.textContent = '';
      formFeedback.style.display = 'none';

      // Simple validation check
      if (!nameInput.value.trim() || !emailInput.value.trim() || !subjectInput.value.trim() || !messageInput.value.trim()) {
        formFeedback.classList.add('error');
        formFeedback.textContent = 'Please fill out all form inputs.';
        return;
      }

      if (!validateEmail(emailInput.value.trim())) {
        formFeedback.classList.add('error');
        formFeedback.textContent = 'Please enter a valid email address.';
        return;
      }

      // Show loader / disabling submit button
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending Message... <i data-lucide="loader" class="animate-spin"></i>';
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }

      // Simulate API submit latency
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }

        formFeedback.classList.add('success');
        formFeedback.textContent = `Thank you, ${nameInput.value}! Your message has been sent successfully.`;
        
        // Reset form inputs
        contactForm.reset();
      }, 1500);
    });
  }

  const validateEmail = (email) => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  };
});
