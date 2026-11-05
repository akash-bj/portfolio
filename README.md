# AKASH.DEV — Interactive Developer Portfolio

A modern, creative, and highly interactive developer portfolio website for **Akash B J**, specializing in **Java Backend Development**, **Spring Boot**, **Hibernate & JPA**, **MySQL**, **AI Integration**, and **Hardware-Software IoT Systems**.

Designed and built with React, Vite, Framer Motion, and vanilla CSS with an editorial dark aesthetic and interactive engineering workspaces.

---

## 🌟 Key Features & Sections

1. **Section 01 — Hero Workspace**:
   - Technical identity & monogram with interactive animated SVG circuitry.
   - Live typewriter rotating designations: *Java Backend Developer*, *Spring Boot Engineer*, *REST API Builder*, *AI Integration Developer*, *IoT Systems Builder*.
   - Quick information strip: Final-year ECE student at K.L.N. College of Engineering (May 2027), CGPA 8.63, Tamil Nadu, India.
   - Direct action buttons for GitHub, LinkedIn, and Resume download.

2. **Section 02 — Interactive Terminal**:
   - Fully working command-line interface driven by React state and keyboard input history.
   - Built-in commands: `help`, `about`, `skills`, `projects`, `experience`, `education`, `achievements`, `contact`, `github`, `linkedin`, `resume`, `clear`.
   - Command history navigation with `ArrowUp` / `ArrowDown` and one-click quick command shortcuts.

3. **Section 03 — About Me**:
   - Natural, grounded narrative detailing the journey from Electronics and Communication Engineering into software engineering.
   - Emphasizes end-to-end engineering: Spring Boot REST APIs, Hibernate ORM entity relationships, JpaRepository, MySQL database optimization, Gemini LLM triage pipelines, and physical IoT device actuation.

4. **Section 04 — Featured Projects**:
   - Deep-dive architectural breakdowns of 3 flagship projects:
     - **InboxAI**: Spring Boot email triage dashboard authenticating via OAuth 2.0 with Zoho Mail, persisting in MySQL via Hibernate/JPA, and generating AI tone classifications, summaries, and draft responses using Gemini LLM.
     - **Worker Drowsiness Detection System**: Industrial wearable headband (ESP32, MPU6050, MAX30105, DS18B20) streaming over MQTT to a receiver unit that actuates an emergency contactor/relay to cut power to a 0.25 HP motor. *(Patent Filed: IN202641103368; ₹8,500 Innovation Promotion Cell funding)*.
     - **Sentinel-AI**: Smart grain silo testbed monitoring temperature/humidity/air quality, trained on a summer-extrapolated dataset with Random Forest, and actuating automatic 12V ventilation via MQTT. *(Published at INNOVATE 2026 National Conference)*.

5. **Section 06 — Project Explorer**:
   - Interactive explorer showcasing all 6 projects with instant category filters:
     - *All Projects*
     - *Java & Backend*
     - *AI & Machine Learning*
     - *IoT & Embedded*
     - *Full Stack*
   - Includes **Poultry Disease Classification** (MobileNetV2: Salmonella, Coccidiosis, Healthy), **Automated Food Dispenser** (Razorpay payment + physical hardware QR scanner module), and **College Digital Forms** (Multi-role approval workflow for students, faculty, HOD, and admins).
   - "View Architecture & Case Study" modal with problem breakdowns, hardware instrumentation, and clear research stage disclaimers.

6. **Section 07 — Technical Competencies & Technology Explorer**:
   - Categorized skills: Programming Languages, Java Backend Development, Databases, AI/ML, Full Stack, IoT/Embedded Systems, and Developer Tools.
   - **Interactive Technology Explorer**: Clicking any skill (e.g., *Hibernate ORM*, *Spring Boot*, *MySQL*, *ESP32*) immediately reveals the exact projects where that skill was applied in production or research.
   - Transparent reporting with zero synthetic percentage bars.

7. **Sections 08 & 10 — Experience & Education**:
   - Professional internship at **RGreen Technologies** (Madurai, June 2026) developing an automated HTML blog publishing admin interface for MediaJungle.
   - Academic education at **K.L.N. College of Engineering** (B.E. ECE, 2023–2027, CGPA 8.63) and **Thiagarajar Model Higher Secondary School** (87.5%).

8. **Section 09 — Achievements & Publications**:
   - Patent IN202641103368 (*Filed / Patent Pending*).
   - INNOVATE 2026 National Conference research paper publication.
   - NPTEL Gold Medal (Internet of Things, IIT Kharagpur — Elite + Gold).
   - NPTEL IoT 4.0 & Data Analytics with Python.
   - RAM Academy Generative AI Workshop.
   - ₹8,500 seed funding from College Innovation Promotion Cell.

9. **Section 11 — Direct Contact & Profiles**:
   - Direct mailto link, one-click email copy button (`bjakash2006@gmail.com`), phone link (`+91 8610321023`), GitHub, LinkedIn, and SkillRack profile (ID: 476758).

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite 5, JavaScript (ES Modules)
- **Styling**: Custom modular CSS (`variables.css`, `global.css`, `components.css`, `sections.css`)
- **Animation**: Framer Motion
- **Icons**: Lucide React + custom SVG icon suite
- **Typography**: Inter (UI) & JetBrains Mono (Technical/Monospace)

---

## 📄 Resume Configuration

All download resume buttons across the navbar, hero, terminal, and contact sections are pre-configured to download from:
```
/resume.pdf
```
To attach your personal resume:
1. Place your compiled PDF file into the `public/` directory:
   ```bash
   cp /path/to/your/actual_resume.pdf public/resume.pdf
   ```
2. The portfolio will automatically serve and download it without any code modifications.

---

## 🚀 Getting Started Locally

### 1. Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 2. Installation
```bash
git clone https://github.com/akash-bj/portfolio.git
cd portfolio
npm install
```

### 3. Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Production Build
```bash
npm run build
```
The optimized static bundle will be generated in the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deployment to Vercel (Recommended)

This project is optimized for 1-click deployment on **Vercel**:

1. Push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of AKASH.DEV portfolio"
   git remote add origin https://github.com/akash-bj/portfolio.git
   git push -u origin main
   ```
2. Visit [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Select your GitHub repository `akash-bj/portfolio`.
4. Vercel automatically detects **Vite**:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**. Your portfolio will be live with high-speed global edge caching and free SSL.

---

## 🔒 Content & Integrity Disclosures

- **Patent Status**: IN202641103368 is currently filed and patent pending. It is not presented as granted.
- **InboxAI Research**: Proposed hybrid BM25 + Lucene vector retrieval extension is explicitly delineated as an ongoing research direction separate from the working OAuth 2.0 and Gemini triage deployment.
- **Sentinel-AI**: The summer seasonal dataset is explicitly disclosed as having been synthesized/extrapolated from 6 hours of recorded live silo sensor data.
- **College Digital Forms**: Clarified as an independently developed hobby project.
- **Food Dispenser**: Features a physical hardware optical QR scanner module integrated with Razorpay order verification.
- **Poultry Disease Model**: Accurately describes MobileNetV2 classification across 3 classes (*Salmonella*, *Coccidiosis*, *Healthy*).

---

© 2026 Akash B J. All rights reserved.
