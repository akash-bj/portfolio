export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: [
      { name: 'Java', projects: ['inboxai'] },
      { name: 'Python', projects: ['drowsiness-detection', 'sentinel-ai', 'poultry-classification', 'food-dispenser', 'college-form'] },
      { name: 'SQL', projects: ['inboxai'] },
      { name: 'JavaScript', projects: ['food-dispenser', 'college-form'] }
    ]
  },
  {
    id: 'java-backend',
    title: 'Java Backend Development',
    skills: [
      { name: 'Spring Boot', projects: ['inboxai'] },
      { name: 'Hibernate ORM', projects: ['inboxai'] },
      { name: 'JPA', projects: ['inboxai'] },
      { name: 'Spring Data JPA', projects: ['inboxai'] },
      { name: 'REST APIs', projects: ['inboxai'] },
      { name: 'JpaRepository', projects: ['inboxai'] },
      { name: 'Entity Mapping', projects: ['inboxai'] },
      { name: 'Database Integration', projects: ['inboxai'] }
    ]
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: [
      { name: 'MySQL', projects: ['inboxai'] },
      { name: 'Firebase Firestore', projects: ['food-dispenser', 'college-form'] },
      { name: 'Firebase Realtime Database', projects: ['drowsiness-detection'] }
    ]
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    skills: [
      { name: 'Gemini API', projects: ['inboxai'] },
      { name: 'MobileNetV2', projects: ['poultry-classification'] },
      { name: 'Random Forest', projects: ['sentinel-ai'] },
      { name: 'Image Classification', projects: ['poultry-classification'] },
      { name: 'LLM Integration', projects: ['inboxai'] }
    ]
  },
  {
    id: 'fullstack',
    title: 'Full Stack',
    skills: [
      { name: 'HTML5', projects: ['food-dispenser', 'college-form'] },
      { name: 'CSS3', projects: ['food-dispenser', 'college-form'] },
      { name: 'JavaScript', projects: ['food-dispenser', 'college-form'] },
      { name: 'Thymeleaf', projects: ['inboxai'] },
      { name: 'Flask', projects: ['drowsiness-detection', 'sentinel-ai', 'food-dispenser', 'college-form'] },
      { name: 'Jinja Templates', projects: ['food-dispenser'] }
    ]
  },
  {
    id: 'iot',
    title: 'IoT / Embedded Systems',
    skills: [
      { name: 'ESP32', projects: ['drowsiness-detection'] },
      { name: 'MQTT', projects: ['drowsiness-detection', 'sentinel-ai'] },
      { name: 'Sensors', projects: ['drowsiness-detection', 'sentinel-ai'] },
      { name: 'Embedded Systems', projects: ['drowsiness-detection'] },
      { name: 'Hardware-Software Integration', projects: ['drowsiness-detection', 'food-dispenser'] }
    ]
  },
  {
    id: 'tools',
    title: 'Developer Tools & AI Platforms',
    skills: [
      { name: 'Git', projects: [] },
      { name: 'GitHub', projects: [] },
      { name: 'VS Code', projects: [] },
      { name: 'Gemini API', projects: ['inboxai'] },
      {
        name: 'OpenRouter API',
        projects: [],
        description: 'AI model-routing API used in the SmartMail repository.'
      }
    ]
  }
];
