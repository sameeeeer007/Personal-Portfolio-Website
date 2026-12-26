/**
 * Centralized portfolio content.
 * Edit this file to update text, links, experience, projects, and skills
 * without touching any layout or component code.
 */
export const portfolioData = {
  brand: 'Portfolio',

  resumeUrl: 'https://drive.google.com/file/d/102hWa3regzcI8XyYZ2I9aMk5iuqCkLLA/view?usp=sharing',

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    greetingPrefix: 'Hello! I Am',
    name: 'Sameer Raj',
    eyebrow: 'An Engineer who',
    headlineLine1: 'Turns raw data',
    headlinePrefix: 'into',
    headlineHighlight: 'intelligence',
    headlineSuffix: '...',
    subCaption: 'Because great models begin with well-understood data.',
    roleHeadline: "I'm an AI & Data Science Engineer.",
    designationPrefix: 'Pursuing B.Tech in Data Science & Engineering',
    institute: 'MIT Manipal.',
    cgpa: 'CGPA: 8.3',
    bio: [
      "I'm a final-year engineering student exploring the intersection of artificial intelligence, data, and business problem-solving.",
      'Driven by curiosity, I enjoy building intelligent systems, exploring Generative AI and Machine Learning, and uncovering meaningful insights through Data Analytics.',
      'I bring together technical knowledge, analytical thinking, collaboration, and a strong sense of ownership to turn complex challenges into meaningful solutions.',
    ],
  },

  experience: {
    sectionTitle: 'Work Experience',
    items: [
      {
        company: 'SmartScore',
        role: 'AI Data Annotation Intern',
        subtitle: 'EdTech · Artificial Intelligence',
        headline: 'Making AI assessments more reliable.',
        paragraphs: [
          'At SmartScore, I explored how human expertise can improve the accuracy and reliability of AI-driven educational assessments. My work involved reviewing automated evaluations, identifying ambiguous responses, and ensuring consistency with grading rubrics.',
        ],
        closingPrefix:
          'Through structured feedback, error analysis, and quality evaluation, I helped achieve AI grading accuracy of ',
        closingHighlight: 'up to 94%.',
        tags: [
          'AI Evaluation',
          'Human-in-the-Loop',
          'Data Annotation',
          'Human Feedback',
          'Quality Assurance',
        ],
      },
    ],
  },

  projects: {
    sectionTitle: 'Projects',
    items: [
      {
        id: 'apex-intelligence',
        category: 'Featured Project',
        title: 'Apex Intelligence',
        badge: 'The Economic Times Hackathon Project',
        visualImage: '/assets/rag-logo.jpg',
        visualAlt: 'RAG — Retrieval-Augmented Generation logo',
        descriptionParts: [
          'A Generative AI-powered knowledge and compliance agent that transforms complex engineering documentation into actionable intelligence. Leveraging Retrieval-Augmented Generation (RAG), it delivers citation-backed responses and features ',
          { highlight: 'one-click compliance auditing' },
          ' to identify technical discrepancies and automate compliance checks.',
        ],
        tags: [
          'Python',
          'Generative AI',
          'RAG',
          'LLMs',
          'FastAPI',
          'ChromaDB',
          'Sentence Transformers',
          'Llama 3.3',
          'Semantic Search',
        ],
        githubUrl: '',
        hideDemoLink: true,
      },
      {
        id: 'trading-forecasting',
        category: 'Featured Project',
        title: 'Trading Decision Classification & Stock Price Forecasting',
        shortMark: 'TF',
        emblemLabel: 'ML • Time Series',
        iconKey: 'trending-up',
        description:
          'A machine learning project focused on classifying trading decisions and forecasting stock price trends from historical market data. Full methodology, datasets, and metrics will be updated with final content.',
        tags: ['Machine Learning', 'Forecasting', 'Classification'],
        githubUrl: '',
        demoUrl: '',
      },
      {
        id: 'emotion-music',
        category: 'Featured Project',
        title: 'Facial Emotion-Based Music Recommendation',
        shortMark: 'EM',
        emblemLabel: 'CV • Recommender',
        iconKey: 'music',
        description:
          'An AI-driven recommendation project that detects facial emotions and maps them to suitable music suggestions, combining computer vision with personalized user interaction.',
        tags: ['Computer Vision', 'Emotion AI', 'Recommendations'],
        githubUrl: '',
        demoUrl: '',
      },
    ],
  },

  skills: {
    taglinePrefix: 'Building practical solutions with',
    taglineHighlight: 'AI & Data Science',
    taglineLine2:
      'across Generative AI, Machine Learning, and intelligent software systems',
    // Prototype skill badges — confirm/edit exact stack once you share your résumé
    row1: [
      { name: 'Python', short: 'Py' },
      { name: 'Machine Learning', short: 'ML' },
      { name: 'Generative AI', short: 'Gen' },
      { name: 'RAG', short: 'RAG' },
      { name: 'NLP', short: 'NLP' },
      { name: 'Deep Learning', short: 'DL' },
      { name: 'Data Science', short: 'DS' },
    ],
    row2: [
      { name: 'Computer Vision', short: 'CV' },
      { name: 'Forecasting', short: 'TS' },
      { name: 'SQL', short: 'SQL' },
      { name: 'Data Annotation', short: 'DA' },
      { name: 'Git', short: 'Git' },
      { name: 'React', short: 'JSX' },
    ],
  },

  contact: {
    sectionTitle: 'Contact',
    description:
      "I'm open to internships, collaborative AI & Data Science projects, and meaningful engineering conversations. Have a project or opportunity in mind? Let's connect.",
    emailPlaceholder: 'Add your preferred email here',
    email: '',
    socials: [
      { label: 'GitHub', key: 'github', url: '' },
      { label: 'LinkedIn', key: 'linkedin', url: '' },
      { label: 'Email', key: 'mail', url: '' },
    ],
  },
};
