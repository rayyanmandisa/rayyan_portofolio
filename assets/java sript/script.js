// AOS Init dengan lebih banyak options
AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-in-out',
    mirror: false
  });
  
  // Typewriter Effect yang lebih advanced
  const texts = ["Web Developer", "UI/UX Designer", "RPL Student", "Tech Enthusiast"];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  const typingText = document.querySelector(".typing-text");
  
  function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      // Menghapus text
      typingText.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Lebih cepat saat menghapus
    } else {
      // Mengetik text
      typingText.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Speed normal
    }
    
    // Logic untuk transition antar text
    if (!isDeleting && charIndex === currentText.length) {
      isDeleting = true;
      typingSpeed = 1000; // Jeda setelah selesai mengetik
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typingSpeed = 500; // Jeda sebelum mulai mengetik lagi
    }
    
    setTimeout(type, typingSpeed);
  }
  
  // Jalankan typing effect
  setTimeout(type, 1000);
  
  // Smooth scrolling untuk navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Close mobile menu jika terbuka
        document.querySelector('.nav-links').classList.remove('active');
      }
    });
  });
  
  // Navbar scroll effect
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Active section highlight
    highlightActiveSection();
  });
  
  // Highlight section yang aktif di navbar
  function highlightActiveSection() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      if (window.scrollY >= sectionTop - 200) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }
  
  // Mobile menu toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      this.classList.toggle('active');
    });
  }
  
  // Click outside untuk close mobile menu
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.nav-container') && navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
    }
  });
  
  // Animation untuk elements ketika scroll
  function animateOnScroll() {
    const elements = document.querySelectorAll('.skill-card, .cert-card, .about-content > div');
    
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      
      if (elementPosition < screenPosition) {
        element.style.opacity = 1;
        element.style.transform = 'translateY(0)';
      }
    });
  }
  
  // Set initial styles untuk animation
  document.querySelectorAll('.skill-card, .cert-card, .about-content > div').forEach(element => {
    element.style.opacity = 0;
    element.style.transform = 'translateY(50px)';
    element.style.transition = 'all 0.6s ease-out';
  });
  
  // Jalankan animasi on scroll
  window.addEventListener('scroll', animateOnScroll);
  // Jalankan sekali saat load
  window.addEventListener('load', animateOnScroll);
  
  // Hover effect untuk social media icons
  const socialLinks = document.querySelectorAll('.social-links a');
  socialLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px) scale(1.1)';
    });
    
    link.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
  
  // Particle effect untuk background hero
  function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const numberOfParticles = 20;
    
    for (let i = 0; i < numberOfParticles; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      
      // Random properties
      const size = Math.random() * 15 + 5;
      const posX = Math.random() * 100;
      const duration = Math.random() * 15 + 10;
      const delay = Math.random() * 5;
      const colors = ['#6c5ce7', '#00cec9', '#a29bfe', '#74b9ff'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${posX}%`;
      particle.style.background = randomColor;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.opacity = Math.random() * 0.6 + 0.2;
      
      particlesContainer.appendChild(particle);
    }
  }
  
  // Jalankan particle effect
  createParticles();
  
  // Form submission handling
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Simulasi pengiriman form
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        alert('Pesan terkirim! Terima kasih telah menghubungi saya.');
        this.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }
  
  // Download CV button effect
  const downloadBtn = document.querySelector('.cta-button');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function() {
      this.textContent = 'Downloading...';
      
      setTimeout(() => {
        alert('CV berhasil didownload!');
        this.textContent = 'Download CV';
        
        // Simulasi download (bisa diganti dengan link actual)
        const link = document.createElement('a');
        link.href = '#';
        link.download = 'Rayyan_CV.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 1000);
    });
  }
  
  // Initialize everything ketika page loaded
  document.addEventListener('DOMContentLoaded', function() {
    // Jalankan fungsi-fungsi yang perlu diinitialize
    highlightActiveSection();
    animateOnScroll();
    
    console.log('Portfolio website loaded successfully! 🚀');
  });