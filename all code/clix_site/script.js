/**
 * CLIX WITH FRAMES — THE OG CLICKERS
 * Official Creative Agency Interactive Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // =========================================================================
  // 1. STICKY HEADER ON SCROLL
  // =========================================================================
  const topbar = document.getElementById('topbar');
  
  const handleScroll = () => {
    if (window.scrollY > 40) {
      topbar.classList.add('scrolled');
    } else {
      topbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // =========================================================================
  // 2. MOBILE NAVIGATION DRAWER
  // =========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMenu = () => {
    if (navMenu && menuToggle) {
      navMenu.classList.remove('open');
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  };

  const openMenu = () => {
    if (navMenu && menuToggle) {
      navMenu.classList.add('open');
      menuToggle.classList.add('active');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    const navCta = navMenu.querySelector('.nav-cta-btn');
    if (navCta) {
      navCta.addEventListener('click', () => {
        closeMenu();
      });
    }

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // =========================================================================
  // 3. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  // =========================================================================
  // 4. ACTIVE NAVIGATION SCROLL SPY
  // =========================================================================
  const trackedSections = document.querySelectorAll('section[id]');
  
  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentId}` || (currentId === 'home' && href === '#top')) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    });

    trackedSections.forEach(section => spyObserver.observe(section));
  }

  // =========================================================================
  // 5. IMMERSIVE PROJECT DETAIL MODAL — 5 REAL CLIENT PROJECTS
  // =========================================================================
  const projectDatabase = {
    'oramellas': {
      image: 'assets/portfolio/enhanced/01_oramellas_cake_shop.jpg',
      meta: 'PROJECT 01 / BRAND PROMOTION',
      title: 'Oramellas Cake Shop',
      category: 'Brand Promotion',
      client: 'Oramellas / OarameHa\'s Cake Shop',
      location: 'Kalyani Nagar, Pune, Maharashtra',
      services: 'Storefront Cinematography, Product Photography, Instagram Reels & Social Narrative',
      body: '<p>A comprehensive commercial brand promotion campaign executed for <strong>Oramellas Cake Shop</strong>, a boutique artisanal confectionery and dessert parlor situated in Kalyani Nagar, Pune.</p><p>Our production scope encompassed high-resolution product photography highlighting handcrafted cake artistry, warm architectural interior and storefront cinematography, and vertical short-form promotional reels tailored to build local buzz, drive foot traffic, and elevate the bakery\'s premium identity in Pune\'s culinary landscape.</p>'
    },
    'vit-hackathon': {
      image: 'assets/portfolio/enhanced/02_vit_hackathon.jpg',
      meta: 'PROJECT 02 / EVENT COVERAGE',
      title: 'VIT Hackathon',
      category: 'Event Coverage',
      client: 'Vishwakarma Institute of Technology, Pune',
      location: 'Pune, Maharashtra',
      services: '24-Hour Live Event Documentary, Highlight Recap Film, Social Updates & Photo Archives',
      body: '<p>Full-scale live event documentary and media coverage for the <strong>VIT Hackathon</strong> at Vishwakarma Institute of Technology, Pune — one of the region\'s premier collegiate engineering and innovation events.</p><p>We captured the 24-hour sprint energy, collaborative developer huddles, keynote presentations, and the electric atmosphere of the final stage demonstrations. Deliverables included same-day teaser edits, official recap aftermovies, and high-resolution photo archives for institutional promotion.</p>'
    },
    'luxury-dental': {
      image: 'assets/portfolio/enhanced/03_luxury_dental.jpg',
      meta: 'PROJECT 03 / HEALTHCARE & DENTAL BRANDING',
      title: 'Luxury Clinic',
      category: 'Healthcare & Dental Branding',
      client: 'Luxury Dental & Maxillofacial Center',
      doctor: 'Dr. Jayshree Kalamkar Jadhav (MDS - OMFS)',
      location: 'Pune, Maharashtra',
      services: 'Clinical Facade & Signage Capture, Healthcare Visual Identity, Patient Trust Media',
      body: '<p>Professional healthcare branding and visual identity documentation for the <strong>Luxury Dental & Maxillofacial Center</strong> led by Dr. Jayshree Kalamkar Jadhav (MDS - OMFS Hair Transplant & Aesthetic Surgeon).</p><p>Our production established a visual language of clinical excellence, surgical authority, and patient comfort. We executed high-contrast architectural facade documentation, signage photography, and patient-first promotional media engineered to instill absolute confidence and trust.</p>'
    },
    'baby-care': {
      image: 'assets/portfolio/enhanced/04_baby_care.jpg',
      meta: 'PROJECT 04 / AI VIDEO PRODUCTION',
      title: 'Baby Care',
      category: 'AI Video Production',
      client: 'Baby Care — The Mother and Baby Shop',
      location: 'Pune, Maharashtra',
      services: 'Generative AI Character Animation, Commercial Storytelling, Social Promo Campaign',
      body: '<p>Cutting-edge AI promotional video production developed for the <strong>Baby Care</strong> retail franchise. Combining advanced generative AI character rendering with cinematic storyboard direction.</p><p>The project produced delightful animated commercial spots featuring beloved cultural cartoon characters outside the vibrant storefront, delivering an emotionally engaging, memorable narrative that boosted online brand recall and family engagement across digital channels.</p>'
    },
    'trek-with-pet': {
      image: 'assets/portfolio/enhanced/05_trek_with_pet.jpg',
      meta: 'PROJECT 05 / CITY EVENT COVERAGE',
      title: 'Trek With Pet',
      category: 'City Event Coverage',
      client: 'Trek With Pet Community Event',
      location: 'Pune, Maharashtra',
      services: 'Outdoor Action Photography, Canine Agility Documentation, Community Highlight Reel',
      body: '<p>Vibrant outdoor community event coverage for <strong>Trek With Pet</strong>, documenting Pune\'s adventurous community of pet owners and their canine companions.</p><p>We captured authentic, heartwarming interactions on the outdoor agility turf and scenic trails — highlighting the bond between pets and humans through dynamic camera movement, natural golden hour lighting, and cinematic slow-motion highlights that fueled social media virality for the event community.</p>'
    }
  };

  const modal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalImage = document.getElementById('modalImage');
  const modalMeta = document.getElementById('modalMeta');
  const modalHeading = document.getElementById('modalHeading');
  const modalDetailsGrid = document.getElementById('modalDetailsGrid');
  const modalBody = document.getElementById('modalBody');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  const openProjectModal = (projectKey) => {
    const data = projectDatabase[projectKey];
    if (!data || !modal) return;

    modalImage.src = data.image;
    modalImage.alt = data.title;
    modalMeta.textContent = data.meta;
    modalHeading.textContent = data.title;

    // Build details grid
    let gridHtml = `
      <div class="detail-item">
        <span class="detail-label">CATEGORY</span>
        <span class="detail-val">${data.category}</span>
      </div>
      <div class="detail-item">
        <span class="detail-label">CLIENT</span>
        <span class="detail-val">${data.client}</span>
      </div>
    `;

    if (data.doctor) {
      gridHtml += `
        <div class="detail-item">
          <span class="detail-label">DOCTOR</span>
          <span class="detail-val">${data.doctor}</span>
        </div>
      `;
    }

    gridHtml += `
      <div class="detail-item">
        <span class="detail-label">LOCATION</span>
        <span class="detail-val">${data.location}</span>
      </div>
      <div class="detail-item" style="grid-column: 1 / -1;">
        <span class="detail-label">SERVICES DELIVERED</span>
        <span class="detail-val">${data.services}</span>
      </div>
    `;

    if (modalDetailsGrid) {
      modalDetailsGrid.innerHTML = gridHtml;
    }

    modalBody.innerHTML = data.body;

    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Highlight active card
    portfolioCards.forEach(c => c.classList.remove('is-active'));
    const activeCard = document.querySelector(`.portfolio-card[data-project="${projectKey}"]`);
    if (activeCard) activeCard.classList.add('is-active');

    // Shift focus to close button
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closeProjectModal = () => {
    if (!modal) return;
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    portfolioCards.forEach(c => c.classList.remove('is-active'));
  };

  portfolioCards.forEach(card => {
    card.addEventListener('click', () => {
      const projectKey = card.getAttribute('data-project');
      if (projectKey) openProjectModal(projectKey);
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const projectKey = card.getAttribute('data-project');
        if (projectKey) openProjectModal(projectKey);
      }
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-active')) {
        closeProjectModal();
      }
    });
  }

  // =========================================================================
  // 6. CUSTOM DESKTOP CURSOR (Non-touch devices)
  // =========================================================================
  const cursorDot = document.getElementById('cursorDot');
  const cursorGlow = document.getElementById('cursorGlow');

  if (cursorDot && cursorGlow && window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }, { passive: true });

    const animateCursor = () => {
      glowX += (mouseX - glowX) * 0.16;
      glowY += (mouseY - glowY) * 0.16;
      cursorGlow.style.left = `${glowX}px`;
      cursorGlow.style.top = `${glowY}px`;
      requestAnimationFrame(animateCursor);
    };
    requestAnimationFrame(animateCursor);

    const interactiveElements = document.querySelectorAll('a, button, .service-card, .portfolio-card, [tabindex="0"]');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursorGlow.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
    });
  }

  // =========================================================================
  // 7. COPY BUSINESS EMAIL TO CLIPBOARD
  // =========================================================================
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyStatus = document.getElementById('copyStatus');
  const emailText = 'clixwithframes@gmail.com';

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailText);
        copyStatus.textContent = 'Copied to clipboard!';
        copyBtn.textContent = '✓ Copied';
        setTimeout(() => {
          copyStatus.textContent = '';
          copyBtn.textContent = 'Copy';
        }, 2500);
      } catch (err) {
        const textarea = document.createElement('textarea');
        textarea.value = emailText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copyStatus.textContent = 'Copied!';
        setTimeout(() => {
          copyStatus.textContent = '';
        }, 2000);
      }
    });
  }

  // =========================================================================
  // 8. DYNAMIC COPYRIGHT YEAR
  // =========================================================================
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // =========================================================================
  // 9. SMOOTH SCROLLING ENHANCEMENT FOR INTERNAL ANCHORS
  // =========================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = topbar ? topbar.offsetHeight : 76;
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
});
