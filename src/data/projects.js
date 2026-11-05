export const projects = [
  {
    id: 'inboxai',
    title: 'InboxAI',
    subtitle: 'Intelligent Email Triage Dashboard',
    category: 'Java Backend / AI Integration',
    priority: 1,
    featured: true,
    status: 'Completed',
    categories: ['Java & Backend', 'AI & Machine Learning', 'Full Stack'],
    problem: 'Customer-support agents receive large numbers of emails. High email volume can cause agent fatigue, misinterpretation of customer tone and unnecessary escalations.',
    description: 'A web application using Java and Spring Boot that authenticates with Zoho Mail through OAuth 2.0, retrieves and stores emails in MySQL, and uses the Gemini API for tone classification, email summarization and suggested reply generation.',
    implementation: [
      'Developed a web application using Java and Spring Boot.',
      'The application authenticates with Zoho Mail through OAuth 2.0.',
      'Emails are retrieved and stored in MySQL.',
      'The Gemini API processes emails to provide tone classification, summarization, and suggested reply generation.',
      'The dashboard displays tone, summary, and suggested reply before an agent opens or responds to an email.',
      'The objective is to reduce per-email decision time and help agents understand customer context.'
    ],
    additionalWork: 'Adapted the OAuth 2.0 and LLM integration pipeline into a webhook-based Zoho Cliq bot for the Zoho Cliqtrix competition.',
    researchExtension: {
      description: 'Final-year project research direction includes extending a vector-based retrieval pipeline.',
      features: [
        'Hybrid BM25 keyword retrieval and vector retrieval',
        'Multi-issue email splitting',
        'Confidence gating',
        'Grounding generated responses in similar resolved support tickets'
      ],
      proposedTech: ['Spring Boot', 'MySQL', 'Apache Lucene', 'Gemini models/embeddings'],
      dataset: 'Bitext customer support data — 26,872 question-and-answer pairs',
      metrics: ['MRR', 'Recall@K', 'RAGAS metrics'],
      status: 'Proposed / In Development'
    },
    technologies: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate ORM', 'JPA Entities & Mappings', 'JpaRepository', 'MySQL', 'Thymeleaf', 'Zoho Mail API', 'OAuth 2.0', 'Gemini API', 'REST APIs'],
    architectureFlow: [
      { label: 'Zoho Mail', icon: 'Mail' },
      { label: 'OAuth 2.0', icon: 'Shield' },
      { label: 'Email Ingestion', icon: 'Download' },
      { label: 'MySQL', icon: 'Database' },
      { label: 'Gemini API', icon: 'Brain' },
      { label: 'Tone / Summary / Reply', icon: 'MessageSquare' },
      { label: 'Agent Dashboard', icon: 'Monitor' }
    ],
    github: 'https://github.com/akash-bj/smartmail-springboot',
    liveDemo: null,
    color: '#00ff88'
  },
  {
    id: 'drowsiness-detection',
    title: 'Worker Drowsiness Detection System',
    subtitle: 'Industrial Worker Safety Wearable',
    category: 'IoT / Embedded Systems',
    priority: 2,
    featured: true,
    status: 'Patent Filed',
    patentId: 'IN202641103368',
    categories: ['IoT & Embedded', 'Full Stack'],
    problem: 'Undetected worker drowsiness can contribute to industrial accidents. After visiting 15 manufacturing units in Thirumangalam SIDCO, the need for an affordable wearable safety solution was identified.',
    description: 'A complete hardware-software safety system with a transmitter headband containing sensors that streams drowsiness-state information using MQTT to a receiver unit, which controls relay and contactor to cut power to machinery upon detection.',
    implementation: [
      'Built a transmitter headband containing ESP32, MPU6050, MAX30105, and DS18B20 sensors.',
      'The transmitter streams drowsiness-state information using MQTT to a receiver unit.',
      'On detection, the receiver controls the relay and contactor to cut power to a 0.25 HP motor.',
      'Events are logged to Firebase.',
      'A Flask web dashboard displays monitoring information.',
      'Visited 15 manufacturing units in Thirumangalam SIDCO to investigate the problem.'
    ],
    hardware: ['ESP32', 'MPU6050', 'MAX30105', 'DS18B20', 'Relay', 'Contactor', '0.25 HP Motor'],
    technologies: ['ESP32', 'Embedded Systems', 'MQTT', 'Firebase', 'Flask', 'Python', 'Sensors', 'Relay & Contactor Control'],
    achievements: [
      'Filed Patent IN202641103368',
      'Received ₹8,500 seed funding from college Innovation Promotion Cell'
    ],
    architectureFlow: [
      { label: 'Sensor Headband', icon: 'Cpu' },
      { label: 'ESP32 TX', icon: 'Radio' },
      { label: 'MQTT', icon: 'Wifi' },
      { label: 'ESP32 RX', icon: 'Radio' },
      { label: 'Relay + Contactor', icon: 'Zap' },
      { label: 'Motor Control', icon: 'Settings' },
      { label: 'Firebase + Dashboard', icon: 'Monitor' }
    ],
    github: 'https://github.com/akash-bj/Smart-drowsiness-Detection-and-worker-behviour-monitoring-system',
    liveDemo: null,
    color: '#ff6b35'
  },
  {
    id: 'sentinel-ai',
    title: 'Sentinel-AI',
    subtitle: 'Smart Grain Silo Monitoring System',
    category: 'IoT / Machine Learning / Research',
    priority: 3,
    featured: true,
    status: 'Published',
    publication: 'INNOVATE 2026 National Conference',
    categories: ['AI & Machine Learning', 'IoT & Embedded'],
    problem: 'Humidity and environmental changes inside sealed grain silos can lead to grain spoilage. Undetected changes make manual monitoring insufficient.',
    description: 'A complete IoT monitoring system with custom grain silo test-bed, Random Forest classifier for anomaly detection, and automatic ventilation activation through MQTT-connected hardware.',
    implementation: [
      'Built a custom silo test-bed with DHT22, MQ-135, and DS18B20 sensors.',
      'Recorded six hours of live sensor data.',
      'Extrapolated the recorded data to represent a full summer season and developed a synthesized dataset.',
      'Trained a Random Forest classifier using this dataset.',
      'Created an MQTT and Flask web pipeline.',
      'The ventilation fan (12V) automatically triggers when the model identifies an anomaly.'
    ],
    dataDisclosure: 'The full-season dataset was synthesized/extrapolated from six hours of recorded sensor data.',
    hardware: ['Two DHT22 sensors', 'MQ-135 sensor', 'DS18B20 temperature sensor', 'Custom silo test-bed', '12V ventilation fan'],
    technologies: ['Python', 'Random Forest', 'Machine Learning', 'Flask', 'MQTT', 'DHT22', 'MQ-135', 'DS18B20', 'IoT'],
    architectureFlow: [
      { label: 'Sensors', icon: 'Thermometer' },
      { label: 'Data Collection', icon: 'Database' },
      { label: 'Dataset Prep', icon: 'FileSpreadsheet' },
      { label: 'Random Forest', icon: 'TreePine' },
      { label: 'Anomaly Detection', icon: 'AlertTriangle' },
      { label: 'MQTT', icon: 'Wifi' },
      { label: 'Fan Activation', icon: 'Wind' },
      { label: 'Web Dashboard', icon: 'Monitor' }
    ],
    github: 'https://github.com/akash-bj/SENTINEL-AI',
    liveDemo: null,
    color: '#4ecdc4'
  },
  {
    id: 'poultry-classification',
    title: 'Poultry Disease Classification',
    subtitle: 'AI-Powered Image Classification',
    category: 'AI / Computer Vision',
    priority: 4,
    featured: false,
    status: 'Completed',
    categories: ['AI & Machine Learning'],
    problem: 'Manual identification of poultry diseases can be time-consuming and requires expertise.',
    description: 'An image classification model using MobileNetV2 that identifies three classes: Salmonella, Coccidiosis, and Healthy poultry.',
    implementation: [
      'Developed an image classification model using MobileNetV2.',
      'The model identifies three classes: Salmonella, Coccidiosis, and Healthy.',
      'The application performs image-based poultry classification.'
    ],
    classes: ['Salmonella', 'Coccidiosis', 'Healthy'],
    technologies: ['Python', 'MobileNetV2', 'Image Classification', 'Deep Learning', 'Computer Vision'],
    architectureFlow: [
      { label: 'Image Upload', icon: 'Upload' },
      { label: 'Preprocessing', icon: 'Settings' },
      { label: 'MobileNetV2', icon: 'Brain' },
      { label: 'Classification', icon: 'CheckCircle' }
    ],
    github: 'https://github.com/akash-bj/poultry',
    liveDemo: null,
    color: '#ffd93d'
  },
  {
    id: 'food-dispenser',
    title: 'Automated Food Dispenser',
    subtitle: 'Full Stack + Payment + Hardware',
    category: 'Full Stack / Payment Integration',
    priority: 5,
    featured: false,
    status: 'Completed',
    categories: ['Full Stack', 'IoT & Embedded'],
    problem: 'Traditional food dispensing requires manual intervention and lacks automated payment verification.',
    description: 'A food-ordering website with Razorpay payment integration and a physical QR scanning hardware module. After payment, a QR code is generated, and the physical scanner enables food dispensing.',
    implementation: [
      'Developed a food-ordering website with payment integration.',
      'After successful payment, a QR code is generated.',
      'Built a physical hardware module that scans the QR code presented by the user.',
      'After showing the generated QR code to the scanner, the user can receive the selected food through the dispenser.'
    ],
    userFlow: [
      'User selects food',
      'User completes payment via Razorpay',
      'QR code is generated',
      'User presents QR code',
      'Physical scanner scans it',
      'System enables food dispensing'
    ],
    technologies: ['Python', 'Flask', 'Firebase Firestore', 'Razorpay', 'QR Code Generation', 'HTML', 'CSS', 'JavaScript', 'Jinja Templates', 'Physical QR Scanner Module'],
    architectureFlow: [
      { label: 'Food Selection', icon: 'ShoppingCart' },
      { label: 'Razorpay Payment', icon: 'CreditCard' },
      { label: 'QR Generation', icon: 'QrCode' },
      { label: 'Physical Scanner', icon: 'Scan' },
      { label: 'Dispenser Control', icon: 'Package' }
    ],
    github: 'https://github.com/akash-bj/food-dispencer',
    liveDemo: null,
    color: '#ff6b6b'
  },
  {
    id: 'college-form',
    title: 'College Digital Forms',
    subtitle: 'Multi-Role Approval System',
    category: 'Full Stack Web Development',
    priority: 6,
    featured: false,
    status: 'Completed',
    note: 'Independently developed hobby project',
    categories: ['Full Stack'],
    problem: 'Managing college forms and approval processes manually is inefficient and prone to delays.',
    description: 'A web application for managing college-related forms and approval processes with role-based access for students, faculty, HOD, and administrators.',
    implementation: [
      'Built a web application for managing college-related forms.',
      'Supports Student, Faculty, HOD, and Admin roles.',
      'Features On-Duty applications, Leave applications, and Gate Pass applications.',
      'Implements multi-level approval workflow.',
      'Independently developed as a hobby project.'
    ],
    roles: ['Student', 'Faculty', 'HOD', 'Admin'],
    formTypes: ['On-Duty Applications', 'Leave Applications', 'Gate Pass Applications'],
    technologies: ['Python', 'Flask', 'Firebase Firestore', 'HTML', 'CSS', 'JavaScript'],
    architectureFlow: [
      { label: 'Student Request', icon: 'User' },
      { label: 'Faculty Review', icon: 'UserCheck' },
      { label: 'HOD Approval', icon: 'Shield' },
      { label: 'Admin Dashboard', icon: 'Monitor' }
    ],
    github: 'https://github.com/akash-bj/college-form',
    liveDemo: 'https://college-form-hazel.vercel.app/',
    color: '#a855f7'
  }
];

export const projectFilters = [
  { id: 'all', label: 'All Projects' },
  { id: 'Java & Backend', label: 'Java & Backend' },
  { id: 'AI & Machine Learning', label: 'AI & ML' },
  { id: 'IoT & Embedded', label: 'IoT & Embedded' },
  { id: 'Full Stack', label: 'Full Stack' }
];
