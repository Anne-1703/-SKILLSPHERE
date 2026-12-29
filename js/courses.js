/* ==========================================================================
   SKILLSPHERE — All Courses Catalog Filtering, Sorting, Search & Pagination
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('coursesGrid');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const state = {
    search: params.get('search') || '',
    category: params.get('category') || 'all',
    level: params.get('level') || 'all',
    rating: parseFloat(params.get('rating') || '0'),
    priceType: params.get('price') || 'all',
    maxPrice: 1000,
    sort: 'popular',
    page: 1,
    perPage: 6
  };

  const searchInput = document.getElementById('catalogSearch');
  const suggestionBox = document.getElementById('catalogSuggestions');
  const categorySelect = document.getElementById('filterCategory');
  const levelSelect = document.getElementById('filterLevel');
  const ratingSelect = document.getElementById('filterRating');
  const priceRange = document.getElementById('filterMaxPrice');
  const priceRangeLabel = document.getElementById('filterMaxPriceLabel');
  const sortSelect = document.getElementById('sortCourses');
  const countLabel = document.getElementById('resultsCount');
  const paginationEl = document.getElementById('coursesPagination');
  const clearBtn = document.getElementById('clearFiltersBtn');

  /* Populate categories dynamically */
  if (categorySelect) {
    SS_DATA.categories.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name;
      categorySelect.appendChild(opt);
    });
    categorySelect.value = state.category;
  }

  if (searchInput) {
    searchInput.value = state.search;
    SS_UI.attachSearchSuggestions(searchInput, suggestionBox);
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value.trim();
      state.page = 1;
      render();
    });
  }

  if (categorySelect) categorySelect.addEventListener('change', () => { state.category = categorySelect.value; state.page = 1; render(); });
  if (levelSelect) levelSelect.addEventListener('change', () => { state.level = levelSelect.value; state.page = 1; render(); });
  if (ratingSelect) ratingSelect.addEventListener('change', () => { state.rating = parseFloat(ratingSelect.value); state.page = 1; render(); });
  if (sortSelect) sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; state.page = 1; render(); });

  document.querySelectorAll('input[name="priceType"]').forEach(radio => {
    if (radio.value === state.priceType) radio.checked = true;
    radio.addEventListener('change', () => {
      state.priceType = radio.value;
      state.page = 1;
      render();
    });
  });

  if (priceRange) {
    priceRange.addEventListener('input', () => {
      state.maxPrice = parseInt(priceRange.value, 10);
      if (priceRangeLabel) priceRangeLabel.textContent = '₹' + state.maxPrice.toLocaleString('en-IN');
      state.page = 1;
      render();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.search = '';
      state.category = 'all';
      state.level = 'all';
      state.rating = 0;
      state.priceType = 'all';
      state.maxPrice = 1000;
      state.sort = 'popular';
      state.page = 1;
      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'all';
      if (levelSelect) levelSelect.value = 'all';
      if (ratingSelect) ratingSelect.value = '0';
      if (priceRange) priceRange.value = '1000';
      if (priceRangeLabel) priceRangeLabel.textContent = '₹1,000';
      if (sortSelect) sortSelect.value = 'popular';
      const allRadio = document.querySelector('input[name="priceType"][value="all"]');
      if (allRadio) allRadio.checked = true;
      render();
      SS_UI.toast('All course filters cleared.', 'info');
    });
  }

  function getFiltered() {
    const q = state.search.toLowerCase();
    let list = SS_DATA.courses.filter(c => {
      const inst = SS_DATA.getInstructor(c.instructorId);
      if (q && !(c.title.toLowerCase().includes(q) || c.categoryName.toLowerCase().includes(q) || inst.name.toLowerCase().includes(q) || c.shortDesc.toLowerCase().includes(q))) return false;
      if (state.category !== 'all' && c.category !== state.category) return false;
      if (state.level !== 'all' && c.level !== state.level) return false;
      if (state.rating > 0 && c.rating < state.rating) return false;
      if (state.priceType === 'free' && !c.isFree) return false;
      if (state.priceType === 'paid' && c.isFree) return false;
      if (c.price > state.maxPrice) return false;
      return true;
    });

    if (state.sort === 'popular') list.sort((a, b) => b.students - a.students);
    else if (state.sort === 'newest') list.sort((a, b) => b.updated.localeCompare(a.updated));
    else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    else if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);

    return list;
  }

  function render() {
    const filtered = getFiltered();
    const totalPages = Math.max(1, Math.ceil(filtered.length / state.perPage));
    if (state.page > totalPages) state.page = totalPages;
    const start = (state.page - 1) * state.perPage;
    const slice = filtered.slice(start, start + state.perPage);

    if (countLabel) {
      countLabel.textContent = filtered.length === 1 ? '1 course found' : `${filtered.length} courses found`;
    }

    if (!slice.length) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="ss-empty-state">
            <div class="ss-empty-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
            <h4>No courses match your filters</h4>
            <p class="mb-3">Try broadening your search terms or clearing active filters to explore our full catalog.</p>
            <button type="button" class="btn btn-ss-primary" id="emptyClearBtn"><i class="fa-solid fa-rotate-left"></i> Clear All Filters</button>
          </div>
        </div>
      `;
      const emptyBtn = document.getElementById('emptyClearBtn');
      if (emptyBtn && clearBtn) emptyBtn.addEventListener('click', () => clearBtn.click());
      if (paginationEl) paginationEl.innerHTML = '';
      return;
    }

    grid.innerHTML = slice.map(c => `<div class="col-md-6 col-xl-4">${SS_UI.courseCardHtml(c)}</div>`).join('');

    if (paginationEl) {
      if (totalPages <= 1) {
        paginationEl.innerHTML = '';
      } else {
        let html = `<li class="page-item ${state.page === 1 ? 'disabled' : ''}"><a class="page-link" href="#" data-page="${state.page - 1}"><i class="fa-solid fa-chevron-left"></i></a></li>`;
        for (let i = 1; i <= totalPages; i++) {
          html += `<li class="page-item ${i === state.page ? 'active' : ''}"><a class="page-link" href="#" data-page="${i}">${i}</a></li>`;
        }
        html += `<li class="page-item ${state.page === totalPages ? 'disabled' : ''}"><a class="page-link" href="#" data-page="${state.page + 1}"><i class="fa-solid fa-chevron-right"></i></a></li>`;
        paginationEl.innerHTML = html;
        paginationEl.querySelectorAll('[data-page]').forEach(a => {
          a.addEventListener('click', (e) => {
            e.preventDefault();
            const p = parseInt(a.dataset.page, 10);
            if (p >= 1 && p <= totalPages) {
              state.page = p;
              render();
              grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        });
      }
    }
  }

  render();
});
