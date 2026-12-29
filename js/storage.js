/* ==========================================================================
   SKILLSPHERE — LocalStorage State Manager
   Handles theme, user profile, auth demo state, wishlist, cart, enrollments,
   lesson progress, quiz history, notifications, and gamification points.
   ========================================================================== */

const SS_STORAGE_KEY = 'skillsphere_state_v1';

const SS_DEFAULT_STATE = {
  theme: 'light',
  isLoggedIn: true, // Demo mode starts signed in so Dashboard/Player feel rich right away
  user: {
    name: 'Maya Sharma',
    email: 'maya.sharma@skillsphere.demo',
    avatar: 'images/students/student-6.jpg',
    bio: 'Aspiring full-stack developer and UX enthusiast passionate about building clean, accessible web products.',
    interests: ['Web Development', 'Artificial Intelligence', 'UI/UX Design'],
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Figma', 'Responsive Design'],
    goal: 'Land a Junior Frontend / Product Engineer role within 6 months',
    joined: 'September 2026'
  },
  streakDays: 7,
  learningHoursWeekly: [2.4, 3.1, 1.8, 4.0, 2.9, 3.6, 2.2],
  wishlist: ['applied-ai-engineering', 'uiux-design-systems'],
  cart: ['cybersecurity-essentials'],
  appliedPromo: null,
  enrolled: [
    {
      courseId: 'fullstack-web-bootcamp',
      enrolledAt: '2026-11-18',
      lastLessonId: 'l7',
      completedLessons: ['l1', 'l2', 'l3', 'l4', 'l5', 'l6']
    },
    {
      courseId: 'python-programming-masterclass',
      enrolledAt: '2026-10-05',
      lastLessonId: 'py10',
      completedLessons: ['py1', 'py2', 'py3', 'py4', 'py5', 'py6', 'py7', 'py8', 'py9', 'py10']
    },
    {
      courseId: 'data-science-python',
      enrolledAt: '2026-12-02',
      lastLessonId: 'ds4',
      completedLessons: ['ds1', 'ds2', 'ds3']
    }
  ],
  enrolledPaths: ['full-stack-developer'],
  quizHistory: [
    {
      quizId: 'python-programming-masterclass',
      title: 'Modern Python Essentials Quiz',
      score: 100,
      correct: 4,
      total: 4,
      date: '2026-10-29'
    }
  ],
  notifications: [
    { id: 'n1', icon: 'fa-solid fa-certificate', color: '#10B981', title: 'Certificate Unlocked!', text: 'You completed Modern Python Programming. Preview or print your certificate anytime.', time: '2 days ago', unread: true },
    { id: 'n2', icon: 'fa-solid fa-fire', color: '#F59E0B', title: '7-Day Learning Streak', text: 'Amazing consistency! Keep studying today to extend your streak.', time: 'Today', unread: true },
    { id: 'n3', icon: 'fa-solid fa-sparkles', color: '#7C3AED', title: 'Recommended for You', text: 'Based on your interest in Web Development, check out Advanced JavaScript & Modern Web APIs.', time: '3 days ago', unread: false }
  ],
  newsletterSubscribers: [],
  contactMessages: []
};

