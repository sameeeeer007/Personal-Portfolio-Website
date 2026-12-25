/**
 * Centralized portfolio content.
 * Edit this file to update text, links, experience, projects, and skills
 * without touching any layout or component code.
 */
export const portfolioData = {
  brand: 'Portfolio',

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
    designationPrefix: 'Pursuing B.Tech in Data Science & Engineering at',
    institute: 'MIT Manipal',
    cgpa: 'CGPA: 8.3',
    bio: [
      'A Data Science and Engineering student at Manipal Institute of Technology, Manipal (CGPA 8.3).',
      'Focused on Artificial Intelligence, Generative AI, Machine Learning, and practical Data Science systems.',
      'Also serving as General Secretary of Goonj, the Hindi Literary and Debate Club at MIT Manipal.',
    ],
  },

  experience: {
    sectionTitle: 'Work Experience',
    items: [
      {
        company: 'SmartScore',
        role: 'AI Data Annotation Intern',
        period: 'Dates to be added',
        description:
          'Worked on AI data annotation workflows to help prepare high-quality labeled datasets for model training and evaluation. Detailed responsibilities, tools, and outcomes will be added once finalized.',
        tags: ['Data Annotation', 'AI Datasets', 'Quality Assurance'],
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
        shortMark: 'AI',
        emblemLabel: 'RAG • Compliance',
        iconKey: 'shield-check',
        description:
          'An EPC document intelligence and compliance auditing system powered by Retrieval-Augmented Generation (RAG). Designed to help parse technical documentation, retrieve grounded context, and support compliance checks.',
        tags: ['RAG', 'Generative AI', 'Document Intelligence'],
        githubUrl: '',
        demoUrl: '',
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
