/* ==========================================================================
   SKILLSPHERE — Student Profile & Settings Controller
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('profileForm');
  if (!form) return;

  SS_UI.renderDashSidebar('profile');

  function populate() {
    const s = SS_Store.getState();
    const u = s.user;
    document.getElementById('profileAvatarPreview').src = u.avatar;
    document.getElementById('profileDisplayName').textContent = u.name;
    document.getElementById('profileDisplayEmail').textContent = u.email;
    document.getElementById('profileFullName').value = u.name;
    document.getElementById('profileEmail').value = u.email;
    document.getElementById('profileBio').value = u.bio || '';
    document.getElementById('profileGoal').value = u.goal || '';
    document.getElementById('profileInterests').value = (u.interests || []).join(', ');
    document.getElementById('profileSkills').value = (u.skills || []).join(', ');

    const enrolledEl = document.getElementById('profileEnrolledList');
    if (enrolledEl) {
      enrolledEl.innerHTML = s.enrolled.map(en => {
        const c = SS_DATA.getCourse(en.courseId);
        if (!c) return '';
        const p = SS_Store.getCourseProgress(c.id);
        return `
          <div class="d-flex align-items-center gap-3 py-2 border-bottom" style="border-color:var(--ss-border-light)!important;">
            <img src="${c.thumbnail}" alt="${c.title}" class="rounded-2 object-fit-cover" style="width:58px;height:40px;">
            <div class="flex-grow-1 min-w-0">
              <div class="fw-semibold small text-truncate">${c.title}</div>
              <div class="ss-progress mt-1" style="height:6px;"><div class="ss-progress-bar ${p.pct === 100 ? 'success' : ''}" style="width:${p.pct}%"></div></div>
            </div>
            <span class="small fw-bold text-primary">${p.pct}%</span>
          </div>
        `;
      }).join('') || '<p class="small ss-text-secondary mb-0">No courses enrolled yet.</p>';
    }

    const themeSelect = document.getElementById('settingsThemeSelect');
    if (themeSelect) themeSelect.value = s.theme || 'light';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('profileFullName').value.trim();
    const email = document.getElementById('profileEmail').value.trim();
    if (!name || !email.includes('@')) {
      SS_UI.toast('Please enter a valid name and email address.', 'warning');
      return;
    }
    const bio = document.getElementById('profileBio').value.trim();
    const goal = document.getElementById('profileGoal').value.trim();
    const interests = document.getElementById('profileInterests').value.split(',').map(x => x.trim()).filter(Boolean);
    const skills = document.getElementById('profileSkills').value.split(',').map(x => x.trim()).filter(Boolean);

    SS_Store.update(s => {
      s.user.name = name;
      s.user.email = email;
      s.user.bio = bio;
      s.user.goal = goal;
      s.user.interests = interests;
      s.user.skills = skills;
    });
    SS_Store.pushNotification('Profile Updated', 'Your learning profile changes were saved locally.', 'fa-solid fa-user-check', '#10B981');
    SS_UI.renderNavbar();
    SS_UI.renderDashSidebar('profile');
    populate();
    SS_UI.toast('Profile saved to LocalStorage!', 'success');
  });

  const themeSelect = document.getElementById('settingsThemeSelect');
  if (themeSelect) {
    themeSelect.addEventListener('change', () => {
      SS_Store.setTheme(themeSelect.value);
      SS_UI.renderNavbar();
      SS_UI.toast(`Theme updated to ${themeSelect.value} mode.`, 'info');
    });
  }

  const resetBtn = document.getElementById('resetDemoBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (confirm('Reset SKILLSPHERE demo data (progress, wishlist, cart, profile) to defaults?')) {
        SS_Store.resetDemo();
        SS_UI.renderNavbar();
        SS_UI.renderDashSidebar('profile');
        populate();
        SS_UI.toast('Demo data reset to defaults.', 'info');
      }
    });
  }

  populate();
});
