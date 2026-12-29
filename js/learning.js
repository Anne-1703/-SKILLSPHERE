/* ==========================================================================
   SKILLSPHERE — Course Learning Player Controller
   Handles video preview, lesson navigation, mark completed, progress sync,
   download notes demo, and certificate unlock feedback.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const playerRoot = document.getElementById('learningPlayerRoot');
  if (!playerRoot) return;

  const params = new URLSearchParams(window.location.search);
  const state = SS_Store.getState();
  const defaultCourseId = state.enrolled[0]?.courseId || SS_DATA.courses[0].id;
  const courseId = params.get('course') || defaultCourseId;
  const course = SS_DATA.getCourse(courseId) || SS_DATA.courses[0];
  const inst = SS_DATA.getInstructor(course.instructorId);
  const lessons = SS_DATA.getCourseLessons(course);

  if (!SS_Store.isEnrolled(course.id)) {
    SS_Store.enrollCourse(course.id);
    SS_UI.toast(`Auto-enrolled in "${course.title}" for demo learning.`, 'info');
  }

  let currentLessonId = params.get('lesson') || SS_Store.getEnrollment(course.id)?.lastLessonId || lessons[0].id;
  if (!lessons.some(l => l.id === currentLessonId)) currentLessonId = lessons[0].id;

  document.title = `Learning: ${course.title} — SKILLSPHERE`;

  function render() {
    const en = SS_Store.getEnrollment(course.id);
    const doneSet = new Set(en ? en.completedLessons : []);
    const idx = lessons.findIndex(l => l.id === currentLessonId);
    const lesson = lessons[idx] || lessons[0];
    const pct = lessons.length ? Math.round((doneSet.size / lessons.length) * 100) : 0;
    const isDone = doneSet.has(lesson.id);

    const sidebarHtml = course.modules.map((m, mi) => `
      <div class="accordion-item border-0 rounded-0 border-bottom" style="border-color:var(--ss-border-light)!important;">
        <h2 class="accordion-header">
          <button class="accordion-button ${mi === lesson.moduleIndex ? '' : 'collapsed'} py-3 px-3" type="button" data-bs-toggle="collapse" data-bs-target="#pl-mod-${mi}">
            <div class="pe-2">
              <div class="fw-bold small">${m.title}</div>
              <div class="ss-text-secondary fw-normal" style="font-size:0.74rem;">${m.lessons.filter(x => doneSet.has(x.id)).length} / ${m.lessons.length} completed</div>
            </div>
          </button>
        </h2>
        <div id="pl-mod-${mi}" class="accordion-collapse collapse ${mi === lesson.moduleIndex ? 'show' : ''}">
          <div class="accordion-body p-0">
            ${m.lessons.map(l => `
              <button type="button" class="ss-lesson-item ${l.id === lesson.id ? 'active' : ''} ${doneSet.has(l.id) ? 'completed' : ''}" data-select-lesson="${l.id}">
                <span class="ss-lesson-status">${doneSet.has(l.id) ? '<i class="fa-solid fa-check"></i>' : '<i class="fa-solid fa-play" style="font-size:0.55rem;"></i>'}</span>
                <div class="flex-grow-1 min-w-0">
                  <div class="small fw-semibold text-truncate">${l.title}</div>
                  <div class="ss-text-secondary" style="font-size:0.73rem;">${l.duration} · ${l.type.toUpperCase()}</div>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `).join('');

    playerRoot.innerHTML = `
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <div class="ss-breadcrumb mb-1">
            <a href="dashboard.html">Dashboard</a> <i class="fa-solid fa-chevron-right fa-2xs"></i>
            <a href="course-details.html?id=${course.id}">${course.title}</a>
          </div>
          <h3 class="fw-bold mb-0">${lesson.title}</h3>
        </div>
        <div class="d-flex align-items-center gap-3">
          <div style="min-width:170px;">
            <div class="d-flex justify-content-between small fw-bold mb-1">
              <span>Course Progress</span>
              <span class="text-primary">${pct}%</span>
            </div>
            <div class="ss-progress"><div class="ss-progress-bar ${pct === 100 ? 'success' : ''}" style="width:${pct}%"></div></div>
          </div>
          ${pct === 100 ? `<a href="certificates.html?course=${course.id}" class="btn btn-ss-primary btn-sm"><i class="fa-solid fa-certificate"></i> View Certificate</a>` : ''}
        </div>
      </div>

      <div class="ss-player-grid">
        <div>
          <div class="ss-video-frame mb-4">
            <video controls poster="images/banners/video-poster.jpg" preload="metadata">
              <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4">
              Your browser does not support HTML5 video playback.
            </video>
          </div>

          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
            <div class="d-flex gap-2">
              <button type="button" class="btn btn-ss-outline btn-sm" id="prevLessonBtn" ${idx <= 0 ? 'disabled' : ''}>
                <i class="fa-solid fa-arrow-left"></i> Previous
              </button>
              <button type="button" class="btn btn-ss-outline btn-sm" id="nextLessonBtn" ${idx >= lessons.length - 1 ? 'disabled' : ''}>
                Next <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
            <div class="d-flex flex-wrap gap-2">
              <button type="button" class="btn ${isDone ? 'btn-success' : 'btn-ss-primary'} btn-sm" id="toggleCompleteBtn">
                <i class="fa-solid ${isDone ? 'fa-circle-check' : 'fa-check'}"></i> ${isDone ? 'Completed' : 'Mark as Completed'}
              </button>
              <button type="button" class="btn btn-ss-soft btn-sm" id="downloadNotesBtn">
                <i class="fa-solid fa-download"></i> Download Notes
              </button>
              <a href="quiz.html?course=${course.id}" class="btn btn-ss-outline btn-sm">
                <i class="fa-solid fa-circle-question"></i> Take Quiz
              </a>
            </div>
          </div>

          <div class="ss-panel h-auto mb-4">
            <h5 class="fw-bold mb-2">About This Lesson</h5>
            <p class="mb-3">${lesson.desc}</p>
            <div class="d-flex align-items-center gap-3 pt-3 border-top" style="border-color:var(--ss-border-light)!important;">
              <img src="${inst.photo}" alt="${inst.name}" class="ss-avatar-md">
              <div>
                <div class="fw-bold"><a href="instructor-details.html?id=${inst.id}">${inst.name}</a></div>
                <div class="small ss-text-secondary">${inst.role}</div>
              </div>
            </div>
          </div>

          <div class="ss-panel h-auto">
            <h5 class="fw-bold mb-3">Learning Resources</h5>
            <div class="row g-3">
              <div class="col-md-6">
                <div class="p-3 rounded-3 border d-flex align-items-center gap-3" style="border-color:var(--ss-border-light)!important;background:var(--ss-bg-alt);">
                  <i class="fa-solid fa-file-pdf text-danger fs-4"></i>
                  <div class="flex-grow-1 min-w-0">
                    <div class="fw-bold small text-truncate">${lesson.title} — Cheat Sheet</div>
                    <div class="ss-text-secondary" style="font-size:0.74rem;">Demo study summary · TXT</div>
                  </div>
                  <button type="button" class="btn btn-ss-outline btn-sm" data-dl-note="${lesson.title}">Save</button>
                </div>
              </div>
              <div class="col-md-6">
                <div class="p-3 rounded-3 border d-flex align-items-center gap-3" style="border-color:var(--ss-border-light)!important;background:var(--ss-bg-alt);">
                  <i class="fa-solid fa-code text-primary fs-4"></i>
                  <div class="flex-grow-1 min-w-0">
                    <div class="fw-bold small text-truncate">Practice Lab Checklist</div>
                    <div class="ss-text-secondary" style="font-size:0.74rem;">Interactive guide · TXT</div>
                  </div>
                  <button type="button" class="btn btn-ss-outline btn-sm" data-dl-note="Lab Checklist - ${course.title}">Save</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside class="ss-curriculum-sidebar">
          <div class="p-3 border-bottom d-flex align-items-center justify-content-between" style="border-color:var(--ss-border-light)!important;">
            <span class="fw-bold small"><i class="fa-solid fa-list-ul text-primary me-1"></i> Course Curriculum</span>
            <span class="badge bg-primary-subtle text-primary">${doneSet.size}/${lessons.length}</span>
          </div>
          <div class="ss-curriculum-scroll">
            <div class="accordion ss-accordion">${sidebarHtml}</div>
          </div>
        </aside>
      </div>
    `;

    playerRoot.querySelectorAll('[data-select-lesson]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentLessonId = btn.dataset.selectLesson;
        SS_Store.update(s => {
          const e = s.enrolled.find(x => x.courseId === course.id);
          if (e) e.lastLessonId = currentLessonId;
        });
        render();
      });
    });

    const prevBtn = document.getElementById('prevLessonBtn');
    const nextBtn = document.getElementById('nextLessonBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => { if (idx > 0) { currentLessonId = lessons[idx - 1].id; render(); } });
    if (nextBtn) nextBtn.addEventListener('click', () => { if (idx < lessons.length - 1) { currentLessonId = lessons[idx + 1].id; render(); } });

    const toggleBtn = document.getElementById('toggleCompleteBtn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const res = SS_Store.toggleLessonComplete(course.id, lesson.id);
        if (res.justFinished) {
          SS_UI.toast('🎉 Course complete! Your certificate is now unlocked.', 'success', 'Congratulations!');
        } else if (res.completed) {
          SS_UI.toast(`Marked "${lesson.title}" complete (+25 pts).`, 'success');
        } else {
          SS_UI.toast('Lesson marked as incomplete.', 'info');
        }
        render();
      });
    }

    const triggerDownload = (title) => {
      const content = `SKILLSPHERE STUDY NOTES (DEMO)\nCourse: ${course.title}\nLesson: ${title}\nInstructor: ${inst.name}\n\nSummary:\n${lesson.desc}\n\nKey Reminder:\nPractice consistently and take the course quiz to earn your completion certificate!`;
      const blob = new Blob([content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-notes.txt`;
      a.click();
      URL.revokeObjectURL(url);
      SS_UI.toast('Demo study notes downloaded.', 'success');
    };

    const dlMain = document.getElementById('downloadNotesBtn');
    if (dlMain) dlMain.addEventListener('click', () => triggerDownload(lesson.title));
    playerRoot.querySelectorAll('[data-dl-note]').forEach(b => {
      b.addEventListener('click', () => triggerDownload(b.dataset.dlNote));
    });
  }

  render();
});
