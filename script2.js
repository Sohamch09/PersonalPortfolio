// Optimized script for better performance
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const hamburger = document.querySelector('.hamburger');
const navLinksContainer = document.querySelector('.nav-links');

// Mobile detection function
function isMobileDevice() {
    return window.innerWidth <= 768;
}

// Initial mobile detection
let isMobile = isMobileDevice();

// Header scroll effect for transparent navbar
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (header) {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
});

// Navigation functionality
if (hamburger && navLinksContainer) {
  hamburger.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
  });
}

// Update mobile detection on window resize
window.addEventListener('resize', () => {
  isMobile = isMobileDevice();
});

function showSection(targetId) {
  sections.forEach(section => {
    if (section.classList.contains('active')) {
      section.classList.remove('active');
      section.style.opacity = '0';
      section.style.transform = 'translateY(50px)';
      setTimeout(() => {
        section.style.display = 'none';
      }, 200);
    }
  });

  setTimeout(() => {
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.style.display = 'block';
      window.scrollTo({ top: 0, behavior: 'smooth' });

      requestAnimationFrame(() => {
        targetSection.style.opacity = '0';
        targetSection.style.transform = 'translateY(50px)';
        targetSection.classList.add('active');

        requestAnimationFrame(() => {
          targetSection.style.opacity = '1';
          targetSection.style.transform = 'translateY(0)';
        });

        // Optimized animation for cards
        const animatedElements = targetSection.querySelectorAll('.project-card, .certificate-card, .tech-item');
        animatedElements.forEach((el, index) => {
          el.style.opacity = '0';
          el.style.transform = 'translateY(30px)';
          el.style.animation = 'none';
          el.offsetHeight; // Force reflow
          el.style.animation = `fadeInScale 0.6s ease-out ${index * 0.05}s forwards`;
        });
      });
    }
  }, 350);
}

function setActiveNav(activeLink) {
  navLinks.forEach(link => link.classList.remove('active'));
  activeLink.classList.add('active');
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    showSection(targetId);
    setActiveNav(link);
    if (isMobile) {
      // Add a small delay to ensure smooth transition
      setTimeout(() => {
        navLinksContainer.classList.remove('active');
      }, 300);
    }
  });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href.startsWith('#') && href.length > 1) {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        showSection(targetId);
        const correspondingNavLink = document.querySelector(`.nav-link[href="${href}"]`);
        if (correspondingNavLink) {
          setActiveNav(correspondingNavLink);
        }
        if (isMobile) {
          // Add a small delay to ensure smooth transition
          setTimeout(() => {
            navLinksContainer.classList.remove('active');
          }, 300);
        }
      }
    }
  });
});


