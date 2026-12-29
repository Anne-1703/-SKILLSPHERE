/* ==========================================================================
   SKILLSPHERE — Certificates Generator & Printable Preview
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const listEl = document.getElementById('certificatesList');
  if (!listEl) return;

  SS_UI.renderDashSidebar('certificates');

  const state = SS_Store.getState();
  const completed = state.enrolled
    .map(en => {
      const course = SS_DATA.getCourse(en.courseId);
      const p = SS_Store.getCourseProgress(en.courseId);
      return course && p.pct === 100 ? { course, enrolledAt: en.enrolledAt } : null;
    })
    .filter(Boolean);

  const previewEl = document.getElementById('certificatePreviewArea');
  const params = new URLSearchParams(window.location.search);
  let activeId = params.get('course') || (completed[0] ? completed[0].course.id : null);

  function renderPreview(course) {
    if (!previewEl || !course) {
      if (previewEl) previewEl.innerHTML = '';
      return;
    }
    const inst = SS_DATA.getInstructor(course.instructorId);
    const certId = 'SS-DEMO-' + course.id.slice(0, 4).toUpperCase() + '-2026-' + Math.abs(course.title.length * 137);
    const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    previewEl.innerHTML = `
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3 no-print">
        <h5 class="fw-bold mb-0">Certificate Preview</h5>
        <button type="button" class="btn btn-ss-primary btn-sm" onclick="window.print()">
          <i class="fa-solid fa-print"></i> Print / Save as PDF
        </button>
      </div>
      <div class="ss-print-area">
        <div class="ss-certificate-frame">
          <div class="d-inline-flex align-items-center gap-2 mb-3">
            <span class="ss-brand-mark"><i class="fa-solid fa-graduation-cap"></i></span>
            <span class="fw-extrabold fs-4" style="letter-spacing:-0.02em;color:#172033;">SKILL<span style="color:#4338CA;">SPHERE</span></span>
          </div>
          <div class="text-uppercase fw-bold small mb-2" style="letter-spacing:0.14em;color:#7C3AED;">Certificate of Completion · Demo</div>
          <p class="small mb-3" style="color:#64748B;">This certifies that</p>
          <h2 class="fw-extrabold mb-3" style="font-size:clamp(1.7rem,3vw,2.6rem);color:#172033;">${state.user.name}</h2>
          <p class="mb-2" style="color:#64748B;">has successfully completed all lessons in</p>
          <h3 class="fw-bold mb-4" style="color:#4338CA;">${course.title}</h3>
          <div class="d-flex flex-wrap justify-content-center gap-4 small mb-4" style="color:#475569;">
            <span><strong>Duration:</strong> ${course.duration}</span>
            <span><strong>Date:</strong> ${today}</span>
            <span><strong>Certificate ID:</strong> ${certId}</span>
          </div>
          <div class="row justify-content-center align-items-end pt-3 mt-2 border-top" style="max-width:520px;margin:0 auto;border-color:#E2E8F0!important;">
            <div class="col-6">
              <div class="fw-bold" style="color:#172033;">${inst.name}</div>
              <div class="small" style="color:#64748B;">${inst.role}</div>
            </div>
            <div class="col-6">
              <div class="fw-bold" style="color:#4338CA;">SKILLSPHERE Academy</div>
              <div class="small" style="color:#64748B;">Learn Today. Build Tomorrow.</div>
            </div>
          </div>
          <div class="mt-4 small" style="color:#94A3B8;font-size:0.72rem;">Illustrative frontend demo certificate generated inside the browser.</div>
        </div>
      </div>
    `;
  }

  if (!completed.length) {
    listEl.innerHTML = `
      <div class="ss-empty-state">
        <div class="ss-empty-icon"><i class="fa-solid fa-certificate"></i></div>
        <h4>No certificates unlocked yet</h4>
        <p class="mb-3">Complete 100% of lessons inside any enrolled course to unlock its printable certificate.</p>
        <a href="dashboard.html" class="btn btn-ss-primary">Go to My Courses</a>
      </div>
    `;
    renderPreview(null);
    return;
  }

  listEl.innerHTML = completed.map(({ course }) => `
    <div class="col-md-6">
      <div class="ss-panel h-auto d-flex align-items-center gap-3 ${activeId === course.id ? 'border-primary' : ''}">
        <img src="${course.thumbnail}" alt="${course.title}" class="rounded-3 object-fit-cover" style="width:92px;height:62px;">
        <div class="flex-grow-1 min-w-0">
          <div class="badge bg-success-subtle text-success mb-1"><i class="fa-solid fa-circle-check"></i> Completed</div>
          <div class="fw-bold small text-truncate">${course.title}</div>
        </div>
        <button type="button" class="btn btn-ss-soft btn-sm" data-view-cert="${course.id}">Preview</button>
      </div>
    </div>
  `).join('');

  listEl.querySelectorAll('[data-view-cert]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeId = btn.dataset.viewCert;
      const c = SS_DATA.getCourse(activeId);
      renderPreview(c);
    });
  });

  renderPreview(SS_DATA.getCourse(activeId) || completed[0].course);
});
