/* ==========================================================================
   SKILLSPHERE — My Learning Dashboard & Chart.js Analytics
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('ssDashWelcomeName')) return;

  SS_UI.renderDashSidebar('overview');

  let charts = [];

  function renderDashboard() {
    const state = SS_Store.getState();
    const stats = SS_Store.computeStats();

    document.getElementById('ssDashWelcomeName').textContent = state.user.name.split(' ')[0];
    document.getElementById('ssDashAvatar').src = state.user.avatar;
    document.getElementById('kpiEnrolled').textContent = stats.enrolledCount;
    document.getElementById('kpiCompleted').textContent = stats.completedCourses;
    document.getElementById('kpiHours').textContent = stats.learningHours + 'h';
    document.getElementById('kpiProgress').textContent = stats.overallProgress + '%';
    document.getElementById('kpiStreak').textContent = stats.streakDays + ' Days';
    document.getElementById('kpiPoints').textContent = stats.points.toLocaleString() + ' pts';

    /* My Enrolled Courses */
    const myCoursesEl = document.getElementById('dashMyCourses');
    if (myCoursesEl) {
      if (!state.enrolled.length) {
        myCoursesEl.innerHTML = `<div class="col-12"><div class="ss-empty-state"><div class="ss-empty-icon"><i class="fa-solid fa-book-open"></i></div><h5>No courses enrolled yet</h5><p>Explore our catalog and enroll in your first course.</p><a href="courses.html" class="btn btn-ss-primary">Explore Courses</a></div></div>`;
      } else {
        myCoursesEl.innerHTML = state.enrolled.map(en => {
          const c = SS_DATA.getCourse(en.courseId);
          if (!c) return '';
          const inst = SS_DATA.getInstructor(c.instructorId);
          const p = SS_Store.getCourseProgress(c.id);
          return `
            <div class="col-md-6 col-xl-4">
              <div class="ss-course-card">
                <div class="ss-course-thumb">
                  <img src="${c.thumbnail}" alt="${c.title}" loading="lazy">
                  <span class="ss-course-badge ${p.pct === 100 ? 'ss-badge-free' : 'ss-badge-trending'}">${p.pct === 100 ? 'Completed' : 'In Progress'}</span>
                </div>
                <div class="ss-course-body">
                  <h5 class="fw-bold mb-1" style="font-size:0.98rem;">${c.title}</h5>
                  <div class="small ss-text-secondary mb-3">${inst.name}</div>
                  <div class="d-flex justify-content-between small fw-semibold mb-1">
                    <span>${p.done} / ${p.total} lessons</span>
                    <span class="text-primary">${p.pct}%</span>
                  </div>
                  <div class="ss-progress mb-3"><div class="ss-progress-bar ${p.pct === 100 ? 'success' : ''}" style="width:${p.pct}%"></div></div>
                  <div class="d-flex gap-2 mt-auto">
                    <a href="learning-player.html?course=${c.id}" class="btn btn-ss-primary btn-sm flex-grow-1"><i class="fa-solid fa-play"></i> ${p.pct === 100 ? 'Review' : 'Continue'}</a>
                    ${p.pct === 100
                      ? `<a href="certificates.html?course=${c.id}" class="btn btn-ss-outline btn-sm" title="Certificate"><i class="fa-solid fa-certificate text-success"></i></a>`
                      : `<a href="quiz.html?course=${c.id}" class="btn btn-ss-outline btn-sm" title="Quiz"><i class="fa-solid fa-circle-question"></i></a>`
                    }
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    /* Recommendations (rule-based) */
    const recEl = document.getElementById('dashRecommended');
    if (recEl) {
      const recs = SS_Store.getRecommendations(3);
      recEl.innerHTML = recs.map(c => `<div class="col-md-6 col-xl-4">${SS_UI.courseCardHtml(c)}</div>`).join('');
    }

    /* Earned Badges Preview */
    const badgeEl = document.getElementById('dashBadges');
    if (badgeEl) {
      badgeEl.innerHTML = SS_DATA.badges.slice(0, 4).map(b => {
        const unlocked = stats.unlockedBadges.includes(b.id);
        return `
          <div class="col-6 col-sm-3">
            <div class="text-center p-2 rounded-3 border ${unlocked ? '' : 'opacity-50'}" style="border-color:var(--ss-border-light)!important;">
              <div class="rounded-circle d-inline-flex align-items-center justify-content-center mb-2 text-white" style="width:44px;height:44px;background:${unlocked ? b.color : '#64748B'};">
                <i class="${b.icon}"></i>
              </div>
              <div class="fw-bold" style="font-size:0.78rem;">${b.title}</div>
            </div>
          </div>
        `;
      }).join('');
    }

    /* Notifications */
    const notifEl = document.getElementById('dashNotifications');
    if (notifEl) {
      notifEl.innerHTML = state.notifications.slice(0, 5).map(n => `
        <div class="ss-notification-item ${n.unread ? 'unread' : ''}">
          <div class="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0" style="width:36px;height:36px;background:${n.color};">
            <i class="${n.icon} small"></i>
          </div>
          <div class="flex-grow-1 min-w-0">
            <div class="fw-bold small">${n.title}</div>
            <div class="ss-text-secondary" style="font-size:0.8rem;">${n.text}</div>
            <div class="ss-text-muted mt-1" style="font-size:0.72rem;">${n.time}</div>
          </div>
        </div>
      `).join('');
    }

    renderCharts(state, stats);
  }

  function renderCharts(state, stats) {
    if (typeof Chart === 'undefined') return;
    charts.forEach(ch => ch.destroy());
    charts = [];

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#CBD5E1' : '#475569';
    const gridColor = isDark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.06)';

    const ctx1 = document.getElementById('weeklyActivityChart');
    if (ctx1) {
      charts.push(new Chart(ctx1, {
        type: 'bar',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Learning Hours',
            data: state.learningHoursWeekly,
            backgroundColor: '#4338CA',
            hoverBackgroundColor: '#7C3AED',
            borderRadius: 8,
            maxBarThickness: 32
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: textColor } },
            x: { grid: { display: false }, ticks: { color: textColor } }
          }
        }
      }));
    }

    const ctx2 = document.getElementById('completionChart');
    if (ctx2) {
      const done = stats.completedCourses;
      const inProg = Math.max(0, stats.enrolledCount - done);
      charts.push(new Chart(ctx2, {
        type: 'doughnut',
        data: {
          labels: ['Completed', 'In Progress', 'Saved'],
          datasets: [{
            data: [done || 0, inProg || 0, state.wishlist.length || 0],
            backgroundColor: ['#10B981', '#4338CA', '#06B6D4'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '68%',
          plugins: {
            legend: { position: 'bottom', labels: { color: textColor, padding: 16 } }
          }
        }
      }));
    }

    const ctx3 = document.getElementById('quizPerformanceChart');
    if (ctx3) {
      const labels = state.quizHistory.length ? state.quizHistory.map(q => q.title.replace(' Quiz', '')) : ['Sample'];
      const scores = state.quizHistory.length ? state.quizHistory.map(q => q.score) : [0];
      charts.push(new Chart(ctx3, {
        type: 'line',
        data: {
          labels: [...labels, 'Target'],
          datasets: [{
            label: 'Quiz Score %',
            data: [...scores, 95],
            borderColor: '#7C3AED',
            backgroundColor: 'rgba(124,58,237,0.14)',
            tension: 0.35,
            fill: true,
            pointRadius: 5,
            pointBackgroundColor: '#4338CA'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: textColor } },
            x: { grid: { display: false }, ticks: { color: textColor } }
          }
        }
      }));
    }
  }

  const markReadBtn = document.getElementById('markAllReadBtn');
  if (markReadBtn) {
    markReadBtn.addEventListener('click', () => {
      SS_Store.update(s => s.notifications.forEach(n => { n.unread = false; }));
      renderDashboard();
      SS_UI.renderDashSidebar('overview');
      SS_UI.toast('All notifications marked as read.', 'success');
    });
  }

  window.addEventListener('ss-theme-changed', () => {
    const s = SS_Store.getState();
    renderCharts(s, SS_Store.computeStats());
  });
  window.addEventListener('ss-enrolled-changed', renderDashboard);

  renderDashboard();
});