const SS_Store = {
  _load() {
    try {
      const raw = localStorage.getItem(SS_STORAGE_KEY);
      if (!raw) return structuredClone(SS_DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(SS_DEFAULT_STATE),
        ...parsed,
        user: { ...SS_DEFAULT_STATE.user, ...(parsed.user || {}) }
      };
    } catch (err) {
      console.warn('SKILLSPHERE storage fallback:', err);
      return structuredClone(SS_DEFAULT_STATE);
    }
  },

  _save(state) {
    try {
      localStorage.setItem(SS_STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Could not save state:', err);
    }
  },

  getState() {
    return this._load();
  },

  update(mutator) {
    const state = this._load();
    mutator(state);
    this._save(state);
    return state;
  },

  resetDemo() {
    const fresh = structuredClone(SS_DEFAULT_STATE);
    this._save(fresh);
    return fresh;
  },

  /* Theme */
  getTheme() {
    return this._load().theme || 'light';
  },
  setTheme(theme) {
    this.update(s => { s.theme = theme; });
    document.documentElement.setAttribute('data-theme', theme);
  },

  /* Notifications */
  pushNotification(title, text, icon = 'fa-solid fa-bell', color = '#4338CA') {
    this.update(s => {
      s.notifications.unshift({
        id: 'n-' + Date.now(),
        icon,
        color,
        title,
        text,
        time: 'Just now',
        unread: true
      });
      if (s.notifications.length > 20) s.notifications.length = 20;
    });
  },

  /* Wishlist */
  isWishlisted(courseId) {
    return this._load().wishlist.includes(courseId);
  },
  toggleWishlist(courseId) {
    let added = false;
    this.update(s => {
      const idx = s.wishlist.indexOf(courseId);
      if (idx >= 0) {
        s.wishlist.splice(idx, 1);
      } else {
        s.wishlist.push(courseId);
        added = true;
      }
    });
    return added;
  },

  /* Cart */
  inCart(courseId) {
    return this._load().cart.includes(courseId);
  },
  addToCart(courseId) {
    const s = this._load();
    if (s.enrolled.some(e => e.courseId === courseId)) return 'enrolled';
    if (s.cart.includes(courseId)) return 'exists';
    this.update(st => { st.cart.push(courseId); });
    return 'added';
  },
  removeFromCart(courseId) {
    this.update(st => { st.cart = st.cart.filter(id => id !== courseId); });
  },
  clearCart() {
    this.update(st => { st.cart = []; st.appliedPromo = null; });
  },

  /* Enrollment */
  isEnrolled(courseId) {
    return this._load().enrolled.some(e => e.courseId === courseId);
  },
  getEnrollment(courseId) {
    return this._load().enrolled.find(e => e.courseId === courseId) || null;
  },
  enrollCourse(courseId) {
    const course = SS_DATA.getCourse(courseId);
    if (!course) return false;
    if (this.isEnrolled(courseId)) return 'already';
    const firstLesson = SS_DATA.getCourseLessons(course)[0];
    this.update(s => {
      s.enrolled.unshift({
        courseId,
        enrolledAt: new Date().toISOString().slice(0, 10),
        lastLessonId: firstLesson ? firstLesson.id : '',
        completedLessons: []
      });
      s.cart = s.cart.filter(id => id !== courseId);
    });
    this.pushNotification('Enrolled Successfully!', `You are now enrolled in ${course.title}.`, 'fa-solid fa-graduation-cap', '#10B981');
    return 'enrolled';
  },

  /* Lesson Progress */
  toggleLessonComplete(courseId, lessonId, forceComplete = null) {
    const course = SS_DATA.getCourse(courseId);
    if (!course) return { completed: false, pct: 0, justFinished: false };
    let completed = false;
    let pct = 0;
    let justFinished = false;
    const totalLessons = SS_DATA.getCourseLessons(course).length;

    this.update(s => {
      let en = s.enrolled.find(e => e.courseId === courseId);
      if (!en) {
        en = {
          courseId,
          enrolledAt: new Date().toISOString().slice(0, 10),
          lastLessonId: lessonId,
          completedLessons: []
        };
        s.enrolled.unshift(en);
      }
      const wasFinished = en.completedLessons.length >= totalLessons;
      en.lastLessonId = lessonId;
      const idx = en.completedLessons.indexOf(lessonId);
      if (forceComplete === true) {
        if (idx === -1) en.completedLessons.push(lessonId);
        completed = true;
      } else if (forceComplete === false) {
        if (idx >= 0) en.completedLessons.splice(idx, 1);
        completed = false;
      } else {
        if (idx >= 0) {
          en.completedLessons.splice(idx, 1);
          completed = false;
        } else {
          en.completedLessons.push(lessonId);
          completed = true;
        }
      }
      pct = totalLessons ? Math.round((en.completedLessons.length / totalLessons) * 100) : 0;
      if (!wasFinished && pct === 100) justFinished = true;
    });

    if (justFinished) {
      this.pushNotification('Course Completed! 🎉', `Congratulations! Your certificate for ${course.title} is now ready.`, 'fa-solid fa-certificate', '#7C3AED');
    }
    return { completed, pct, justFinished };
  },

  getCourseProgress(courseId) {
    const course = SS_DATA.getCourse(courseId);
    const en = this.getEnrollment(courseId);
    if (!course || !en) return { pct: 0, done: 0, total: 0 };
    const total = SS_DATA.getCourseLessons(course).length;
    const done = en.completedLessons.length;
    return { pct: total ? Math.round((done / total) * 100) : 0, done, total };
  },

  /* Compute Stats & Gamification */
  computeStats() {
    const s = this._load();
    let totalLessonsDone = 0;
    let completedCourses = 0;
    let sumPct = 0;
    let hours = 0;
    const cats = new Set();

    s.enrolled.forEach(en => {
      const c = SS_DATA.getCourse(en.courseId);
      if (!c) return;
      cats.add(c.category);
      const total = SS_DATA.getCourseLessons(c).length;
      const done = en.completedLessons.length;
      totalLessonsDone += done;
      const pct = total ? Math.round((done / total) * 100) : 0;
      sumPct += pct;
      if (pct === 100) completedCourses++;
      hours += (c.durationHours * (pct / 100));
    });
    s.wishlist.forEach(id => {
      const c = SS_DATA.getCourse(id);
      if (c) cats.add(c.category);
    });

    const overallProgress = s.enrolled.length ? Math.round(sumPct / s.enrolled.length) : 0;
    const passedQuiz = s.quizHistory.some(q => q.score >= 75);
    const points = (s.enrolled.length * 100) + (totalLessonsDone * 25) + (completedCourses * 300) + (s.quizHistory.length * 75) + (s.streakDays * 20);

    const unlockedBadges = [];
    if (s.enrolled.length >= 1) unlockedBadges.push('first-enroll');
    if (totalLessonsDone >= 3) unlockedBadges.push('quick-learner');
    if (passedQuiz) unlockedBadges.push('quiz-ace');
    if (s.streakDays >= 7) unlockedBadges.push('streak-7');
    if (completedCourses >= 1) unlockedBadges.push('course-finisher');
    if (cats.size >= 3) unlockedBadges.push('polymath');

    return {
      enrolledCount: s.enrolled.length,
      completedCourses,
      totalLessonsDone,
      learningHours: Math.round(hours * 10) / 10,
      overallProgress,
      streakDays: s.streakDays,
      points,
      unlockedBadges,
      categoriesExplored: cats.size
    };
  },

  /* Simple rule-based recommendations (not real AI) */
  getRecommendations(limit = 4) {
    const s = this._load();
    const enrolledIds = new Set(s.enrolled.map(e => e.courseId));
    const interestMap = (s.user.interests || []).map(x => x.toLowerCase());
    const enrolledCats = new Set(s.enrolled.map(e => (SS_DATA.getCourse(e.courseId) || {}).category));

    const scored = SS_DATA.courses
      .filter(c => !enrolledIds.has(c.id))
      .map(c => {
        let score = c.rating * 10;
        if (interestMap.some(i => c.categoryName.toLowerCase().includes(i.split(' ')[0].toLowerCase()))) score += 25;
        if (enrolledCats.has(c.category)) score += 15;
        if (c.badge === 'Bestseller' || c.badge === 'Trending') score += 8;
        return { course: c, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, limit).map(x => x.course);
  }
};
