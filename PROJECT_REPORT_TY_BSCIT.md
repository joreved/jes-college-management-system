# J.E.S. SHANKARRAO BUTTE PATIL (B.Sc. IT COLLEGE)
## Department of Information Technology
### T.Y. B.Sc. (Information Technology) — Final Year Project Report

---

# PROJECT TITLE:
## SMART CAMPUS MANAGEMENT & GEOLOCATION-BASED MULTI-ROLE ATTENDANCE SYSTEM WITH MULTIMEDIA E-LEARNING AND CIRCULAR DISPATCH

**Institution:** J.E.S. Shankarrao Butte Patil (B.Sc. IT College)  
**Campus Leadership:** Principal Mr Mahendra Rajput  
**Academic Program:** T.Y. B.Sc. IT (Third Year Bachelor of Science in Information Technology)  
**Academic Year:** 2025 – 2026  

---

## TABLE OF CONTENTS
1. **CHAPTER 1: PRELIMINARY INVESTIGATION**
   - 1.1 Project Background & Domain Introduction
   - 1.2 Problem Definition & Existing System Drawbacks
   - 1.3 Scope & Key Objectives of the Proposed System
   - 1.4 Feasibility Study:
     - 1.4.1 Technical Feasibility
     - 1.4.2 Operational Feasibility
     - 1.4.3 Economic Feasibility
     - 1.4.4 Legal & Schedule Feasibility
2. **CHAPTER 2: REQUIREMENT SPECIFICATION (SRS)**
   - 2.1 General Overview & Operating Environment
   - 2.2 System Actors & User Classes
   - 2.3 Functional Requirements by Role:
     - 2.3.1 Super Administrator Subsystem
     - 2.3.2 Principal Office & Executive Governance Subsystem
     - 2.3.3 Teaching Faculty Subsystem
     - 2.3.4 Student Academic Portal Subsystem
   - 2.4 Non-Functional Requirements (NFRs):
     - 2.4.1 Geofence Precision & Biometric Verification
     - 2.4.2 Security & Role-Based Access Control (RBAC)
     - 2.4.3 Performance & Response Times
     - 2.4.4 Reliability & Audit Traceability
   - 2.5 Hardware and Software Specifications
   - 2.6 Data Flow & Entity Relationship Design Summary

---

# CHAPTER 1: PRELIMINARY INVESTIGATION

### 1.1 Project Background & Domain Introduction
Educational institutions worldwide, specifically collegiate colleges offering degree programs such as B.Sc. Information Technology, require robust, tamper-proof, and real-time management mechanisms to administer daily academic operations. At **J.E.S. Shankarrao Butte Patil (B.Sc. IT College)**, ensuring strict attendance compliance, streamlined communication between the Principal and faculty, interactive digital learning delivery, and accurate institutional records are top priorities.

Traditional collegiate administration relies heavily on pen-and-paper roll calls, manual registers, physical notice boards, and disparate messaging groups. These legacy methods are prone to buddy punching, data loss, delayed circular dissemination, and administrative overhead. This project investigates and delivers a full-stack, cloud-integrated digital platform uniting campus governance under one responsive, role-based architecture.

### 1.2 Problem Definition & Limitations of the Existing System
Prior to the implementation of this system, preliminary fact-finding revealed significant bottlenecks across multiple operational touchpoints:

1. **Proxy Attendance & Geolocation Spoofing:**
   - Physical registers allow students to mark attendance for absent peers.
   - Traditional RFID card and fingerprint readers cause long queues at campus entrances, suffer from sensor wear, and fail when students forget their physical identity cards.
2. **Delayed Circular & Notice Propagation:**
   - Physical circulars pinned to notice boards fail to reach all teachers and students in a timely manner.
   - Urgent instructions from the Principal (Mr Mahendra Rajput) regarding timetable adjustments, exam schedules, or faculty meetings often faced communication lags.
   - Once a circular became obsolete or required correction, there was no centralized mechanism to delete or revoke it across all recipients.
