/* ==========================================================================
   SKILLSPHERE — Shopping Cart & Demo Checkout Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const itemsEl = document.getElementById('cartItemsList');
  if (!itemsEl) return;

  const summaryEl = document.getElementById('cartSummaryBox');
  const promoInput = document.getElementById('promoCodeInput');
  const applyPromoBtn = document.getElementById('applyPromoBtn');
  const promoMsg = document.getElementById('promoMessage');

  function render() {
    const state = SS_Store.getState();
    const courses = state.cart.map(id => SS_DATA.getCourse(id)).filter(Boolean);

    if (!courses.length) {
      itemsEl.innerHTML = `
        <div class="ss-empty-state">
          <div class="ss-empty-icon"><i class="fa-solid fa-cart-shopping"></i></div>
          <h4>Your cart is empty</h4>
          <p class="mb-3">Browse courses and add them to your cart to try our demo checkout flow.</p>
          <a href="courses.html" class="btn btn-ss-primary">Explore Courses</a>
        </div>
      `;
    } else {
      itemsEl.innerHTML = courses.map(c => {
        const inst = SS_DATA.getInstructor(c.instructorId);
        return `
          <div class="ss-panel h-auto mb-3 d-flex flex-column flex-sm-row align-items-sm-center gap-3">
            <img src="${c.thumbnail}" alt="${c.title}" class="rounded-3 object-fit-cover" style="width:140px;height:88px;flex-shrink:0;">
            <div class="flex-grow-1 min-w-0">
              <span class="ss-chip mb-1">${c.categoryName}</span>
              <h6 class="fw-bold mb-1"><a href="course-details.html?id=${c.id}" style="color:var(--ss-text);">${c.title}</a></h6>
              <div class="small ss-text-secondary">${inst.name} · ${c.duration} · ${c.lessonsCount} lessons</div>
            </div>
            <div class="text-sm-end flex-shrink-0">
              <div class="fs-5 fw-extrabold">${SS_UI.formatPrice(c.price)}</div>
              <div class="ss-price-old small mb-2">${SS_UI.formatPrice(c.originalPrice)}</div>
              <button type="button" class="btn btn-sm btn-link text-danger p-0 text-decoration-none" data-remove-cart="${c.id}">
                <i class="fa-solid fa-trash-can me-1"></i> Remove
              </button>
            </div>
          </div>
        `;
      }).join('');

      itemsEl.querySelectorAll('[data-remove-cart]').forEach(btn => {
        btn.addEventListener('click', () => {
          SS_Store.removeFromCart(btn.dataset.removeCart);
          SS_UI.updateCounts();
          SS_UI.toast('Item removed from cart.', 'info');
          render();
        });
      });
    }

    const subtotal = courses.reduce((sum, c) => sum + c.price, 0);
    const promo = state.appliedPromo ? SS_DATA.promoCodes[state.appliedPromo] : null;
    const discount = promo ? Math.round(subtotal * (promo.percent / 100) * 100) / 100 : 0;
    const total = Math.max(0, subtotal - discount);

    if (summaryEl) {
      summaryEl.innerHTML = `
        <h5 class="fw-bold mb-3">Order Summary</h5>
        <div class="d-flex justify-content-between small mb-2">
          <span class="ss-text-secondary">Subtotal (${courses.length} ${courses.length === 1 ? 'course' : 'courses'})</span>
          <span class="fw-semibold">₹${subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
        <div class="d-flex justify-content-between small mb-2">
          <span class="ss-text-secondary">Discount ${promo ? `<span class="badge bg-success-subtle text-success">${state.appliedPromo}</span>` : ''}</span>
          <span class="text-success fw-semibold">-₹${discount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
        <hr style="border-color:var(--ss-border-light);">
        <div class="d-flex justify-content-between align-items-baseline mb-4">
          <span class="fw-bold">Total</span>
          <span class="fs-3 fw-extrabold text-primary">₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
        <button type="button" class="btn btn-ss-primary w-100 py-2 mb-2" id="demoCheckoutBtn" ${courses.length ? '' : 'disabled'}>
          <i class="fa-solid fa-lock"></i> Proceed to Demo Checkout
        </button>
        <a href="courses.html" class="btn btn-ss-outline w-100">Continue Shopping</a>
        <div class="small ss-text-muted text-center mt-3"><i class="fa-solid fa-circle-info me-1"></i> Demo checkout only — no real payment is processed. Try code <strong>SKILL20</strong> or <strong>LEARN30</strong>.</div>
      `;

      const checkoutBtn = document.getElementById('demoCheckoutBtn');
      if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
          courses.forEach(c => SS_Store.enrollCourse(c.id));
          SS_Store.clearCart();
          SS_UI.updateCounts();
          SS_UI.toast(`Enrolled in ${courses.length} course(s)! Redirecting to dashboard...`, 'success', 'Demo Checkout Complete');
          render();
          setTimeout(() => { window.location.href = 'dashboard.html'; }, 1100);
        });
      }
    }
  }

  if (applyPromoBtn && promoInput) {
    applyPromoBtn.addEventListener('click', () => {
      const code = promoInput.value.trim().toUpperCase();
      if (SS_DATA.promoCodes[code]) {
        SS_Store.update(s => { s.appliedPromo = code; });
        if (promoMsg) promoMsg.innerHTML = `<span class="text-success small fw-semibold"><i class="fa-solid fa-check-circle"></i> Applied ${code}: ${SS_DATA.promoCodes[code].label}</span>`;
        SS_UI.toast(`Promo code ${code} applied!`, 'success');
        render();
      } else {
        if (promoMsg) promoMsg.innerHTML = `<span class="text-danger small">Invalid code. Try <strong>SKILL20</strong>, <strong>LEARN30</strong>, or <strong>FUTURE15</strong>.</span>`;
        SS_UI.toast('Invalid promo code.', 'warning');
      }
    });
  }

  render();
});
