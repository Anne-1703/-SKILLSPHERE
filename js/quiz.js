/* ==========================================================================
   SKILLSPHERE — Interactive Quiz & Assessment Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('quizRoot');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('course') || 'fullstack-web-bootcamp';
  const quizKey = SS_DATA.quizzes[requestedId] ? requestedId : 'fullstack-web-bootcamp';
  const quiz = SS_DATA.quizzes[quizKey];
  const course = SS_DATA.getCourse(quiz.courseId);

  let selectedAnswers = {};
  let submitted = false;

  const selectorEl = document.getElementById('quizSelector');
  if (selectorEl) {
    selectorEl.innerHTML = Object.values(SS_DATA.quizzes).map(q =>
      `<option value="${q.courseId}" ${q.courseId === quizKey ? 'selected' : ''}>${q.title}</option>`
    ).join('');
    selectorEl.addEventListener('change', () => {
      window.location.href = `quiz.html?course=${selectorEl.value}`;
    });
  }

  function renderHistory() {
    const el = document.getElementById('quizHistoryList');
    if (!el) return;
    const hist = SS_Store.getState().quizHistory;
    if (!hist.length) {
      el.innerHTML = `<p class="small ss-text-secondary mb-0">No quiz attempts saved yet. Submit your first assessment!</p>`;
      return;
    }
    el.innerHTML = hist.slice(0, 6).map(h => `
      <div class="d-flex align-items-center justify-content-between py-2 border-bottom" style="border-color:var(--ss-border-light)!important;">
        <div>
          <div class="fw-semibold small">${h.title}</div>
          <div class="ss-text-secondary" style="font-size:0.75rem;">${h.correct}/${h.total} correct · ${h.date}</div>
        </div>
        <span class="badge ${h.score >= 75 ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'} fs-6">${h.score}%</span>
      </div>
    `).join('');
  }

  function renderQuiz() {
    const letters = ['A', 'B', 'C', 'D'];
    let correctCount = 0;

    if (submitted) {
      quiz.questions.forEach((q, qi) => {
        if (selectedAnswers[qi] === q.answer) correctCount++;
      });
    }
    const scorePct = Math.round((correctCount / quiz.questions.length) * 100);

    root.innerHTML = `
      <div class="ss-panel h-auto mb-4">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            <span class="ss-chip mb-2">${course ? course.categoryName : 'Assessment'}</span>
            <h3 class="fw-bold mb-1">${quiz.title}</h3>
            <p class="small mb-0">${quiz.questions.length} multiple-choice questions · Pass mark: 75%</p>
          </div>
          ${submitted ? `
            <div class="text-end">
              <div class="display-6 fw-extrabold ${scorePct >= 75 ? 'text-success' : 'text-warning'}">${scorePct}%</div>
              <div class="small fw-semibold">${scorePct >= 75 ? 'Passed! 🎉' : 'Keep Practicing'}</div>
            </div>
          ` : ''}
        </div>

        ${submitted ? `
          <div class="alert ${scorePct >= 75 ? 'alert-success' : 'alert-warning'} rounded-3 d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
            <span>You answered <strong>${correctCount} out of ${quiz.questions.length}</strong> correctly. ${scorePct >= 75 ? 'Your Quiz Ace progress has been saved!' : 'Review the explanations below and retake anytime.'}</span>
            <button type="button" class="btn btn-ss-primary btn-sm" id="retakeQuizBtn"><i class="fa-solid fa-rotate-right"></i> Retake Quiz</button>
          </div>
        ` : ''}

        <div class="d-grid gap-4">
          ${quiz.questions.map((q, qi) => `
            <div class="p-3 rounded-3 border" style="border-color:var(--ss-border-light)!important;background:var(--ss-bg-alt);">
              <div class="fw-bold mb-3"><span class="text-primary me-1">Q${qi + 1}.</span> ${q.q}</div>
              <div class="d-grid gap-2">
                ${q.options.map((opt, oi) => {
                  let cls = '';
                  if (submitted) {
                    if (oi === q.answer) cls = 'correct';
                    else if (selectedAnswers[qi] === oi && oi !== q.answer) cls = 'incorrect';
                  } else if (selectedAnswers[qi] === oi) {
                    cls = 'selected';
                  }
                  return `
                    <button type="button" class="ss-quiz-option ${cls}" data-q="${qi}" data-o="${oi}" ${submitted ? 'disabled' : ''}>
                      <span class="ss-quiz-letter">${letters[oi]}</span>
                      <span>${opt}</span>
                      ${submitted && oi === q.answer ? '<i class="fa-solid fa-circle-check ms-auto text-success"></i>' : ''}
                      ${submitted && selectedAnswers[qi] === oi && oi !== q.answer ? '<i class="fa-solid fa-circle-xmark ms-auto text-danger"></i>' : ''}
                    </button>
                  `;
                }).join('')}
              </div>
              ${submitted ? `<div class="mt-3 p-2 px-3 rounded-2 small" style="background:var(--ss-surface);border:1px solid var(--ss-border-light);"><strong>Explanation:</strong> ${q.explanation}</div>` : ''}
            </div>
          `).join('')}
        </div>

        ${!submitted ? `
          <div class="d-flex justify-content-end mt-4">
            <button type="button" class="btn btn-ss-primary px-4 py-2" id="submitQuizBtn"><i class="fa-solid fa-paper-plane"></i> Submit Answers</button>
          </div>
        ` : ''}
      </div>
    `;

    root.querySelectorAll('.ss-quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (submitted) return;
        selectedAnswers[parseInt(btn.dataset.q, 10)] = parseInt(btn.dataset.o, 10);
        renderQuiz();
      });
    });

    const submitBtn = document.getElementById('submitQuizBtn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        if (Object.keys(selectedAnswers).length < quiz.questions.length) {
          SS_UI.toast('Please answer all questions before submitting.', 'warning');
          return;
        }
        submitted = true;
        let c = 0;
        quiz.questions.forEach((q, qi) => { if (selectedAnswers[qi] === q.answer) c++; });
        const pct = Math.round((c / quiz.questions.length) * 100);
        SS_Store.update(s => {
          s.quizHistory.unshift({
            quizId: quizKey,
            title: quiz.title,
            score: pct,
            correct: c,
            total: quiz.questions.length,
            date: new Date().toISOString().slice(0, 10)
          });
        });
        SS_Store.pushNotification(
          pct >= 75 ? 'Quiz Passed!' : 'Quiz Attempt Saved',
          `You scored ${pct}% on ${quiz.title}.`,
          'fa-solid fa-circle-question',
          pct >= 75 ? '#10B981' : '#F59E0B'
        );
        SS_UI.toast(`Quiz graded! Score: ${pct}%`, pct >= 75 ? 'success' : 'warning');
        renderQuiz();
        renderHistory();
      });
    }

    const retakeBtn = document.getElementById('retakeQuizBtn');
    if (retakeBtn) {
      retakeBtn.addEventListener('click', () => {
        selectedAnswers = {};
        submitted = false;
        renderQuiz();
      });
    }
  }

  renderQuiz();
  renderHistory();
});