3. **Fragmented E-Learning & Academic Video Access:**
   - Educational video lectures across FY, SY, and TY B.Sc. IT subjects (such as Data Structures, Operating Systems, Cloud Computing, and Artificial Intelligence) were scattered across uncurated YouTube links and personal playlists without college-level curriculum categorization.
   - Administrators and the Principal lacked direct oversight or curation privileges over syllabus video repositories.
4. **Lack of Transparent Audit Trails:**
   - Disputed attendance records lacked timestamped geographic coordinates and facial verification logs, leaving teachers and the Principal without verifiable proof during dispute resolution.

### 1.3 Scope and Objectives of the Proposed System
The proposed system directly overcomes these limitations through four core modules:
- **Dual-Verification Smart Attendance:** Coordinates HTML5 Geolocation (200-meter campus geofence) with real-time biometric facial recognition and automated recheck auditing.
- **Hierarchical Notice & Circular Dispatch Engine:** Empowers the Principal (Mr Mahendra Rajput) to publish targeted circulars (to Teaching Faculty, College-Wide, or specific classes), trigger email alerts, and permanently delete obsolete notices with instant synchronization across teachers' dashboards.
- **Curated Multi-Role Educational Video Repository:** Enables Super Admins, the Principal, and Teachers to embed, manage, categorize (by Academic Year and Subject), and stream YouTube lectures in an ad-free in-app modal.
- **Complete Academic Audit & CSV Reporting:** Delivers real-time attendance percentages, teacher logs, and instantaneous CSV data exports for accreditation and university reporting.

### 1.4 Feasibility Study

#### 1.4.1 Technical Feasibility
The project utilizes modern, established, and cross-platform technologies:
- **Frontend:** React 19 with TypeScript, Tailwind CSS, and Lucide vector icons, offering a responsive UI on desktops, laptops, tablets, and mobile smartphones.
- **Backend:** Node.js with Express and full TypeScript support, implementing RESTful API patterns and strict type validation.
- **Database & Persistence:** Google Cloud Firestore NoSQL database providing sub-100ms document reads, atomic writes, and secure document structure.
- **Location & Vision APIs:** Browser-native W3C Geolocation API calculating Haversine distance from the college campus coordinates (19.0760° N, 72.8777° E), combined with canvas-based facial feature detection.
**Conclusion:** The technical stack is fully mature, standardized, and technically feasible without proprietary licensing.

#### 1.4.2 Operational Feasibility
The platform divides responsibilities into four distinct roles with zero learning curve:
- **Super Admin:** Master user creation, role assignment, credential control, and video oversight.
- **Principal (Mr Mahendra Rajput):** Real-time college overview, faculty & student attendance verification, circular publication & deletion, and CSV export.
- **Teacher:** Daily teacher biometric check-in, classroom attendance monitoring, attendance dispute rechecking, curriculum video sharing, and immediate notice access.
- **Student:** Class timetable overview, one-tap geofenced attendance, video lecture viewing, and instant circular receipts.
**Conclusion:** The system aligns naturally with collegiate workflows, ensuring high user adoption and operational feasibility.

#### 1.4.3 Economic Feasibility
- **Zero Dedicated Hardware Cost:** Runs on existing hardware (smartphones, faculty laptops, campus desktops) using standard web browsers (Chrome, Edge, Safari, Firefox).
- **Cost Savings:** Eliminates physical paper registers, printed circulars, ink consumables, and dedicated biometric finger-scanner maintenance.
**Conclusion:** The project provides substantial return on investment and is economically feasible for the college.

#### 1.4.4 Schedule and Legal Feasibility
- Developed within an Agile methodology spanning requirement analysis, iterative sprint design, component coding, database integration, and acceptance testing.
- Complies with student data privacy guidelines and college administrative autonomy.

---

# CHAPTER 2: REQUIREMENT SPECIFICATION (SRS)

### 2.1 General Overview & Operating Environment
The system operates as a Single-Page Application (SPA) served via an Express application server. All communications occur over encrypted HTTPS connections using JSON data exchange.

