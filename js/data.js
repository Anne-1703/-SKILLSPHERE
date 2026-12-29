/* ==========================================================================
   SKILLSPHERE — Complete Sample Data Layer
   Courses, Categories, Instructors, Learning Paths, Testimonials, Quizzes,
   Achievements, FAQs & Partner Samples
   Note: All data, prices, reviews, and company names are illustrative demo data.
   ========================================================================== */

const SS_DATA = {
  brand: {
    name: 'SKILLSPHERE',
    tagline: 'Learn Today. Build Tomorrow.',
    email: 'hello@skillsphere.demo',
    phone: '+1 (555) 204-8890',
    location: '420 Innovation Way, Suite 600, Austin, TX'
  },

  categories: [
    {
      id: 'web-development',
      name: 'Web Development',
      icon: 'fa-solid fa-code',
      color: '#4338CA',
      bg: 'rgba(67, 56, 202, 0.11)',
      description: 'Master HTML5, CSS3, modern JavaScript, responsive UI systems and full-stack web apps.',
      image: 'images/courses/web-fullstack.jpg',
      count: 42
    },
    {
      id: 'programming',
      name: 'Programming',
      icon: 'fa-solid fa-terminal',
      color: '#0F766E',
      bg: 'rgba(15, 118, 110, 0.11)',
      description: 'Build strong software engineering fundamentals in Python, algorithms, and clean architecture.',
      image: 'images/courses/python-prog.jpg',
      count: 38
    },
    {
      id: 'artificial-intelligence',
      name: 'Artificial Intelligence',
      icon: 'fa-solid fa-brain',
      color: '#7C3AED',
      bg: 'rgba(124, 58, 237, 0.11)',
      description: 'Explore applied AI, prompt design, machine learning workflows and deep neural networks.',
      image: 'images/courses/ai-engineering.jpg',
      count: 29
    },
    {
      id: 'data-science',
      name: 'Data Science',
      icon: 'fa-solid fa-chart-line',
      color: '#0284C7',
      bg: 'rgba(2, 132, 199, 0.11)',
      description: 'Turn raw datasets into actionable business decisions using Python, SQL, and dashboards.',
      image: 'images/courses/data-science.jpg',
      count: 34
    },
    {
      id: 'cybersecurity',
      name: 'Cybersecurity',
      icon: 'fa-solid fa-shield-halved',
      color: '#DC2626',
      bg: 'rgba(220, 38, 38, 0.10)',
      description: 'Learn defensive security, threat modeling, network hardening, and ethical assessment.',
      image: 'images/courses/cybersecurity.jpg',
      count: 22
    },
    {
      id: 'ui-ux-design',
      name: 'UI/UX Design',
      icon: 'fa-solid fa-pen-nib',
      color: '#C026D3',
      bg: 'rgba(192, 38, 211, 0.10)',
      description: 'Craft accessible interfaces, scalable design systems, wireframes, and interactive prototypes.',
      image: 'images/courses/uiux-design.jpg',
      count: 27
    },
    {
      id: 'cloud-computing',
      name: 'Cloud Computing',
      icon: 'fa-solid fa-cloud',
      color: '#0891B2',
      bg: 'rgba(8, 145, 178, 0.11)',
      description: 'Deploy resilient applications with cloud infrastructure, containers, CI/CD, and DevOps.',
      image: 'images/courses/cloud-aws.jpg',
      count: 25
    },
    {
      id: 'business-management',
      name: 'Business & Management',
      icon: 'fa-solid fa-briefcase',
      color: '#D97706',
      bg: 'rgba(217, 119, 6, 0.11)',
      description: 'Lead modern teams with agile delivery, product strategy, KPI planning, and leadership.',
      image: 'images/courses/business-mgmt.jpg',
      count: 31
    },
    {
      id: 'mobile-development',
      name: 'Mobile App Development',
      icon: 'fa-solid fa-mobile-screen-button',
      color: '#4F46E5',
      bg: 'rgba(79, 70, 229, 0.11)',
      description: 'Design and ship responsive iOS and Android applications with smooth native-like experiences.',
      image: 'images/courses/mobile-dev.jpg',
      count: 24
    },
    {
      id: 'digital-marketing',
      name: 'Digital Marketing',
      icon: 'fa-solid fa-bullhorn',
      color: '#E11D48',
      bg: 'rgba(225, 29, 72, 0.10)',
      description: 'Grow audiences through SEO, content analytics, lifecycle campaigns, and conversion testing.',
      image: 'images/courses/digital-marketing.jpg',
      count: 26
    }
  ],

  instructors: [
    {
      id: 'elena-rostova',
      name: 'Elena Rostova',
      role: 'Principal Web Architect',
      specialty: 'Web Development',
      photo: 'images/instructors/instructor-1.jpg',
      rating: 4.9,
      reviews: 4280,
      courses: 6,
      students: 48500,
      experience: '12+ Years Experience',
      bio: 'Former staff frontend architect specializing in scalable web platforms, modern JavaScript engines, and accessible design engineering.',
      qualifications: [
        'M.Sc. in Computer Science, Delft University of Technology',
        'Author of Practical Frontend Architecture (2024)',
        'Keynote speaker at WebCraft & ModernJS Summits'
      ],
      skills: ['HTML5 & CSS3', 'JavaScript ES2024', 'System Design', 'Web Performance', 'Accessibility']
    },
    {
      id: 'marcus-chen',
      name: 'Dr. Marcus Chen',
      role: 'Applied AI Research Lead',
      specialty: 'Artificial Intelligence',
      photo: 'images/instructors/instructor-2.jpg',
      rating: 4.9,
      reviews: 3910,
      courses: 5,
      students: 41200,
      experience: '11+ Years Experience',
      bio: 'Machine learning educator focused on making neural networks, Python modeling, and applied AI workflows intuitive through hands-on labs.',
      qualifications: [
        'Ph.D. in Machine Learning, University of Toronto',
        'Lead curriculum advisor for open-source AI labs',
        'Published 24+ peer-reviewed applied ML papers'
      ],
      skills: ['Python', 'Machine Learning', 'Deep Learning', 'Prompt Engineering', 'MLOps']
    },
    {
      id: 'priya-nair',
      name: 'Priya Nair',
      role: 'Head of Product Design',
      specialty: 'UI/UX Design',
      photo: 'images/instructors/instructor-3.jpg',
      rating: 4.8,
      reviews: 2890,
      courses: 4,
      students: 31800,
      experience: '10+ Years Experience',
      bio: 'Product designer who has led design systems for global SaaS startups and mentors aspiring designers into confident UX careers.',
      qualifications: [
        'B.Des. in Interaction Design, National Institute of Design',
        'Built multi-brand design systems serving 4M+ users',
        'Certified Accessibility & Inclusive Design Specialist'
      ],
      skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'Wireframing']
    },
    {
      id: 'david-okafor',
      name: 'David Okafor',
      role: 'Cloud & DevOps Director',
      specialty: 'Cloud Computing',
      photo: 'images/instructors/instructor-4.jpg',
      rating: 4.8,
      reviews: 2540,
      courses: 4,
      students: 27900,
      experience: '14+ Years Experience',
      bio: 'Infrastructure strategist helping engineering teams design fault-tolerant cloud architectures, Kubernetes clusters, and automated CI/CD.',
      qualifications: [
        'M.Eng. in Distributed Systems, Imperial College London',
        'Multi-Cloud Solutions Architect Certified',
        'Mentor to 600+ DevOps and SRE engineers'
      ],
      skills: ['Cloud Architecture', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD']
    },
    {
      id: 'sofia-martinez',
      name: 'Sofia Martinez',
      role: 'Lead Data Scientist',
      specialty: 'Data Science',
      photo: 'images/instructors/instructor-5.jpg',
      rating: 4.9,
      reviews: 3150,
      courses: 5,
      students: 36400,
      experience: '9+ Years Experience',
      bio: 'Analytics leader bridging statistics, SQL warehousing, and executive storytelling to transform business operations.',
      qualifications: [
        'M.S. in Data Analytics, Columbia University',
        'Former Analytics Director at FinPulse Labs (Illustrative)',
        'Champion for data literacy in product teams'
      ],
      skills: ['SQL', 'Python Pandas', 'Data Visualization', 'Statistics', 'BI Dashboards']
    },
    {
      id: 'liam-bennett',
      name: 'Liam Bennett',
      role: 'Principal Security Engineer',
      specialty: 'Cybersecurity',
      photo: 'images/instructors/instructor-6.jpg',
      rating: 4.8,
      reviews: 2180,
      courses: 3,
      students: 22600,
      experience: '13+ Years Experience',
      bio: 'Ethical security researcher teaching practical threat defense, web application security, and incident response frameworks.',
      qualifications: [
        'M.Sc. in Information Security, Georgia Tech',
        'Certified Ethical Security Practitioner (Demo)',
        'Contributor to open-source web hardening checklists'
      ],
      skills: ['Network Security', 'OWASP Top 10', 'Incident Response', 'Linux', 'Risk Analysis']
    }
  ],

  courses: [
    {
      id: 'fullstack-web-bootcamp',
      title: 'Complete Full-Stack Web Development Bootcamp',
      category: 'web-development',
      categoryName: 'Web Development',
      instructorId: 'elena-rostova',
      thumbnail: 'images/courses/web-fullstack.jpg',
      rating: 4.9,
      reviews: 3420,
      students: 28450,
      duration: '36h 20m',
      durationHours: 36.3,
      lessonsCount: 16,
      level: 'Beginner',
      price: 499,
      originalPrice: 3499,
      isFree: false,
      badge: 'Bestseller',
      updated: '2026-11',
      shortDesc: 'Go from HTML & CSS foundations to responsive SaaS dashboards, interactive JavaScript apps, and modern deployment workflows.',
      description: 'This project-first bootcamp guides you through building sleek, production-quality web applications. You will master semantic HTML5, responsive Bootstrap layouts, modern CSS design tokens, clean JavaScript architecture, client-side state persistence, and real-world UI polish.',
      outcomes: [
        'Build responsive websites that look crisp on mobile, tablet, and desktop',
        'Architect modular, reusable CSS design systems with dark/light theming',
        'Create dynamic interactivity, search, filters, and forms in vanilla JavaScript',
        'Persist user preferences and data cleanly using LocalStorage',
        'Debug, optimize performance, and ship portfolio-ready web apps'
      ],
      prerequisites: ['Basic computer literacy', 'A modern browser and VS Code (free)', 'No prior coding experience required'],
      skills: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'Responsive UI', 'LocalStorage'],
      modules: [
        {
          title: 'Module 1: Modern HTML5 & Semantic Foundations',
          lessons: [
            { id: 'l1', title: 'How Modern Web Platforms Work', duration: '12:40', type: 'video', desc: 'Explore the client-server model, browser rendering, and how SKILLSPHERE structures scalable frontend projects.' },
            { id: 'l2', title: 'Semantic HTML5 Layouts & Accessibility', duration: '18:15', type: 'video', desc: 'Write clean landmarks, accessible headings, ARIA labels, and SEO-ready document structures.' },
            { id: 'l3', title: 'Forms, Validation & Native Controls', duration: '16:50', type: 'video', desc: 'Design accessible forms with instant validation hints and thoughtful user feedback.' },
            { id: 'l4', title: 'Hands-on Lab: Building a Course Card Grid', duration: '24:10', type: 'project', desc: 'Assemble a responsive multi-column course showcase using clean semantic markup.' }
          ]
        },
        {
          title: 'Module 2: CSS Design Systems & Responsive Grids',
          lessons: [
            { id: 'l5', title: 'CSS Custom Properties & Color Tokens', duration: '15:30', type: 'video', desc: 'Set up maintainable design tokens for typography, spacing, shadows, and brand themes.' },
            { id: 'l6', title: 'Flexbox & CSS Grid Mastery', duration: '22:05', type: 'video', desc: 'Combine Flexbox and Grid to construct dashboards, navbars, and balanced marketing sections.' },
            { id: 'l7', title: 'Dark & Light Mode Implementation', duration: '14:20', type: 'video', desc: 'Craft a seamless dual-theme experience respecting user preferences.' },
            { id: 'l8', title: 'Micro-interactions & Smooth Transitions', duration: '17:45', type: 'video', desc: 'Add subtle hover lift, scroll reveal, and focus states without hurting performance.' }
          ]
        },
        {
          title: 'Module 3: JavaScript Interactivity & State',
          lessons: [
            { id: 'l9', title: 'Modern ES2024 Syntax Essentials', duration: '21:10', type: 'video', desc: 'Destructuring, array transforms, template literals, and clean modular functions.' },
            { id: 'l10', title: 'DOM Manipulation & Reusable Templates', duration: '19:40', type: 'video', desc: 'Render dynamic product cards, reviews, and navigation counters from structured data.' },
            { id: 'l11', title: 'Live Search, Multi-Filters & Sorting', duration: '23:15', type: 'video', desc: 'Implement fast client-side filtering across category, level, rating, and price ranges.' },
            { id: 'l12', title: 'Shopping Cart & Wishlist with LocalStorage', duration: '20:55', type: 'project', desc: 'Persist user state cleanly across page reloads with helper utilities.' }
          ]
        },
        {
          title: 'Module 4: Launch & Capstone Review',
          lessons: [
            { id: 'l13', title: 'Integrating Chart.js & Swiper.js', duration: '18:30', type: 'video', desc: 'Bring analytics dashboards and testimonial carousels to life cleanly.' },
            { id: 'l14', title: 'Mobile Overflow & Cross-Browser Testing', duration: '14:15', type: 'video', desc: 'Audit spacing, breakpoints, touch targets, and console hygiene.' },
            { id: 'l15', title: 'Performance & Image Optimization', duration: '13:50', type: 'video', desc: 'Use lazy loading, aspect ratios, and clean assets for fast load times.' },
            { id: 'l16', title: 'Capstone Assessment & Next Steps', duration: '10:00', type: 'quiz', desc: 'Test your mastery with the module quiz and unlock your completion certificate.' }
          ]
        }
      ],
      faqs: [
        { q: 'Do I get a certificate when I finish?', a: 'Yes! Marking all lessons complete unlocks a printable demo SKILLSPHERE completion certificate with a unique demo ID.' },
        { q: 'Is this suitable for complete beginners?', a: 'Absolutely. We start from fundamental HTML tags and progressively move into modern JavaScript workflows.' },
        { q: 'Are the project files downloadable?', a: 'Yes, each module provides downloadable study notes and lab checklists inside the Learning Player.' }
      ]
    },
    {
      id: 'applied-ai-engineering',
      title: 'Applied AI & Prompt Engineering for Builders',
      category: 'artificial-intelligence',
      categoryName: 'Artificial Intelligence',
      instructorId: 'marcus-chen',
      thumbnail: 'images/courses/ai-engineering.jpg',
      rating: 4.9,
      reviews: 2890,
      students: 23900,
      duration: '24h 45m',
      durationHours: 24.75,
      lessonsCount: 12,
      level: 'Intermediate',
      price: 699,
      originalPrice: 3999,
      isFree: false,
      badge: 'Trending',
      updated: '2026-12',
      shortDesc: 'Design reliable AI-assisted workflows, structured prompts, evaluation checklists, and real-world productivity prototypes.',
      description: 'Move beyond basic prompting to understand how modern AI systems behave, how to structure robust instructions, how to evaluate outputs critically, and how to integrate intelligent workflows responsibly into software products.',
      outcomes: [
        'Write structured, deterministic prompts with few-shot examples',
        'Design output evaluation rubrics to catch hallucinations and edge cases',
        'Build practical assistant workflows for research, coding, and summarization',
        'Understand data privacy, ethics, and human-in-the-loop guardrails'
      ],
      prerequisites: ['Familiarity with basic programming concepts', 'Curiosity about applied AI systems'],
      skills: ['Prompt Design', 'AI Workflows', 'Evaluation', 'Python Basics', 'AI Ethics'],
      modules: [
        {
          title: 'Module 1: Foundations of Modern AI Systems',
          lessons: [
            { id: 'ai1', title: 'How Large Language Models Think', duration: '16:20', type: 'video', desc: 'Tokens, context windows, temperature, and practical mental models.' },
            { id: 'ai2', title: 'Structured Prompt Anatomy', duration: '18:10', type: 'video', desc: 'Role, context, constraints, output format, and verification cues.' },
            { id: 'ai3', title: 'Few-Shot & Chain-of-Thought Patterns', duration: '21:30', type: 'video', desc: 'Boost consistency on analytical and multi-step reasoning tasks.' },
            { id: 'ai4', title: 'Lab: Building a Study Assistant Workflow', duration: '22:00', type: 'project', desc: 'Create structured templates for summarizing notes and generating quizzes.' }
          ]
        },
        {
          title: 'Module 2: Evaluation & Product Integration',
          lessons: [
            { id: 'ai5', title: 'Preventing Hallucinations & Bias', duration: '17:45', type: 'video', desc: 'Grounding techniques, citations, and fallback strategies.' },
            { id: 'ai6', title: 'Designing Reliable JSON Outputs', duration: '15:50', type: 'video', desc: 'Schema-driven prompting for predictable frontend integrations.' },
            { id: 'ai7', title: 'Creating Quality Evaluation Sets', duration: '19:20', type: 'video', desc: 'Measure accuracy, clarity, and safety across realistic test cases.' },
            { id: 'ai8', title: 'Responsible AI Checklist', duration: '14:00', type: 'video', desc: 'Privacy, transparency, and UX patterns that keep humans in control.' }
          ]
        },
        {
          title: 'Module 3: Capstone & Applied Workflows',
          lessons: [
            { id: 'ai9', title: 'Prototyping Knowledge Assistants', duration: '24:10', type: 'video', desc: 'Structure documents cleanly for retrieval-augmented workflows.' },
            { id: 'ai10', title: 'Automating Documentation & QA', duration: '18:40', type: 'video', desc: 'Speed up reviews while maintaining engineering rigor.' },
            { id: 'ai11', title: 'UX Best Practices for AI Interfaces', duration: '16:15', type: 'video', desc: 'Loading states, confidence indicators, and editable suggestions.' },
            { id: 'ai12', title: 'Final Knowledge Check', duration: '12:00', type: 'quiz', desc: 'Complete the assessment to earn your certificate.' }
          ]
        }
      ],
      faqs: [
        { q: 'Do I need a paid API subscription?', a: 'No. All conceptual labs and prompt templates work in free environments and demo sandboxes.' },
        { q: 'Is math required?', a: 'Only intuitive high-school level concepts are used—this course focuses on practical engineering and design.' }
      ]
    },
    {
      id: 'data-science-python',
      title: 'Data Science & Python Analytics Accelerator',
      category: 'data-science',
      categoryName: 'Data Science',
      instructorId: 'sofia-martinez',
      thumbnail: 'images/courses/data-science.jpg',
      rating: 4.8,
      reviews: 2140,
      students: 19200,
      duration: '29h 10m',
      durationHours: 29.2,
      lessonsCount: 12,
      level: 'Beginner',
      price: 549,
      originalPrice: 2999,
      isFree: false,
      badge: 'Bestseller',
      updated: '2026-10',
      shortDesc: 'Analyze real-world datasets, clean messy tables with Python, visualize KPIs, and present compelling executive insights.',
      description: 'Learn the end-to-end analytics lifecycle from framing business questions to exploratory data analysis, statistical validation, and crisp interactive dashboards.',
      outcomes: [
        'Clean, filter, and transform real CSV and JSON datasets with Pandas',
        'Spot trends, correlations, and outliers accurately',
        'Build clear executive charts and KPI storytelling decks',
        'Communicate findings confidently to non-technical stakeholders'
      ],
      prerequisites: ['Basic spreadsheet familiarity', 'No prior statistics background required'],
      skills: ['Python', 'Pandas', 'Data Visualization', 'Statistics', 'Storytelling'],
      modules: [
        {
          title: 'Module 1: Analytics Foundations',
          lessons: [
            { id: 'ds1', title: 'Asking Strong Data Questions', duration: '14:20', type: 'video', desc: 'Translate ambiguous business problems into measurable KPIs.' },
            { id: 'ds2', title: 'Python Essentials for Analysts', duration: '21:15', type: 'video', desc: 'Lists, dictionaries, loops, and functions with practical examples.' },
            { id: 'ds3', title: 'Working with DataFrames', duration: '24:00', type: 'video', desc: 'Load, inspect, slice, and summarize tabular datasets efficiently.' },
            { id: 'ds4', title: 'Data Cleaning Strategies', duration: '19:45', type: 'project', desc: 'Handle missing values, duplicates, and inconsistent formatting.' }
          ]
        },
        {
          title: 'Module 2: Visualization & Insights',
          lessons: [
            { id: 'ds5', title: 'Choosing the Right Chart Type', duration: '15:10', type: 'video', desc: 'Match bars, lines, scatter plots, and heatmaps to the right story.' },
            { id: 'ds6', title: 'Descriptive Statistics Made Visual', duration: '18:30', type: 'video', desc: 'Mean, median, quartiles, and distribution shapes in context.' },
            { id: 'ds7', title: 'Cohort & Retention Analysis', duration: '22:15', type: 'video', desc: 'Measure how learner or customer groups behave over time.' },
            { id: 'ds8', title: 'Designing Executive Dashboards', duration: '20:00', type: 'project', desc: 'Craft clean visual hierarchies that answer questions in 5 seconds.' }
          ]
        },
        {
          title: 'Module 3: Capstone Analytics Project',
          lessons: [
            { id: 'ds9', title: 'EdTech Engagement Dataset Walkthrough', duration: '26:10', type: 'video', desc: 'Explore completion rates and study streaks across cohorts.' },
            { id: 'ds10', title: 'Avoiding Misleading Charts', duration: '13:45', type: 'video', desc: 'Truncated axes, correlation vs causation, and sampling bias.' },
            { id: 'ds11', title: 'Presenting Actionable Recommendations', duration: '17:00', type: 'video', desc: 'Structure crisp slide narratives for product managers.' },
            { id: 'ds12', title: 'Course Quiz & Certificate', duration: '10:00', type: 'quiz', desc: 'Verify your analytical skills.' }
          ]
        }
      ],
      faqs: [{ q: 'What tools are used?', a: 'Python, Jupyter notebooks, Pandas, and visualization best practices compatible with Chart.js and Tableau.' }]
    },
    {
      id: 'cybersecurity-essentials',
      title: 'Cybersecurity Fundamentals & Ethical Defense',
      category: 'cybersecurity',
      categoryName: 'Cybersecurity',
      instructorId: 'liam-bennett',
      thumbnail: 'images/courses/cybersecurity.jpg',
      rating: 4.8,
      reviews: 1860,
      students: 16400,
      duration: '22h 15m',
      durationHours: 22.25,
      lessonsCount: 10,
      level: 'Beginner',
      price: 649,
      originalPrice: 3499,
      isFree: false,
      badge: 'Trending',
      updated: '2026-11',
      shortDesc: 'Understand modern threats, web vulnerabilities, network security, encryption, and practical incident response.',
      description: 'Build a strong security mindset from the ground up. Learn how organizations defend applications, networks, and user identities against evolving threats.',
      outcomes: [
        'Recognize common OWASP web risks and how to mitigate them',
        'Apply encryption, hashing, and authentication best practices',
        'Read network traffic logs and spot suspicious anomalies',
        'Respond calmly using structured incident-response playbooks'
      ],
      prerequisites: ['Basic familiarity with computers and the internet'],
      skills: ['Network Security', 'OWASP', 'Threat Modeling', 'Cryptography', 'Risk Mgmt'],
      modules: [
        {
          title: 'Module 1: Security Mindset & Fundamentals',
          lessons: [
            { id: 'cs1', title: 'The CIA Triad & Risk Assessment', duration: '15:00', type: 'video', desc: 'Confidentiality, Integrity, Availability applied to SaaS apps.' },
            { id: 'cs2', title: 'Social Engineering & Phishing Defense', duration: '17:20', type: 'video', desc: 'Spot deception tactics and train resilient security habits.' },
            { id: 'cs3', title: 'Passwords, Hashing & MFA', duration: '19:40', type: 'video', desc: 'Why salted hashes and hardware passkeys protect accounts.' },
            { id: 'cs4', title: 'Encryption & HTTPS Explained', duration: '21:10', type: 'video', desc: 'Symmetric vs asymmetric encryption and TLS certificates.' },
            { id: 'cs5', title: 'Lab: Hardening a Web Login Flow', duration: '24:00', type: 'project', desc: 'Review rate limiting, input validation, and session safety.' }
          ]
        },
        {
          title: 'Module 2: Web & Network Defense',
          lessons: [
            { id: 'cs6', title: 'Understanding XSS & Injection Risks', duration: '20:30', type: 'video', desc: 'Sanitize untrusted input and encode output safely.' },
            { id: 'cs7', title: 'Firewalls, VPNs & Zero Trust', duration: '18:15', type: 'video', desc: 'Modern perimeter-less enterprise security architecture.' },
            { id: 'cs8', title: 'Log Monitoring & Threat Alerts', duration: '16:50', type: 'video', desc: 'Separate real security signals from noisy logs.' },
            { id: 'cs9', title: 'Incident Response Playbooks', duration: '19:00', type: 'video', desc: 'Contain, eradicate, recover, and learn from security events.' },
            { id: 'cs10', title: 'Cybersecurity Readiness Quiz', duration: '12:00', type: 'quiz', desc: 'Complete the final check for your certificate.' }
          ]
        }
      ],
      faqs: [{ q: 'Is this ethical hacking?', a: 'This course teaches defensive security concepts and responsible, authorized security assessment fundamentals.' }]
    },
    {
      id: 'uiux-design-systems',
      title: 'UI/UX Design Systems & Figma Mastery',
      category: 'ui-ux-design',
      categoryName: 'UI/UX Design',
      instructorId: 'priya-nair',
      thumbnail: 'images/courses/uiux-design.jpg',
      rating: 4.9,
      reviews: 2630,
      students: 21500,
      duration: '26h 40m',
      durationHours: 26.6,
      lessonsCount: 10,
      level: 'Beginner',
      price: 449,
      originalPrice: 2499,
      isFree: false,
      badge: 'Bestseller',
      updated: '2026-12',
      shortDesc: 'Design crisp SaaS interfaces, accessible color systems, component libraries, and interactive Figma prototypes.',
      description: 'Master visual hierarchy, user research synthesis, typography scales, auto-layout components, and developer handoff so your designs look extraordinary and ship smoothly.',
      outcomes: [
        'Establish scalable typography, spacing, and color tokens',
        'Design responsive layouts for web and mobile products',
        'Build reusable component variants inside Figma',
        'Conduct lightweight usability tests and iterate rapidly'
      ],
      prerequisites: ['Free Figma account', 'Passion for clean visual problem-solving'],
      skills: ['Figma', 'UI Design', 'UX Research', 'Design Systems', 'Prototyping'],
      modules: [
        {
          title: 'Module 1: Core UX & Visual Hierarchy',
          lessons: [
            { id: 'ux1', title: 'Human-Centered Design Process', duration: '14:40', type: 'video', desc: 'Discover, define, ideate, prototype, and validate.' },
            { id: 'ux2', title: 'Typography & Spacing Rhythms', duration: '18:25', type: 'video', desc: 'Create crisp 4px/8px grids and readable type scales.' },
            { id: 'ux3', title: 'Color Theory & WCAG Contrast', duration: '16:50', type: 'video', desc: 'Build indigo, neutral, and semantic status palettes.' },
            { id: 'ux4', title: 'Information Architecture & Flows', duration: '19:15', type: 'video', desc: 'Map intuitive navigation and low-friction user journeys.' },
            { id: 'ux5', title: 'Wireframing a Learning Dashboard', duration: '22:30', type: 'project', desc: 'Turn user stories into balanced low-fidelity layouts.' }
          ]
        },
        {
          title: 'Module 2: Systems & Prototyping',
          lessons: [
            { id: 'ux6', title: 'Auto-Layout & Responsive Rules', duration: '20:00', type: 'video', desc: 'Design components that resize gracefully everywhere.' },
            { id: 'ux7', title: 'Variants, Tokens & Documentation', duration: '21:10', type: 'video', desc: 'Organize buttons, cards, badges, and inputs cleanly.' },
            { id: 'ux8', title: 'Interactive Micro-Prototypes', duration: '18:45', type: 'video', desc: 'Connect screens with realistic transitions and hover states.' },
            { id: 'ux9', title: 'Developer Handoff Best Practices', duration: '15:30', type: 'video', desc: 'Deliver redlines, specs, and edge-case states clearly.' },
            { id: 'ux10', title: 'Final UX Assessment', duration: '10:00', type: 'quiz', desc: 'Confirm your mastery of modern UI/UX systems.' }
          ]
        }
      ],
      faqs: [{ q: 'Does it cover dark mode design?', a: 'Yes! You will build matching light and dark mode token sheets.' }]
    },
    {
      id: 'cloud-architecture-devops',
      title: 'Cloud Architecture & Modern DevOps Foundations',
      category: 'cloud-computing',
      categoryName: 'Cloud Computing',
      instructorId: 'david-okafor',
      thumbnail: 'images/courses/cloud-aws.jpg',
      rating: 4.8,
      reviews: 1790,
      students: 14800,
      duration: '28h 00m',
      durationHours: 28,
      lessonsCount: 10,
      level: 'Intermediate',
      price: 799,
      originalPrice: 4499,
      isFree: false,
      badge: 'Trending',
      updated: '2026-11',
      shortDesc: 'Architect scalable cloud apps using containers, load balancers, CI/CD automation, observability, and cost controls.',
      description: 'Learn vendor-neutral cloud design principles alongside real-world DevOps practices so you can deploy and monitor resilient systems with confidence.',
      outcomes: [
        'Design highly available multi-tier cloud topologies',
        'Containerize applications and manage environments cleanly',
        'Automate build, test, and deployment pipelines',
        'Monitor logs, metrics, latency, and cloud spend'
      ],
      prerequisites: ['Basic command-line familiarity', 'General web app understanding'],
      skills: ['Cloud Architecture', 'Docker', 'CI/CD', 'Monitoring', 'Security'],
      modules: [
        {
          title: 'Module 1: Cloud Building Blocks',
          lessons: [
            { id: 'cl1', title: 'Compute, Storage & Networking', duration: '18:00', type: 'video', desc: 'Understand core primitives across modern cloud providers.' },
            { id: 'cl2', title: 'IAM & Least-Privilege Security', duration: '16:30', type: 'video', desc: 'Protect cloud resources using roles and policies.' },
            { id: 'cl3', title: 'Virtual Networks & Load Balancing', duration: '21:20', type: 'video', desc: 'Keep applications fast and available under traffic spikes.' },
            { id: 'cl4', title: 'Serverless vs Containers', duration: '17:45', type: 'video', desc: 'Choose the right compute model for every workload.' },
            { id: 'cl5', title: 'Lab: Drafting a SaaS Cloud Blueprint', duration: '23:10', type: 'project', desc: 'Map out compute, database, CDN, and backup layers.' }
          ]
        },
        {
          title: 'Module 2: Automation & Operations',
          lessons: [
            { id: 'cl6', title: 'Docker Images & Clean Builds', duration: '20:50', type: 'video', desc: 'Package services reproducibly with minimal image sizes.' },
            { id: 'cl7', title: 'CI/CD Pipelines Step by Step', duration: '19:40', type: 'video', desc: 'Automate linting, testing, and staged deployments.' },
            { id: 'cl8', title: 'Observability: Logs & Metrics', duration: '17:15', type: 'video', desc: 'Catch regressions quickly with smart dashboards and alerts.' },
            { id: 'cl9', title: 'Cloud Cost Optimization', duration: '15:25', type: 'video', desc: 'Right-size workloads and avoid billing surprises.' },
            { id: 'cl10', title: 'Cloud Architecture Quiz', duration: '10:00', type: 'quiz', desc: 'Earn your certificate by passing the review.' }
          ]
        }
      ],
      faqs: [{ q: 'Are these concepts tied to one vendor?', a: 'No, the architectural patterns apply equally to AWS, Azure, and Google Cloud.' }]
    },
    {
      id: 'python-programming-masterclass',
      title: 'Modern Python Programming: Zero to Confident',
      category: 'programming',
      categoryName: 'Programming',
      instructorId: 'marcus-chen',
      thumbnail: 'images/courses/python-prog.jpg',
      rating: 4.9,
      reviews: 4120,
      students: 35600,
      duration: '31h 15m',
      durationHours: 31.25,
      lessonsCount: 10,
      level: 'Beginner',
      price: 0,
      originalPrice: 1999,
      isFree: true,
      badge: 'Free',
      updated: '2026-12',
      shortDesc: 'Write clean, readable Python code—mastering data structures, automation scripts, OOP, and error handling.',
      description: 'Start your coding journey with our most loved free introductory Python masterclass. Filled with interactive exercises and clear visual explanations.',
      outcomes: [
        'Master variables, loops, conditionals, and functions',
        'Work confidently with lists, dicts, sets, and files',
        'Structure maintainable code using classes and modules',
        'Automate repetitive office and data workflows'
      ],
      prerequisites: ['Zero prior programming experience needed'],
      skills: ['Python 3', 'Problem Solving', 'OOP', 'File Automation', 'Debugging'],
      modules: [
        {
          title: 'Module 1: Core Language Essentials',
          lessons: [
            { id: 'py1', title: 'Setting Up Python & VS Code', duration: '11:20', type: 'video', desc: 'Install tools and run your first script smoothly.' },
            { id: 'py2', title: 'Data Types, Strings & Formatting', duration: '16:40', type: 'video', desc: 'Manipulate text and numbers with f-strings.' },
            { id: 'py3', title: 'Control Flow & Loops', duration: '18:55', type: 'video', desc: 'Make smart decisions and iterate over collections.' },
            { id: 'py4', title: 'Functions & Clean Decomposition', duration: '20:10', type: 'video', desc: 'Write reusable, testable building blocks.' },
            { id: 'py5', title: 'Mini-Project: CLI Expense Tracker', duration: '25:00', type: 'project', desc: 'Combine logic, lists, and file saving.' }
          ]
        },
        {
          title: 'Module 2: Real-World Python',
          lessons: [
            { id: 'py6', title: 'Dictionaries & JSON Handling', duration: '17:30', type: 'video', desc: 'Parse structured data like a pro.' },
            { id: 'py7', title: 'Object-Oriented Programming', duration: '22:45', type: 'video', desc: 'Model real concepts cleanly with classes.' },
            { id: 'py8', title: 'Error Handling & Debugging', duration: '15:20', type: 'video', desc: 'Use try/except and breakpoints effectively.' },
            { id: 'py9', title: 'Automation Scripts with Pathlib', duration: '18:00', type: 'video', desc: 'Organize and rename files automatically.' },
            { id: 'py10', title: 'Python Foundations Quiz', duration: '10:00', type: 'quiz', desc: 'Test your knowledge and grab your certificate.' }
          ]
        }
      ],
      faqs: [{ q: 'Is this course completely free?', a: 'Yes! You can enroll in one click and earn a demo certificate at no cost.' }]
    },
    {
      id: 'product-business-strategy',
      title: 'Strategic Product & Business Management',
      category: 'business-management',
      categoryName: 'Business & Management',
      instructorId: 'sofia-martinez',
      thumbnail: 'images/courses/business-mgmt.jpg',
      rating: 4.7,
      reviews: 1420,
      students: 12900,
      duration: '19h 30m',
      durationHours: 19.5,
      lessonsCount: 8,
      level: 'Intermediate',
      price: 399,
      originalPrice: 2199,
      isFree: false,
      badge: 'New',
      updated: '2026-12',
      shortDesc: 'Plan winning roadmaps, prioritize high-impact initiatives, measure OKRs, and align cross-functional teams.',
      description: 'Gain the frameworks modern product managers and team leads use to turn customer insights into sustainable business growth.',
      outcomes: [
        'Run structured discovery interviews and validate demand',
        'Build outcome-driven roadmaps and quarterly OKRs',
        'Communicate trade-offs clearly with engineering and design',
        'Track retention, activation, and unit economics'
      ],
      prerequisites: ['Helpful for aspiring PMs, founders, and team leads'],
      skills: ['Product Strategy', 'Agile', 'OKRs', 'Roadmapping', 'Stakeholder Mgmt'],
      modules: [
        {
          title: 'Module 1: Strategy & Discovery',
          lessons: [
            { id: 'bm1', title: 'Finding Real Customer Problems', duration: '16:15', type: 'video', desc: 'Avoid feature factories through focused research.' },
            { id: 'bm2', title: 'Competitive Positioning & Moats', duration: '18:40', type: 'video', desc: 'Differentiate your value proposition clearly.' },
            { id: 'bm3', title: 'Writing Sharp PRDs & Specs', duration: '20:10', type: 'video', desc: 'Give teams clarity without micromanaging.' },
            { id: 'bm4', title: 'Prioritization Frameworks', duration: '17:55', type: 'project', desc: 'Apply RICE and opportunity trees to real backlogs.' }
          ]
        },
        {
          title: 'Module 2: Execution & Growth',
          lessons: [
            { id: 'bm5', title: 'Agile Delivery Without Bureaucracy', duration: '16:30', type: 'video', desc: 'Keep sprints focused on user outcomes.' },
            { id: 'bm6', title: 'Setting Measurable OKRs', duration: '14:50', type: 'video', desc: 'Connect team metrics to company goals.' },
            { id: 'bm7', title: 'Go-To-Market Launch Playbook', duration: '19:20', type: 'video', desc: 'Coordinate messaging, onboarding, and feedback loops.' },
            { id: 'bm8', title: 'Strategy Assessment Quiz', duration: '10:00', type: 'quiz', desc: 'Wrap up with your certification check.' }
          ]
        }
      ],
      faqs: [{ q: 'Are templates included?', a: 'Yes, PRD checklists, OKR sheets, and launch guides are referenced inside lesson resources.' }]
    },
    {
      id: 'mobile-app-development',
      title: 'Cross-Platform Mobile App Development Lab',
      category: 'mobile-development',
      categoryName: 'Mobile App Development',
      instructorId: 'elena-rostova',
      thumbnail: 'images/courses/mobile-dev.jpg',
      rating: 4.8,
      reviews: 1680,
      students: 15200,
      duration: '27h 15m',
      durationHours: 27.25,
      lessonsCount: 8,
      level: 'Intermediate',
      price: 599,
      originalPrice: 3299,
      isFree: false,
      badge: 'Trending',
      updated: '2026-10',
      shortDesc: 'Design responsive mobile navigation, smooth touch gestures, offline storage, and polished cross-platform app UIs.',
      description: 'Learn mobile-first architecture principles to build fast, reliable smartphone apps that delight users across screen sizes.',
      outcomes: [
        'Structure tab, stack, and drawer mobile navigation patterns',
        'Design thumb-friendly layouts and micro-animations',
        'Handle offline caching and optimistic UI updates',
        'Prepare clean app store launch assets and QA checklists'
      ],
      prerequisites: ['Basic JavaScript or programming familiarity'],
      skills: ['Mobile UI', 'Navigation', 'Offline Storage', 'Performance', 'App Launch'],
      modules: [
        {
          title: 'Module 1: Mobile UX & Layout',
          lessons: [
            { id: 'mb1', title: 'Mobile Design Guidelines (iOS & Android)', duration: '18:00', type: 'video', desc: 'Respect platform conventions and safe areas.' },
            { id: 'mb2', title: 'Responsive Flex Layouts on Small Screens', duration: '19:40', type: 'video', desc: 'Scale typography and touch targets cleanly.' },
            { id: 'mb3', title: 'Smooth Navigation Flows', duration: '21:15', type: 'video', desc: 'Combine tabs, modals, and nested stacks effortlessly.' },
            { id: 'mb4', title: 'State & Offline Persistence', duration: '22:00', type: 'project', desc: 'Keep user data available with flaky connectivity.' }
          ]
        },
        {
          title: 'Module 2: Polish & Release',
          lessons: [
            { id: 'mb5', title: 'Gestures & Fluid Feedback', duration: '17:20', type: 'video', desc: 'Swipe actions, pull-to-refresh, and subtle haptics.' },
            { id: 'mb6', title: 'Push Notifications & Engagement', duration: '15:50', type: 'video', desc: 'Notify learners thoughtfully without spamming.' },
            { id: 'mb7', title: 'App Performance Profiling', duration: '18:30', type: 'video', desc: 'Keep scrolling silky smooth at 60fps.' },
            { id: 'mb8', title: 'Mobile Development Quiz', duration: '10:00', type: 'quiz', desc: 'Complete to unlock your badge.' }
          ]
        }
      ],
      faqs: [{ q: 'Can I test apps on my phone?', a: 'Yes, we cover responsive mobile previews and simulator workflows.' }]
    },
    {
      id: 'digital-marketing-analytics',
      title: 'Growth & Digital Marketing Analytics',
      category: 'digital-marketing',
      categoryName: 'Digital Marketing',
      instructorId: 'priya-nair',
      thumbnail: 'images/courses/digital-marketing.jpg',
      rating: 4.7,
      reviews: 1290,
      students: 11800,
      duration: '17h 50m',
      durationHours: 17.8,
      lessonsCount: 8,
      level: 'Beginner',
      price: 349,
      originalPrice: 1999,
      isFree: false,
      badge: 'New',
      updated: '2026-11',
      shortDesc: 'Master SEO fundamentals, content funnels, email retention, A/B experimentation, and conversion analytics.',
      description: 'Turn creative campaigns into measurable growth engines using modern digital marketing frameworks and clean funnel tracking.',
      outcomes: [
        'Audit website SEO structure and keyword opportunities',
        'Build high-converting landing page messaging',
        'Design automated onboarding and retention emails',
        'Measure CAC, conversion rates, and experiment lift'
      ],
      prerequisites: ['No prior marketing experience needed'],
      skills: ['SEO', 'Content Strategy', 'Email Funnels', 'A/B Testing', 'Analytics'],
      modules: [
        {
          title: 'Module 1: Acquisition Channels',
          lessons: [
            { id: 'dm1', title: 'Mapping the Modern Marketing Funnel', duration: '14:30', type: 'video', desc: 'Awareness, activation, retention, and referral basics.' },
            { id: 'dm2', title: 'Technical & On-Page SEO', duration: '19:15', type: 'video', desc: 'Structure content so learners discover you organically.' },
            { id: 'dm3', title: 'Copywriting That Converts', duration: '17:00', type: 'video', desc: 'Clarity over cleverness in headlines and CTAs.' },
            { id: 'dm4', title: 'Social & Community Playbooks', duration: '15:40', type: 'video', desc: 'Earn authentic trust across creator channels.' }
          ]
        },
        {
          title: 'Module 2: Measurement & Retention',
          lessons: [
            { id: 'dm5', title: 'Email Lifecycle Automation', duration: '16:50', type: 'video', desc: 'Welcome drips and re-engagement sequences.' },
            { id: 'dm6', title: 'A/B Testing Fundamentals', duration: '18:10', type: 'video', desc: 'Form strong hypotheses and avoid false winners.' },
            { id: 'dm7', title: 'Attribution & Growth Dashboards', duration: '17:35', type: 'project', desc: 'Track which campaigns actually drive enrollments.' },
            { id: 'dm8', title: 'Digital Marketing Quiz', duration: '10:00', type: 'quiz', desc: 'Final check for your certificate.' }
          ]
        }
      ],
      faqs: [{ q: 'Is this good for freelancers?', a: 'Yes, the funnel audit checklist works great for client engagements.' }]
    },
    {
      id: 'advanced-javascript-apis',
      title: 'Advanced JavaScript & Modern Web APIs',
      category: 'web-development',
      categoryName: 'Web Development',
      instructorId: 'elena-rostova',
      thumbnail: 'images/courses/js-advanced.jpg',
      rating: 4.9,
      reviews: 1940,
      students: 15900,
      duration: '23h 30m',
      durationHours: 23.5,
      lessonsCount: 8,
      level: 'Advanced',
      price: 749,
      originalPrice: 3999,
      isFree: false,
      badge: 'Trending',
      updated: '2026-12',
      shortDesc: 'Deep-dive into closures, async patterns, event loop internals, state machines, and high-speed browser APIs.',
      description: 'Level up your JavaScript craftsmanship beyond syntax—write predictable, resilient, and fast code for complex web platforms.',
      outcomes: [
        'Understand the event loop, microtasks, and async/await deeply',
        'Design clean state stores without heavy frameworks',
        'Leverage IntersectionObserver, Web Storage, and Fetch cleanly',
        'Prevent memory leaks and layout thrashing'
      ],
      prerequisites: ['Comfortable with core JavaScript syntax and DOM basics'],
      skills: ['Async JS', 'Browser APIs', 'Performance', 'Patterns', 'Testing'],
      modules: [
        {
          title: 'Module 1: Core Engine Deep Dive',
          lessons: [
            { id: 'js1', title: 'Scope, Closures & Lexical Environments', duration: '19:00', type: 'video', desc: 'Unlock powerful functional encapsulation patterns.' },
            { id: 'js2', title: 'Event Loop & Concurrency Model', duration: '21:30', type: 'video', desc: 'Trace promises, timers, and rendering frames.' },
            { id: 'js3', title: 'Error Resilience & Retry Patterns', duration: '16:45', type: 'video', desc: 'Build calm failure states and graceful fallbacks.' },
            { id: 'js4', title: 'Lab: Custom Event Bus & State Store', duration: '25:10', type: 'project', desc: 'Coordinate UI updates cleanly across widgets.' }
          ]
        },
        {
          title: 'Module 2: Browser APIs & Speed',
          lessons: [
            { id: 'js5', title: 'Intersection & Resize Observers', duration: '18:20', type: 'video', desc: 'Animate reveals and lazy-load assets efficiently.' },
            { id: 'js6', title: 'Debouncing, Throttling & Caching', duration: '16:10', type: 'video', desc: 'Keep instant search inputs blazing fast.' },
            { id: 'js7', title: 'Accessibility Scripting Essentials', duration: '15:40', type: 'video', desc: 'Focus traps, keyboard nav, and ARIA announcements.' },
            { id: 'js8', title: 'Advanced JS Quiz', duration: '10:00', type: 'quiz', desc: 'Finish strong and claim your certificate.' }
          ]
        }
      ],
      faqs: [{ q: 'Do I need React?', a: 'No! Everything is pure modern JavaScript so concepts transfer to every framework.' }]
    },
    {
      id: 'machine-learning-lab',
      title: 'Machine Learning & Deep Learning Lab',
      category: 'artificial-intelligence',
      categoryName: 'Artificial Intelligence',
      instructorId: 'marcus-chen',
      thumbnail: 'images/courses/ml-deep.jpg',
      rating: 4.9,
      reviews: 1750,
      students: 13400,
      duration: '34h 00m',
      durationHours: 34,
      lessonsCount: 8,
      level: 'Advanced',
      price: 899,
      originalPrice: 4999,
      isFree: false,
      badge: 'Bestseller',
      updated: '2026-11',
      shortDesc: 'Build intuition for regression, classification, feature engineering, neural nets, and model evaluation metrics.',
      description: 'An applied engineering course that strips away unnecessary jargon so you can train, validate, and diagnose real machine learning models.',
      outcomes: [
        'Compare supervised and unsupervised learning algorithms',
        'Engineer informative features and avoid data leakage',
        'Evaluate precision, recall, ROC curves, and overfitting',
        'Understand backpropagation and modern neural layers visually'
      ],
      prerequisites: ['Basic Python familiarity', 'Comfort reading charts and basic algebra'],
      skills: ['ML Algorithms', 'Feature Engineering', 'Neural Networks', 'Evaluation'],
      modules: [
        {
          title: 'Module 1: Classical Machine Learning',
          lessons: [
            { id: 'ml1', title: 'Framing ML Problems Properly', duration: '17:00', type: 'video', desc: 'Decide when simple rules beat complex models.' },
            { id: 'ml2', title: 'Train/Validation/Test Splits', duration: '19:15', type: 'video', desc: 'Prevent leakage and estimate real-world performance.' },
            { id: 'ml3', title: 'Linear Models & Decision Trees', duration: '24:30', type: 'video', desc: 'Interpret coefficients and tree splits intuitively.' },
            { id: 'ml4', title: 'Evaluation Metrics Beyond Accuracy', duration: '20:40', type: 'project', desc: 'Handle imbalanced datasets properly.' }
          ]
        },
        {
          title: 'Module 2: Neural Networks',
          lessons: [
            { id: 'ml5', title: 'Perceptrons & Activation Functions', duration: '18:50', type: 'video', desc: 'Visual intuition for non-linear decision boundaries.' },
            { id: 'ml6', title: 'Gradient Descent & Learning Rates', duration: '21:15', type: 'video', desc: 'Spot underfitting, overfitting, and plateaus.' },
            { id: 'ml7', title: 'Regularization & Transfer Learning', duration: '19:30', type: 'video', desc: 'Get great accuracy with modest datasets.' },
            { id: 'ml8', title: 'ML Mastery Quiz', duration: '12:00', type: 'quiz', desc: 'Verify your understanding.' }
          ]
        }
      ],
      faqs: [{ q: 'Is a GPU required?', a: 'No, all examples run smoothly on standard laptops or cloud notebooks.' }]
    },
    {
      id: 'sql-business-intelligence',
      title: 'SQL Databases & Business Intelligence',
      category: 'data-science',
      categoryName: 'Data Science',
      instructorId: 'sofia-martinez',
      thumbnail: 'images/courses/sql-bi.jpg',
      rating: 4.8,
      reviews: 1580,
      students: 17100,
      duration: '18h 40m',
      durationHours: 18.7,
      lessonsCount: 8,
      level: 'Beginner',
      price: 0,
      originalPrice: 1799,
      isFree: true,
      badge: 'Free',
      updated: '2026-10',
      shortDesc: 'Query relational tables, join datasets, write window functions, and deliver clean KPI reports confidently.',
      description: 'SQL remains the single highest-leverage skill for analysts, engineers, and product leaders. Practice real business queries step by step.',
      outcomes: [
        'Write clean SELECT, JOIN, GROUP BY, and CASE queries',
        'Use CTEs and window functions for ranking and rolling metrics',
        'Design normalized relational schemas',
        'Spot slow queries and indexing opportunities'
      ],
      prerequisites: ['None—ideal first data course'],
      skills: ['SQL', 'PostgreSQL', 'CTEs', 'Window Functions', 'BI Reporting'],
      modules: [
        {
          title: 'Module 1: Querying Essentials',
          lessons: [
            { id: 'sq1', title: 'Relational Tables & Primary Keys', duration: '14:00', type: 'video', desc: 'Understand how structured business data connects.' },
            { id: 'sq2', title: 'Filtering, Sorting & Aggregations', duration: '17:30', type: 'video', desc: 'Summarize sales, users, and enrollments quickly.' },
            { id: 'sq3', title: 'INNER, LEFT & Multi-Table Joins', duration: '21:00', type: 'video', desc: 'Avoid duplicate rows when merging tables.' },
            { id: 'sq4', title: 'Subqueries & Clean CTEs', duration: '19:15', type: 'project', desc: 'Break complex business logic into readable steps.' }
          ]
        },
        {
          title: 'Module 2: Analytical SQL',
          lessons: [
            { id: 'sq5', title: 'Window Functions Explained', duration: '22:10', type: 'video', desc: 'ROW_NUMBER, LAG, LEAD, and moving averages.' },
            { id: 'sq6', title: 'Cohort Metrics in SQL', duration: '18:45', type: 'video', desc: 'Compute monthly active learners and retention.' },
            { id: 'sq7', title: 'Schema Design & Indexing', duration: '16:20', type: 'video', desc: 'Balance read speed and write cleanliness.' },
            { id: 'sq8', title: 'SQL Assessment Quiz', duration: '10:00', type: 'quiz', desc: 'Earn your free completion certificate.' }
          ]
        }
      ],
      faqs: [{ q: 'Which SQL dialect is used?', a: 'Standard PostgreSQL syntax that translates smoothly to MySQL and SQLite.' }]
    },
    {
      id: 'frontend-performance-architecture',
      title: 'Frontend Architecture & Performance Engineering',
      category: 'web-development',
      categoryName: 'Web Development',
      instructorId: 'elena-rostova',
      thumbnail: 'images/courses/react-ts.jpg',
      rating: 4.8,
      reviews: 1120,
      students: 9600,
      duration: '16h 25m',
      durationHours: 16.4,
      lessonsCount: 6,
      level: 'Advanced',
      price: 599,
      originalPrice: 2999,
      isFree: false,
      badge: 'New',
      updated: '2026-12',
      shortDesc: 'Build ultra-fast component libraries, eliminate layout shifts, and score top Core Web Vitals consistently.',
      description: 'Learn how senior UI engineers organize large design systems, trim asset payloads, and keep complex SaaS apps delightfully snappy.',
      outcomes: [
        'Audit LCP, CLS, and interaction responsiveness',
        'Design resilient reusable UI component APIs',
        'Implement responsive images and smart caching',
        'Adopt scalable folder and CSS architecture conventions'
      ],
      prerequisites: ['Solid HTML, CSS, and JavaScript experience'],
      skills: ['Core Web Vitals', 'UI Architecture', 'CSS Scaling', 'Auditing'],
      modules: [
        {
          title: 'Module 1: High-Speed Interfaces',
          lessons: [
            { id: 'fe1', title: 'Understanding Core Web Vitals', duration: '16:40', type: 'video', desc: 'Measure what real users actually feel.' },
            { id: 'fe2', title: 'Critical Rendering Path', duration: '18:20', type: 'video', desc: 'Avoid render-blocking assets and layout thrash.' },
            { id: 'fe3', title: 'Image & Font Loading Strategy', duration: '15:50', type: 'video', desc: 'Ship crisp media with zero visual jump.' }
          ]
        },
        {
          title: 'Module 2: Scalable Systems',
          lessons: [
            { id: 'fe4', title: 'Tokenized Component Design', duration: '19:30', type: 'video', desc: 'Keep large teams visually aligned.' },
            { id: 'fe5', title: 'Accessibility & Keyboard Speed', duration: '17:10', type: 'video', desc: 'Fast apps work effortlessly for everyone.' },
            { id: 'fe6', title: 'Performance Quiz', duration: '10:00', type: 'quiz', desc: 'Complete to unlock your certificate.' }
          ]
        }
      ],
      faqs: [{ q: 'Is this framework specific?', a: 'No—these architectural principles improve vanilla JS, React, and Vue apps alike.' }]
    },
    {
      id: 'devops-containers-k8s',
      title: 'Containers, Docker & Kubernetes Essentials',
      category: 'cloud-computing',
      categoryName: 'Cloud Computing',
      instructorId: 'david-okafor',
      thumbnail: 'images/courses/devops-k8s.jpg',
      rating: 4.8,
      reviews: 1340,
      students: 11500,
      duration: '21h 40m',
      durationHours: 21.7,
      lessonsCount: 6,
      level: 'Intermediate',
      price: 649,
      originalPrice: 3499,
      isFree: false,
      badge: 'New',
      updated: '2026-11',
      shortDesc: 'Orchestrate scalable containerized workloads, manage rolling updates, and troubleshoot cluster health cleanly.',
      description: 'Demystify containers and Kubernetes with clear architectural diagrams and repeatable workflows designed for application developers.',
      outcomes: [
        'Write slim multi-stage container definitions',
        'Deploy stateless and stateful workloads safely',
        'Configure health probes, secrets, and autoscaling',
        'Debug pod restarts and network routing issues'
      ],
      prerequisites: ['Basic Linux terminal commands'],
      skills: ['Docker', 'Kubernetes', 'YAML', 'Autoscaling', 'Debugging'],
      modules: [
        {
          title: 'Module 1: Container Mastery',
          lessons: [
            { id: 'dk1', title: 'Why Containers Changed Deployment', duration: '14:20', type: 'video', desc: 'Consistent runtime from laptop to production.' },
            { id: 'dk2', title: 'Multi-Stage Builds & Layer Caching', duration: '18:55', type: 'video', desc: 'Shrink images and speed up CI.' },
            { id: 'dk3', title: 'Networking & Local Compose Stacks', duration: '19:40', type: 'video', desc: 'Run multi-service apps locally with ease.' }
          ]
        },
        {
          title: 'Module 2: Orchestration Basics',
          lessons: [
            { id: 'dk4', title: 'Pods, Deployments & Services', duration: '22:10', type: 'video', desc: 'Core Kubernetes objects made visual.' },
            { id: 'dk5', title: 'Zero-Downtime Rolling Updates', duration: '18:30', type: 'video', desc: 'Ship releases safely with instant rollback.' },
            { id: 'dk6', title: 'Container Ops Quiz', duration: '10:00', type: 'quiz', desc: 'Earn your badge.' }
          ]
        }
      ],
      faqs: [{ q: 'Can beginners take this?', a: 'If you know basic terminal navigation, you can follow along comfortably.' }]
    },
    {
      id: 'figma-prototyping-sprint',
      title: 'Rapid Interactive Prototyping in Figma',
      category: 'ui-ux-design',
      categoryName: 'UI/UX Design',
      instructorId: 'priya-nair',
      thumbnail: 'images/courses/figma-proto.jpg',
      rating: 4.8,
      reviews: 980,
      students: 8900,
      duration: '12h 15m',
      durationHours: 12.25,
      lessonsCount: 6,
      level: 'Beginner',
      price: 0,
      originalPrice: 1499,
      isFree: true,
      badge: 'Free',
      updated: '2026-12',
      shortDesc: 'Turn rough sketches into clickable SaaS and mobile prototypes ready for user testing in a single weekend.',
      description: 'Fast-paced hands-on sprint teaching Figma Smart Animate, interactive components, overlays, and realistic user-testing flows.',
      outcomes: [
        'Build clickable desktop and mobile flows in hours',
        'Animate drawers, modals, tabs, and hover cards smoothly',
        'Share polished prototype links for stakeholder feedback',
        'Document interaction states cleanly for engineers'
      ],
      prerequisites: ['Free Figma account'],
      skills: ['Figma', 'Smart Animate', 'Prototyping', 'User Testing'],
      modules: [
        {
          title: 'Module 1: Fast Flow Building',
          lessons: [
            { id: 'fg1', title: 'Setting Up Grids & Frames Fast', duration: '13:10', type: 'video', desc: 'Keyboard shortcuts that double your speed.' },
            { id: 'fg2', title: 'Interactive Component States', duration: '16:40', type: 'video', desc: 'Hover, active, disabled, and loading states.' },
            { id: 'fg3', title: 'Smart Animate Transitions', duration: '18:20', type: 'video', desc: 'Craft tactile micro-motion effortlessly.' }
          ]
        },
        {
          title: 'Module 2: Testing & Sharing',
          lessons: [
            { id: 'fg4', title: 'Overlays, Modals & Drawers', duration: '15:30', type: 'video', desc: 'Simulate real SaaS menus and confirmation dialogs.' },
            { id: 'fg5', title: 'Running 5-User Usability Tests', duration: '17:00', type: 'video', desc: 'Spot friction before a line of code is written.' },
            { id: 'fg6', title: 'Prototyping Sprint Quiz', duration: '08:00', type: 'quiz', desc: 'Wrap up and unlock your certificate.' }
          ]
        }
      ],
      faqs: [{ q: 'Is this truly free?', a: 'Yes, completely free demo enrollment with certificate preview.' }]
    }
  ],

  learningPaths: [
    {
      id: 'full-stack-developer',
      title: 'Full Stack Developer',
      icon: 'fa-solid fa-layer-group',
      color: '#4338CA',
      level: 'Beginner → Advanced',
      duration: '16 Weeks',
      description: 'Master responsive web interfaces, modern JavaScript engines, SQL databases, and frontend performance engineering.',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'SQL', 'Performance', 'Responsive UI'],
      courseIds: ['fullstack-web-bootcamp', 'advanced-javascript-apis', 'sql-business-intelligence', 'frontend-performance-architecture'],
      milestones: [
        'Ship a multi-page responsive SaaS landing & catalog site',
        'Build an interactive filterable app with LocalStorage persistence',
        'Query and model relational course & enrollment data with SQL',
        'Optimize Core Web Vitals and deliver a polished capstone portfolio'
      ]
    },
    {
      id: 'ai-engineer',
      title: 'AI Engineer',
      icon: 'fa-solid fa-microchip',
      color: '#7C3AED',
      level: 'Beginner → Advanced',
      duration: '18 Weeks',
      description: 'Progress from clean Python programming into applied AI workflows, prompt engineering, and neural network labs.',
      skills: ['Python', 'Prompt Design', 'Data Analysis', 'ML Models', 'Evaluation'],
      courseIds: ['python-programming-masterclass', 'data-science-python', 'applied-ai-engineering', 'machine-learning-lab'],
      milestones: [
        'Automate tasks and parse JSON cleanly using Python',
        'Perform exploratory data analysis and visualize insights',
        'Design evaluated AI assistant workflows with guardrails',
        'Train, validate, and diagnose real machine learning models'
      ]
    },
    {
      id: 'data-analyst',
      title: 'Data Analyst',
      icon: 'fa-solid fa-chart-pie',
      color: '#0284C7',
      level: 'Beginner → Intermediate',
      duration: '12 Weeks',
      description: 'Combine SQL, Python Pandas, statistical storytelling, and product KPI frameworks to drive smart business decisions.',
      skills: ['SQL', 'Python Pandas', 'Dashboards', 'Statistics', 'Product KPIs'],
      courseIds: ['sql-business-intelligence', 'data-science-python', 'product-business-strategy'],
      milestones: [
        'Write joins, CTEs, and window functions across business schemas',
        'Clean messy datasets and chart retention cohorts accurately',
        'Present an executive-ready analytics case study'
      ]
    },
    {
      id: 'ui-ux-designer',
      title: 'UI/UX Designer',
      icon: 'fa-solid fa-swatchbook',
      color: '#C026D3',
      level: 'Beginner → Intermediate',
      duration: '10 Weeks',
      description: 'Craft accessible interfaces, scalable Figma design systems, interactive prototypes, and high-converting digital funnels.',
      skills: ['Figma', 'Design Systems', 'Prototyping', 'Accessibility', 'UX Research'],
      courseIds: ['uiux-design-systems', 'figma-prototyping-sprint', 'digital-marketing-analytics'],
      milestones: [
        'Create a WCAG-compliant light & dark color token library',
        'Deliver a clickable SaaS prototype validated with user testing',
        'Optimize landing page clarity and conversion metrics'
      ]
    },
    {
      id: 'cybersecurity-specialist',
      title: 'Cybersecurity Specialist',
      icon: 'fa-solid fa-user-shield',
      color: '#DC2626',
      level: 'Beginner → Intermediate',
      duration: '14 Weeks',
      description: 'Build strong defensive foundations spanning threat modeling, web security hardening, cloud IAM, and network monitoring.',
      skills: ['OWASP', 'Threat Modeling', 'Cloud IAM', 'Incident Response', 'Encryption'],
      courseIds: ['cybersecurity-essentials', 'cloud-architecture-devops', 'python-programming-masterclass'],
      milestones: [
        'Complete a web login security hardening review',
        'Design least-privilege IAM roles for a cloud SaaS blueprint',
        'Automate simple log-parsing scripts with Python'
      ]
    },
    {
      id: 'cloud-engineer',
      title: 'Cloud Engineer',
      icon: 'fa-solid fa-server',
      color: '#0891B2',
      level: 'Intermediate → Advanced',
      duration: '15 Weeks',
      description: 'Deploy fault-tolerant cloud platforms using containers, CI/CD pipelines, Kubernetes orchestration, and observability.',
      skills: ['Cloud Blueprints', 'Docker', 'Kubernetes', 'CI/CD', 'Security'],
      courseIds: ['cloud-architecture-devops', 'devops-containers-k8s', 'cybersecurity-essentials'],
      milestones: [
        'Architect a resilient multi-tier cloud topology',
        'Package and deploy containerized apps with zero downtime',
        'Build alert-ready observability and cost guardrails'
      ]
    }
  ],

  testimonials: [
    {
      name: 'Aarav Patel',
      role: 'Junior Frontend Engineer',
      course: 'Complete Full-Stack Web Development Bootcamp',
      photo: 'images/students/student-1.jpg',
      rating: 5,
      quote: 'SKILLSPHERE feels completely different from cluttered video sites. The structured projects and progress tracker kept me consistent every evening until I landed my first dev role.'
    },
    {
      name: 'Hannah Kim',
      role: 'Full-Stack Developer',
      course: 'Advanced JavaScript & Modern Web APIs',
      photo: 'images/students/student-2.jpg',
      rating: 5,
      quote: 'Elena breaks down closures, the event loop, and performance metrics better than any textbook I ever owned. My team immediately noticed the jump in my code reviews.'
    },
    {
      name: 'Mateo Alvarez',
      role: 'Product Designer',
      course: 'UI/UX Design Systems & Figma Mastery',
      photo: 'images/students/student-3.jpg',
      rating: 5,
      quote: 'Building both light and dark token sheets in one guided project gave me the centerpiece case study that impressed hiring managers during three interviews.'
    },
    {
      name: 'Claire Dubois',
      role: 'Business Intelligence Analyst',
      course: 'Data Science & Python Analytics Accelerator',
      photo: 'images/students/student-4.jpg',
      rating: 5,
      quote: 'The SQL window functions and Pandas cohort labs directly mirrored the reports I now deliver every Monday morning. Concise, practical, and genuinely enjoyable.'
    },
    {
      name: 'Noah Williams',
      role: 'Cloud Platform Associate',
      course: 'Cloud Architecture & Modern DevOps Foundations',
      photo: 'images/students/student-5.jpg',
      rating: 5,
      quote: 'I finally understood containers, CI/CD, and cloud security together instead of memorizing disconnected acronyms. Easily the best self-paced learning experience online.'
    }
  ],

  successStories: [
    {
      name: 'Aarav Patel',
      photo: 'images/students/student-1.jpg',
      transition: 'Marketing Coordinator → Frontend Developer',
      metric: '3.2x Salary Growth',
      story: 'Completed 2 SKILLSPHERE web courses in 14 weeks, built 4 portfolio apps, and passed technical interviews with confidence.'
    },
    {
      name: 'Claire Dubois',
      photo: 'images/students/student-4.jpg',
      transition: 'Operations Specialist → Data Analyst',
      metric: '120+ Hours Logged',
      story: 'Combined SQL Business Intelligence and Python Analytics to automate weekly reporting and earn a team promotion.'
    },
    {
      name: 'Mateo Alvarez',
      photo: 'images/students/student-3.jpg',
      transition: 'Graphic Artist → SaaS UI/UX Designer',
      metric: '4 Earned Certificates',
      story: 'Transitioned into digital product design using Priya Nair’s Figma prototyping sprint and accessibility checklists.'
    }
  ],

  partners: [
    { name: 'NovaStack', icon: 'fa-solid fa-cubes' },
    { name: 'CloudPeak', icon: 'fa-solid fa-cloud-bolt' },
    { name: 'PixelCraft', icon: 'fa-solid fa-bezier-curve' },
    { name: 'DataPulse', icon: 'fa-solid fa-wave-square' },
    { name: 'BrightByte', icon: 'fa-solid fa-microchip' },
    { name: 'LumenLabs', icon: 'fa-solid fa-lightbulb' }
  ],

  whyChoose: [
    { icon: 'fa-solid fa-chalkboard-user', color: '#4338CA', bg: 'rgba(67,56,202,0.10)', title: 'Expert Instructors', desc: 'Learn from practicing architects, designers, and engineers who build real software every day.' },
    { icon: 'fa-solid fa-layer-group', color: '#7C3AED', bg: 'rgba(124,58,237,0.10)', title: 'Industry-Relevant Courses', desc: 'Curricula updated regularly around modern tools, patterns, and real job requirements.' },
    { icon: 'fa-solid fa-clock', color: '#0891B2', bg: 'rgba(8,145,178,0.10)', title: 'Flexible Learning', desc: 'Study on your own schedule across desktop, tablet, or mobile—pick up right where you paused.' },
    { icon: 'fa-solid fa-laptop-code', color: '#059669', bg: 'rgba(5,150,105,0.10)', title: 'Practical Projects', desc: 'Reinforce every concept with guided mini-projects, downloadable notes, and interactive checks.' },
    { icon: 'fa-solid fa-certificate', color: '#D97706', bg: 'rgba(217,119,6,0.10)', title: 'Printable Certificates', desc: 'Showcase verified-style completion certificates after finishing all lessons in a course.' },
    { icon: 'fa-solid fa-route', color: '#4F46E5', bg: 'rgba(79,70,229,0.10)', title: 'Career-Focused Paths', desc: 'Follow structured multi-course roadmaps tailored for clear career milestones.' },
    { icon: 'fa-solid fa-chart-simple', color: '#0284C7', bg: 'rgba(2,132,199,0.10)', title: 'Progress Tracking', desc: 'Visualize weekly study hours, streaks, completion rates, and quiz scores in your dashboard.' },
    { icon: 'fa-solid fa-tags', color: '#E11D48', bg: 'rgba(225,29,72,0.10)', title: 'Affordable Learning', desc: 'Explore free foundational courses and transparent pricing with demo promo codes.' }
  ],

  quizzes: {
    'fullstack-web-bootcamp': {
      title: 'Full-Stack Web Foundations Quiz',
      courseId: 'fullstack-web-bootcamp',
      questions: [
        {
          q: 'Which HTML5 landmark element best represents the primary navigation bar of a website?',
          options: ['<section>', '<nav>', '<aside>', '<header-bar>'],
          answer: 1,
          explanation: 'The semantic <nav> element explicitly identifies major navigation links for browsers and screen readers.'
        },
        {
          q: 'Which CSS feature makes implementing a clean Dark/Light theme toggle easiest across dozens of components?',
          options: ['Inline styles on every tag', 'CSS Custom Properties (variables)', 'Fixed pixel heights', 'Table layouts'],
          answer: 1,
          explanation: 'Custom properties declared on :root and overridden under [data-theme="dark"] let the whole UI re-theme instantaneously.'
        },
        {
          q: 'Which browser API allows saving wishlist and cart data locally so it persists across page refreshes?',
          options: ['window.localStorage', 'navigator.geolocation', 'window.history', 'console.table'],
          answer: 0,
          explanation: 'localStorage stores string key/value pairs persistently in the user’s browser with no backend required.'
        },
        {
          q: 'What is the main benefit of adding loading="lazy" to non-critical course card images?',
          options: ['Converts JPGs to SVG', 'Defers offscreen image downloads until scrolled near', 'Changes image aspect ratios', 'Disables alt text'],
          answer: 1,
          explanation: 'Native lazy loading improves initial page speed and saves mobile bandwidth.'
        },
        {
          q: 'Which CSS property ensures a thumbnail fills its card box cleanly without stretching or distortion?',
          options: ['object-fit: cover', 'display: inline', 'float: left', 'text-align: center'],
          answer: 0,
          explanation: 'object-fit: cover maintains the image’s natural aspect ratio while cropping neatly to fill the container.'
        }
      ]
    },
    'applied-ai-engineering': {
      title: 'Applied AI & Prompt Engineering Quiz',
      courseId: 'applied-ai-engineering',
      questions: [
        {
          q: 'What does including 2–3 input/output examples inside a prompt demonstrate?',
          options: ['Zero-shot guessing', 'Few-shot prompting', 'Model retraining', 'DNS routing'],
          answer: 1,
          explanation: 'Few-shot prompting shows the model exact formatting and reasoning patterns to follow.'
        },
        {
          q: 'Why should AI-assisted apps keep a human-in-the-loop for high-stakes outputs?',
          options: ['To slow down the website', 'To verify accuracy, fairness, and edge cases', 'Because CSS requires it', 'To increase font sizes'],
          answer: 1,
          explanation: 'Human review catches hallucinations and ensures accountable, safe decisions.'
        },
        {
          q: 'Which practice makes AI outputs easiest for a frontend application to consume reliably?',
          options: ['Asking for poetic paragraphs', 'Specifying a clear JSON schema structure', 'Omitting constraints', 'Using random emojis'],
          answer: 1,
          explanation: 'Well-defined schemas reduce parsing errors and make UI rendering predictable.'
        },
        {
          q: 'What is an evaluation rubric used for in applied AI workflows?',
          options: ['Styling buttons', 'Consistently scoring output quality against criteria', 'Compressing PNG files', 'Generating passwords'],
          answer: 1,
          explanation: 'Rubrics measure accuracy, completeness, tone, and safety across realistic test prompts.'
        }
      ]
    },
    'python-programming-masterclass': {
      title: 'Modern Python Essentials Quiz',
      courseId: 'python-programming-masterclass',
      questions: [
        {
          q: 'Which Python data structure stores key–value pairs for fast lookups?',
          options: ['tuple', 'dict', 'set', 'range'],
          answer: 1,
          explanation: 'Dictionaries (dict) map unique keys to values with O(1) average lookup time.'
        },
        {
          q: 'Which keyword is used to define a reusable function in Python?',
          options: ['func', 'function', 'def', 'lambda-fn'],
          answer: 2,
          explanation: 'Python functions are declared using the def keyword followed by the function name and parentheses.'
        },
        {
          q: 'Which syntax cleanly inserts variables inside a Python string?',
          options: ['f"Hello, {name}"', '"Hello, " -> name', '$"Hello {name}"', 'echo(name)'],
          answer: 0,
          explanation: 'f-strings (formatted string literals) are readable, concise, and fast in modern Python.'
        },
        {
          q: 'Why use try / except blocks in production scripts?',
          options: ['To speed up loops 10x', 'To handle runtime errors gracefully without crashing', 'To hide syntax errors', 'To sort lists automatically'],
          answer: 1,
          explanation: 'try/except lets your program recover cleanly from expected exceptions such as missing files.'
        }
      ]
    },
    'cybersecurity-essentials': {
      title: 'Cybersecurity Fundamentals Quiz',
      courseId: 'cybersecurity-essentials',
      questions: [
        {
          q: 'What does the "I" stand for in the classic CIA security triad?',
          options: ['Internet', 'Integrity', 'Isolation', 'Identity'],
          answer: 1,
          explanation: 'Confidentiality, Integrity, and Availability form the cornerstone of information security.'
        },
        {
          q: 'Why should passwords be hashed with a unique salt rather than stored as plain text?',
          options: ['To make logins slower for users', 'To prevent exposed databases from revealing real passwords', 'To shorten database tables', 'To enable dark mode'],
          answer: 1,
          explanation: 'Salted cryptographic hashes protect users even if stored credentials are leaked.'
        },
        {
          q: 'Which principle grants users and services only the minimum access needed for their role?',
          options: ['Least Privilege', 'Open Sharing', 'Full Admin Default', 'Security by Obscurity'],
          answer: 0,
          explanation: 'Least privilege sharply limits the blast radius of accidental mistakes or compromised accounts.'
        },
        {
          q: 'What is the most effective immediate defense against compromised passwords?',
          options: ['Reusing strong passwords', 'Multi-Factor Authentication (MFA)', 'Hiding the login URL', 'Writing passwords in email drafts'],
          answer: 1,
          explanation: 'MFA adds a second independent factor that blocks unauthorized sign-ins even when a password leaks.'
        }
      ]
    }
  },

  badges: [
    { id: 'first-enroll', title: 'First Step', icon: 'fa-solid fa-rocket', color: '#4338CA', desc: 'Enrolled in your first SKILLSPHERE course.', target: '1 Enrolled Course', points: 100 },
    { id: 'quick-learner', title: 'Lesson Explorer', icon: 'fa-solid fa-bolt', color: '#06B6D4', desc: 'Completed at least 3 lessons across your courses.', target: '3 Lessons Completed', points: 150 },
    { id: 'quiz-ace', title: 'Quiz Ace', icon: 'fa-solid fa-bullseye', color: '#10B981', desc: 'Scored 75% or higher on any course assessment.', target: 'Pass 1 Quiz (75%+)', points: 250 },
    { id: 'streak-7', title: '7-Day Streak', icon: 'fa-solid fa-fire', color: '#F59E0B', desc: 'Maintained a consistent week of learning momentum.', target: '7-Day Study Streak', points: 300 },
    { id: 'course-finisher', title: 'Course Finisher', icon: 'fa-solid fa-graduation-cap', color: '#7C3AED', desc: 'Completed 100% of a course and unlocked its certificate.', target: 'Complete 1 Full Course', points: 500 },
    { id: 'polymath', title: 'Curious Mind', icon: 'fa-solid fa-compass', color: '#EC4899', desc: 'Saved or enrolled in courses across 3+ categories.', target: 'Explore 3 Categories', points: 200 }
  ],

  promoCodes: {
    'SKILL20': { percent: 20, label: '20% off welcome discount' },
    'LEARN30': { percent: 30, label: '30% off student special' },
    'FUTURE15': { percent: 15, label: '15% off career builder promo' }
  },

  faqs: [
    { cat: 'Courses', q: 'Are SKILLSPHERE courses self-paced?', a: 'Yes! Every course can be started anytime and completed on your own schedule. Your lesson progress is saved automatically in your browser.' },
    { cat: 'Courses', q: 'Do I get a certificate after completing a course?', a: 'Yes. Once all lessons in an enrolled course are marked complete, your printable demo certificate appears in My Certificates.' },
    { cat: 'Courses', q: 'Can I preview a course before enrolling?', a: 'Absolutely. Visit any Course Details page to inspect the full syllabus, outcomes, instructor bio, reviews, and video preview.' },
    { cat: 'Account', q: 'Does SKILLSPHERE use real authentication or payments?', a: 'No. This is a complete frontend SaaS prototype using LocalStorage for demo enrollment, wishlist, cart, profile updates, and quizzes—no real charges or server accounts are created.' },
    { cat: 'Account', q: 'How do I keep my progress safe?', a: 'All progress persists in your current browser via LocalStorage. Clearing browser site data will reset the demo back to its curated starting state.' },
    { cat: 'Technical', q: 'Which browsers are supported?', a: 'Modern versions of Chrome, Edge, Firefox, and Safari on desktop, tablet, and mobile devices.' },
    { cat: 'Technical', q: 'Why does the website remember my Dark/Light theme?', a: 'Your selected theme is stored in LocalStorage and applied immediately whenever you navigate between pages.' }
  ]
};

/* Helper: lookup instructor by ID */
SS_DATA.getInstructor = function (id) {
  return this.instructors.find(i => i.id === id) || this.instructors[0];
};

/* Helper: lookup course by ID */
SS_DATA.getCourse = function (id) {
  return this.courses.find(c => c.id === id) || null;
};

/* Helper: count all lessons in a course */
SS_DATA.getCourseLessons = function (course) {
  if (!course || !course.modules) return [];
  return course.modules.flatMap((m, mi) => m.lessons.map((l, li) => ({ ...l, moduleTitle: m.title, moduleIndex: mi, lessonIndex: li })));
};
