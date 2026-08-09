/* ==========================================================================
   AREEBA RESTAURANT — SCRIPT.JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     0. CONFIG — change this number to the restaurant's real WhatsApp number
        Format: country code + number, no spaces, no plus sign, no leading 0
        Example for Pakistan: "923001234567"
  ------------------------------------------------------------------------ */
  const WHATSAPP_NUMBER = '923001234567'; // <-- PLACEHOLDER: replace with real number

  function buildWhatsAppLink(message) {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  }

  function openWhatsAppOrder(message) {
    window.open(buildWhatsAppLink(message), '_blank', 'noopener');
  }

  /* ------------------------------------------------------------------------
     1. MENU DATA
  ------------------------------------------------------------------------ */
  const MENU_ITEMS = [
    {
      name: 'Areeba Special Burger',
      desc: 'Juicy grilled chicken, fresh vegetables and special Areeba sauce.',
      price: 699,
      category: 'Burgers',
      tag: 'Best Seller',
      img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Chicken Cheese Burger',
      desc: 'Crispy chicken patty layered with melted cheddar cheese.',
      price: 599,
      category: 'Burgers',
      img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Zinger Burger',
      desc: 'Spicy crispy fried chicken fillet with lettuce and mayo.',
      price: 649,
      category: 'Burgers',
      img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Chicken Pizza',
      desc: 'Loaded with tender chicken chunks, mozzarella and herbs.',
      price: 1099,
      category: 'Pizza',
      tag: 'Popular',
      img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'BBQ Platter',
      desc: 'A smoky mix of grilled seekh kebab, chicken tikka and boti.',
      price: 1299,
      category: 'BBQ',
      img: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Chicken Biryani',
      desc: 'Fragrant basmati rice slow-cooked with spiced chicken.',
      price: 449,
      category: 'BBQ',
      img: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Loaded Fries',
      desc: 'Crispy fries topped with cheese sauce, jalapenos and mayo.',
      price: 399,
      category: 'Fast Food',
      img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Chicken Wings',
      desc: 'Six pieces of crispy fried wings tossed in tangy sauce.',
      price: 549,
      category: 'Fast Food',
      img: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Fresh Lime',
      desc: 'Refreshing lime juice, made fresh to order.',
      price: 199,
      category: 'Drinks',
      img: 'https://images.unsplash.com/photo-1437418747212-8d9709afab22?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Chocolate Shake',
      desc: 'Rich and creamy chocolate milkshake topped with whipped cream.',
      price: 349,
      category: 'Drinks',
      img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80'
    }
  ];

  /* ------------------------------------------------------------------------
     2. RENDER MENU
  ------------------------------------------------------------------------ */
  const menuGrid = document.getElementById('menuGrid');

  function renderMenu(filter = 'All') {
    const items = filter === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter(item => item.category === filter);

    if (!items.length) {
      menuGrid.innerHTML = `<p class="menu-empty">No items found in this category yet.</p>`;
      return;
    }

    menuGrid.innerHTML = items.map((item, i) => `
      <article class="ticket" style="animation-delay:${i * 0.05}s">
        <div class="ticket__photo">
          <img src="${item.img}" alt="${item.name}" loading="lazy">
          ${item.tag ? `<span class="ticket__tag">${item.tag}</span>` : ''}
        </div>
        <div class="ticket__perf" aria-hidden="true"></div>
        <div class="ticket__body">
          <div class="ticket__top">
            <h3 class="ticket__name">${item.name}</h3>
            <span class="ticket__price">Rs. ${item.price.toLocaleString()}</span>
          </div>
          <p class="ticket__desc">${item.desc}</p>
          <button class="ticket__order" data-name="${item.name}" data-price="${item.price}">
            <i class="fa-brands fa-whatsapp"></i> Order Now
          </button>
        </div>
      </article>
    `).join('');
  }

  renderMenu();

  // Order Now buttons (event delegation, since menu re-renders)
  menuGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.ticket__order');
    if (!btn) return;
    const { name, price } = btn.dataset;
    const message = `Assalam o Alaikum, I would like to order:\n${name} - Rs. ${price}`;
    openWhatsAppOrder(message);
  });

  /* ------------------------------------------------------------------------
     3. MENU FILTERS + CATEGORY CARDS
  ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const categoryCards = document.querySelectorAll('.category-card');

  function setActiveFilter(filter) {
    filterButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    renderMenu(filter);
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => setActiveFilter(btn.dataset.filter));
  });

  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.dataset.filter;
      setActiveFilter(filter);
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------------------
     4. GENERIC WHATSAPP BUTTONS (hero, nav, offer, contact, floating)
  ------------------------------------------------------------------------ */
  const genericWhatsappButtons = [
    { el: document.getElementById('navWhatsapp'), msg: 'Assalam o Alaikum, I would like to place an order at Areeba Restaurant.' },
    { el: document.getElementById('heroWhatsapp'), msg: 'Assalam o Alaikum, I would like to place an order at Areeba Restaurant.' },
    { el: document.getElementById('offerWhatsapp'), msg: 'Assalam o Alaikum, I would like to order the Family Feast Deal - Rs. 2,499' },
    { el: document.getElementById('contactWhatsapp'), msg: 'Assalam o Alaikum, I have a question about Areeba Restaurant.' },
    { el: document.getElementById('floatWhatsapp'), msg: 'Assalam o Alaikum, I would like to place an order at Areeba Restaurant.' }
  ];

  genericWhatsappButtons.forEach(({ el, msg }) => {
    if (!el) return;
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openWhatsAppOrder(msg);
    });
  });

  /* ------------------------------------------------------------------------
     5. MOBILE HAMBURGER MENU
  ------------------------------------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  function toggleMenu(forceClose = false) {
    const isOpen = forceClose ? false : !navLinks.classList.contains('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', () => toggleMenu());

  document.querySelectorAll('.nav-link, .nav-links .btn').forEach(link => {
    link.addEventListener('click', () => toggleMenu(true));
  });

  /* ------------------------------------------------------------------------
     6. STICKY NAVBAR SHADOW + ACTIVE NAV LINK ON SCROLL
  ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id], .hero[id]');
  const navAnchors = document.querySelectorAll('[data-nav]');

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 20);

    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 140;
      if (window.scrollY >= top) current = section.id;
    });

    navAnchors.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });

    // Back to top visibility
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------------------------------------------------
     7. BACK TO TOP
  ------------------------------------------------------------------------ */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     8. SCROLL REVEAL ANIMATIONS
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     9. STAT COUNTER (animates once About section is visible)
  ------------------------------------------------------------------------ */
  const statNumbers = document.querySelectorAll('.stat__number');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString();
      }
      requestAnimationFrame(tick);
      statObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => statObserver.observe(el));

  /* ------------------------------------------------------------------------
     10. TESTIMONIAL SLIDER (auto-sliding)
  ------------------------------------------------------------------------ */
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('testimonialDots');
  const slides = track ? Array.from(track.children) : [];
  let currentSlide = 0;
  let sliderInterval;

  if (slides.length) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i, true));
      dotsContainer.appendChild(dot);
    });

    function goToSlide(index, userTriggered = false) {
      currentSlide = index;
      track.style.transform = `translateX(-${index * 100}%)`;
      Array.from(dotsContainer.children).forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
      if (userTriggered) restartAutoSlide();
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % slides.length);
    }

    function startAutoSlide() {
      sliderInterval = setInterval(nextSlide, 5000);
    }

    function restartAutoSlide() {
      clearInterval(sliderInterval);
      startAutoSlide();
    }

    startAutoSlide();
  }

  /* ------------------------------------------------------------------------
     11. CONTACT FORM VALIDATION
  ------------------------------------------------------------------------ */
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('cfName');
  const phoneInput = document.getElementById('cfPhone');
  const messageInput = document.getElementById('cfMessage');
  const errName = document.getElementById('errName');
  const errPhone = document.getElementById('errPhone');
  const errMessage = document.getElementById('errMessage');
  const formSuccess = document.getElementById('formSuccess');

  function validateField(input, errorEl, testFn, message) {
    const isValid = testFn(input.value.trim());
    input.classList.toggle('invalid', !isValid);
    errorEl.textContent = isValid ? '' : message;
    return isValid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.textContent = '';

    const validName = validateField(nameInput, errName, v => v.length >= 2, 'Please enter your name.');
    const validPhone = validateField(phoneInput, errPhone, v => /^[0-9+\-\s]{7,15}$/.test(v), 'Please enter a valid phone number.');
    const validMessage = validateField(messageInput, errMessage, v => v.length >= 10, 'Message should be at least 10 characters.');

    if (validName && validPhone && validMessage) {
      formSuccess.textContent = "Thank you! Your message has been received — we'll get back to you shortly.";
      form.reset();
      setTimeout(() => { formSuccess.textContent = ''; }, 6000);
    }
  });

  [nameInput, phoneInput, messageInput].forEach(input => {
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) input.classList.remove('invalid');
    });
  });

  /* ------------------------------------------------------------------------
     12. FOOTER YEAR
  ------------------------------------------------------------------------ */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* Initial scroll state check */
  onScroll();
});