### 2.2 System Actors and Permissions
| Role | Identifier Code | Primary Authority & Responsibilities |
| :--- | :--- | :--- |
| **Super Admin** | `SUPER_ADMIN` | Full system control, account lifecycle, password resets, curriculum video curation, security audits. |
| **Principal** | `PRINCIPAL` | Institutional oversight, faculty circular broadcast, notice management & deletion, college attendance audits, CSV export. |
| **Teacher** | `TEACHER` | Subject teaching, personal geofenced attendance, student attendance verification, recheck approval, video lecture uploads, circular review. |
| **Student** | `STUDENT` | Class lecture attendance marking within 200m campus boundary, face verification, video lecture viewing, circular reading. |

---

### 2.3 Functional Requirements by Role

#### 2.3.1 Super Administrator Module
- **FR-ADM-01 (User Provisioning):** Ability to create, activate, deactivate, and edit student, teacher, and principal profiles with unique IDs and academic years (FY, SY, TY B.Sc. IT).
- **FR-ADM-02 (Password Reset):** Ability to reset user passwords and generate temporary access credentials.
- **FR-ADM-03 (Educational Video Oversight):** Ability to view all syllabus videos, add new YouTube video lectures by subject, and delete obsolete entries.
- **FR-ADM-04 (Audit Log Inspection):** Real-time monitoring of attendance submissions, administrative actions, and system logs.

#### 2.3.2 Principal Office Subsystem (Principal Mr Mahendra Rajput)
- **FR-PRN-01 (Executive Dashboard):** Live statistics displaying total enrolled students, faculty count, today's attendance rates, and active circulars.
- **FR-PRN-02 (Notice & Circular Publication):** Form allowing the Principal to author notices with target audience selection (`ALL`, `TEACHERS`, `FY`, `SY`, `TY`), detailed instructions, optional document/banner URLs, and automated transactional email dispatch.
- **FR-PRN-03 (Notice Deletion & Management):** Dedicated management console allowing the Principal to search, filter by audience, and permanently delete previously published notices. Upon deletion, the notice is immediately removed from faculty and student dashboards.
- **FR-PRN-04 (Attendance Inspection & CSV Export):** Comprehensive filterable grid of student and teacher attendance with 1-click CSV download for official records.
- **FR-PRN-05 (Video Hub Integration):** Access to view and publish educational videos directly to students across FY, SY, and TY curricula.

#### 2.3.3 Teaching Faculty Subsystem
- **FR-TCH-01 (Teacher Geofenced Check-In):** Teachers mark their daily presence within the 200m college perimeter using camera facial verification.
- **FR-TCH-02 (Classroom Attendance Tracking):** Real-time roster view of students categorized by FY, SY, and TY B.Sc. IT with status indicators (Present, Absent, Pending).
- **FR-TCH-03 (Attendance Recheck Portal):** Workflow to review student attendance disputes, examine GPS distance and face score, and append verification comments (`CHECKED_VALID` / `CHECKED_INVALID`).
- **FR-TCH-04 (Principal Circulars & Directives Display):**
  - **Overview Feed:** Prominent display on the main dashboard showing the latest circulars issued by Principal Mr Mahendra Rajput.
  - **Full Notices Portal:** Filterable view allowing teachers to toggle between Faculty-only directives, College-wide announcements, and Student notices, complete with search and image attachment previews.
- **FR-TCH-05 (Curriculum Video Management):** Teachers can upload YouTube lecture links specifying Academic Year, Subject Name, Chapter, Title, and Learning Notes, with an embedded player and deletion capability.

#### 2.3.4 Student Academic Portal Subsystem
- **FR-STU-01 (Student Geolocation Attendance):** One-tap attendance submission requiring the student to be physically located within 200 meters of J.E.S. Shankarrao Butte Patil College coordinates.
- **FR-STU-02 (Facial Capture & Validation):** Integrated front camera capture validating student presence and calculating match confidence score.
- **FR-STU-03 (Attendance Dispute Recheck Request):** Students can submit recheck requests with remarks if attendance was flagged as distant or disputed.
- **FR-STU-04 (Educational Video Classroom):** Direct access to curated YouTube video lectures filtered for their enrolled year (FY, SY, or TY), playable inside the app modal without distractions.
- **FR-STU-05 (Official Notice Board):** Real-time feed of notices issued by the Principal and administration.