// Optimized typing effect
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// Enhanced particle system for desktop - multiple particle types
function createOptimizedParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  const count = isMobile ? 0 : 200; // No particles on mobile, 200 on desktop

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function createParticle() {
    const particleType = Math.random();
    let particle;
    
    if (particleType < 0.3) {
      // Small floating particles
      particle = {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.2 + 0.3,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.2,
        color: `hsla(${Math.random() * 60 + 240}, 70%, 70%, 0.4)`,
        type: 'float',
        floatOffset: Math.random() * Math.PI * 2,
        floatSpeed: Math.random() * 0.02 + 0.01
      };
    } else if (particleType < 0.6) {
      // Medium particles with gentle movement
      particle = {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.15,
        speedY: (Math.random() - 0.5) * 0.15,
        color: `hsla(${Math.random() * 40 + 250}, 60%, 60%, 0.3)`,
        type: 'medium',
        pulse: 0,
        pulseSpeed: Math.random() * 0.05 + 0.02
      };
    } else if (particleType < 0.8) {
      // Large background particles
      particle = {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 2,
        speedX: (Math.random() - 0.5) * 0.08,
        speedY: (Math.random() - 0.5) * 0.08,
        color: `hsla(${Math.random() * 30 + 260}, 50%, 50%, 0.2)`,
        type: 'large',
        rotation: 0,
        rotationSpeed: (Math.random() - 0.5) * 0.02
      };
    } else {
      // Sparkle particles
      particle = {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 0.8 + 0.2,
        speedX: (Math.random() - 0.5) * 0.1,
        speedY: (Math.random() - 0.5) * 0.1,
        color: `hsla(${Math.random() * 60 + 200}, 80%, 80%, 0.6)`,
        type: 'sparkle',
        sparkle: 0,
        sparkleSpeed: Math.random() * 0.1 + 0.05
      };
    }
    
    return particle;
  }

  for (let i = 0; i < count; i++) {
    particles.push(createParticle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let p of particles) {
      // Update particle properties based on type
      if (p.type === 'float') {
        // Add floating motion
        p.y += Math.sin(p.floatOffset) * 0.3;
        p.floatOffset += p.floatSpeed;
      } else if (p.type === 'medium') {
        // Add pulsing effect
        p.pulse += p.pulseSpeed;
        p.size = p.size + Math.sin(p.pulse) * 0.5;
      } else if (p.type === 'large') {
        // Add rotation
        p.rotation += p.rotationSpeed;
      } else if (p.type === 'sparkle') {
        // Add sparkle effect
        p.sparkle += p.sparkleSpeed;
        p.size = p.size + Math.sin(p.sparkle) * 0.3;
      }
      
      // Update position
      p.x += p.speedX;
      p.y += p.speedY;
      
      // Boundary checking with wrap-around for smoother effect
      if (p.x < -p.size) p.x = canvas.width + p.size;
      if (p.x > canvas.width + p.size) p.x = -p.size;
      if (p.y < -p.size) p.y = canvas.height + p.size;
      if (p.y > canvas.height + p.size) p.y = -p.size;
      
      // Draw particle
      ctx.save();
      ctx.translate(p.x, p.y);
      
      if (p.type === 'large') {
        ctx.rotate(p.rotation);
        // Draw diamond shape for large particles
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size, 0);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size, 0);
        ctx.closePath();
      } else if (p.type === 'sparkle') {
        // Draw star shape for sparkle particles
        ctx.beginPath();
        const spikes = 4;
        const outerRadius = p.size;
        const innerRadius = p.size * 0.5;
        
        for (let i = 0; i < spikes * 2; i++) {
          const angle = (i * Math.PI) / spikes;
          const radius = i % 2 === 0 ? outerRadius : innerRadius;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.closePath();
      } else {
        // Draw circle for other particles
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      }
      
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    }
    
    requestAnimationFrame(animate);
  }

  animate();
}

// Form submission handling
document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = 'Sending...';
      submitBtn.style.opacity = '0.7';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = '✓ Message Sent!';
        submitBtn.style.background = 'linear-gradient(45deg, #10b981, #06b6d4)';

        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.style.background = 'linear-gradient(45deg, #8b5cf6, #06b6d4)';
          submitBtn.style.opacity = '1';
          submitBtn.disabled = false;
          this.reset();
        }, 2000);
      }, 2000);
    });
  }
});

// Optimized loading and initialization
window.addEventListener('load', () => {
  // Create optimized particles only on desktop
  if (!isMobile) {
    createOptimizedParticles();
  }
  
  // Typing effect
  const heroTitle = document.querySelector('.hero-content h1');
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    setTimeout(() => {
      typeWriter(heroTitle, originalText, 80);
    }, 1000);
  }

  // Simple loading screen
  const loader = document.createElement('div');
  loader.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #0f172a;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    opacity: 1;
    transition: opacity 0.5s ease;
  `;

  loader.innerHTML = `
    <div style="text-align: center;">
      <div style="width: 40px; height: 40px; border: 3px solid rgba(139, 92, 246, 0.3); border-top: 3px solid #8b5cf6; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 1rem;"></div>
      <p style="color: #8b5cf6; font-size: 1rem;">Loading...</p>
    </div>
  `;
  
  document.body.appendChild(loader);

  // Add spin animation
  const spinKeyframes = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  const spinStyle = document.createElement('style');
  spinStyle.textContent = spinKeyframes;
  document.head.appendChild(spinStyle);

  // Remove loader after 1.5 seconds
  setTimeout(() => {
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.remove();
    }, 500);
  }, 1500);
});
