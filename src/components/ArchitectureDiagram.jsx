import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Shield, Download, Database, Brain, MessageSquare, Monitor,
  Cpu, Radio, Wifi, Zap, Settings, Thermometer, FileSpreadsheet,
  TreePine, AlertTriangle, Wind, Upload, CheckCircle, ShoppingCart,
  CreditCard, QrCode, Scan, Package, User, UserCheck, ChevronRight,
  Info, GitBranch
} from 'lucide-react';

const iconMap = {
  Mail, Shield, Download, Database, Brain, MessageSquare, Monitor,
  Cpu, Radio, Wifi, Zap, Settings, Thermometer, FileSpreadsheet,
  TreePine, AlertTriangle, Wind, Upload, CheckCircle, ShoppingCart,
  CreditCard, QrCode, Scan, Package, User, UserCheck
};

export default function ArchitectureDiagram({ projectId, showResearch = true }) {
  const [activeStep, setActiveStep] = useState(0);

  // Dedicated custom flows for each project
  if (projectId === 'inboxai') {
    const steps = [
      { id: 1, title: 'Zoho Mail Ingestion', icon: Mail, tag: 'OAuth 2.0', desc: 'Secure token exchange via OAuth 2.0 to ingest raw incoming support emails via REST API.' },
      { id: 2, title: 'Spring Boot Backend', icon: Database, tag: 'Java + Hibernate', desc: 'JPA entity mapping, persistence through Spring Data JpaRepository into MySQL relational tables.' },
      { id: 3, title: 'Gemini LLM Processing', icon: Brain, tag: 'REST AI Pipeline', desc: 'Zero-shot prompt chain parses email content for tone classification, summarization, and draft replies.' },
      { id: 4, title: 'Agent Triage UI', icon: Monitor, tag: 'Thymeleaf Dashboard', desc: 'Support agents review categorized sentiment, AI summaries, and suggested replies before opening emails.' }
    ];

    return (
      <div className="arch-diagram-wrapper" style={{ margin: '16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>
            &gt; SYSTEM PIPELINE ARCHITECTURE
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            Click any node to inspect technical implementation
          </div>
        </div>

        <div className="arch-diagram" style={{ padding: '16px' }}>
          <div className="arch-diagram__flow">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              const isSelected = activeStep === idx;
              return (
                <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setActiveStep(idx)}
                    className={`arch-diagram__node ${isSelected ? 'active-node' : ''}`}
                    style={{
                      cursor: 'pointer',
                      border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                      background: isSelected ? 'rgba(0, 255, 136, 0.08)' : 'var(--color-bg-card)',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      minWidth: '130px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '6px' }}>
                      <IconComponent size={20} color={isSelected ? 'var(--color-accent)' : '#a0a0a0'} />
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', textAlign: 'center' }}>{step.title}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                      {step.tag}
                    </div>
                  </motion.div>

                  {idx < steps.length - 1 && (
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ color: 'var(--color-accent)', opacity: 0.7 }}
                    >
                      <ChevronRight size={18} />
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active node detail explanation */}
          <div style={{
            marginTop: '16px',
            padding: '12px 16px',
            background: 'var(--color-bg-primary)',
            borderRadius: '6px',
            borderLeft: '3px solid var(--color-accent)',
            fontSize: '0.85rem'
          }}>
            <div style={{ fontWeight: 600, color: 'var(--color-accent)', marginBottom: '4px' }}>
              Step {activeStep + 1}: {steps[activeStep].title} ({steps[activeStep].tag})
            </div>
            <div style={{ color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              {steps[activeStep].desc}
            </div>
          </div>

          {/* Separate Research Extension Branch clearly labeled */}
          {showResearch && (
            <div style={{
              marginTop: '16px',
              padding: '12px 16px',
              background: 'rgba(255, 170, 0, 0.04)',
              borderRadius: '6px',
              border: '1px dashed rgba(255, 170, 0, 0.3)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <GitBranch size={16} color="var(--color-warning)" />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-warning)', fontFamily: 'var(--font-mono)' }}>
                  RESEARCH / PLANNED EXTENSION (STAGE: IN DEVELOPMENT)
                </span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', margin: 0 }}>
                Hybrid BM25 keyword retrieval + vector retrieval using Apache Lucene and Gemini Embeddings. Grounding replies against Bitext dataset (26,872 Q&amp;A pairs) with confidence gating.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (projectId === 'drowsiness-detection') {
    const steps = [
      { id: 1, title: 'Transmitter Headband', icon: Cpu, tag: 'ESP32 + Wearable Sensors', desc: 'ESP32 micro-controller reading real-time telemetry from MPU6050 (head pose/nod), MAX30105 (PPG/heart rate), and DS18B20.' },
      { id: 2, title: 'Wireless Telemetry', icon: Wifi, tag: 'MQTT Protocol', desc: 'Lightweight publish-subscribe message broker streaming driver/worker drowsiness states with sub-second latency.' },
      { id: 3, title: 'Receiver Unit', icon: Radio, tag: 'ESP32 RX Controller', desc: 'Dedicated hardware receiver parsing incoming anomaly alerts and triggering emergency cutoff protocols.' },
      { id: 4, title: 'Machine Power Cutoff', icon: Zap, tag: 'Relay & Contactor', desc: 'Heavy-duty relay switches the industrial contactor to immediately cut main power to the 0.25 HP motor.' },
      { id: 5, title: 'Cloud Log & Monitoring', icon: Monitor, tag: 'Firebase + Flask UI', desc: 'Instant logging of safety violation events to Firebase with real-time Flask operations dashboard.' }
    ];

    return (
      <div className="arch-diagram-wrapper" style={{ margin: '16px 0' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
          &gt; HARDWARE-SOFTWARE SAFETY WORKFLOW (PATENT IN202641103368)
        </div>
        <div className="arch-diagram" style={{ padding: '16px' }}>
          <div className="arch-diagram__flow">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              const isSelected = activeStep === idx;
              return (
                <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setActiveStep(idx)}
                    className="arch-diagram__node"
                    style={{
                      cursor: 'pointer',
                      border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                      background: isSelected ? 'rgba(0, 255, 136, 0.08)' : 'var(--color-bg-card)',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      minWidth: '120px'
                    }}
                  >
                    <IconComponent size={18} color={isSelected ? 'var(--color-accent)' : '#a0a0a0'} />
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', textAlign: 'center', marginTop: '4px' }}>{step.title}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>{step.tag}</div>
                  </motion.div>
                  {idx < steps.length - 1 && <ChevronRight size={16} color="var(--color-accent)" style={{ opacity: 0.6 }} />}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '14px', padding: '10px 14px', background: 'var(--color-bg-primary)', borderRadius: '6px', borderLeft: '3px solid var(--color-accent)' }}>
            <div style={{ fontWeight: 600, color: 'var(--color-accent)', fontSize: '0.85rem' }}>{steps[activeStep].title} — {steps[activeStep].tag}</div>
            <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>{steps[activeStep].desc}</div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'sentinel-ai') {
    const steps = [
      { id: 1, title: 'Silo Test-Bed Sensors', icon: Thermometer, tag: 'DHT22 + MQ-135 + DS18B20', desc: 'Custom grain silo environment monitoring temperature, relative humidity, and air quality metrics.' },
      { id: 2, title: 'Dataset Synthesis', icon: FileSpreadsheet, tag: '6-Hour Extrapolation', desc: '6 hours of live recorded test-bed readings extrapolated to simulate full summer seasonal environmental shifts.' },
      { id: 3, title: 'ML Anomaly Classifier', icon: TreePine, tag: 'Random Forest Model', desc: 'Trained Random Forest classification engine continuously scoring real-time telemetry for microclimate spoilage patterns.' },
      { id: 4, title: 'MQTT Hardware Trigger', icon: Wifi, tag: '12V Ventilation Fan', desc: 'Sub-second anomaly trigger dispatches MQTT command to automatically power on the 12V ventilation fan.' },
      { id: 5, title: 'Flask Monitoring', icon: Monitor, tag: 'Live Web Dashboard', desc: 'Real-time telemetry streams and alert history displayed on a responsive Flask web console.' }
    ];

    return (
      <div className="arch-diagram-wrapper" style={{ margin: '16px 0' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
          &gt; SENTINEL-AI RESEARCH ARCHITECTURE (INNOVATE 2026 PUBLICATION)
        </div>
        <div className="arch-diagram" style={{ padding: '16px' }}>
          <div className="arch-diagram__flow">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              const isSelected = activeStep === idx;
              return (
                <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setActiveStep(idx)}
                    className="arch-diagram__node"
                    style={{
                      cursor: 'pointer',
                      border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                      background: isSelected ? 'rgba(0, 255, 136, 0.08)' : 'var(--color-bg-card)',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      minWidth: '120px'
                    }}
                  >
                    <IconComponent size={18} color={isSelected ? 'var(--color-accent)' : '#a0a0a0'} />
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', textAlign: 'center', marginTop: '4px' }}>{step.title}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>{step.tag}</div>
                  </motion.div>
                  {idx < steps.length - 1 && <ChevronRight size={16} color="var(--color-accent)" style={{ opacity: 0.6 }} />}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '14px', padding: '10px 14px', background: 'var(--color-bg-primary)', borderRadius: '6px', borderLeft: '3px solid var(--color-accent)' }}>
            <div style={{ fontWeight: 600, color: 'var(--color-accent)', fontSize: '0.85rem' }}>{steps[activeStep].title} — {steps[activeStep].tag}</div>
            <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>{steps[activeStep].desc}</div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'poultry-classification') {
    const steps = [
      { id: 1, title: 'Image Upload', icon: Upload, tag: 'Fecal Sample Input', desc: 'Upload of poultry fecal sample images via the web application interface for disease inspection.' },
      { id: 2, title: 'Image Preprocessing', icon: Settings, tag: 'Resize & Normalize', desc: 'Standardization of input resolution, RGB normalization, and tensor transformation for neural inference.' },
      { id: 3, title: 'Deep Learning Model', icon: Brain, tag: 'MobileNetV2 CNN', desc: 'Lightweight convolutional neural network performing feature extraction and classification.' },
      { id: 4, title: 'Disease Diagnostics', icon: CheckCircle, tag: 'Salmonella | Coccidiosis | Healthy', desc: 'Multi-class softmax probability output categorizing sample as Salmonella, Coccidiosis, or Healthy.' }
    ];

    return (
      <div className="arch-diagram-wrapper" style={{ margin: '16px 0' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
          &gt; COMPUTER VISION INFERENCE PIPELINE
        </div>
        <div className="arch-diagram" style={{ padding: '16px' }}>
          <div className="arch-diagram__flow">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              const isSelected = activeStep === idx;
              return (
                <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setActiveStep(idx)}
                    className="arch-diagram__node"
                    style={{
                      cursor: 'pointer',
                      border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                      background: isSelected ? 'rgba(0, 255, 136, 0.08)' : 'var(--color-bg-card)',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      minWidth: '130px'
                    }}
                  >
                    <IconComponent size={18} color={isSelected ? 'var(--color-accent)' : '#a0a0a0'} />
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', textAlign: 'center', marginTop: '4px' }}>{step.title}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>{step.tag}</div>
                  </motion.div>
                  {idx < steps.length - 1 && <ChevronRight size={16} color="var(--color-accent)" style={{ opacity: 0.6 }} />}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '14px', padding: '10px 14px', background: 'var(--color-bg-primary)', borderRadius: '6px', borderLeft: '3px solid var(--color-accent)' }}>
            <div style={{ fontWeight: 600, color: 'var(--color-accent)', fontSize: '0.85rem' }}>{steps[activeStep].title} — {steps[activeStep].tag}</div>
            <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>{steps[activeStep].desc}</div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'food-dispenser') {
    const steps = [
      { id: 1, title: 'Item Selection', icon: ShoppingCart, tag: 'Flask + Jinja Web UI', desc: 'Customer browses food catalogue, selects meals, and confirms cart on the web application.' },
      { id: 2, title: 'Payment Gateway', icon: CreditCard, tag: 'Razorpay Integration', desc: 'Secure checkout processing order amounts with automated payment signature verification.' },
      { id: 3, title: 'Dynamic QR Token', icon: QrCode, tag: 'Firestore Verification', desc: 'Unique order cryptographic QR token generated and saved in Firebase Firestore database.' },
      { id: 4, title: 'Hardware Scanner', icon: Scan, tag: 'Physical Optical Module', desc: 'Customer holds generated QR code up to the physical hardware optical scanning module on the machine.' },
      { id: 5, title: 'Automated Dispense', icon: Package, tag: 'Dispenser Controller', desc: 'Hardware validates transaction status in real-time and actuates motor mechanism to release food.' }
    ];

    return (
      <div className="arch-diagram-wrapper" style={{ margin: '16px 0' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
          &gt; FULL-STACK COMMERCE TO HARDWARE DISPENSING PIPELINE
        </div>
        <div className="arch-diagram" style={{ padding: '16px' }}>
          <div className="arch-diagram__flow">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              const isSelected = activeStep === idx;
              return (
                <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    onClick={() => setActiveStep(idx)}
                    className="arch-diagram__node"
                    style={{
                      cursor: 'pointer',
                      border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                      background: isSelected ? 'rgba(0, 255, 136, 0.08)' : 'var(--color-bg-card)',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      minWidth: '120px'
                    }}
                  >
                    <IconComponent size={18} color={isSelected ? 'var(--color-accent)' : '#a0a0a0'} />
                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', textAlign: 'center', marginTop: '4px' }}>{step.title}</div>
                    <div style={{ fontSize: '0.65rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>{step.tag}</div>
                  </motion.div>
                  {idx < steps.length - 1 && <ChevronRight size={16} color="var(--color-accent)" style={{ opacity: 0.6 }} />}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '14px', padding: '10px 14px', background: 'var(--color-bg-primary)', borderRadius: '6px', borderLeft: '3px solid var(--color-accent)' }}>
            <div style={{ fontWeight: 600, color: 'var(--color-accent)', fontSize: '0.85rem' }}>{steps[activeStep].title} — {steps[activeStep].tag}</div>
            <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>{steps[activeStep].desc}</div>
          </div>
        </div>
      </div>
    );
  }

  // College digital forms fallback
  const steps = [
    { id: 1, title: 'Student Request', icon: User, tag: 'Leave / OD / Gate Pass', desc: 'Student submits digital form with dates, reasons, and supporting documentation.' },
    { id: 2, title: 'Faculty Review', icon: UserCheck, tag: 'First-level Sign-off', desc: 'Assigned advisor/faculty inspects student attendance and endorses application.' },
    { id: 3, title: 'HOD Approval', icon: Shield, tag: 'Department Sign-off', desc: 'Head of Department reviews department quota, checks constraints, and grants authorization.' },
    { id: 4, title: 'Admin & Gate Pass', icon: Monitor, tag: 'Firestore Audit Trail', desc: 'Security gate passes issued digitally; complete audit log preserved in Firebase Firestore.' }
  ];

  return (
    <div className="arch-diagram-wrapper" style={{ margin: '16px 0' }}>
      <div style={{ fontSize: '0.8rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', marginBottom: '8px' }}>
        &gt; MULTI-LEVEL ROLE-BASED APPROVAL WORKFLOW
      </div>
      <div className="arch-diagram" style={{ padding: '16px' }}>
        <div className="arch-diagram__flow">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            const isSelected = activeStep === idx;
            return (
              <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setActiveStep(idx)}
                  className="arch-diagram__node"
                  style={{
                    cursor: 'pointer',
                    border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                    background: isSelected ? 'rgba(0, 255, 136, 0.08)' : 'var(--color-bg-card)',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    minWidth: '130px'
                  }}
                >
                  <IconComponent size={18} color={isSelected ? 'var(--color-accent)' : '#a0a0a0'} />
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', textAlign: 'center', marginTop: '4px' }}>{step.title}</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>{step.tag}</div>
                </motion.div>
                {idx < steps.length - 1 && <ChevronRight size={16} color="var(--color-accent)" style={{ opacity: 0.6 }} />}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: '14px', padding: '10px 14px', background: 'var(--color-bg-primary)', borderRadius: '6px', borderLeft: '3px solid var(--color-accent)' }}>
          <div style={{ fontWeight: 600, color: 'var(--color-accent)', fontSize: '0.85rem' }}>{steps[activeStep].title} — {steps[activeStep].tag}</div>
          <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>{steps[activeStep].desc}</div>
        </div>
      </div>
    </div>
  );
}