---

### 2.4 Non-Functional Requirements (NFRs)

1. **Security & Authentication (NFR-01):**
   - Role-Based Access Control (RBAC) enforced on client routes and server-side REST API endpoints.
   - User credentials protected via secure token sessions and Firestore security rules.
2. **Geofence Accuracy & Spoof Protection (NFR-02):**
   - GPS coordinates validated using the Haversine spherical distance formula:
     $$\text{distance} = 2 R \cdot \arcsin\left(\sqrt{\sin^2\left(\frac{\Delta \phi}{2}\right) + \cos(\phi_1)\cos(\phi_2)\sin^2\left(\frac{\Delta \lambda}{2}\right)}\right)$$
   - Attendance is strictly rejected if calculated distance exceeds the configured 200-meter radius.
3. **Performance & Scalability (NFR-03):**
   - Page transitions complete in under 150ms.
   - Notice deletion and video updates reflect immediately across client sessions through optimized asynchronous REST calls.
4. **Usability & Clean Aesthetics (NFR-04):**
   - Dark-mode high-contrast design system adhering to WCAG 2.1 accessibility guidelines.
   - Clean typography with responsive layouts supporting mobile viewports down to 360px width.
5. **Reliability & Audit Traceability (NFR-05):**
   - Every notice publication, deletion, and attendance modification generates an immutable audit record containing actor ID, timestamp, and action description.

---

### 2.5 Hardware and Software Specifications

#### 2.5.1 Software Requirements
- **Operating System:** Linux (Ubuntu 22.04 LTS / Debian) / Windows 11 / macOS
- **Runtime Environment:** Node.js (v18.x or v20.x LTS) & npm / bun
- **Framework & Libraries:** React 19, Vite 6, Tailwind CSS 4, Lucide Icons
- **Database Engine:** Google Cloud Firestore (Managed NoSQL Database)
- **Web Browsers:** Google Chrome 110+, Mozilla Firefox 110+, Microsoft Edge 110+, Apple Safari 16+

#### 2.5.2 Client Hardware Requirements (Minimum Recommended)
- **Processor:** 1.5 GHz Dual-Core 64-bit CPU (Mobile or Desktop)
- **Memory (RAM):** 2 GB RAM minimum (4 GB recommended)
- **Display Resolution:** 360 x 640 (Mobile) up to 1920 x 1080 (Desktop Full HD)
- **Camera:** Standard Front/Web Camera (0.3 MP VGA minimum, 720p HD recommended)
- **Network / Connectivity:** 3G / 4G / 5G Mobile Data or College Campus Wi-Fi with GPS/Location Services enabled

---

### 2.6 Data Flow & Entity Relationship Architecture
The database schema consists of structured collections in Firestore:
- `users`: Stores user identity, hashed credentials, role (`SUPER_ADMIN`, `PRINCIPAL`, `TEACHER`, `STUDENT`), status, and academic year.
- `attendance`: Stores timestamped check-in records, GPS latitude/longitude, computed distance from campus, face verification score, and recheck status.
- `notices`: Stores official circular documents (`id`, `title`, `content`, `targetAudience`, `imageUrl`, `publishedBy`, `publisherRole`, `createdAt`, `emailSentCount`).
- `notifications`: Individual user alert documents delivered to recipient inboxes.
- `educational_videos`: Curated syllabus video links (`id`, `title`, `description`, `youtubeUrl`, `youtubeVideoId`, `academicYear`, `subjectName`, `chapterName`, `addedBy`, `addedByRole`, `createdAt`).
- `audit_logs`: Timestamped historical governance actions for administrative transparency.

---

**Project Documentation Prepared For:**  
T.Y. B.Sc. Information Technology Final Year Examination  
**College:** J.E.S. Shankarrao Butte Patil (B.Sc. IT College)  
**Principal:** Mr Mahendra Rajput  
**Status:** Successfully Implemented, Verified, and Deployed.
