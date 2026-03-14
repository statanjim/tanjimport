// Modern Portfolio JavaScript

// Sample Data for Tanjim
const data = {
  hero: {
    title: "Hi, I'm Tanjim",
    subtitle: "Full-Stack Developer & UI/UX Designer creating modern web experiences.",
    cta: "View My Work"
  },
  about: "I'm a passionate full-stack developer with 3+ years of experience building scalable web applications. I specialize in React, Node.js, and modern UI/UX design. When not coding, I love exploring new technologies and contributing to open source.",
  skills: [
    { name: 'HTML/CSS', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 85 },
    { name: 'Node.js', level: 80 },
    { name: 'Python', level: 75 },
    { name: 'MongoDB', level: 70 }
  ],
  projects: [
    {
      title: 'E-Commerce Platform',
      desc: 'Full-stack e-commerce site with payment integration and admin dashboard.',
      live: 'https://example.com/ecommerce',
      github: 'https://github.com/tanjim/ecommerce'
    },
    {
      title: 'Task Management App',
      desc: 'Real-time collaborative task manager built with React and Socket.io.',
      live: 'https://example.com/taskapp',
      github: 'https://github.com/tanjim/taskapp'
    },
    {
      title: 'Weather Dashboard',
      desc: 'Responsive weather app with API integration and beautiful UI.',
      live: 'https://example.com/weather',
      github: 'https://github.com/tanjim/weather'
    },
    {
      title: 'Portfolio Website',
      desc: 'This very portfolio showcasing modern web development skills.',
      live: '#',
      github: 'https://github.com/tanjim/portfolio'
    }
  ],
  services: [
    { title: 'Web Development', desc: 'Custom websites and web apps' },
    { title: 'UI/UX Design', desc: 'Modern, user-friendly interfaces' },
    { title: 'Mobile Apps', desc: 'React Native mobile development' },
    { title: 'API Development', desc: 'REST/GraphQL backend services' }
  ],
  contact: {
    phone: '017********',
    email: 'tanjim@example.com'
  }
};

// DOM Elements
const heroTitle = document.getElementById('hero-title');
const heroSubtitle = document.getElementById('hero-subtitle');
const heroCta = document.getElementById('hero-cta');
const aboutText = document.getElementById('about-text');
const skillsList = document.getElementById('skills-list');
const projectsList = document.getElementById('projects-list');
const servicesList = document.getElementById('services-list');
const contactInfo = document.getElementById('contact-info');
const contactForm = document.getElementById('contact-form');
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const themeToggle = document.querySelector('.theme-toggle');

// Initialize
document.addEventListener('DOMContentLoaded', init);

function init() {
  populateContent();
  setupEventListeners();
  loadTheme();
  observeAnimations();
}

function populateContent() {
  // Hero
  heroTitle.textContent = data.hero.title;
  heroSubtitle.textContent = data.hero.subtitle;
  heroCta.textContent = data.hero.cta;
  heroCta.href = '#projects';

  // About
  aboutText.textContent = data.about;

  // Skills
  skillsList.innerHTML = data.skills.map(skill => `
    <div class="skill-card">
      <h3>${skill.name}</h3>
      <div class="skill-bar">
        <div class="skill-progress" data-width="${skill.level}"></div>
      </div>
    </div>
  `).join('');

  // Projects
  projectsList.innerHTML = data.projects.map(project => `
    <div class="project-card">
      <h3>${project.title}</h3>
      <p>${project.desc}</p>
      <div style="margin-top: 1rem; display: flex; gap: 1rem; flex-wrap: wrap;">
        ${project.live !== '#' ? `<a href="${project.live}" class="cta" style="padding: 0.7rem 1.5rem; font-size: 0.9rem;" target="_blank">Live Demo</a>` : ''}
        <a href="${project.github}" style="padding: 0.7rem 1.5rem; border: 2px solid var(--accent); border-radius: 50px; color: var(--accent); text-decoration: none; font-weight: 500; transition: all 0.3s ease;" target="_blank">GitHub</a>
      </div>
    </div>
  `).join('');

  // Services
  servicesList.innerHTML = data.services.map(service => `
    <div class="service-card">
      <h3>${service.title}</h3>
      <p>${service.desc}</p>
    </div>
  `).join('');

  // Contact
  contactInfo.innerHTML = `
    <p>📞 <strong>${data.contact.phone}</strong></p>
    <p>📧 <strong>${data.contact.email}</strong></p>
  `;
}

function setupEventListeners() {
  // Navbar hamburger
  hamburger.addEventListener('click', toggleMobileMenu);

  // Theme toggle (add if element exists)
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Contact form
  contactForm.addEventListener('submit', handleContactForm);

  // Navbar scroll effect
  window.addEventListener('scroll', handleScroll);
}

function toggleMobileMenu() {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
}

function toggleTheme() {
  const body = document.body;
  const currentTheme = body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  body.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
}

function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.setAttribute('data-theme', savedTheme);
}

function handleContactForm(e) {
  e.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get('name') || contactForm.querySelector('input[type="text"]').value;
  const email = formData.get('email') || contactForm.querySelector('input[type="email"]').value;
  const message = formData.get('message') || contactForm.querySelector('textarea').value;

  if (name && email && message) {
    console.log('Contact Form Submitted:', { name, email, message });
    alert('Thank you! Your message has been sent. (Check console for details)');
    contactForm.reset();
  } else {
    alert('Please fill all fields.');
  }
}

function handleScroll() {
  // Navbar background on scroll
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(255,255,255,0.95)';
    navbar.style.backdropFilter = 'blur(10px)';
  } else {
    navbar.style.background = 'var(--bg-primary)';
    navbar.style.backdropFilter = 'none';
  }

  // Active nav link
  const sections = document.querySelectorAll('.section');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  document.querySelectorAll('.nav-menu a[href^="#"]').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === `#${current}`) {
      a.classList.add('active');
    }
  });
}

function observeAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate', 'visible');
        
        // Animate skill bars
        const skillBars = entry.target.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
          setTimeout(() => {
            bar.style.width = bar.dataset.width + '%';
          }, 500);
        });
      }
    });
  });

  document.querySelectorAll('.skill-card, .project-card, .service-card').forEach(el => {
    observer.observe(el);
  });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
  });
});
