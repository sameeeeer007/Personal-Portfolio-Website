/**
 * Centralized portfolio content.
 * Edit this file to update text, links, experience, projects, and skills
 * without touching any layout or component code.
 */
export const portfolioData = {
  brand: 'Portfolio',

  resumeUrl: '/Sameer_Raj_Resume.pdf',
  resumeDownloadUrl: '/Sameer_Raj_Resume.pdf',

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
        visualImage: '/assets/time-series-ml-logo.png',
        visualAlt: 'Time Series ML logo',
        descriptionParts: [
          'A machine learning-powered financial analytics system that analyzes historical market data and technical indicators to classify trading signals and forecast stock prices. Combining Logistic Regression and Random Forest, it achieves ',
          { highlight: '92.68% classification accuracy' },
          ' while leveraging data-driven insights for market analysis.',
        ],
        tags: [
          'Python',
          'Machine Learning',
          'Scikit-learn',
          'Logistic Regression',
          'Random Forest',
          'Feature Engineering',
          'Pandas',
          'NumPy',
          'Technical Indicators',
        ],
        githubUrl:
          'https://github.com/sameeeeer007/ML-based-trading-signal-and-stock-price-forecasting',
        hideDemoLink: true,
      },
      {
        id: 'emotion-music',
        category: 'Featured Project',
        title: 'Facial Emotion-Based Music Recommendation',
        visualImage: '/assets/facial-recognition-logo.png',
        visualAlt: 'Facial Recognition Deep Learning logo',
        descriptionParts: [
          'An AI-powered music recommendation system that combines facial emotion recognition with age and gender detection to deliver personalized, mood-based music suggestions. Built using CNNs and computer vision, it achieved ',
          { highlight: '68% emotion recognition accuracy' },
          ' and approximately ',
          { highlight: '94% age and gender prediction accuracy' },
          '.',
        ],
        tags: [
          'Python',
          'Computer Vision',
          'Deep Learning',
          'TensorFlow',
          'Keras',
          'CNN',
          'OpenCV',
          'MobileNetV2',
          'FER-2013',
          'Transfer Learning',
        ],
        githubUrl: 'https://github.com/sameeeeer007/DL_Mode_classification',
        hideDemoLink: true,
      },
    ],
  },

  skills: {
    taglinePrefix: 'Building practical solutions with',
    taglineHighlight: 'AI & Data Science',
    taglineLine2:
      'across Generative AI, Machine Learning, and intelligent software systems',
    categories: [
      {
        id: 'programming-languages',
        iconKey: 'code',
        title: '01. Programming Languages',
        items: ['Python', 'Java', 'C++', 'C', 'SQL', 'HTML', 'CSS'],
        description: 'Core programming and database query languages.',
      },
      {
        id: 'ai-ml',
        iconKey: 'brain',
        title: '02. Artificial Intelligence & Machine Learning',
        items: [
          'Machine Learning',
          'Deep Learning',
          'CNNs',
          'Feature Engineering',
          'Model Evaluation',
          'TensorFlow',
          'Keras',
          'Scikit-learn',
        ],
        description: 'Model development, training, and evaluation.',
      },
      {
        id: 'genai-nlp',
        iconKey: 'sparkles',
        title: '03. Generative AI & NLP',
        items: [
          'Generative AI',
          'LLMs',
          'RAG',
          'NLP',
          'Sentence Transformers',
          'Semantic Search',
          'Prompt Engineering',
        ],
        description: 'Modern AI applications and language-based systems.',
      },
      {
        id: 'data-science-big-data',
        iconKey: 'database',
        title: '04. Data Science & Big Data',
        items: [
          'Pandas',
          'NumPy',
          'Apache Spark',
          'Hadoop',
          'HDFS',
          'Hive',
          'HBase',
          'Pig',
          'MapReduce',
          'ETL',
        ],
        description:
          'Data processing, transformation, and large-scale data technologies.',
      },
      {
        id: 'databases-analytics-viz',
        iconKey: 'chart',
        title: '05. Databases, Analytics & Visualization',
        items: [
          'SQL',
          'MongoDB',
          'ChromaDB',
          'Matplotlib',
          'Seaborn',
          'Excel',
          'Pivot Tables',
          'VLOOKUP',
        ],
        description: 'Data querying, analysis, reporting, and visualization.',
      },
      {
        id: 'backend-dev-tools',
        iconKey: 'layers',
        title: '06. Backend & Development Tools',
        items: [
          'FastAPI',
          'Flask',
          'Streamlit',
          'REST APIs',
          'Git',
          'GitHub',
        ],
        description:
          'Application development, API integration, and version control.',
      },
    ],
  },

  contact: {
    sectionTitle: "Let's Connect.",
    subtitle: "Have an opportunity or an interesting idea? I'd love to hear from you.",
    description:
      "I'm actively exploring opportunities in Artificial Intelligence, Generative AI, Machine Learning, and Data Science. I'm always open to connecting with like-minded people, collaborating on innovative projects, and discussing ideas that create meaningful impact.",
    email: 'sameerraj5005@gmail.com',
    socials: [
      { label: 'GitHub', key: 'github', url: 'https://github.com/sameeeeer007' },
      {
        label: 'LinkedIn',
        key: 'linkedin',
        url: 'https://www.linkedin.com/in/sameer-raj-753967286/',
      },
      { label: 'Email', key: 'mail', url: 'mailto:sameerraj5005@gmail.com' },
    ],
  },
};
