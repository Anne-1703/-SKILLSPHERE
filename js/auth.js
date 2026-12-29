/* ==========================================================================
   SKILLSPHERE — Demo Login & Registration Validation
   Note: Frontend prototype validation only (no real server authentication).
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* Password Visibility Toggles */
  document.querySelectorAll('[data-toggle-password]').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.togglePassword);
      if (!input) return;
      const isPw = input.type === 'password';
      input.type = isPw ? 'text' : 'password';
      btn.querySelector('i').className = isPw ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye';
    });
  });

  /* Interest chips toggle on register page */
  document.querySelectorAll('.ss-interest-chip input').forEach(cb => {
    cb.addEventListener('change', () => {
      cb.closest('.ss-interest-chip').classList.toggle('selected', cb.checked);
    });
  });

  /* Password Strength Meter */
  const regPw = document.getElementById('regPassword');
  const strengthFill = document.getElementById('pwStrengthFill');
  const strengthText = document.getElementById('pwStrengthText');
  if (regPw && strengthFill && strengthText) {
    regPw.addEventListener('input', () => {
      const v = regPw.value;
      let score = 0;
      if (v.length >= 6) score++;
      if (v.length >= 10) score++;
      if (/[A-Z]/.test(v) && /[0-9]/.test(v)) score++;
      if (/[^A-Za-z0-9]/.test(v)) score++;
      const levels = [
        { pct: '0%', color: '#94A3B8', label: 'Enter a password' },
        { pct: '25%', color: '#EF4444', label: 'Weak' },
        { pct: '50%', color: '#F59E0B', label: 'Fair' },
        { pct: '75%', color: '#06B6D4', label: 'Good' },
        { pct: '100%', color: '#10B981', label: 'Strong' }
      ];
      const lv = levels[v.length === 0 ? 0 : Math.max(1, score)];
      strengthFill.style.width = lv.pct;
      strengthFill.style.backgroundColor = lv.color;
      strengthText.textContent = lv.label;
      strengthText.style.color = lv.color;
    });
  }

  /* Login Form */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim();
      const pw = document.getElementById('loginPassword').value;
      const errBox = document.getElementById('loginError');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errBox.textContent = 'Please enter a valid email address.';
        errBox.classList.remove('d-none');
        return;
      }
      if (pw.length < 6) {
        errBox.textContent = 'Password must be at least 6 characters.';
        errBox.classList.remove('d-none');
        return;
      }
      errBox.classList.add('d-none');
      SS_Store.update(s => {
        s.isLoggedIn = true;
        s.user.email = email;
      });
      SS_UI.toast('Welcome back! Opening your learning dashboard...', 'success', 'Demo Login Successful');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
    });
  }

  /* Forgot password modal demo */
  const forgotForm = document.getElementById('forgotPasswordForm');
  if (forgotForm) {
    forgotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const em = document.getElementById('forgotEmail').value.trim();
      if (!em.includes('@')) {
        SS_UI.toast('Please enter a valid email address.', 'warning');
        return;
      }
      SS_UI.toast(`Demo reset instructions simulated for ${em}.`, 'info');
      const modalEl = document.getElementById('forgotModal');
      if (modalEl && typeof bootstrap !== 'undefined') bootstrap.Modal.getInstance(modalEl)?.hide();
      forgotForm.reset();
    });
  }

  /* Register Form */
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const pw = document.getElementById('regPassword').value;
      const cpw = document.getElementById('regConfirmPassword').value;
      const terms = document.getElementById('regTerms').checked;
      const errBox = document.getElementById('registerError');

      if (name.length < 2) { errBox.textContent = 'Please enter your full name.'; errBox.classList.remove('d-none'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errBox.textContent = 'Please enter a valid email address.'; errBox.classList.remove('d-none'); return; }
      if (pw.length < 6) { errBox.textContent = 'Password must be at least 6 characters.'; errBox.classList.remove('d-none'); return; }
      if (pw !== cpw) { errBox.textContent = 'Passwords do not match.'; errBox.classList.remove('d-none'); return; }
      if (!terms) { errBox.textContent = 'Please agree to the demo terms and conditions.'; errBox.classList.remove('d-none'); return; }

      errBox.classList.add('d-none');
      const interests = Array.from(document.querySelectorAll('.ss-interest-chip input:checked')).map(cb => cb.value);
      SS_Store.update(s => {
        s.isLoggedIn = true;
        s.user.name = name;
        s.user.email = email;
        if (interests.length) s.user.interests = interests;
      });
      SS_Store.pushNotification('Welcome to SKILLSPHERE!', `Hi ${name}, your demo learning account is ready.`, 'fa-solid fa-sparkles', '#7C3AED');
      SS_UI.toast(`Account created for ${name}! Redirecting...`, 'success', 'Welcome Aboard');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
    });
  }
});
