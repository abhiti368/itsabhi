// CodeHustler Portfolio JavaScript

// Application Data
const appData = {
  projects: [
    {
      title: "AI Content Generator",
      tech: ["React", "OpenAI API", "Node.js"],
      description: "Automated content generation tool using advanced AI to create high-quality articles, social media posts, and marketing copy. Features custom prompts, tone adjustment, and multi-language support.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
      category: "ai",
      liveUrl: "https://ai-content-generator.demo",
      codeUrl: "https://github.com/codehustler/ai-content-generator"
    },
    {
      title: "Social Media Automation",
      tech: ["Python", "APIs", "Automation"],
      description: "Complete social media management and posting automation system. Schedules posts across multiple platforms, analyzes engagement, and optimizes posting times using data-driven insights.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop",
      category: "automation",
      liveUrl: "https://social-automation.demo",
      codeUrl: "https://github.com/codehustler/social-automation"
    },
    {
      title: "Portfolio Builder",
      tech: ["Next.js", "Three.js", "Tailwind"],
      description: "Dynamic portfolio website builder with 3D elements and animations. Drag-and-drop interface, real-time preview, and SEO optimization. Perfect for creatives and developers.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
      category: "web",
      liveUrl: "https://portfolio-builder.demo",
      codeUrl: "https://github.com/codehustler/portfolio-builder"
    },
    {
      title: "Analytics Dashboard",
      tech: ["React", "D3.js", "REST APIs"],
      description: "YouTube analytics dashboard with real-time insights, growth tracking, and audience analysis. Features interactive charts, competitor analysis, and automated reporting.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      category: "web",
      liveUrl: "https://analytics-dashboard.demo",
      codeUrl: "https://github.com/codehustler/analytics-dashboard"
    },
    {
      title: "E-commerce Platform",
      tech: ["MERN Stack", "Stripe", "AWS"],
      description: "Full-stack e-commerce solution with payment processing, inventory management, and admin dashboard. Built for scalability with microservices architecture.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
      category: "web",
      liveUrl: "https://ecommerce-platform.demo",
      codeUrl: "https://github.com/codehustler/ecommerce-platform"
    },
    {
      title: "Fitness Mobile App",
      tech: ["React Native", "Firebase", "GraphQL"],
      description: "Cross-platform fitness tracking and workout app with personalized training plans, nutrition tracking, and social features. Used by 10k+ active users.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop",
      category: "web",
      liveUrl: "https://fitness-app.demo",
      codeUrl: "https://github.com/codehustler/fitness-app"
    }
  ],
  blogPosts: [
    {
      title: "Building Without Privilege: My Coding Journey",
      excerpt: "How I taught myself to code and built a tech career from scratch without any connections or advantages. The real story behind the hustle.",
      category: "hustle",
      date: "2024-12-01",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop"
    },
    {
      title: "5 AI Tools Every Content Creator Needs",
      excerpt: "Essential AI tools that will transform your content creation workflow and save hours of work. Plus real automation scripts you can use today.",
      category: "ai",
      date: "2024-11-28",
      image: "https://images.unsplash.com/photo-1677756119517-756a188d2d94?w=400&h=250&fit=crop"
    },
    {
      title: "From Zero to Full-Stack: Self-Taught Path",
      excerpt: "Complete roadmap for becoming a full-stack developer through self-directed learning. Resources, timeline, and common pitfalls to avoid.",
      category: "coding",
      date: "2024-11-25",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop"
    },
    {
      title: "Automating Social Media: Code That Works",
      excerpt: "Real automation scripts and tools I use to manage multiple social media accounts efficiently. Complete with GitHub repos and setup guides.",
      category: "automation",
      date: "2024-11-22",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop"
    },
    {
      title: "The Hustle Mindset in Tech",
      excerpt: "Why raw determination beats talent when building a tech career. Personal insights and strategies from someone who started with nothing.",
      category: "hustle",
      date: "2024-11-20",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=250&fit=crop"
    },
    {
      title: "Building My First SaaS Product",
      excerpt: "Behind-the-scenes look at creating, launching, and scaling my first software-as-a-service product. Revenue, challenges, and lessons learned.",
      category: "business",
      date: "2024-11-18",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
    },
    {
      title: "Why I Chose React Over Vue",
      excerpt: "Technical comparison and real-world reasons for choosing React as my primary frontend framework. Performance benchmarks and ecosystem analysis.",
      category: "coding",
      date: "2024-11-15",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop"
    },
    {
      title: "Monetizing Your Code Skills",
      excerpt: "Practical strategies for turning your programming skills into multiple income streams. From freelancing to products to passive income.",
      category: "business",
      date: "2024-11-12",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop"
    }
  ],
  testimonials: [
    {
      name: "Sarah Johnson",
      title: "Marketing Director",
      company: "TechFlow",
      quote: "CodeHustler delivered an amazing website that increased our conversions by 40%. True professional with incredible attention to detail!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b562?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Mike Chen",
      title: "Startup Founder",
      company: "InnovateLab",
      quote: "Best developer I've worked with. Fast, reliable, and understands business needs perfectly. Our app went from idea to launch in 6 weeks.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Lisa Rodriguez",
      title: "Content Manager",
      company: "MediaBoost",
      quote: "Incredible AI automation that saved us 20 hours per week. Complete game changer for our team's productivity and content quality.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face"
    }
  ]
};

