/* =========================================================
   All of the portfolio's content lives in this file.
   Edit the text here; the components only handle layout.
   Leave a link as an empty string ('') to hide it.
   ========================================================= */

export const profile = {
  name: 'Ronisha Shrestha',
  firstName: 'Ronisha',
  initials: 'RS',
  title: 'Full-Stack Developer & Machine Learning Enthusiast',
  tagline: 'Building ideas into meaningful digital experiences.',
  intro:
    "I'm a Full-Stack Developer passionate about creating scalable web applications, developing practical solutions, and exploring the possibilities of Machine Learning. I enjoy learning, experimenting, and building things that make a difference.",
  status: 'Open to junior developer & full-stack roles',
  location: 'Kumaripati, Lalitpur, Nepal',
  city: 'Lalitpur, Nepal',
  email: 'ronishashrestha41@gmail.com',
  phone: '+977 976-1610975', // set to '' to hide your phone number
  phoneHref: 'tel:+9779761610975',
  github: 'https://github.com/Ronysha-Shrestha09',
  linkedin: 'https://www.linkedin.com/in/ronisha-shrestha-67287b242/',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  heading: 'Building for the web, learning from data.',
  facts: [
    { icon: 'cap', label: 'Degree', value: 'BSc (Hons) Computer Science' },
    { icon: 'briefcase', label: 'Current role', value: 'Full-Stack Developer, JNex International' },
    { icon: 'pin', label: 'Based in', value: 'Lalitpur, Nepal' },
  ],
  paragraphs: [
    "I'm a full-stack developer who enjoys turning ideas into working products, and a machine learning enthusiast fascinated by what models can discover from data.",
    "I recently graduated with a BSc (Hons) in Computer Science from Herald College Kathmandu, awarded by the University of Wolverhampton, UK. I'm currently working as a Full-Stack Developer at JNex International, where I continue to develop my practical software engineering skills.",
    'For my final-year project, I developed **LawConnect**, a legal consultation platform designed to connect clients with verified lawyers across Nepal through appointment booking, online payments, and video consultations.',
    "Beyond web development, I've explored deep learning through image and text classification, experimenting with custom CNN architectures, ResNet50V2 transfer learning, and LSTMs with GloVe embeddings.",
    'My technical foundation includes frontend and backend development, REST API design, database management, Git-based collaboration, and Python for machine learning.',
    "I'm always eager to take on challenging problems, build useful products, and grow as a software developer.",
  ],
};

/* Newest first. `current: true` gives the entry the filled coral dot. */
export const experience = [
  {
    role: 'Full-Stack Developer',
    org: 'JNex International',
    date: 'Present', // e.g. 'Jun 2026 – Present'
    current: true,
    description:
      'Working on full-stack web development, contributing to frontend and backend development, REST API integration, database management, and application deployment. Gaining practical experience in building, testing, and maintaining web applications.',
    tags: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Tailwind CSS', 'Socket.io', 'Docker', 'Git & GitHub'],
  },
  {
    role: 'Digital and Tech Intern',
    org: 'HimalaiLabs',
    date: '2-month internship',
    bullets: [
      'Managed news content across multiple social media pages.',
      'Researched, curated, edited and published news from leading news portals.',
      'Worked on automated data fetching, processing and market update image generation.',
    ],
    tags: ['Social Media Management', 'News Editing', 'Graphic Design', 'HTML', 'CSS', 'JavaScript', 'Python', 'FastAPI', 'Web Automation'],
  },
  {
    role: 'Computer Trainer',
    org: 'Teresa Computing Center, Lagankhel',
    date: 'Jul 2025 – Sep 2025',
    bullets: [
      'Taught Basic Computer, MS Word, Excel, and PowerPoint.',
      'Guided students through practical computer training.',
      'Used Adobe Photoshop to design certificates, visiting cards, calendars, and other print materials.',
    ],
    tags: ['MS Office', 'Adobe Photoshop', 'Teaching'],
  },
  {
    role: 'Web Development Training (MERN Stack)',
    org: 'Herald College Kathmandu',
    date: 'Summer 2024',
    description: 'Hands-on training in building web applications with MongoDB, Express.js, React and Node.js.',
  },
];

/* `art` picks the illustration in components/ProjectArt.jsx.
   Add a `live` URL to show a "Live demo" button. */
