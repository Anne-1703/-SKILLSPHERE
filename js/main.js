/* ==========================================================================
   SKILLSPHERE — Global UI Shell, Navigation, Footer, Cards & Interactions
   Shared across all 20 pages for seamless consistency.
   ========================================================================== */

/* Apply saved theme immediately to avoid flash */
(function applyInitialTheme() {
  try {
    const raw = localStorage.getItem('skillsphere_state_v1');
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.theme) document.documentElement.setAttribute('data-theme', s.theme);
    }
  } catch (e) { }
})();

const SS_UI = {
  currentPage() {
    const p = window.location.pathname.split('/').pop();
    return p || 'index.html';
  },

  formatPrice(price) {
    return price === 0 ? 'Free' : '₹' + Number(price).toLocaleString('en-IN');
  },

  starsHtml(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.4 ? 1 : 0;
    let html = '<span class="ss-stars">';
    for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
    if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
    html += '</span>';
    return html;
  },

  badgeClass(badge) {
    if (badge === 'Bestseller') return 'ss-badge-bestseller';
    if (badge === 'Trending') return 'ss-badge-trending';
    if (badge === 'Free') return 'ss-badge-free';
    return 'ss-badge-new';
  },

  toast(message, type = 'primary', title = '') {
    let wrap = document.getElementById('ssToastContainer');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'ssToastContainer';
      wrap.className = 'ss-toast-container';
      document.body.appendChild(wrap);
    }
    const icons = {
      success: 'fa-solid fa-circle-check text-success',
      warning: 'fa-solid fa-triangle-exclamation text-warning',
      danger: 'fa-solid fa-circle-xmark text-danger',
      info: 'fa-solid fa-circle-info text-info',
      primary: 'fa-solid fa-sparkles text-primary'
    };
    const el = document.createElement('div');
    el.className = `ss-toast ${type}`;
    el.innerHTML = `
      <i class="${icons[type] || icons.primary} fs-5 mt-1"></i>
      <div class="flex-grow-1">
        ${title ? `<div class="fw-bold small">${title}</div>` : ''}
        <div class="small ss-text-secondary">${message}</div>
      </div>
      <button type="button" class="btn-close btn-sm" aria-label="Close"></button>
    `;
    el.querySelector('.btn-close').addEventListener('click', () => el.remove());
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(20px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3600);
  },

  renderNavbar() {
    const mount = document.getElementById('ss-navbar-mount');
    if (!mount) return;
    const page = this.currentPage();
    const state = SS_Store.getState();
    const theme = state.theme || 'light';
    const wishCount = state.wishlist.length;
    const cartCount = state.cart.length;

    const active = (list) => list.includes(page) ? 'active' : '';
    const catLinks = SS_DATA.categories.slice(0, 8).map(c =>
      `<a class="dropdown-item" href="courses.html?category=${encodeURIComponent(c.id)}">
        <i class="${c.icon}"></i>
        <span>${c.name}</span>
      </a>`
    ).join('');

    mount.innerHTML = `
      <nav class="navbar navbar-expand-lg ss-navbar no-print" id="ssMainNav">
        <div class="container">
          <a class="ss-brand" href="index.html">
            <span class="ss-brand-mark"><i class="fa-solid fa-graduation-cap"></i></span>
            <span class="ss-brand-text">SKILL<span>SPHERE</span></span>
          </a>

          <div class="d-flex align-items-center gap-2 d-lg-none">
            <button class="btn-ss-icon" type="button" id="ssThemeToggleMobile" aria-label="Toggle theme">
              <i class="${theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'}"></i>
            </button>
            <a href="cart.html" class="btn-ss-icon" aria-label="Shopping cart">
              <i class="fa-solid fa-cart-shopping"></i>
              <span class="ss-count-badge ss-cart-count">${cartCount}</span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#ssNavbarContent" aria-label="Toggle navigation">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>

          <div class="collapse navbar-collapse" id="ssNavbarContent">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
              <li class="nav-item"><a class="nav-link ${active(['index.html'])}" href="index.html">Home</a></li>
              <li class="nav-item"><a class="nav-link ${active(['courses.html', 'course-details.html'])}" href="courses.html">Courses</a></li>
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle ${active(['categories.html'])}" href="categories.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">Categories</a>
                <div class="dropdown-menu ss-dropdown-menu">
                  ${catLinks}
                  <div class="dropdown-divider my-2"></div>
                  <a class="dropdown-item fw-bold justify-content-center" href="categories.html">View All Categories <i class="fa-solid fa-arrow-right ms-1 bg-transparent"></i></a>
                </div>
              </li>
              <li class="nav-item"><a class="nav-link ${active(['learning-paths.html'])}" href="learning-paths.html">Learning Paths</a></li>
              <li class="nav-item"><a class="nav-link ${active(['instructors.html', 'instructor-details.html'])}" href="instructors.html">Instructors</a></li>
              <li class="nav-item"><a class="nav-link ${active(['about.html'])}" href="about.html">About</a></li>
              <li class="nav-item"><a class="nav-link ${active(['contact.html', 'support.html'])}" href="contact.html">Contact</a></li>
            </ul>

            <div class="d-flex align-items-center gap-2 nav-actions">
              <button class="btn-ss-icon d-none d-lg-inline-flex" type="button" id="ssThemeToggle" title="Toggle Dark/Light Mode" aria-label="Toggle theme">
                <i class="${theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon'}"></i>
              </button>
              <a href="wishlist.html" class="btn-ss-icon" title="Wishlist" aria-label="Wishlist">
                <i class="fa-regular fa-heart"></i>
                <span class="ss-count-badge ss-wishlist-count">${wishCount}</span>
              </a>
              <a href="cart.html" class="btn-ss-icon d-none d-lg-inline-flex" title="Shopping Cart" aria-label="Cart">
                <i class="fa-solid fa-cart-shopping"></i>
                <span class="ss-count-badge ss-cart-count">${cartCount}</span>
              </a>
              ${state.isLoggedIn ? `
                <a href="dashboard.html" class="btn-ss-outline py-2 px-3 d-inline-flex align-items-center gap-2" style="font-size:0.86rem;">
                  <img src="${state.user.avatar}" alt="${state.user.name}" class="rounded-circle object-fit-cover" style="width:24px;height:24px;object-position:top;">
                  <span>Dashboard</span>
                </a>
              ` : `
                <a href="login.html" class="btn-ss-outline py-2 px-3" style="font-size:0.88rem;">Login</a>
                <a href="register.html" class="btn-ss-primary py-2 px-3" style="font-size:0.88rem;">Get Started</a>
              `}
            </div>
          </div>
        </div>
      </nav>
    `;

    const handleToggle = () => {
      const next = SS_Store.getTheme() === 'dark' ? 'light' : 'dark';
      SS_Store.setTheme(next);
      document.querySelectorAll('#ssThemeToggle i, #ssThemeToggleMobile i').forEach(ic => {
        ic.className = next === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
      });
      this.toast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} mode.`, 'info');
      window.dispatchEvent(new CustomEvent('ss-theme-changed', { detail: next }));
    };

    const btn1 = document.getElementById('ssThemeToggle');
    const btn2 = document.getElementById('ssThemeToggleMobile');
    if (btn1) btn1.addEventListener('click', handleToggle);
    if (btn2) btn2.addEventListener('click', handleToggle);

    window.addEventListener('scroll', () => {
      const nav = document.getElementById('ssMainNav');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });
  },

  updateCounts() {
    const s = SS_Store.getState();
    document.querySelectorAll('.ss-wishlist-count').forEach(el => {
      el.textContent = s.wishlist.length;
      el.style.display = s.wishlist.length > 0 ? 'inline-flex' : 'none';
    });
    document.querySelectorAll('.ss-cart-count').forEach(el => {
      el.textContent = s.cart.length;
      el.style.display = s.cart.length > 0 ? 'inline-flex' : 'none';
    });
  },

  renderFooter() {
    const mount = document.getElementById('ss-footer-mount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="ss-footer no-print">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4 col-md-6">
              <a class="ss-brand text-white mb-3 d-inline-flex" href="index.html">
                <span class="ss-brand-mark"><i class="fa-solid fa-graduation-cap"></i></span>
                <span class="text-white">SKILL<span style="color:#818CF8;">SPHERE</span></span>
              </a>
              <p class="mb-3">Learn Today. Build Tomorrow. A modern EdTech SaaS prototype designed to help learners build career-ready skills through structured courses, hands-on labs, and progress tracking.</p>
              <div class="d-flex gap-2">
                <a href="about.html" class="ss-social-btn" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
                <a href="about.html" class="ss-social-btn" aria-label="X Twitter"><i class="fa-brands fa-x-twitter"></i></a>
                <a href="about.html" class="ss-social-btn" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
                <a href="about.html" class="ss-social-btn" aria-label="GitHub"><i class="fa-brands fa-github"></i></a>
              </div>
            </div>

            <div class="col-lg-2 col-md-3 col-6">
              <h6>Quick Links</h6>
              <ul class="ss-footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="courses.html">All Courses</a></li>
                <li><a href="learning-paths.html">Learning Paths</a></li>
                <li><a href="instructors.html">Instructors</a></li>
                <li><a href="about.html">About Us</a></li>
              </ul>
            </div>

            <div class="col-lg-2 col-md-3 col-6">
              <h6>Categories</h6>
              <ul class="ss-footer-links">
                <li><a href="courses.html?category=web-development">Web Development</a></li>
                <li><a href="courses.html?category=artificial-intelligence">Artificial Intelligence</a></li>
                <li><a href="courses.html?category=data-science">Data Science</a></li>
                <li><a href="courses.html?category=ui-ux-design">UI/UX Design</a></li>
                <li><a href="courses.html?category=cloud-computing">Cloud Computing</a></li>
              </ul>
            </div>

            <div class="col-lg-2 col-md-6 col-6">
              <h6>Student Resources</h6>
              <ul class="ss-footer-links">
                <li><a href="dashboard.html">My Dashboard</a></li>
                <li><a href="certificates.html">My Certificates</a></li>
                <li><a href="achievements.html">Achievements</a></li>
                <li><a href="wishlist.html">My Wishlist</a></li>
                <li><a href="support.html">Help & Support</a></li>
              </ul>
            </div>

            <div class="col-lg-2 col-md-6 col-6">
              <h6>Support & Legal</h6>
              <ul class="ss-footer-links">
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="support.html">FAQs</a></li>
                <li><a href="login.html">Login</a></li>
                <li><a href="register.html">Create Account</a></li>
                <li><a href="support.html#privacy">Privacy & Terms</a></li>
              </ul>
            </div>
          </div>

          <div class="ss-footer-bottom d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
            <div>© 2026 <strong>SKILLSPHERE</strong>. (Demo data only).</div>
            <div class="d-flex gap-3">
              <a href="support.html#privacy" class="text-secondary">Privacy Policy</a>
              <a href="support.html#terms" class="text-secondary">Terms of Use</a>
              <a href="contact.html" class="text-secondary">Support</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  },

  renderScrollTop() {
    if (document.getElementById('ssScrollTop')) return;
    const btn = document.createElement('button');
    btn.id = 'ssScrollTop';
    btn.className = 'ss-scroll-top no-print';
    btn.setAttribute('aria-label', 'Scroll to top');
    btn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 360);
    }, { passive: true });
  },

  /* Reusable Course Card */
  courseCardHtml(course) {
    const inst = SS_DATA.getInstructor(course.instructorId);
    const wishlisted = SS_Store.isWishlisted(course.id);
    const enrolled = SS_Store.isEnrolled(course.id);
    const discountPct = course.originalPrice > course.price && !course.isFree
      ? Math.round((1 - course.price / course.originalPrice) * 100)
      : 0;

    return `
      <article class="ss-course-card">
        <div class="ss-course-thumb">
          <a href="course-details.html?id=${course.id}">
            <img src="${course.thumbnail}" alt="${course.title}" loading="lazy">
          </a>
          <span class="ss-course-badge ${this.badgeClass(course.badge)}">${course.badge}</span>
          <button type="button" class="ss-wishlist-btn ${wishlisted ? 'active' : ''}" data-wishlist="${course.id}" title="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}" aria-label="Wishlist">
            <i class="${wishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>

        <div class="ss-course-body">
          <div class="ss-course-meta-top">
            <span class="ss-chip">${course.categoryName}</span>
            <span class="ss-chip ss-chip-level">${course.level}</span>
          </div>

          <h3 class="ss-course-title">
            <a href="course-details.html?id=${course.id}">${course.title}</a>
          </h3>

          <a href="instructor-details.html?id=${inst.id}" class="ss-course-instructor">
            <img src="${inst.photo}" alt="${inst.name}" loading="lazy">
            <span>${inst.name}</span>
          </a>

          <div class="d-flex align-items-center justify-content-between">
            <div class="ss-rating">
              <span>${course.rating.toFixed(1)}</span>
              ${this.starsHtml(course.rating)}
              <span class="fw-normal ss-text-secondary small">(${course.reviews.toLocaleString()})</span>
            </div>
          </div>

          <div class="ss-course-stats">
            <span><i class="fa-regular fa-clock text-primary"></i> ${course.duration}</span>
            <span><i class="fa-regular fa-circle-play text-primary"></i> ${course.lessonsCount} lessons</span>
          </div>

          <div class="ss-course-footer">
            <div class="ss-price-row">
              ${course.isFree
        ? `<span class="ss-price ss-price-free">Free</span><span class="ss-price-old">${this.formatPrice(course.originalPrice)}</span>`
        : `<span class="ss-price">${this.formatPrice(course.price)}</span>
                   <span class="ss-price-old">${this.formatPrice(course.originalPrice)}</span>
                   ${discountPct ? `<span class="badge bg-success-subtle text-success ms-auto">${discountPct}% off</span>` : ''}`
      }
            </div>
            <div class="ss-course-actions">
              <a href="course-details.html?id=${course.id}" class="btn btn-ss-outline">View Details</a>
              ${enrolled
        ? `<a href="learning-player.html?course=${course.id}" class="btn btn-ss-primary"><i class="fa-solid fa-play"></i> Continue</a>`
        : `<button type="button" class="btn btn-ss-primary" data-enroll="${course.id}">Enrol Now</button>`
      }
            </div>
          </div>
        </div>
      </article>
    `;
  },

  /* Bind delegated wishlist & enroll buttons anywhere on page */
  bindGlobalActions() {
    document.addEventListener('click', (e) => {
      const wishBtn = e.target.closest('[data-wishlist]');
      if (wishBtn) {
        e.preventDefault();
        const cid = wishBtn.dataset.wishlist;
        const added = SS_Store.toggleWishlist(cid);
        const course = SS_DATA.getCourse(cid);
        wishBtn.classList.toggle('active', added);
        const icon = wishBtn.querySelector('i');
        if (icon) icon.className = added ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
        this.updateCounts();
        this.toast(
          added ? `Saved "${course?.title}" to your wishlist.` : `Removed "${course?.title}" from wishlist.`,
          added ? 'success' : 'info'
        );
        window.dispatchEvent(new CustomEvent('ss-wishlist-changed', { detail: { cid, added } }));
        return;
      }

      const enrollBtn = e.target.closest('[data-enroll]');
      if (enrollBtn) {
        e.preventDefault();
        const cid = enrollBtn.dataset.enroll;
        const course = SS_DATA.getCourse(cid);
        const res = SS_Store.enrollCourse(cid);
        if (res === 'already') {
          this.toast(`You are already enrolled in "${course?.title}". Opening player...`, 'info');
          setTimeout(() => { window.location.href = `learning-player.html?course=${cid}`; }, 600);
        } else if (res === 'enrolled') {
          this.updateCounts();
          this.toast(`Enrolled in "${course?.title}"! Added to My Learning.`, 'success', 'Enrollment Confirmed');
          enrollBtn.outerHTML = `<a href="learning-player.html?course=${cid}" class="btn btn-ss-primary"><i class="fa-solid fa-play"></i> Continue</a>`;
          window.dispatchEvent(new CustomEvent('ss-enrolled-changed', { detail: { cid } }));
        }
        return;
      }

      const cartBtn = e.target.closest('[data-add-cart]');
      if (cartBtn) {
        e.preventDefault();
        const cid = cartBtn.dataset.addCart;
        const course = SS_DATA.getCourse(cid);
        const res = SS_Store.addToCart(cid);
        this.updateCounts();
        if (res === 'added') this.toast(`Added "${course?.title}" to your cart.`, 'success');
        else if (res === 'exists') this.toast(`"${course?.title}" is already in your cart.`, 'info');
        else if (res === 'enrolled') this.toast(`You are already enrolled in "${course?.title}".`, 'info');
      }
    });
  },

  /* Animated Counter Observer */
  initCounters() {
    const els = document.querySelectorAll('[data-counter]');
    if (!els.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.counter);
        const suffix = el.dataset.suffix || '';
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const dur = 1400;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = (decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString()) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.3 });
    els.forEach(el => obs.observe(el));
  },

  /* Search Suggestions Dropdown Helper */
  attachSearchSuggestions(inputEl, dropdownEl) {
    if (!inputEl || !dropdownEl) return;
    inputEl.addEventListener('input', () => {
      const q = inputEl.value.trim().toLowerCase();
      if (!q) {
        dropdownEl.classList.remove('show');
        return;
      }
      const matches = SS_DATA.courses.filter(c => {
        const inst = SS_DATA.getInstructor(c.instructorId);
        return c.title.toLowerCase().includes(q) ||
          c.categoryName.toLowerCase().includes(q) ||
          inst.name.toLowerCase().includes(q);
      }).slice(0, 6);

      if (!matches.length) {
        dropdownEl.innerHTML = `<div class="p-3 text-center small ss-text-secondary">No matching courses found for "${q}"</div>`;
      } else {
        dropdownEl.innerHTML = matches.map(c => `
          <a href="course-details.html?id=${c.id}" class="ss-suggestion-item">
            <img src="${c.thumbnail}" alt="${c.title}">
            <div class="flex-grow-1 min-w-0">
              <div class="fw-semibold small text-truncate">${c.title}</div>
              <div class="ss-text-secondary" style="font-size:0.75rem;">${c.categoryName} · ${SS_DATA.getInstructor(c.instructorId).name}</div>
            </div>
            <span class="fw-bold small text-primary">${this.formatPrice(c.price)}</span>
          </a>
        `).join('');
      }
      dropdownEl.classList.add('show');
    });

    document.addEventListener('click', (e) => {
      if (!inputEl.contains(e.target) && !dropdownEl.contains(e.target)) {
        dropdownEl.classList.remove('show');
      }
    });
  },

  /* Render Dashboard Sidebar Shared Across Dashboard/Profile/Wishlist/Certs/Achievements */
  renderDashSidebar(activeKey) {
    const mount = document.getElementById('ss-dash-sidebar-mount');
    if (!mount) return;
    const s = SS_Store.getState();
    const unread = s.notifications.filter(n => n.unread).length;
    const links = [
      { key: 'overview', href: 'dashboard.html', icon: 'fa-solid fa-gauge-high', label: 'Overview' },
      { key: 'courses', href: 'dashboard.html#my-courses', icon: 'fa-solid fa-book-open', label: 'My Courses' },
      { key: 'paths', href: 'learning-paths.html', icon: 'fa-solid fa-route', label: 'Learning Paths' },
      { key: 'wishlist', href: 'wishlist.html', icon: 'fa-solid fa-heart', label: 'Wishlist', count: s.wishlist.length },
      { key: 'certificates', href: 'certificates.html', icon: 'fa-solid fa-certificate', label: 'My Certificates' },
      { key: 'achievements', href: 'achievements.html', icon: 'fa-solid fa-trophy', label: 'Achievements' },
      { key: 'quiz', href: 'quiz.html', icon: 'fa-solid fa-circle-question', label: 'Quiz Results' },
      { key: 'notifications', href: 'dashboard.html#notifications', icon: 'fa-solid fa-bell', label: 'Notifications', count: unread },
      { key: 'profile', href: 'profile.html', icon: 'fa-solid fa-user-gear', label: 'My Profile' },
      { key: 'settings', href: 'profile.html#settings', icon: 'fa-solid fa-sliders', label: 'Settings' }
    ];

    mount.innerHTML = `
      <div class="ss-sidebar-backdrop" id="ssSidebarBackdrop"></div>
      <aside class="ss-dash-sidebar" id="ssDashSidebar">
        <div class="ss-dash-user">
          <img src="${s.user.avatar}" alt="${s.user.name}" class="ss-avatar-sm">
          <div class="min-w-0">
            <div class="fw-bold small text-truncate">${s.user.name}</div>
            <div class="ss-text-secondary" style="font-size:0.75rem;">Student · ${s.streakDays}d Streak 🔥</div>
          </div>
        </div>
        <ul class="ss-dash-nav flex-grow-1">
          ${links.map(l => `
            <li>
              <a href="${l.href}" class="${activeKey === l.key ? 'active' : ''}">
                <i class="${l.icon}"></i>
                <span class="flex-grow-1">${l.label}</span>
                ${l.count ? `<span class="badge rounded-pill ${activeKey === l.key ? 'bg-white text-primary' : 'bg-primary-subtle text-primary'}">${l.count}</span>` : ''}
              </a>
            </li>
          `).join('')}
        </ul>
        <div class="pt-3 mt-3 border-top" style="border-color:var(--ss-border-light)!important;">
          <button type="button" id="ssDashLogoutBtn" class="btn btn-ss-outline w-100 justify-content-start border-0 text-danger">
            <i class="fa-solid fa-right-from-bracket"></i> <span>Logout (Demo)</span>
          </button>
        </div>
      </aside>
    `;

    const backdrop = document.getElementById('ssSidebarBackdrop');
    const sidebar = document.getElementById('ssDashSidebar');
    document.querySelectorAll('[data-toggle-sidebar]').forEach(b => {
      b.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        backdrop.classList.toggle('show');
      });
    });
    if (backdrop) {
      backdrop.addEventListener('click', () => {
        sidebar.classList.remove('open');
        backdrop.classList.remove('show');
      });
    }
    const logoutBtn = document.getElementById('ssDashLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        SS_Store.update(st => { st.isLoggedIn = false; });
        this.toast('Signed out of demo session.', 'info');
        setTimeout(() => { window.location.href = 'login.html'; }, 600);
      });
    }
  }
};

/* Global Bootstrap on DOM ready */
document.addEventListener('DOMContentLoaded', () => {
  SS_UI.renderNavbar();
  SS_UI.renderFooter();
  SS_UI.renderScrollTop();
  SS_UI.updateCounts();
  SS_UI.bindGlobalActions();
  SS_UI.initCounters();

  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 650, once: true, offset: 50, easing: 'ease-out-cubic' });
  }
});