// DOM Elements - Initialize after DOM is loaded
let loadingScreen, navbar, navMenu, mobileMenuBtn, themeToggle, typingText;
let portfolioGrid, blogGrid, testimonialCarousel, contactForm, projectModal;

// State
let currentTestimonial = 0;
let testimonialInterval;
let isAnimating = false;

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  // Initialize DOM elements
  loadingScreen = document.getElementById('loading-screen');
  navbar = document.getElementById('navbar');
  navMenu = document.getElementById('nav-menu');
  mobileMenuBtn = document.getElementById('mobile-menu-btn');
  themeToggle = document.getElementById('theme-toggle');
  typingText = document.getElementById('typing-text');
  portfolioGrid = document.getElementById('portfolio-grid');
  blogGrid = document.getElementById('blog-grid');
  testimonialCarousel = document.getElementById('testimonials-carousel');
  contactForm = document.getElementById('contact-form');
  projectModal = document.getElementById('project-modal');

  // Hide loading screen after delay
  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.classList.add('hidden');
    }
    initializeApp();
  }, 2000);
});

function initializeApp() {
  setupThemeToggle();
  setupMobileMenu();
  setupSmoothScrolling();
  setupTypingAnimation();
  setupScrollAnimations();
  setupPortfolio();
  setupBlog();
  setupTestimonials();
  setupContactForm();
  setupModal();
  setupStatsCounter();
  setupSkillsBars();
  updateActiveNav();
}

// Theme Toggle - Fixed implementation
function setupThemeToggle() {
  if (!themeToggle) return;
  
  const themeIcon = themeToggle.querySelector('.theme-icon');
  
  // Check for saved theme preference or default to dark
  const savedTheme = 'dark'; // Always start with dark mode as requested
  document.body.setAttribute('data-color-scheme', savedTheme);
  updateThemeIcon(savedTheme);
  
  themeToggle.addEventListener('click', (e) => {
    e.preventDefault();
    const currentTheme = document.body.getAttribute('data-color-scheme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.body.setAttribute('data-color-scheme', newTheme);
    updateThemeIcon(newTheme);
    
    // Add a visual feedback
    themeToggle.style.transform = 'scale(0.9)';
    setTimeout(() => {
      themeToggle.style.transform = 'scale(1)';
    }, 150);
  });
}

function updateThemeIcon(theme) {
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  if (themeIcon) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// Mobile Menu - Fixed implementation
function setupMobileMenu() {
  if (!mobileMenuBtn || !navMenu) return;
  
  mobileMenuBtn.addEventListener('click', (e) => {
    e.preventDefault();
    navMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
  });

  // Close menu when clicking on links
  navMenu.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-link')) {
      navMenu.classList.remove('active');
      mobileMenuBtn.classList.remove('active');
    }
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      navMenu.classList.remove('active');
      mobileMenuBtn.classList.remove('active');
    }
  });
}

