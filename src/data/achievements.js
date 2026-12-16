import patentDocumentImage from '../../images/patent.jpeg';
import publicationPaperImage from '../../images/research.jpeg';
import iotCertificateImage from '../../images/iot.jpeg';
import iot4CertificateImage from '../../images/iot4.0.jpeg';
import pythonAnalyticsCertificateImage from '../../images/pythonnptel.png';

export const achievements = [
  {
    id: 'patent',
    type: 'patent',
    title: 'Patent Filed',
    subtitle: 'Worker Drowsiness Detection Wearable for Industrial Worker Safety',
    image: patentDocumentImage,
    imageAlt: 'Patent application publication for the worker drowsiness detection and monitoring system',
    description: 'Filed a patent for the Worker Drowsiness Detection Wearable system designed for industrial worker safety.',
    meta: 'Patent ID: IN202641103368',
    status: 'Filed / Patent Pending',
    icon: 'FileText'
  },
  {
    id: 'publication',
    type: 'publication',
    title: 'Research Publication',
    subtitle: 'Sentinel-AI: Smart Grain Silo Monitoring System',
    image: publicationPaperImage,
    imageAlt: 'Published Sentinel-AI research paper in the INNOVATE 2026 conference proceedings',
    description: 'Published research paper on the Sentinel-AI smart grain silo monitoring system.',
    meta: 'INNOVATE 2026 National Conference',
    icon: 'BookOpen'
  },
  {
    id: 'nptel-gold',
    type: 'certification',
    title: 'NPTEL Gold Medal',
    subtitle: 'Internet of Things',
    image: iotCertificateImage,
    imageAlt: 'NPTEL Elite certificate for Introduction to Internet of Things from IIT Kharagpur',
    description: 'Achieved Elite + Gold certification in the Internet of Things course.',
    meta: 'IIT Kharagpur — Elite · Top 5%',
    icon: 'Award'
  },
  {
    id: 'nptel-iot',
    type: 'certification',
    title: 'NPTEL — IoT 4.0',
    subtitle: 'IoT 4.0',
    image: iot4CertificateImage,
    imageAlt: 'NPTEL certificate for IoT 4.0 from IIT Kharagpur',
    description: 'Completed the IoT 4.0 course through NPTEL.',
    meta: 'IIT Kharagpur',
    icon: 'Award'
  },
  {
    id: 'nptel-data',
    type: 'certification',
    title: 'NPTEL — Data Analytics with Python',
    subtitle: 'Data Analytics with Python',
    image: pythonAnalyticsCertificateImage,
    imageAlt: 'NPTEL certificate for Data Analytics with Python from IIT Kharagpur',
    description: 'Completed the Data Analytics with Python certification course through NPTEL.',
    meta: 'IIT Kharagpur',
    icon: 'Award'
  },
  {
    id: 'funding',
    type: 'funding',
    title: 'Project Funding',
    subtitle: 'Innovation Promotion Cell',
    description: 'Received seed funding for the Worker Drowsiness Detection project from the college Innovation Promotion Cell.',
    meta: '₹8,500',
    icon: 'IndianRupee'
  },
  {
    id: 'skillrack',
    type: 'achievement',
    title: 'Problem Solving',
    subtitle: '800+ problems solved',
    description: 'Solved more than 800 problems using Java, Python, and SQL.',
    meta: 'SkillRack Profile ID: 476758',
    icon: 'Award'
  }
];
