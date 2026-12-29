/* ==========================================================================
   SKILLSPHERE — Wishlist Page Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('wishlistGrid');
  if (!grid) return;

  if (document.getElementById('ss-dash-sidebar-mount')) {
    SS_UI.renderDashSidebar('wishlist');
  }

  function render() {
    const ids = SS_Store.getState().wishlist;
    const countEl = document.getElementById('wishlistCountLabel');
    if (countEl) countEl.textContent = `${ids.length} saved ${ids.length === 1 ? 'course' : 'courses'}`;

    if (!ids.length) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="ss-empty-state">
            <div class="ss-empty-icon"><i class="fa-regular fa-heart"></i></div>
            <h4>Your wishlist is empty</h4>
            <p class="mb-3">Save courses you are interested in and compare them anytime before enrolling.</p>
            <a href="courses.html" class="btn btn-ss-primary">Explore Courses</a>
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = ids.map(id => {
      const c = SS_DATA.getCourse(id);
      if (!c) return '';
      const inst = SS_DATA.getInstructor(c.instructorId);
      const enrolled = SS_Store.isEnrolled(c.id);
      return `
        <div class="col-md-6 col-xl-4">
          <article class="ss-course-card">
            <div class="ss-course-thumb">
              <a href="course-details.html?id=${c.id}"><img src="${c.thumbnail}" alt="${c.title}" loading="lazy"></a>
              <span class="ss-course-badge ${SS_UI.badgeClass(c.badge)}">${c.badge}</span>
            </div>
            <div class="ss-course-body">
              <span class="ss-chip align-self-start mb-2">${c.categoryName}</span>
              <h5 class="ss-course-title"><a href="course-details.html?id=${c.id}">${c.title}</a></h5>
              <div class="small ss-text-secondary mb-2">${inst.name}</div>
              <div class="ss-rating mb-3"><span>${c.rating.toFixed(1)}</span> ${SS_UI.starsHtml(c.rating)} <span class="ss-text-secondary fw-normal small">(${c.reviews.toLocaleString()})</span></div>
              <div class="ss-price-row mb-3 mt-auto">
                <span class="ss-price ${c.isFree ? 'ss-price-free' : ''}">${SS_UI.formatPrice(c.price)}</span>
                <span class="ss-price-old">${SS_UI.formatPrice(c.originalPrice)}</span>
              </div>
              <div class="d-grid gap-2">
                ${enrolled
                  ? `<a href="learning-player.html?course=${c.id}" class="btn btn-ss-primary btn-sm">Continue Learning</a>`
                  : c.isFree
                    ? `<button type="button" class="btn btn-ss-primary btn-sm" data-enroll="${c.id}">Enrol Free</button>`
                    : `<button type="button" class="btn btn-ss-primary btn-sm" data-move-cart="${c.id}"><i class="fa-solid fa-cart-plus"></i> Move to Cart</button>`
                }
                <div class="d-flex gap-2">
                  <a href="course-details.html?id=${c.id}" class="btn btn-ss-outline btn-sm flex-grow-1">Details</a>
                  <button type="button" class="btn btn-ss-outline btn-sm text-danger" data-remove-wish="${c.id}"><i class="fa-solid fa-trash-can"></i></button>
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-remove-wish]').forEach(btn => {
      btn.addEventListener('click', () => {
        SS_Store.toggleWishlist(btn.dataset.removeWish);
        SS_UI.updateCounts();
        if (document.getElementById('ss-dash-sidebar-mount')) SS_UI.renderDashSidebar('wishlist');
        SS_UI.toast('Removed from wishlist.', 'info');
        render();
      });
    });

    grid.querySelectorAll('[data-move-cart]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.moveCart;
        SS_Store.addToCart(cid);
        SS_Store.toggleWishlist(cid);
        SS_UI.updateCounts();
        if (document.getElementById('ss-dash-sidebar-mount')) SS_UI.renderDashSidebar('wishlist');
        SS_UI.toast('Moved course to your shopping cart!', 'success');
        render();
      });
    });
  }

  window.addEventListener('ss-enrolled-changed', render);
  render();
});