// Smooth Scrolling - Fixed implementation
function setupSmoothScrolling() {
  // Handle all navigation links
  document.addEventListener('click', function(e) {
    // Check if clicked element is a navigation link
    if (e.target.matches('a[href^="#"]') || e.target.closest('a[href^="#"]')) {
      e.preventDefault();
      
      const link = e.target.matches('a[href^="#"]') ? e.target : e.target.closest('a[href^="#"]');
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const navHeight = navbar ? navbar.offsetHeight : 70;
        const targetPosition = targetElement.offsetTop - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        if (navMenu?.classList.contains('active')) {
          navMenu.classList.remove('active');
          mobileMenuBtn?.classList.remove('active');
        }
      }
    }
  });

  // Update navbar on scroll
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
      } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
      }
    }
    updateActiveNav();
  });
}

// Update Active Navigation - Fixed implementation
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos <= bottom) {
      navLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  });
}

// Typing Animation
function setupTypingAnimation() {
  if (!typingText) return;
  
  const text = 'CodeHustler';
  let index = 0;
  
  typingText.textContent = '';
  typingText.style.borderRight = '2px solid var(--ch-accent-primary)';
  
  function typeWriter() {
    if (index < text.length) {
      typingText.textContent += text.charAt(index);
      index++;
      setTimeout(typeWriter, 150);
    } else {
      setTimeout(() => {
        typingText.style.borderRight = 'none';
      }, 1000);
    }
  }
  
  setTimeout(typeWriter, 1000);
}

// Scroll Animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        entry.target.style.opacity = '1';
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const elementsToAnimate = document.querySelectorAll('.section-header, .about-text, .skills-section, .project-card, .blog-card, .contact-info, .contact-form');
  elementsToAnimate.forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// Portfolio Setup
function setupPortfolio() {
  if (!portfolioGrid) return;
  
  renderProjects(appData.projects);
  setupPortfolioFilters();
}

function renderProjects(projects) {
  if (!portfolioGrid) return;
  
  portfolioGrid.innerHTML = '';
  
  projects.forEach((project, index) => {
    const projectCard = createProjectCard(project, index);
    portfolioGrid.appendChild(projectCard);
  });
}

function createProjectCard(project, index) {
  const card = document.createElement('div');
  card.className = `project-card ${project.category}`;
  card.style.animationDelay = `${index * 0.1}s`;
  
  card.innerHTML = `
    <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
    <div class="project-info">
      <h3 class="project-title">${project.title}</h3>
      <p class="project-description">${project.description.substring(0, 100)}...</p>
      <div class="tech-stack">
        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
      </div>
    </div>
  `;
  
  // Add click event listener
  card.addEventListener('click', (e) => {
    e.preventDefault();
    openProjectModal(project);
  });
  
  // Add hover effect
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px)';
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
  });
  
  return card;
}

function setupPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.portfolio-filters .filter-btn');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Update active filter
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      filterProjects(filter);
    });
  });
}

function filterProjects(filter) {
  const filteredProjects = filter === 'all' 
    ? appData.projects 
    : appData.projects.filter(project => project.category === filter);
  
  renderProjects(filteredProjects);
}

// Blog Setup
function setupBlog() {
  if (!blogGrid) return;
  
  renderBlogPosts(appData.blogPosts);
  setupBlogFilters();
  setupBlogSearch();
}

function renderBlogPosts(posts) {
  if (!blogGrid) return;
  
  blogGrid.innerHTML = '';
  
  posts.forEach((post, index) => {
    const blogCard = createBlogCard(post, index);
    blogGrid.appendChild(blogCard);
  });
}

function createBlogCard(post, index) {
  const card = document.createElement('div');
  card.className = 'blog-card';
  card.style.animationDelay = `${index * 0.1}s`;
  
  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  card.innerHTML = `
    <img src="${post.image}" alt="${post.title}" class="blog-image" loading="lazy">
    <div class="blog-content">
      <div class="blog-meta">
        <span class="blog-category">${post.category}</span>
        <span class="blog-date">${formattedDate}</span>
      </div>
      <h3 class="blog-title">${post.title}</h3>
      <p class="blog-excerpt">${post.excerpt}</p>
    </div>
  `;
  
  return card;
}

function setupBlogFilters() {
  const filterBtns = document.querySelectorAll('.blog-filters .filter-btn');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      filterBlogPosts(filter);
    });
  });
}

