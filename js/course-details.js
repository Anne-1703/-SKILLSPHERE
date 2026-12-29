/* ==========================================================================
   SKILLSPHERE — Course Details Page Dynamic Renderer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('courseDetailsRoot');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const courseId = params.get('id') || SS_DATA.courses[0].id;
  const course = SS_DATA.getCourse(courseId) || SS_DATA.courses[0];
  const inst = SS_DATA.getInstructor(course.instructorId);
  const enrolled = SS_Store.isEnrolled(course.id);
  const wishlisted = SS_Store.isWishlisted(course.id);
  const progress = SS_Store.getCourseProgress(course.id);
  const allLessons = SS_DATA.getCourseLessons(course);
  const related = SS_DATA.courses.filter(c => c.id !== course.id && (c.category === course.category || c.level === course.level)).slice(0, 3);

  document.title = `${course.title} — SKILLSPHERE`;

  const syllabusHtml = course.modules.map((m, mi) => `
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button ${mi > 0 ? 'collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#mod-${mi}">
          <span class="me-auto">${m.title}</span>
          <span class="badge bg-primary-subtle text-primary me-3 fw-semibold">${m.lessons.length} lessons</span>
        </button>
      </h2>
      <div id="mod-${mi}" class="accordion-collapse collapse ${mi === 0 ? 'show' : ''}" data-bs-parent="#syllabusAccordion">
        <div class="accordion-body p-0">
          ${m.lessons.map(l => `
            <a href="learning-player.html?course=${course.id}&lesson=${l.id}" class="d-flex align-items-center gap-3 px-4 py-3 border-bottom text-decoration-none" style="border-color:var(--ss-border-light)!important;color:var(--ss-text);">
              <i class="${l.type === 'quiz' ? 'fa-solid fa-circle-question text-warning' : l.type === 'project' ? 'fa-solid fa-laptop-code text-info' : 'fa-regular fa-circle-play text-primary'}"></i>
              <div class="flex-grow-1">
                <div class="fw-semibold small">${l.title}</div>
                <div class="ss-text-secondary" style="font-size:0.78rem;">${l.desc}</div>
              </div>
              <span class="small ss-text-secondary text-nowrap">${l.duration}</span>
            </a>
          `).join('')}
        </div>
      </div>
    </div>
  `).join('');

  const reviewsHtml = SS_DATA.testimonials.slice(0, 3).map(r => `
    <div class="p-3 rounded-3 border mb-3" style="border-color:var(--ss-border-light)!important;background:var(--ss-bg-alt);">
      <div class="d-flex align-items-center gap-3 mb-2">
        <img src="${r.photo}" alt="${r.name}" class="ss-avatar-sm">
        <div>
          <div class="fw-bold small">${r.name}</div>
          <div class="ss-stars small">${'<i class="fa-solid fa-star"></i>'.repeat(r.rating)} <span class="ss-text-secondary ms-1">Verified demo learner</span></div>
        </div>
      </div>
      <p class="small mb-0">${r.quote}</p>
    </div>
  `).join('');

  const faqsHtml = (course.faqs || []).map((f, fi) => `
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq-${fi}">${f.q}</button>
      </h2>
      <div id="faq-${fi}" class="accordion-collapse collapse" data-bs-parent="#courseFaqAccordion">
        <div class="accordion-body">${f.a}</div>
      </div>
    </div>
  `).join('');

  root.innerHTML = `
    <section class="ss-page-header">
      <div class="container">
        <div class="ss-breadcrumb">
          <a href="index.html">Home</a> <i class="fa-solid fa-chevron-right fa-2xs"></i>
          <a href="courses.html">Courses</a> <i class="fa-solid fa-chevron-right fa-2xs"></i>
          <a href="courses.html?category=${course.category}">${course.categoryName}</a> <i class="fa-solid fa-chevron-right fa-2xs"></i>
          <span class="fw-semibold">${course.title}</span>
        </div>

        <div class="row g-4 align-items-start">
          <div class="col-lg-8">
            <div class="d-flex flex-wrap gap-2 mb-3">
              <span class="ss-course-badge position-static ${SS_UI.badgeClass(course.badge)}">${course.badge}</span>
              <span class="ss-chip">${course.categoryName}</span>
              <span class="ss-chip ss-chip-level">${course.level}</span>
            </div>
            <h1 class="fw-extrabold mb-3" style="font-size:clamp(1.8rem,3.4vw,2.6rem);">${course.title}</h1>
            <p class="fs-6 mb-3" style="max-width:680px;">${course.shortDesc}</p>

            <div class="d-flex flex-wrap align-items-center gap-4 small mb-3">
              <div class="ss-rating"><span>${course.rating.toFixed(1)}</span> ${SS_UI.starsHtml(course.rating)} <span class="ss-text-secondary fw-normal">(${course.reviews.toLocaleString()} reviews)</span></div>
              <span><i class="fa-solid fa-user-group text-primary me-1"></i> ${course.students.toLocaleString()} enrolled</span>
              <span><i class="fa-regular fa-clock text-primary me-1"></i> ${course.duration}</span>
              <span><i class="fa-regular fa-circle-play text-primary me-1"></i> ${allLessons.length} lessons</span>
            </div>

            <div class="d-flex align-items-center gap-2">
              <img src="${inst.photo}" alt="${inst.name}" class="ss-avatar-sm">
              <span class="small">Created by <a href="instructor-details.html?id=${inst.id}" class="fw-bold">${inst.name}</a> · ${inst.role}</span>
            </div>
          </div>

          <div class="col-lg-4">
            <div class="ss-card p-3 shadow-lg" style="position:sticky;top:calc(var(--ss-nav-height) + 18px);">
              <div class="position-relative rounded-3 overflow-hidden mb-3" style="aspect-ratio:16/10;">
                <img src="${course.thumbnail}" alt="${course.title}" class="w-100 h-100 object-fit-cover">
                <a href="learning-player.html?course=${course.id}" class="position-absolute top-50 start-50 translate-middle btn btn-light rounded-circle shadow-lg d-flex align-items-center justify-content-center" style="width:58px;height:58px;" title="Preview Video Lesson">
                  <i class="fa-solid fa-play text-primary fs-5 ms-1"></i>
                </a>
              </div>

              ${enrolled ? `
                <div class="mb-3 p-3 rounded-3" style="background:var(--ss-success-soft);">
                  <div class="d-flex justify-content-between small fw-bold mb-1">
                    <span class="text-success"><i class="fa-solid fa-circle-check"></i> Enrolled</span>
                    <span>${progress.pct}% Complete</span>
                  </div>
                  <div class="ss-progress"><div class="ss-progress-bar success" style="width:${progress.pct}%"></div></div>
                </div>
                <a href="learning-player.html?course=${course.id}" class="btn btn-ss-primary w-100 mb-2 py-2"><i class="fa-solid fa-play"></i> Continue Learning</a>
                <a href="quiz.html?course=${course.id}" class="btn btn-ss-outline w-100 mb-2"><i class="fa-solid fa-circle-question"></i> Take Course Quiz</a>
              ` : `
                <div class="d-flex align-items-baseline gap-2 mb-3">
                  <span class="fs-2 fw-extrabold ${course.isFree ? 'text-success' : ''}">${SS_UI.formatPrice(course.price)}</span>
                  <span class="ss-price-old fs-6">${SS_UI.formatPrice(course.originalPrice)}</span>
                  ${!course.isFree ? `<span class="badge bg-success-subtle text-success ms-auto">Save ${Math.round((1 - course.price / course.originalPrice) * 100)}%</span>` : ''}
                </div>
                <button type="button" class="btn btn-ss-primary w-100 mb-2 py-2" data-enroll="${course.id}">Enrol Now (Demo)</button>
                ${!course.isFree ? `<button type="button" class="btn btn-ss-soft w-100 mb-2" data-add-cart="${course.id}"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>` : ''}
              `}

              <button type="button" class="btn btn-ss-outline w-100 ${wishlisted ? 'active' : ''}" data-wishlist="${course.id}">
                <i class="${wishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i> ${wishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </button>

              <ul class="list-unstyled small ss-text-secondary mt-3 mb-0 d-grid gap-2">
                <li><i class="fa-solid fa-video text-primary me-2"></i> ${course.duration} on-demand video preview</li>
                <li><i class="fa-solid fa-file-lines text-primary me-2"></i> Downloadable study notes</li>
                <li><i class="fa-solid fa-certificate text-primary me-2"></i> Printable demo certificate</li>
                <li><i class="fa-solid fa-mobile-screen text-primary me-2"></i> Full mobile & desktop access</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="ss-section-sm">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-8">
            <div class="ss-panel mb-4 h-auto">
              <h4 class="fw-bold mb-3">What You Will Learn</h4>
              <div class="row g-3">
                ${course.outcomes.map(o => `
                  <div class="col-md-6 d-flex gap-2 small">
                    <i class="fa-solid fa-circle-check text-success mt-1"></i>
                    <span>${o}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="ss-panel mb-4 h-auto">
              <h4 class="fw-bold mb-3">Course Overview</h4>
              <p>${course.description}</p>
              <h6 class="fw-bold mt-4 mb-2">Prerequisites</h6>
              <ul class="small ss-text-secondary mb-3">${course.prerequisites.map(p => `<li>${p}</li>`).join('')}</ul>
              <h6 class="fw-bold mb-2">Skills You Will Gain</h6>
              <div class="d-flex flex-wrap gap-2">${course.skills.map(s => `<span class="ss-chip">${s}</span>`).join('')}</div>
            </div>

            <div class="ss-panel mb-4 h-auto">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <h4 class="fw-bold mb-0">Course Syllabus</h4>
                <span class="small ss-text-secondary">${course.modules.length} modules · ${allLessons.length} lessons · ${course.duration}</span>
              </div>
              <div class="accordion ss-accordion" id="syllabusAccordion">${syllabusHtml}</div>
            </div>

            <div class="ss-panel mb-4 h-auto">
              <h4 class="fw-bold mb-3">Your Instructor</h4>
              <div class="d-flex flex-column flex-sm-row gap-3 align-items-sm-center">
                <img src="${inst.photo}" alt="${inst.name}" class="ss-avatar-lg">
                <div>
                  <h5 class="fw-bold mb-1"><a href="instructor-details.html?id=${inst.id}">${inst.name}</a></h5>
                  <div class="small text-primary fw-semibold mb-2">${inst.role} · ${inst.experience}</div>
                  <p class="small mb-2">${inst.bio}</p>
                  <div class="d-flex flex-wrap gap-3 small ss-text-secondary">
                    <span><i class="fa-solid fa-star text-warning"></i> ${inst.rating} rating</span>
                    <span><i class="fa-solid fa-users text-primary"></i> ${inst.students.toLocaleString()} students</span>
                    <span><i class="fa-solid fa-book text-primary"></i> ${inst.courses} courses</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="ss-panel mb-4 h-auto">
              <h4 class="fw-bold mb-3">Student Reviews</h4>
              ${reviewsHtml}
            </div>

            <div class="ss-panel h-auto">
              <h4 class="fw-bold mb-3">Frequently Asked Questions</h4>
              <div class="accordion ss-accordion" id="courseFaqAccordion">${faqsHtml}</div>
            </div>
          </div>
        </div>

        <div class="mt-5 pt-3">
          <div class="d-flex align-items-center justify-content-between mb-4">
            <h3 class="fw-bold mb-0">Related Courses</h3>
            <a href="courses.html" class="btn btn-ss-outline btn-sm">Browse All</a>
          </div>
          <div class="row g-4">
            ${related.map(c => `<div class="col-md-6 col-lg-4">${SS_UI.courseCardHtml(c)}</div>`).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
});