export const projects = [
  {
    art: 'lawconnect',
    kicker: 'Final-year project · Full-stack',
    name: 'LawConnect',
    subtitle: 'Full-stack legal consultation platform',
    description:
      'A MERN application that connects clients with verified lawyers in Nepal, covering the full journey from finding the right lawyer to paying for and attending a consultation online.',
    highlights: [
      'Verified lawyer directory with appointment booking',
      'eSewa payment integration and Jitsi video consultations',
      'Nepal Constitution FAQ chatbot',
      'Rating and review system for lawyers',
    ],
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.io', 'eSewa', 'Jitsi'],
    live: '',
  },
  {
    art: 'nepse',
    kicker: 'Automation · Full-stack · In progress',
    name: 'NEPSE Automation',
    subtitle: 'Daily stock-market update graphics, generated from live data',
    description:
      'A tool that turns daily NEPSE (Nepal Stock Exchange) market data into a ready-to-publish social media graphic. It follows one rule throughout: collect the data automatically, but have a person check it before anything is published.',
    highlights: [
      'Live editor that redraws a 1638 × 2048 graphic as the index, turnover, top 5 gainers and top 5 losers are filled in',
      'Python FastAPI backend that fetches market data from a source URL and fills the editor fields',
      'Fetched values stay editable for proofreading before exporting the approved graphic as a PNG',
    ],
    tags: ['Python', 'FastAPI', 'Playwright', 'JavaScript', 'HTML/CSS'],
    live: '',
  },
  {
    art: 'aurelix',
    kicker: 'Frontend · 3D & animation',
    name: 'AURELIX',
    subtitle: 'Luxury watch brand website',
    description:
      'A modern website that showcases premium timepieces through an elegant, interactive experience, combining polished UI design with smooth animations and 3D visuals.',
    highlights: [
      'Interactive 3D scenes built with Three.js and React Three Fiber',
      'Page transitions and UI animations with Framer Motion, plus Lenis smooth scrolling',
      'Responsive layouts with reusable React components and Tailwind CSS',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'React Three Fiber'],
    live: '',
  },
  {
    art: 'fruitlens',
    kicker: 'Computer vision · Deep learning',
    name: 'FruitLens',
    subtitle: 'Fruit image classification with CNNs & transfer learning',
    description:
      'Built and compared three architectures (a baseline CNN, a deeper CNN and ResNet50V2) to classify five fruits: banana, cherry, grape, mango and peach.',
    highlights: [
      { strong: '92–96% accuracy', text: ' with ResNet50V2 and two-phase fine-tuning' },
      'Data augmentation, batch normalisation and dropout to improve generalisation',
    ],
    tags: ['Python', 'TensorFlow', 'Keras', 'CNN', 'ResNet50V2'],
    live: '',
  },
  {
    art: 'newstagger',
    kicker: 'NLP · Deep learning',
    name: 'NewsTagger',
    subtitle: 'News headline classification with RNN & LSTM',
    description: 'Built Simple RNN, LSTM and LSTM + GloVe models to classify 10,942 news headlines into five categories.',
    highlights: [
      { strong: '85.84% test accuracy', text: ' with the best model (LSTM + GloVe)' },
      'Improved F1 scores on minority classes',
    ],
    tags: ['Python', 'Keras', 'NLTK', 'LSTM', 'GloVe'],
    live: '',
  },
];

export const skills = [
  { icon: 'monitor', group: 'Frontend', items: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'React Three Fiber'] },
  { icon: 'server', group: 'Backend', items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'JWT Authentication', 'Socket.io'] },
  { icon: 'database', group: 'Databases', items: ['MongoDB', 'PostgreSQL', 'SQL', 'NoSQL'] },
  { icon: 'network', group: 'AI / ML', items: ['Python', 'TensorFlow', 'Keras', 'NLTK', 'CNNs', 'RNN / LSTM', 'Transfer Learning', 'GloVe'] },
  { icon: 'git', group: 'Tools', items: ['Git & GitHub', 'Docker', 'Vite', 'Vercel', 'Playwright', 'Figma', 'Canva', 'Adobe Photoshop', 'MS Office Suite'] },
  { icon: 'users', group: 'Soft Skills', items: ['Communication', 'Teamwork', 'Problem Solving', 'Teaching & Mentoring', 'Time Management', 'Adaptability', 'Leadership', 'Continuous Learning'] },
];

export const education = [
  {
    icon: 'cap',
    degree: 'BSc (Hons) Computer Science',
    lines: ['Herald College Kathmandu, Naxal', 'University of Wolverhampton, UK'],
    date: '2023 – 2026',
  },
  {
    icon: 'book',
    degree: 'Intermediate in Science (+2)',
    lines: ['Aadarsha Higher Secondary School'],
    date: '2020 – 2022',
  },
];
