import inboxDashboardImage from '../../images/mail1.jpeg';
import inboxTriageImage from '../../images/mail2.jpeg';
import inboxReplyImage from '../../images/mail3.jpeg';
import workerDashboardImage from '../../images/Screenshot from 2026-11-28 19-29-13.png';
import grainSetupImage from '../../images/Pasted image (5).png';
import grainDashboardImage from '../../images/Pasted image (3).png';
import grainAnalyticsImage from '../../images/Pasted image (2).png';
import grainModelImage from '../../images/Pasted image (4).png';
import grainBenchImage from '../../images/Pasted image.png';
import poultryUploadImage from '../../images/Screenshot from 2026-11-28 21-05-12.png';
import poultryReportImage from '../../images/Screenshot from 2026-11-28 21-07-18.png';
import poultryHistoryImage from '../../images/Screenshot from 2026-11-28 21-07-26.png';
import poultryDashboardImage from '../../images/Screenshot from 2026-11-28 21-07-35.png';
import poultrySensorsImage from '../../images/Screenshot from 2026-11-28 21-07-41.png';
import foodDashboardImage from '../../images/Screenshot from 2026-11-28 20-56-21.png';
import foodOrderImage from '../../images/Screenshot from 2026-11-28 20-56-28.png';
import foodQrImage from '../../images/Screenshot from 2026-11-28 20-56-54.png';
import foodHistoryImage from '../../images/Screenshot from 2026-11-28 20-57-01.png';
import formsDashboardImage from '../../images/form1.jpeg';
import formsLoginImage from '../../images/form.jpeg';
import formsRequestImage from '../../images/form2.jpeg';
import formsApprovalImage from '../../images/form3.jpeg';

export const projects = [
  {
    id: 'inboxai',
    title: 'InboxAI',
    subtitle: 'Intelligent Email Triage Dashboard',
    category: 'Java Backend / AI Integration',
    images: [
      { src: inboxDashboardImage, alt: 'InboxAI email triage dashboard with analyzed messages' },
      { src: inboxTriageImage, alt: 'InboxAI email analysis and suggested response' },
      { src: inboxReplyImage, alt: 'InboxAI assistant showing a generated email reply' }
    ],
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
    images: [
      { src: workerDashboardImage, alt: 'Live worker drowsiness monitoring dashboard with sensor readings' }
    ],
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
    images: [
      { src: grainSetupImage, alt: 'Sentinel-AI grain silo test-bed, sensors, ventilation fan, and dashboard' },
      { src: grainDashboardImage, alt: 'Sentinel-AI live grain storage monitoring dashboard' },
      { src: grainAnalyticsImage, alt: 'Sentinel-AI sensor analytics and historical trends' },
      { src: grainModelImage, alt: 'Sentinel-AI Random Forest condensation prediction evaluation' },
      { src: grainBenchImage, alt: 'Sentinel-AI monitoring setup connected to its web dashboard' }
    ],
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
    images: [
      { src: poultryDashboardImage, alt: 'Poultry Monitor live farm dashboard' },
      { src: poultryReportImage, alt: 'Poultry disease classification result with confidence scores' },
      { src: poultryUploadImage, alt: 'Poultry Monitor image upload and disease detection screen' },
      { src: poultryHistoryImage, alt: 'Poultry Monitor disease analysis history' },
      { src: poultrySensorsImage, alt: 'Poultry Monitor sensor readings and history' }
    ],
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
    images: [
      { src: foodDashboardImage, alt: 'Food dispenser user dashboard and recent orders' },
      { src: foodOrderImage, alt: 'Food dispenser order form with menu and pricing' },
      { src: foodQrImage, alt: 'Food dispenser order confirmation with payment QR code' },
      { src: foodHistoryImage, alt: 'Food dispenser confirmed order history' }
    ],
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
    images: [
      { src: formsDashboardImage, alt: 'Digital Forms student portal with OD, leave, and gate pass requests' },
      { src: formsLoginImage, alt: 'Digital Forms system sign-in screen' },
      { src: formsRequestImage, alt: 'Digital Forms request form with faculty selection and approval routing' },
      { src: formsApprovalImage, alt: 'Digital Forms faculty portal showing a pending approval' }
    ],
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