function setupBlogSearch() {
  const searchInput = document.getElementById('blog-search');
  if (!searchInput) return;
  
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filteredPosts = appData.blogPosts.filter(post => 
      post.title.toLowerCase().includes(query) || 
      post.excerpt.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query)
    );
    renderBlogPosts(filteredPosts);
  });
}

function filterBlogPosts(filter) {
  const filteredPosts = filter === 'all' 
    ? appData.blogPosts 
    : appData.blogPosts.filter(post => post.category === filter);
  
  renderBlogPosts(filteredPosts);
}

// Testimonials Setup
function setupTestimonials() {
  if (!testimonialCarousel) return;
  
  renderTestimonials();
  setupTestimonialCarousel();
}

function renderTestimonials() {
  const track = testimonialCarousel.querySelector('.testimonial-track');
  const dotsContainer = document.getElementById('testimonial-dots');
  
  if (!track || !dotsContainer) return;
  
  track.innerHTML = '';
  dotsContainer.innerHTML = '';
  
  appData.testimonials.forEach((testimonial, index) => {
    // Create testimonial item
    const item = document.createElement('div');
    item.className = 'testimonial-item';
    
    const stars = '★'.repeat(testimonial.rating);
    
    item.innerHTML = `
      <blockquote class="testimonial-quote">"${testimonial.quote}"</blockquote>
      <div class="testimonial-author">
        <img src="${testimonial.image}" alt="${testimonial.name}" class="author-image" loading="lazy">
        <div class="author-info">
          <h4>${testimonial.name}</h4>
          <p>${testimonial.title} at ${testimonial.company}</p>
          <div class="stars">${stars}</div>
        </div>
      </div>
    `;
    
    track.appendChild(item);
    
    // Create dot
    const dot = document.createElement('div');
    dot.className = `dot ${index === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToTestimonial(index));
    dotsContainer.appendChild(dot);
  });
  
  // Auto-play
  startTestimonialAutoplay();
}

function setupTestimonialCarousel() {
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.preventDefault();
      goToTestimonial(currentTestimonial - 1);
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.preventDefault();
      goToTestimonial(currentTestimonial + 1);
    });
  }
}

function goToTestimonial(index) {
  if (isAnimating || !testimonialCarousel) return;
  
  isAnimating = true;
  
  // Wrap around
  if (index < 0) index = appData.testimonials.length - 1;
  if (index >= appData.testimonials.length) index = 0;
  
  currentTestimonial = index;
  
  const track = testimonialCarousel.querySelector('.testimonial-track');
  if (track) {
    track.style.transform = `translateX(-${index * 100}%)`;
  }
  
  // Update dots
  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
  
  setTimeout(() => {
    isAnimating = false;
  }, 500);
  
  // Restart autoplay
  startTestimonialAutoplay();
}

function startTestimonialAutoplay() {
  clearInterval(testimonialInterval);
  testimonialInterval = setInterval(() => {
    goToTestimonial(currentTestimonial + 1);
  }, 5000);
}

// Contact Form - Fixed validation
function setupContactForm() {
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', handleFormSubmission);
  
  // Real-time validation
  const inputs = contactForm.querySelectorAll('input, textarea, select');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => clearFieldError(input));
  });
}

function handleFormSubmission(e) {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  
  // Validate all required fields
  let isValid = true;
  const requiredInputs = contactForm.querySelectorAll('input[required], textarea[required]');
  
  requiredInputs.forEach(input => {
    if (!validateField(input)) {
      isValid = false;
    }
  });
  
  if (!isValid) {
    // Show validation errors
    return;
  }
  
  // Simulate form submission
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  submitBtn.style.opacity = '0.7';
  
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
    submitBtn.style.opacity = '1';
    
    // Show success message
    const successMsg = document.getElementById('form-success');
    if (successMsg) {
      successMsg.classList.add('show');
      
      // Hide success message after delay
      setTimeout(() => {
        successMsg.classList.remove('show');
      }, 5000);
    }
    
    // Reset form
    contactForm.reset();
    
    // Clear any error states
    const inputs = contactForm.querySelectorAll('input, textarea, select');
    inputs.forEach(input => clearFieldError(input));
    
  }, 2000);
}

function validateField(input) {
  const value = input.value.trim();
  
  // Clear previous error
  clearFieldError(input);
  
  // Required field validation
  if (input.hasAttribute('required') && !value) {
    showFieldError(input, 'This field is required');
    return false;
  }
  
  // Email validation
  if (input.type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      showFieldError(input, 'Please enter a valid email address');
      return false;
    }
  }
  
  // Message length validation
  if (input.name === 'message' && value && value.length < 10) {
    showFieldError(input, 'Message should be at least 10 characters long');
    return false;
  }
  
  return true;
}

function showFieldError(input, message) {
  const errorElement = document.getElementById(`${input.name}-error`);
  if (errorElement) {
    errorElement.textContent = message;
    input.style.borderColor = 'var(--ch-accent-secondary)';
    input.style.boxShadow = '0 0 0 1px var(--ch-accent-secondary)';
  }
}

function clearFieldError(input) {
  const errorElement = document.getElementById(`${input.name}-error`);
  if (errorElement) {
    errorElement.textContent = '';
    input.style.borderColor = '';
    input.style.boxShadow = '';
  }
}

// Project Modal - Fixed implementation
function setupModal() {
  if (!projectModal) return;
  
  const modalOverlay = document.getElementById('modal-overlay');
  const modalClose = document.getElementById('modal-close');
  
  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeProjectModal);
  }
  
  if (modalClose) {
    modalClose.addEventListener('click', (e) => {
      e.preventDefault();
      closeProjectModal();
    });
  }
  
  // Close modal on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && !projectModal.classList.contains('hidden')) {
      closeProjectModal();
    }
  });
}

function openProjectModal(project) {
  if (!projectModal) return;
  
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalTech = document.getElementById('modal-tech');
  const modalLive = document.getElementById('modal-live');
  const modalCode = document.getElementById('modal-code');
  
  if (modalImage) modalImage.src = project.image;
  if (modalImage) modalImage.alt = project.title;
  if (modalTitle) modalTitle.textContent = project.title;
  if (modalDescription) modalDescription.textContent = project.description;
  if (modalTech) modalTech.innerHTML = project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
  if (modalLive) modalLive.href = project.liveUrl;
  if (modalCode) modalCode.href = project.codeUrl;
  
  projectModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!projectModal) return;
  
  projectModal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Stats Counter Animation
function setupStatsCounter() {
  const stats = document.querySelectorAll('.stat-number');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  stats.forEach(stat => counterObserver.observe(stat));
}

function animateCounter(element) {
  const target = parseInt(element.getAttribute('data-count'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  
  const timer = setInterval(() => {
    current += step;
    element.textContent = Math.floor(current);
    
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    }
  }, 16);
}

// Skills Bars Animation
function setupSkillsBars() {
  const skillItems = document.querySelectorAll('.skill-item');
  
  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateSkillBar(entry.target);
        skillsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  skillItems.forEach(item => skillsObserver.observe(item));
}

function animateSkillBar(skillItem) {
  const percentage = skillItem.getAttribute('data-skill');
  const progressBar = skillItem.querySelector('.skill-progress');
  
  if (progressBar) {
    setTimeout(() => {
      progressBar.style.width = `${percentage}%`;
    }, 200);
  }
}

// Newsletter Subscription
document.addEventListener('DOMContentLoaded', function() {
  const newsletterBtn = document.querySelector('.newsletter-form button');
  if (newsletterBtn) {
    newsletterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const emailInput = document.querySelector('.newsletter-form input');
      const email = emailInput?.value;
      
      if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Thanks for subscribing! You\'ll receive updates about new projects and insights.');
        if (emailInput) emailInput.value = '';
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }
});

// Utility Functions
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

// Performance Optimizations
window.addEventListener('scroll', debounce(() => {
  // Handle scroll-based animations here if needed
}, 10));

// Preload images
function preloadImages() {
  const images = [
    ...appData.projects.map(p => p.image),
    ...appData.blogPosts.map(p => p.image),
    ...appData.testimonials.map(t => t.image)
  ];
  
  images.forEach(src => {
    const img = new Image();
    img.src = src;
  });
}

// Initialize image preloading
setTimeout(preloadImages, 3000);